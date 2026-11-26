const STATUS = {
  success: '=== Code Execution Successful ===',
  'compile-error': '=== Compilation Failed ===',
  'runtime-error': '=== Code Exited With Errors ===',
  timeout: '=== Time Limit Exceeded ===',
};

export default function RunResult({ result, running }) {
  if (running) return <div className="run-muted">Running…</div>;
  if (!result) return null;
  if (result.error) return <pre className="run-error">{result.error}</pre>;

  const { status, compileOutput, stdout, stderr, exitCode, truncated } = result;
  const ok = status === 'success';

  return (
    <>
      {compileOutput && <pre className={status === 'compile-error' ? 'run-error' : 'run-warning'}>{compileOutput}</pre>}
      {stdout && <pre>{stdout}</pre>}
      {stderr?.trim() && status !== 'compile-error' && <pre className="run-error">{stderr.trim()}</pre>}
      {truncated && <div className="run-muted">(Output bahut lamba tha, isliye kaat diya gaya)</div>}
      <div className={ok ? 'run-status ok' : 'run-status bad'}>
        {STATUS[status]}
        {status === 'runtime-error' && ` (exit code ${exitCode})`}
      </div>
    </>
  );
}
