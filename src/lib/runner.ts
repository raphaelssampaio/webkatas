import type { Trail } from './types'

const TEST_TIMEOUT_MS = 5000

export interface TestResult {
  passed: boolean
  message: string
}

export function runCode(code: string, trail: Trail): string {
  if (trail === 'javascript') {
    return buildJavascriptHtml(code)
  }
  return buildMarkupHtml(code)
}

function buildMarkupHtml(code: string): string {
  return `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body { font-family: sans-serif; padding: 16px; background: #fff; color: #111; }
    </style>
  </head>
  <body>
    ${code}
  </body>
</html>`
}

function buildJavascriptHtml(code: string): string {
  return `<!DOCTYPE html>
<html>
  <head><meta charset="UTF-8"></head>
  <body>
    <div id="output"></div>
    <script>
      const output = document.getElementById('output');
      const originalLog = console.log;
      console.log = function(...args) {
        originalLog(...args);
        const line = document.createElement('div');
        line.textContent = args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ');
        line.style.cssText = 'font-family:monospace;font-size:14px;padding:2px 0;color:#111;';
        output.appendChild(line);
      };
      window.addEventListener('error', function(e) {
        const line = document.createElement('div');
        line.textContent = 'Error: ' + e.message;
        line.style.cssText = 'font-family:monospace;font-size:14px;color:red;padding:2px 0;';
        output.appendChild(line);
      });
    </script>
    <script>
      ${code}
    </script>
  </body>
</html>`
}

function buildTestHtml(code: string, tests: string[], trail: Trail): string {
  const baseHtml = runCode(code, trail)
  const testScript = `
<script>
  (function() {
    const tests = ${JSON.stringify(tests)};
    const results = tests.map(function(testExpr) {
      try {
        const passed = !!eval(testExpr);
        return { passed: passed, message: testExpr };
      } catch(e) {
        return { passed: false, message: testExpr + ' — ' + e.message };
      }
    });
    window.parent.postMessage({ type: 'webkatas-test-results', results: results }, '*');
  })();
</script>`
  return baseHtml.replace('</body>', `${testScript}\n  </body>`)
}

export function runTests(
  code: string,
  tests: string[],
  trail: Trail
): Promise<TestResult[]> {
  return new Promise((resolve, reject) => {
    const iframe = document.createElement('iframe')
    iframe.sandbox.value = 'allow-scripts allow-same-origin'
    iframe.style.cssText = 'position: fixed; top: -1000px; left: -1000px; width: 1px; height: 1px;'

    let settled = false

    const cleanup = () => {
      window.removeEventListener('message', onMessage)
      clearTimeout(timer)
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe)
      }
    }

    const onMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === 'webkatas-test-results') {
        settled = true
        cleanup()
        resolve(event.data.results)
      }
    }

    const timer = setTimeout(() => {
      if (!settled) {
        cleanup()
        reject(new Error('Test execution timed out'))
      }
    }, TEST_TIMEOUT_MS)

    window.addEventListener('message', onMessage)

    iframe.srcdoc = buildTestHtml(code, tests, trail)
    document.body.appendChild(iframe)
  })
}
