import { spawn } from 'node:child_process';
import hugo from 'hugo-extended';

// Preview managers commonly supply --host; Hugo names the same option --bind.
// Keep Hugo's loopback/1313 defaults and pass every argument without a shell.
async function main() {
  const input = process.argv.slice(2);
  if (input[0] === '--') input.shift();
  let bind = '127.0.0.1';
  let port = '1313';
  const forwarded = [];

  for (let index = 0; index < input.length; index++) {
    const argument = input[index];
    // The preview manager adds this flag; Hugo keeps the explicit --port below.
    if (argument === '--strictPort') continue;
    const separator = argument.indexOf('=');
    const option = separator < 0 ? argument : argument.slice(0, separator);
    if (!['--host', '--bind', '--port', '-p'].includes(option)) {
      forwarded.push(argument);
      continue;
    }
    const value = separator < 0 ? input[++index] : argument.slice(separator + 1);
    if (!value || value.startsWith('-') || /\s/.test(value)) {
      throw new Error(`${option} requires a value.`);
    }
    if (option === '--host' || option === '--bind') {
      bind = value;
    } else {
      const number = Number(value);
      if (!/^\d+$/.test(value) || !Number.isInteger(number) || number < 1 || number > 65535) {
        throw new Error(`${option} must be an integer from 1 to 65535.`);
      }
      port = String(number);
    }
  }

  const binary = await hugo();
  const child = spawn(binary, [
    'server', '--disableFastRender', '--bind', bind, '--port', port, ...forwarded,
  ], { stdio: 'inherit', shell: false });

  // Let the managed preview owner stop the wrapper and its Hugo child together.
  const stop = signal => { if (!child.killed) child.kill(signal); };
  const interrupt = () => stop('SIGINT');
  const terminate = () => stop('SIGTERM');
  process.on('SIGINT', interrupt);
  process.on('SIGTERM', terminate);
  child.once('error', error => {
    console.error(`Unable to start Hugo: ${error.message}`);
    process.exitCode = 1;
  });
  child.once('exit', (code, signal) => {
    process.removeListener('SIGINT', interrupt);
    process.removeListener('SIGTERM', terminate);
    process.exitCode = code ?? (signal === 'SIGINT' ? 130 : signal === 'SIGTERM' ? 143 : 1);
  });
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
