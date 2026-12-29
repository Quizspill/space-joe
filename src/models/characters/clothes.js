import { mesh, Field, trunk, lines, unwrap } from './sculpt.js';
export function sleeveEnd() { const f=new Field().add(trunk([[200,0,0,50,50,50,2],[330,0,0,55,55,55,2]]),1); const g=mesh(f,lines([-60,4],[60,4]),lines([195,4],[335,4]),lines([-60,4],[60,4])); return unwrap(g,()=>({uv:p=>[p[0]/64,p[1]/64]})); }
