// Bundles src/ into one plain script, so the pages also work when opened from disk (browsers block ES modules there).
import {build} from 'esbuild';
await build({entryPoints:['src/main.js'],bundle:true,minify:true,format:'iife',target:'es2020',legalComments:'none',outfile:'../../site/js/scenes.js',banner:{js:'/* 3D scenes for home page designs 2 to 5, 7 and 8. Made by build/3d (npm run build). Contains three.js, MIT licence, (c) three.js authors. */'},logLevel:'warning'});
