import { spawn } from 'child_process';
import { readFileSync } from 'fs';

const faviconSvg = readFileSync('./public/favicon.svg', 'utf8');
const logoMarkSvg = readFileSync('./public/logo-mark.svg', 'utf8');

function callMCP(method, params) {
  return new Promise((resolve, reject) => {
    const proc = spawn('npx', ['-y', 'prompt-to-asset', 'mcp'], {
      stdio: ['pipe', 'pipe', 'pipe'],
      shell: true,
    });

    let buf = '';
    proc.stdout.on('data', d => (buf += d));
    proc.stderr.on('data', () => {});
    proc.on('close', () => {
      try { resolve(JSON.parse(buf)); } catch { resolve({ raw: buf }); }
    });
    proc.on('error', reject);

    const req = JSON.stringify({ jsonrpc: '2.0', id: 1, method, params });
    proc.stdin.write(req + '\n');
    proc.stdin.end();
  });
}

async function main() {
  console.log('Generating favicon bundle...');
  const faviconResult = await callMCP('tools/call', {
    name: 'asset_save_inline_svg',
    arguments: {
      svg: faviconSvg,
      asset_type: 'favicon',
      app_name: 'Wanderwise',
      theme_color: '#D35400',
      background_color: '#1A1A1A',
      dark_mode: true,
      output_dir: './public/assets/favicon',
    },
  });
  console.log('Favicon result:', JSON.stringify(faviconResult, null, 2));

  console.log('\nGenerating app icon bundle...');
  const iconResult = await callMCP('tools/call', {
    name: 'asset_save_inline_svg',
    arguments: {
      svg: logoMarkSvg,
      asset_type: 'app_icon',
      app_name: 'Wanderwise',
      platforms: ['all'],
      output_dir: './public/assets/icons',
    },
  });
  console.log('App icon result:', JSON.stringify(iconResult, null, 2));
}

main().catch(console.error);
