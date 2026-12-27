import {readFileSync,writeFileSync} from 'fs';import * as d3 from 'd3-geo';
const t=JSON.parse(readFileSync('/home/claude/w/node_modules/world-atlas/land-110m.json'));
const {scale:s,translate:tr}=t.transform,arcs=t.arcs.map(a=>{let x=0,y=0;return a.map(p=>{x+=p[0];y+=p[1];return[x*s[0]+tr[0],y*s[1]+tr[1]]})});
const ring=r=>r.flatMap((i,k)=>{const a=i<0?arcs[~i].slice().reverse():arcs[i];return k?a.slice(1):a});
const polys=t.objects.land.geometries.flatMap(g=>g.type=='MultiPolygon'?g.arcs:[g.arcs]).map(p=>p.map(ring));
const R=[48,-28,-14];const pr=d3.geoOrthographic().rotate(R).scale(1000).translate([0,0]).clipAngle(90).precision(.6);
const out=d3.geoPath(pr).digits(0)({type:'MultiPolygon',coordinates:polys});
writeFileSync('/home/claude/meridian-chrono-staging/tools/h3d-src/globe-land.js','// continents seen from over the Atlantic, drawn on a circle of radius 1000 (Natural Earth 1:110m, public domain)\nexport const ROT='+JSON.stringify(R)+';\nexport const LANDPATH="'+out+'";\n');console.log(out.length);
