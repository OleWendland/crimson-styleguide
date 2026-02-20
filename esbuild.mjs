import { context, build } from 'esbuild'

const isWatch = process.argv.includes('--watch')

const options = {
  entryPoints: ['index.js', 'index.css'],
  bundle: true,
  outdir: 'dist',
  format: 'esm',
  minify: !isWatch,
  sourcemap: isWatch,
}

if (isWatch) {
  const ctx = await context(options)
  await ctx.watch()
  console.log('Watching...')
} else {
  await build(options)
  console.log('Built.')
}
