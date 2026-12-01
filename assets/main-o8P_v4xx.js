import{B as Id,a as pt,S as Dd,j as m,C as Yo,T as si,F as Fd,r as ce,A as Ld,b as Ud,c as Od,d as Bd,R as kd,e as ra,f as ac,g as sc,W as aa,D as zd,P as $o,h as oc,i as sa,k as on,l as lc,m as Gd,L as Hd,n as Wd}from"./LanguageSelector-DttNjDMn.js";const cc={id:"",name:"Ejercicio 1",workDurationSeconds:30,roundCount:3,restBetweenRoundsSeconds:15,restAfterExerciseSeconds:30};function Zo(){return{format:"wkt",version:1,category:"Fitness",sport:"Fitness",routines:[{name:"",author:"",category:"Fitness",sport:"Fitness",routineCycles:1,restBetweenRoutinesSeconds:0,prepareDurationSeconds:5,exercises:[{...cc,id:"ex-"+Date.now()}]}]}}const Vd=[{id:"tabata-clasico",badgeIcon:"⚡",workout:{format:"wkt",version:1,category:"Tabata",sport:"HIIT",routines:[{name:"Tabata Clásico (20/10)",author:"",routineCycles:1,restBetweenRoutinesSeconds:0,prepareDurationSeconds:10,exercises:[{id:"ex-tab-1",name:"Flexiones",workDurationSeconds:20,roundCount:4,restBetweenRoundsSeconds:10,restAfterExerciseSeconds:15,mediaRef:"preset:pushups"},{id:"ex-tab-2",name:"Sentadillas",workDurationSeconds:20,roundCount:4,restBetweenRoundsSeconds:10,restAfterExerciseSeconds:0,mediaRef:"preset:squats"}]}]}},{id:"rondas-boxeo",badgeIcon:"🥊",workout:{format:"wkt",version:1,category:"Combate",sport:"Boxeo",routines:[{name:"Rondas de Boxeo",author:"",routineCycles:1,restBetweenRoutinesSeconds:0,prepareDurationSeconds:10,exercises:[{id:"ex-box-1",name:"Sombra de Boxeo",workDurationSeconds:180,roundCount:2,restBetweenRoundsSeconds:60,restAfterExerciseSeconds:60,mediaRef:"preset:shadow_boxing"},{id:"ex-box-2",name:"Saco Pesado",workDurationSeconds:180,roundCount:2,restBetweenRoundsSeconds:60,restAfterExerciseSeconds:0,mediaRef:"preset:heavy_bag"}]}]}},{id:"hiit-full-body",badgeIcon:"🔥",workout:{format:"wkt",version:1,category:"Cardio / HIIT",sport:"Fitness",routines:[{name:"HIIT Full Body",author:"",routineCycles:1,restBetweenRoutinesSeconds:0,prepareDurationSeconds:10,exercises:[{id:"ex-hiit-1",name:"Burpees",workDurationSeconds:30,roundCount:3,restBetweenRoundsSeconds:15,restAfterExerciseSeconds:30,mediaRef:"preset:burpees"},{id:"ex-hiit-2",name:"Zancadas",workDurationSeconds:30,roundCount:3,restBetweenRoundsSeconds:15,restAfterExerciseSeconds:30,mediaRef:"preset:lunges"},{id:"ex-hiit-3",name:"Plancha Isométrica",workDurationSeconds:30,roundCount:3,restBetweenRoundsSeconds:15,restAfterExerciseSeconds:0,mediaRef:"preset:plank"}]}]}}],dc="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$";function jd(i){return i===null||i===""?"":Kd(i,6,t=>dc.charAt(t))}function qd(i){return i===null||i===""?null:(i=i.replace(/ /g,"+"),Yd(i.length,32,e=>Xd(dc,i.charAt(e))))}function Xd(i,e){return i.indexOf(e)}function Kd(i,e,t){let n,r;const a={},s={};let l="",u="",o="",c=2,d=3,h=2,f="",x=0,b=0;for(let p=0;p<i.length;p+=1)if(l=i.charAt(p),Object.prototype.hasOwnProperty.call(a,l)||(a[l]=d++,s[l]=!0),u=o+l,Object.prototype.hasOwnProperty.call(a,u))o=u;else{if(Object.prototype.hasOwnProperty.call(s,o)){if(o.charCodeAt(0)<256){for(n=0;n<h;n++)x=x<<1,b===e-1?(b=0,f+=t(x),x=0):b++;for(r=o.charCodeAt(0),n=0;n<8;n++)x=x<<1|r&1,b===e-1?(b=0,f+=t(x),x=0):b++,r=r>>1}else{for(r=1,n=0;n<h;n++)x=x<<1|r,b===e-1?(b=0,f+=t(x),x=0):b++,r=0;for(r=o.charCodeAt(0),n=0;n<16;n++)x=x<<1|r&1,b===e-1?(b=0,f+=t(x),x=0):b++,r=r>>1}c--,c===0&&(c=Math.pow(2,h),h++),delete s[o]}else for(r=a[o],n=0;n<h;n++)x=x<<1|r&1,b===e-1?(b=0,f+=t(x),x=0):b++,r=r>>1;c--,c===0&&(c=Math.pow(2,h),h++),a[u]=d++,o=String(l)}if(o!==""){if(Object.prototype.hasOwnProperty.call(s,o)){if(o.charCodeAt(0)<256){for(n=0;n<h;n++)x=x<<1,b===e-1?(b=0,f+=t(x),x=0):b++;for(r=o.charCodeAt(0),n=0;n<8;n++)x=x<<1|r&1,b===e-1?(b=0,f+=t(x),x=0):b++,r=r>>1}else{for(r=1,n=0;n<h;n++)x=x<<1|r,b===e-1?(b=0,f+=t(x),x=0):b++,r=0;for(r=o.charCodeAt(0),n=0;n<16;n++)x=x<<1|r&1,b===e-1?(b=0,f+=t(x),x=0):b++,r=r>>1}c--,c===0&&(c=Math.pow(2,h),h++),delete s[o]}else for(r=a[o],n=0;n<h;n++)x=x<<1|r&1,b===e-1?(b=0,f+=t(x),x=0):b++,r=r>>1;c--,c===0&&(c=Math.pow(2,h),h++)}for(r=2,n=0;n<h;n++)x=x<<1|r&1,b===e-1?(b=0,f+=t(x),x=0):b++,r=r>>1;for(;;)if(x=x<<1,b===e-1){f+=t(x);break}else b++;return f}function Yd(i,e,t){const n=[];let r=4,a=4,s=3,l="";const u=[];let o,c=0,d=0,h=Math.pow(2,2),f=1,x="";const b={val:t(0),position:e,index:1};for(let p=0;p<3;p+=1)n[p]=String(p);for(;f!==h;)d=b.val&b.position,b.position>>=1,b.position===0&&(b.position=e,b.val=t(b.index++)),c|=(d>0?1:0)*f,f<<=1;switch(c){case 0:for(c=0,h=Math.pow(2,8),f=1;f!==h;)d=b.val&b.position,b.position>>=1,b.position===0&&(b.position=e,b.val=t(b.index++)),c|=(d>0?1:0)*f,f<<=1;x=String.fromCharCode(c);break;case 1:for(c=0,h=Math.pow(2,16),f=1;f!==h;)d=b.val&b.position,b.position>>=1,b.position===0&&(b.position=e,b.val=t(b.index++)),c|=(d>0?1:0)*f,f<<=1;x=String.fromCharCode(c);break;case 2:return""}for(n[3]=x,o=x,u.push(x);;){if(b.index>i)return"";for(c=0,h=Math.pow(2,s),f=1;f!==h;)d=b.val&b.position,b.position>>=1,b.position===0&&(b.position=e,b.val=t(b.index++)),c|=(d>0?1:0)*f,f<<=1;let p;switch(p=c){case 0:for(c=0,h=Math.pow(2,8),f=1;f!==h;)d=b.val&b.position,b.position>>=1,b.position===0&&(b.position=e,b.val=t(b.index++)),c|=(d>0?1:0)*f,f<<=1;n[a++]=String.fromCharCode(c),p=a-1,r--;break;case 1:for(c=0,h=Math.pow(2,16),f=1;f!==h;)d=b.val&b.position,b.position>>=1,b.position===0&&(b.position=e,b.val=t(b.index++)),c|=(d>0?1:0)*f,f<<=1;n[a++]=String.fromCharCode(c),p=a-1,r--;break;case 2:return u.join("")}if(r===0&&(r=Math.pow(2,s),s++),n[p])l=n[p];else if(p===a)l=o+o.charAt(0);else return null;u.push(l),n[a++]=o+l.charAt(0),r--,o=l,r===0&&(r=Math.pow(2,s),s++)}}const uc=["fuerza","calistenia","cardio","hiit","combate","movilidad"];function oa(i,e){const t={fuerza:"Fuerza",calistenia:"Calistenia",cardio:"Cardio",hiit:"HIIT",combate:"Combate",movilidad:"Movilidad"};return(e==null?void 0:e[`disc_${i}`])||t[i]}function la(i,e){const t={pecho:"Pecho",espalda:"Espalda",hombros:"Hombros",brazos:"Brazos",piernas:"Piernas",gluteos:"Glúteos",core:"Core",cuerpo_completo:"Cuerpo Completo"};return(e==null?void 0:e[`muscle_${i}`])||t[i]}function ca(i,e){const t={sin_equipo:"Sin equipo",mancuernas:"Mancuernas",barra:"Barra",kettlebell:"Kettlebell",soga:"Soga",saco:"Saco",cajon:"Cajón",banda:"Banda"};return(e==null?void 0:e[`equip_${i}`])||t[i]}const da="timer_custom_gifs_v1";function Cn(){try{const i=localStorage.getItem(da);if(!i)return[];const e=JSON.parse(i);return Array.isArray(e)?e.filter(t=>!!t&&typeof t.id=="string"&&typeof t.label=="string"&&typeof t.mediaData=="string"&&t.mediaData.startsWith("data:image/")):[]}catch{return[]}}function ar(i){var s,l;const e=i.label.trim()||"Ejercicio Personalizado",t=Cn(),n=t.findIndex(u=>u.label.toLowerCase()===e.toLowerCase()),r={id:n>=0?t[n].id:`custom-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,label:e,category:((s=i.category)==null?void 0:s.trim())||"Personalizado",mediaData:i.mediaData,sourceQuery:((l=i.sourceQuery)==null?void 0:l.trim())||e,createdAt:Date.now()},a=n>=0?t.map((u,o)=>o===n?r:u):[r,...t].slice(0,30);try{localStorage.setItem(da,JSON.stringify(a))}catch{try{localStorage.setItem(da,JSON.stringify(a.slice(0,10)))}catch{}}return a}function hc(i){const e=Cn().filter(t=>t.id!==i);try{localStorage.setItem(da,JSON.stringify(e))}catch{}return e}function $d(i){return i.trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9_-]+/g,"_").replace(/^_+|_+$/g,"")||"ejercicio_gif"}async function uo(i,e){const t=$d(e),n=t.endsWith(".gif")?t:`${t}.gif`,r=window;if(typeof r.showSaveFilePicker=="function")try{const l=await r.showSaveFilePicker({suggestedName:n,types:[{description:"Animación GIF (.gif)",accept:{"image/gif":[".gif"]}}]}),u=await l.createWritable();return await u.write(i),await u.close(),l.name||n}catch(l){if((l==null?void 0:l.name)==="AbortError")return null}const a=URL.createObjectURL(i),s=document.createElement("a");return s.href=a,s.download=n,document.body.appendChild(s),s.click(),document.body.removeChild(s),URL.revokeObjectURL(a),n}async function fc(i,e){const n=await(await fetch(i)).blob();return uo(n,e)}const Zd=[["jumping_jacks","Jumping Jacks","Cardio",!0,"cardio","cuerpo_completo","sin_equipo"],["burpees","Burpees","HIIT",!0,"hiit","cuerpo_completo","sin_equipo"],["pushups","Flexiones","Fuerza",!0,"calistenia","pecho","sin_equipo"],["squats","Sentadillas","Fuerza",!0,"calistenia","piernas","sin_equipo"],["lunges","Zancadas","Fuerza",!0,"calistenia","piernas","sin_equipo"],["plank","Plancha","Core",!0,"calistenia","core","sin_equipo"],["mountain_climbers","Escaladores","HIIT",!0,"hiit","core","sin_equipo"],["high_knees","Rodillas Arriba","Cardio",!0,"cardio","piernas","sin_equipo"],["crunches","Abdominales","Core",!0,"calistenia","core","sin_equipo"],["bicycle_crunches","Bicicleta Abd.","Core",!0,"calistenia","core","sin_equipo"],["russian_twists","Giros Rusos","Core",!0,"calistenia","core","sin_equipo"],["leg_raises","Elev. Piernas","Core",!0,"calistenia","core","sin_equipo"],["jumping_rope","Saltar Soga","Cardio",!0,"cardio","cuerpo_completo","soga"],["box_jumps","Saltos Cajón","HIIT",!0,"hiit","piernas","cajon"],["kettlebell_swing","Kettlebell Swing","Fuerza",!0,"fuerza","gluteos","kettlebell"],["dumbbell_curl","Curl Bíceps","Fuerza",!0,"fuerza","brazos","mancuernas"],["shoulder_press","Press Hombros","Fuerza",!0,"fuerza","hombros","mancuernas"],["tricep_dips","Fondos Tríceps","Fuerza",!0,"calistenia","brazos","sin_equipo"],["pullups","Dominadas","Fuerza",!0,"calistenia","espalda","barra"],["deadlift","Peso Muerto","Fuerza",!0,"fuerza","espalda","barra"],["bench_press","Press Banca","Fuerza",!0,"fuerza","pecho","barra"],["shadow_boxing","Sombra Boxeo","Boxeo",!0,"combate","cuerpo_completo","sin_equipo"],["heavy_bag","Saco Boxeo","Boxeo",!0,"combate","cuerpo_completo","saco"],["stretch_cool","Estiramiento","Movilidad",!0,"movilidad","cuerpo_completo","sin_equipo"],["calf_raises","Elev. Talones","Fuerza",!1,"calistenia","piernas","sin_equipo"],["glute_bridge","Puente Glúteos","Fuerza",!1,"calistenia","gluteos","sin_equipo"],["side_plank","Plancha Lateral","Core",!1,"calistenia","core","sin_equipo"],["superman","Superman","Core",!1,"calistenia","espalda","sin_equipo"],["wall_sit","Sentadilla Pared","Fuerza",!1,"calistenia","piernas","sin_equipo"],["sumo_squat","Sentadilla Sumo","Fuerza",!1,"fuerza","piernas","kettlebell"],["bent_over_row","Remo Barra","Fuerza",!1,"fuerza","espalda","barra"],["lateral_raises","Elev. Laterales","Fuerza",!1,"fuerza","hombros","mancuernas"],["tricep_kickback","Patada Tríceps","Fuerza",!1,"fuerza","brazos","mancuernas"],["arnold_press","Press Arnold","Fuerza",!1,"fuerza","hombros","mancuernas"],["front_kick","Patada Frontal","Boxeo",!1,"combate","piernas","sin_equipo"],["uppercut_hook","Uppercut y Gancho","Boxeo",!1,"combate","brazos","sin_equipo"],["skater_jumps","Saltos Patinador","Cardio",!1,"cardio","piernas","sin_equipo"],["butt_kicks","Talones al Glúteo","Cardio",!1,"cardio","piernas","sin_equipo"],["flutter_kicks","Patadas Tijera","Core",!1,"calistenia","core","sin_equipo"],["cat_cow","Gato - Vaca","Movilidad",!1,"movilidad","espalda","sin_equipo"],["child_pose","Postura del Niño","Movilidad",!1,"movilidad","espalda","sin_equipo"],["cobra_stretch","Estiramiento Cobra","Movilidad",!1,"movilidad","core","sin_equipo"],["hip_opener","Apertura de Cadera","Movilidad",!1,"movilidad","piernas","sin_equipo"],["jump_squats","Sentadilla con Salto","HIIT",!1,"hiit","piernas","sin_equipo"],["plank_jacks","Plank Jacks","HIIT",!1,"hiit","core","sin_equipo"],["tuck_jumps","Saltos Rodillas al Pecho","HIIT",!1,"hiit","piernas","sin_equipo"],["roundhouse_kick","Patada Circular","Combate",!1,"combate","piernas","sin_equipo"],["knee_strike","Rodillazo Muay Thai","Combate",!1,"combate","cuerpo_completo","sin_equipo"],["slip_weave","Esquive de Boxeo","Combate",!1,"combate","core","sin_equipo"],["sprint_in_place","Sprint en el Lugar","Cardio",!1,"cardio","cuerpo_completo","sin_equipo"],["goblet_squat","Sentadilla Goblet","Fuerza",!1,"fuerza","piernas","kettlebell"],["romanian_deadlift","Peso Muerto Rumano","Fuerza",!1,"fuerza","gluteos","mancuernas"]],En=Zd.map(([i,e,t,n,r,a,s])=>({key:i,label:e,category:t,discipline:r,muscleGroup:a,equipment:s,mediaRef:`preset:${i}`,url:`./exercises/${i}.gif`,bundled:n}));function wa(i){if(!i)return;const e=i.startsWith("preset:")?i.slice(7):i;return En.find(t=>t.key.toLowerCase()===e.toLowerCase())}function Jd(i){const e={...i},t=e.mediaRef||e.mediaId;if(delete e.mediaId,typeof e.mediaData=="string"&&e.mediaData.startsWith("data:image/")?e.mediaData=e.mediaData:delete e.mediaData,t&&typeof t=="string"){const n=wa(t);n?e.mediaRef=n.mediaRef:t.startsWith("preset:")?e.mediaRef=t:delete e.mediaRef}else delete e.mediaRef;return e}function ho(i){if(!i)return null;if(typeof i.mediaData=="string"&&i.mediaData.startsWith("data:image/"))return i.mediaData;const e=wa(i.mediaRef||i.mediaId);return e?e.url:null}function Qd(i){if(!i||!i.includes("base64,"))return null;const e=i.slice(i.indexOf("base64,")+7);if(!e)return null;const t=e.endsWith("==")?2:e.endsWith("=")?1:0,n=Math.max(0,Math.floor(e.length*3/4)-t);return Math.max(1,Math.round(n/1024))}const vn={pelvisOffsetY:0,pelvisOffsetZ:0,pelvisPitch:0,pelvisRoll:0,torsoPitch:0,torsoTwist:0,torsoRoll:0,headPitch:0,leftArmLift:8,rightArmLift:8,leftArmOut:8,rightArmOut:8,leftArmRot:0,rightArmRot:0,leftElbowFlex:12,rightElbowFlex:12,leftHipFlex:0,rightHipFlex:0,leftHipOut:4,rightHipOut:4,leftKneeFlex:4,rightKneeFlex:4};function ki(i){return{...i,pelvisRoll:-i.pelvisRoll,torsoTwist:-i.torsoTwist,torsoRoll:-i.torsoRoll,leftArmLift:i.rightArmLift,rightArmLift:i.leftArmLift,leftArmOut:i.rightArmOut,rightArmOut:i.leftArmOut,leftArmRot:i.rightArmRot,rightArmRot:i.leftArmRot,leftElbowFlex:i.rightElbowFlex,rightElbowFlex:i.leftElbowFlex,leftHipFlex:i.rightHipFlex,rightHipFlex:i.leftHipFlex,leftHipOut:i.rightHipOut,rightHipOut:i.leftHipOut,leftKneeFlex:i.rightKneeFlex,rightKneeFlex:i.leftKneeFlex}}function Fe(i){switch(i){case"supine":return{...vn,headPitch:15,leftArmLift:0,rightArmLift:0,leftArmOut:12,rightArmOut:12,leftHipFlex:10,rightHipFlex:10,leftKneeFlex:10,rightKneeFlex:10};case"prone":return{...vn,headPitch:-22,leftArmLift:165,rightArmLift:165,leftArmOut:8,rightArmOut:8,leftHipFlex:-5,rightHipFlex:-5};case"plank":return{...vn,headPitch:-15,leftArmLift:88,rightArmLift:88,leftElbowFlex:6,rightElbowFlex:6,leftHipFlex:0,rightHipFlex:0};case"side_plank":return{...vn,headPitch:0,leftArmLift:0,leftArmOut:80,leftArmRot:0,leftElbowFlex:90,rightArmLift:4,rightArmOut:8,rightArmRot:0,rightElbowFlex:12,leftHipOut:2,rightHipOut:4,leftKneeFlex:4,rightKneeFlex:4};case"quadruped":return{...vn,headPitch:-18,leftArmLift:88,rightArmLift:88,leftElbowFlex:4,rightElbowFlex:4,leftHipFlex:88,rightHipFlex:88,leftKneeFlex:90,rightKneeFlex:90};case"kneeling":return{...vn,torsoPitch:4,leftArmLift:20,rightArmLift:20,leftElbowFlex:25,rightElbowFlex:25,leftHipFlex:4,rightHipFlex:4,leftKneeFlex:92,rightKneeFlex:92};case"seated_row":case"seated":return{...vn,torsoPitch:4,leftArmLift:68,rightArmLift:68,leftArmRot:18,rightArmRot:18,leftElbowFlex:18,rightElbowFlex:18,leftHipFlex:88,rightHipFlex:88,leftHipOut:6,rightHipOut:6,leftKneeFlex:18,rightKneeFlex:18};case"seated_bench":return{...vn,torsoPitch:0,leftArmLift:22,rightArmLift:22,leftElbowFlex:55,rightElbowFlex:55,leftHipFlex:88,rightHipFlex:88,leftHipOut:12,rightHipOut:12,leftKneeFlex:90,rightKneeFlex:90};case"hanging":return{...vn,leftArmLift:174,rightArmLift:174,leftArmOut:22,rightArmOut:22,leftElbowFlex:8,rightElbowFlex:8,leftHipFlex:6,rightHipFlex:6,leftKneeFlex:18,rightKneeFlex:18};case"standing":default:return{...vn}}}function fo(i){switch(i){case"seated_row":return"cable_low";case"seated_bench":return"bench";case"hanging":return"pullup_bar";case"supine":case"prone":case"plank":case"side_plank":case"quadruped":case"kneeling":case"seated":return"mat";case"standing":default:return"none"}}function po(i){switch(i){case"side_plank":return"front";case"hanging":return"front";case"supine":case"prone":case"plank":case"quadruped":case"kneeling":return"low_side";case"seated_row":case"seated_bench":case"seated":case"standing":default:return"three_quarter"}}function eu(i,e="Ejercicio personalizado"){const t=Fe(i);return{title:e,posture:i,prop:fo(i),camera:po(i),frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:{...t},poseB:{...t}}}function tu(i){return i.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim()}function be(i,e){return e.some(t=>i.includes(t))}const nu=["Plancha lateral con elevación de cadera","Remo bajo con polea","Jalón al pecho en polea alta","Extensión de tríceps en polea","Rueda abdominal de rodillas","Hip thrust en banco","Bicho muerto alternado","Dominadas en barra"],iu=[{id:"side_plank_iso",family:"Planchas y Core",label:"Plancha lateral isométrica",query:"Plancha lateral isométrica"},{id:"side_plank_dips",family:"Planchas y Core",label:"Plancha lateral con elevación de cadera (Hip dips)",query:"Plancha lateral con elevación de cadera"},{id:"side_plank_star",family:"Planchas y Core",label:"Plancha lateral estrella (abducción pierna)",query:"Plancha lateral estrella con abducción de pierna"},{id:"ab_wheel",family:"Planchas y Core",label:"Rueda abdominal de rodillas",query:"Rueda abdominal de rodillas"},{id:"russian_twist",family:"Planchas y Core",label:"Giro ruso sentado",query:"Giro ruso sentado"},{id:"dead_bug",family:"Planchas y Core",label:"Bicho muerto alternado",query:"Bicho muerto alternado"},{id:"seated_cable_row",family:"Poleas y Tracción",label:"Remo bajo con polea (Gironda)",query:"Remo bajo con polea"},{id:"lat_pulldown",family:"Poleas y Tracción",label:"Jalón al pecho en polea alta",query:"Jalón al pecho en polea alta"},{id:"tricep_pushdown",family:"Poleas y Tracción",label:"Extensión de tríceps en polea alta",query:"Extensión de tríceps en polea alta"},{id:"face_pull",family:"Poleas y Tracción",label:"Face pull en polea media/alta",query:"Face pull en polea"},{id:"cable_curl",family:"Poleas y Tracción",label:"Curl de bíceps en polea baja",query:"Curl de bíceps en polea baja"},{id:"pallof_press",family:"Poleas y Tracción",label:"Press Pallof / Giro leñador en polea",query:"Press Pallof en polea media"},{id:"pullups",family:"Poleas y Tracción",label:"Dominadas en barra",query:"Dominadas en barra"},{id:"bench_press",family:"Banco y Piernas",label:"Press banca con barra",query:"Press banca con barra"},{id:"hip_thrust_bench",family:"Banco y Piernas",label:"Hip thrust apoyado en banco",query:"Hip thrust en banco"},{id:"db_bench_row",family:"Banco y Piernas",label:"Remo unilateral con mancuerna en banco",query:"Remo unilateral con mancuerna en banco"},{id:"seated_shoulder_press",family:"Banco y Piernas",label:"Press militar sentado en banco",query:"Press de hombros sentado con mancuernas"},{id:"bulgarian_squat",family:"Banco y Piernas",label:"Sentadilla búlgara con banco",query:"Sentadilla búlgara"}];function tr(i){const e=i.trim()||"Ejercicio personalizado",t=tu(e),n=[],r=be(t,["derech","right"])&&!be(t,["izquierd","left"]),a=be(t,["una pierna","un brazo","una mano","unilateral","single leg","single arm","alternad","alterno","alterna","izquierd","derech"]),s=be(t,["isometric","mantener","hold","estatic","aguantar"]);let l="none";if(be(t,["rueda abdominal","ab wheel","ab rollout","rodillo abdominal"])?(l="ab_wheel",n.push("Rueda abdominal")):be(t,["polea alta","jalon","pulldown","pushdown"])?(l="cable_high",n.push("Polea alta")):be(t,["polea media","banda","elastica","pallof","lenador","woodchop"])?(l="cable_mid",n.push("Polea media / Banda")):be(t,["polea","cable","gironda"])?(l="cable_low",n.push("Polea baja")):be(t,["dominada","pullup","pull-up","chin-up","colgado","barra fija"])?(l="pullup_bar",n.push("Barra de dominadas")):be(t,["mancuerna","dumbbell","pesa ","pesas"])?(l="dumbbells",n.push("Mancuernas")):be(t,["barra","barbell","press militar","peso muerto"])?(l="barbell",n.push("Barra")):be(t,["kettlebell","pesa rusa","disco","plate"])?(l="kettlebell",n.push("Kettlebell / Disco")):be(t,["banco","bench"])?(l="bench",n.push("Banco")):be(t,["cajon","box","silla","step","escalon"])?(l="box",n.push("Cajón")):be(t,["boxeo","guante","jab","cross","gancho","hook","uppercut","puno"])&&(l="gloves",n.push("Guantes de boxeo")),be(t,["plancha","plank"])&&be(t,["lateral","side","estrella","star"])||be(t,["hip dip","clamshell","almeja"])){const f=be(t,["cadera","hip dip","subir","bajar","elevacion","dinamic"])&&!be(t,["pierna","estrella","star","abduccion"]),x=be(t,["estrella","star","pierna","abduccion"]),b=be(t,["rotacion","giro","twist","aguja","thread"]);n.push("Plancha lateral 90°",f?"Elevación y descenso de cadera":x?"Abducción de pierna superior (estrella)":b?"Rotación torácica bajo el tronco":"Isométrico sobre antebrazo");const p=Fe("side_plank");let g={...p,rightArmLift:8,rightArmOut:x?155:22,rightElbowFlex:x?8:95},S={...g};return f?(g={...g,pelvisOffsetY:-.14,pelvisRoll:-10,torsoRoll:12},S={...g,pelvisOffsetY:.08,pelvisRoll:8,torsoRoll:-8}):x?(g={...p,rightArmOut:95,rightElbowFlex:10,rightHipOut:8},S={...p,pelvisOffsetY:.03,rightArmOut:162,rightElbowFlex:6,rightHipOut:48}):b?(g={...p,rightArmOut:155,rightArmLift:12,rightElbowFlex:8,torsoTwist:-15},S={...p,torsoTwist:52,torsoPitch:18,rightArmLift:75,rightArmOut:-15,rightArmRot:45,rightElbowFlex:35}):(g={...p,rightArmLift:0,rightArmOut:90,rightElbowFlex:6},S={...g,pelvisOffsetY:.025,rightArmOut:94}),r&&(g=ki(g),S=ki(S),n.push("Apoyo lado derecho")),{spec:{title:e,posture:"side_plank",prop:"mat",camera:"front",frameDelayMs:f||x||b?80:95,isometricPulse:!f&&!x&&!b,autoGround:!0,poseA:g,poseB:S},matchedNotes:n,confidence:"high"}}if(be(t,["remo","row","gironda"])&&be(t,["polea","cable","sentado","seated","bajo","gironda","maquina"])&&!be(t,["polea media","banda","de pie"])){n.push("Remo bajo sentado","Cable dinámico en polea baja");const x=Fe("seated_row"),b={...x,pelvisOffsetZ:.07,torsoPitch:18,headPitch:-8,leftArmLift:78,rightArmLift:78,leftArmOut:6,rightArmOut:6,leftArmRot:22,rightArmRot:22,leftElbowFlex:10,rightElbowFlex:10},p={...x,pelvisOffsetZ:-.05,torsoPitch:-8,headPitch:4,leftArmLift:a?76:-18,rightArmLift:-18,leftArmOut:12,rightArmOut:12,leftArmRot:28,rightArmRot:28,leftElbowFlex:a?12:104,rightElbowFlex:104,torsoTwist:a?18:0};return{spec:{title:e,posture:"seated_row",prop:"cable_low",camera:"three_quarter",frameDelayMs:80,isometricPulse:s,autoGround:!0,poseA:b,poseB:p},matchedNotes:n,confidence:"high"}}if(be(t,["jalon","pulldown","polea alta"])&&!be(t,["tricep","cuerda","pushdown","abdominal","crunch"])){n.push("Sentado en banco","Tracción vertical en polea alta");const f=Fe("seated_bench");return{spec:{title:e,posture:"seated_bench",prop:"cable_high",camera:"three_quarter",frameDelayMs:82,isometricPulse:s,autoGround:!0,poseA:{...f,torsoPitch:-4,leftArmLift:162,rightArmLift:162,leftArmOut:32,rightArmOut:32,leftElbowFlex:12,rightElbowFlex:12},poseB:{...f,torsoPitch:-14,headPitch:-10,leftArmLift:58,rightArmLift:58,leftArmOut:62,rightArmOut:62,leftArmRot:-15,rightArmRot:-15,leftElbowFlex:118,rightElbowFlex:118}},matchedNotes:n,confidence:"high"}}if(be(t,["tricep","pushdown","extension en polea"])&&be(t,["polea","cable","cuerda","pushdown"])){n.push("De pie frente a polea alta","Extensión de codos");const f=Fe("standing");return{spec:{title:e,posture:"standing",prop:"cable_high",camera:"three_quarter",frameDelayMs:78,isometricPulse:!1,autoGround:!0,poseA:{...f,torsoPitch:12,leftHipFlex:12,rightHipFlex:12,leftKneeFlex:14,rightKneeFlex:14,leftArmLift:14,rightArmLift:14,leftArmOut:8,rightArmOut:8,leftArmRot:22,rightArmRot:22,leftElbowFlex:118,rightElbowFlex:118},poseB:{...f,torsoPitch:12,leftHipFlex:12,rightHipFlex:12,leftKneeFlex:14,rightKneeFlex:14,leftArmLift:6,rightArmLift:6,leftArmOut:14,rightArmOut:14,leftArmRot:10,rightArmRot:10,leftElbowFlex:8,rightElbowFlex:8}},matchedNotes:n,confidence:"high"}}if(be(t,["face pull","facepull","jalon a la cara","deltoides posterior en polea"])){n.push("Polea media/alta","Tracción hacia la cara con rotación externa");const f=Fe("standing");return{spec:{title:e,posture:"standing",prop:"cable_mid",camera:"three_quarter",frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:{...f,torsoPitch:-4,leftArmLift:88,rightArmLift:88,leftArmOut:14,rightArmOut:14,leftElbowFlex:12,rightElbowFlex:12},poseB:{...f,torsoPitch:-8,leftArmLift:82,rightArmLift:82,leftArmOut:78,rightArmOut:78,leftArmRot:-55,rightArmRot:-55,leftElbowFlex:108,rightElbowFlex:108}},matchedNotes:n,confidence:"high"}}if(be(t,["pallof","lenador","woodchop"])){const f=be(t,["lenador","woodchop","giro"]);n.push("Core anti-rotación en polea media");const x=Fe("standing");return{spec:{title:e,posture:"standing",prop:"cable_mid",camera:"three_quarter",frameDelayMs:82,isometricPulse:!1,autoGround:!0,poseA:{...x,leftKneeFlex:18,rightKneeFlex:18,leftHipOut:16,rightHipOut:16,torsoTwist:f?-36:0,leftArmLift:68,rightArmLift:68,leftArmRot:35,rightArmRot:35,leftElbowFlex:f?25:105,rightElbowFlex:f?25:105},poseB:{...x,leftKneeFlex:18,rightKneeFlex:18,leftHipOut:16,rightHipOut:16,torsoTwist:f?38:0,leftArmLift:86,rightArmLift:86,leftArmRot:22,rightArmRot:22,leftElbowFlex:10,rightElbowFlex:10}},matchedNotes:n,confidence:"high"}}if(l==="ab_wheel"||be(t,["rueda abdominal","ab wheel","rollout"])){n.push("De rodillas","Extensión con rueda abdominal");const f=Fe("kneeling");return{spec:{title:e,posture:"kneeling",prop:"ab_wheel",camera:"low_side",frameDelayMs:88,isometricPulse:!1,autoGround:!0,poseA:{...f,pelvisOffsetZ:-.15,pelvisPitch:25,torsoPitch:32,leftHipFlex:52,rightHipFlex:52,leftKneeFlex:105,rightKneeFlex:105,leftArmLift:65,rightArmLift:65,leftArmRot:18,rightArmRot:18,leftElbowFlex:12,rightElbowFlex:12},poseB:{...f,pelvisOffsetZ:.24,pelvisOffsetY:-.18,pelvisPitch:56,torsoPitch:22,headPitch:-20,leftHipFlex:12,rightHipFlex:12,leftKneeFlex:98,rightKneeFlex:98,leftArmLift:148,rightArmLift:148,leftArmRot:18,rightArmRot:18,leftElbowFlex:8,rightElbowFlex:8}},matchedNotes:n,confidence:"high"}}if(be(t,["remo"])&&be(t,["banco","bench"])){n.push("Apoyo en banco","Remo unilateral con mancuerna");const f=Fe("standing");return{spec:{title:e,posture:"standing",prop:"dumbbells",camera:"side",frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:{...f,pelvisOffsetY:-.08,torsoPitch:56,headPitch:-25,leftHipFlex:55,rightHipFlex:38,leftKneeFlex:45,rightKneeFlex:22,leftArmLift:62,leftElbowFlex:12,rightArmLift:58,rightElbowFlex:10},poseB:{...f,pelvisOffsetY:-.08,torsoPitch:56,torsoTwist:-14,headPitch:-25,leftHipFlex:55,rightHipFlex:38,leftKneeFlex:45,rightKneeFlex:22,leftArmLift:62,leftElbowFlex:12,rightArmLift:-18,rightElbowFlex:102}},matchedNotes:n,confidence:"high"}}if(be(t,["bicho muerto","dead bug","deadbug"]))return n.push("Boca arriba en colchoneta","Movimiento cruzado brazo/pierna"),{spec:{title:e,posture:"supine",prop:l==="none"?"mat":l,camera:"low_side",frameDelayMs:90,isometricPulse:s,autoGround:!0,poseA:s?{...Fe("supine"),leftArmLift:90,rightArmLift:90,leftHipFlex:90,rightHipFlex:90,leftKneeFlex:90,rightKneeFlex:90}:{...Fe("supine"),leftArmLift:165,rightArmLift:90,leftHipFlex:90,rightHipFlex:12,leftKneeFlex:90,rightKneeFlex:10},poseB:s?{...Fe("supine"),pelvisOffsetY:.02,leftArmLift:94,rightArmLift:94,leftHipFlex:86,rightHipFlex:86,leftKneeFlex:90,rightKneeFlex:90}:{...Fe("supine"),leftArmLift:90,rightArmLift:165,leftHipFlex:12,rightHipFlex:90,leftKneeFlex:10,rightKneeFlex:90}},matchedNotes:n,confidence:"high"};if(be(t,["toque de talon","tocar talon","talones","heel touch","penguin"]))return n.push("Boca arriba","Rodillas flexionadas y balanceo lateral"),{spec:{title:e,posture:"supine",prop:"mat",camera:"three_quarter",frameDelayMs:75,isometricPulse:!1,autoGround:!0,poseA:{...Fe("supine"),torsoPitch:24,torsoTwist:-18,torsoRoll:-16,headPitch:22,leftArmLift:25,rightArmLift:15,leftArmOut:22,rightArmOut:10,leftHipFlex:58,rightHipFlex:58,leftKneeFlex:112,rightKneeFlex:112},poseB:{...Fe("supine"),torsoPitch:24,torsoTwist:18,torsoRoll:16,headPitch:22,leftArmLift:15,rightArmLift:25,leftArmOut:10,rightArmOut:22,leftHipFlex:58,rightHipFlex:58,leftKneeFlex:112,rightKneeFlex:112}},matchedNotes:n,confidence:"high"};if(be(t,["puente","glute bridge","hip thrust","elevacion de cadera"])){const f=be(t,["hip thrust","banco","bench"]);return n.push(f?"Espalda apoyada en banco":"Boca arriba en colchoneta",a?"A una pierna":"Extensión completa de cadera"),{spec:{title:e,posture:"supine",prop:f?"bench":"mat",camera:"low_side",frameDelayMs:85,isometricPulse:s,autoGround:!f,poseA:{...Fe("supine"),pelvisOffsetY:f?.08:0,pelvisPitch:f?18:0,torsoPitch:f?24:0,leftHipFlex:62,rightHipFlex:a?82:62,leftKneeFlex:112,rightKneeFlex:a?12:112,leftArmLift:0,rightArmLift:0,leftArmOut:f?55:14,rightArmOut:f?55:14},poseB:{...Fe("supine"),pelvisOffsetY:f?.3:.22,pelvisPitch:0,torsoPitch:f?8:22,headPitch:18,leftHipFlex:2,rightHipFlex:a?55:2,leftKneeFlex:92,rightKneeFlex:a?10:92,leftArmLift:-12,rightArmLift:-12,leftArmOut:f?55:14,rightArmOut:f?55:14}},matchedNotes:n,confidence:"high"}}if(be(t,["cuello","neck","cervical"]))return n.push("Activación cervical",s?"Isométrico":"Movilidad de cuello"),{spec:{title:e,posture:"standing",prop:"none",camera:"three_quarter",frameDelayMs:95,isometricPulse:!0,autoGround:!0,poseA:{...Fe("standing"),headPitch:s?-6:-22,leftArmLift:65,rightArmLift:12,leftElbowFlex:115,rightElbowFlex:18},poseB:{...Fe("standing"),headPitch:s?6:22,leftArmLift:65,rightArmLift:12,leftElbowFlex:115,rightElbowFlex:18}},matchedNotes:n,confidence:"high"};if(be(t,["bird dog","birddog","perro de caza","perro pajaro"]))return n.push("Cuatro apoyos","Extensión cruzada"),{spec:{title:e,posture:"quadruped",prop:"mat",camera:"low_side",frameDelayMs:90,isometricPulse:!1,autoGround:!0,poseA:{...Fe("quadruped"),leftArmLift:170,rightArmLift:88,leftHipFlex:88,rightHipFlex:-8,leftKneeFlex:90,rightKneeFlex:8},poseB:{...Fe("quadruped"),leftArmLift:88,rightArmLift:170,leftHipFlex:-8,rightHipFlex:88,leftKneeFlex:8,rightKneeFlex:90}},matchedNotes:n,confidence:"high"};if(be(t,["patada de gluteo","donkey kick","glute kick","hidrante","cuatro apoyos","cuadrupedia"])){n.push("Cuatro apoyos en colchoneta");const f=be(t,["hidrante","lateral","abduccion"]);return{spec:{title:e,posture:"quadruped",prop:"mat",camera:"low_side",frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:Fe("quadruped"),poseB:{...Fe("quadruped"),leftHipFlex:f?85:-25,leftHipOut:f?55:0,leftKneeFlex:85}},matchedNotes:n,confidence:"high"}}if(be(t,["escalador","mountain climber","climber"]))return n.push("Plancha dinámica","Rodillas alternadas al pecho"),{spec:{title:e,posture:"plank",prop:"mat",camera:"low_side",frameDelayMs:70,isometricPulse:!1,autoGround:!0,poseA:{...Fe("plank"),leftHipFlex:75,leftKneeFlex:95,rightHipFlex:0,rightKneeFlex:5},poseB:{...Fe("plank"),leftHipFlex:0,leftKneeFlex:5,rightHipFlex:75,rightKneeFlex:95}},matchedNotes:n,confidence:"high"};if(be(t,["burpee"]))return n.push("HIIT Completo","Sentadilla profunda a salto vertical"),{spec:{title:e,posture:"standing",prop:"mat",camera:"three_quarter",frameDelayMs:75,isometricPulse:!1,autoGround:!1,poseA:{...Fe("standing"),pelvisOffsetY:-.42,torsoPitch:45,leftHipFlex:105,rightHipFlex:105,leftKneeFlex:115,rightKneeFlex:115,leftArmLift:75,rightArmLift:75},poseB:{...Fe("standing"),pelvisOffsetY:.18,torsoPitch:-5,leftArmLift:170,rightArmLift:170,leftArmOut:18,rightArmOut:18}},matchedNotes:n,confidence:"high"};if(be(t,["bicicleta","bicycle"]))return n.push("Core","Bicicleta abdominal alternada"),{spec:{title:e,posture:"supine",prop:"mat",camera:"low_side",frameDelayMs:75,isometricPulse:!1,autoGround:!0,poseA:{...Fe("supine"),torsoPitch:28,torsoTwist:-28,headPitch:20,leftArmLift:85,rightArmLift:85,leftElbowFlex:115,rightElbowFlex:115,leftHipFlex:88,leftKneeFlex:95,rightHipFlex:20,rightKneeFlex:10},poseB:{...Fe("supine"),torsoPitch:28,torsoTwist:28,headPitch:20,leftArmLift:85,rightArmLift:85,leftElbowFlex:115,rightElbowFlex:115,leftHipFlex:20,leftKneeFlex:10,rightHipFlex:88,rightKneeFlex:95}},matchedNotes:n,confidence:"high"};if(be(t,["patadas tijera","flutter kick","elev. piernas","elevacion de piernas","leg raise"])){if(be(t,["colgado","barra","hanging"]))return n.push("Colgado en barra","Elevación de piernas"),{spec:{title:e,posture:"hanging",prop:"pullup_bar",camera:"three_quarter",frameDelayMs:82,isometricPulse:!1,autoGround:!1,poseA:Fe("hanging"),poseB:{...Fe("hanging"),pelvisPitch:-15,leftHipFlex:92,rightHipFlex:92,leftKneeFlex:12,rightKneeFlex:12}},matchedNotes:n,confidence:"high"};const f=be(t,["tijera","flutter","altern"]);return n.push("Core inferior",f?"Patadas tijera alternadas":"Elevación de piernas"),{spec:{title:e,posture:"supine",prop:"mat",camera:"low_side",frameDelayMs:f?70:85,isometricPulse:!1,autoGround:!0,poseA:{...Fe("supine"),leftHipFlex:f?55:15,rightHipFlex:15,leftKneeFlex:6,rightKneeFlex:6},poseB:{...Fe("supine"),leftHipFlex:f?15:82,rightHipFlex:f?55:82,leftKneeFlex:6,rightKneeFlex:6}},matchedNotes:n,confidence:"high"}}if(be(t,["gato","vaca","cat cow","cat-cow"]))return n.push("Movilidad espinal en cuatro apoyos"),{spec:{title:e,posture:"quadruped",prop:"mat",camera:"low_side",frameDelayMs:90,isometricPulse:!1,autoGround:!0,poseA:{...Fe("quadruped"),torsoPitch:18,headPitch:25,pelvisOffsetY:.04},poseB:{...Fe("quadruped"),torsoPitch:-16,headPitch:-28,pelvisOffsetY:-.04}},matchedNotes:n,confidence:"high"};if(be(t,["superman","espinal","hiperextension"])&&!be(t,["plancha","plank"]))return n.push("Boca abajo","Extensión lumbar Superman"),{spec:{title:e,posture:"prone",prop:"mat",camera:"low_side",frameDelayMs:85,isometricPulse:!1,autoGround:!1,poseA:Fe("prone"),poseB:{...Fe("prone"),torsoPitch:-24,headPitch:-32,leftArmLift:178,rightArmLift:178,leftHipFlex:-24,rightHipFlex:-24}},matchedNotes:n,confidence:"high"};if(be(t,["press banca","bench press","press de pecho","aperturas en banco"])){const f=be(t,["apertura","fly"]);return n.push("Tumbado sobre banco",f?"Aperturas con mancuernas":"Press de pecho con barra"),{spec:{title:e,posture:"supine",prop:f?"dumbbells":"bench",camera:"three_quarter",frameDelayMs:80,isometricPulse:!1,autoGround:!1,poseA:{...Fe("supine"),pelvisOffsetY:.28,leftArmLift:f?78:48,rightArmLift:f?78:48,leftArmOut:f?78:55,rightArmOut:f?78:55,leftElbowFlex:f?22:105,rightElbowFlex:f?22:105,leftHipFlex:25,rightHipFlex:25,leftHipOut:16,rightHipOut:16,leftKneeFlex:95,rightKneeFlex:95},poseB:{...Fe("supine"),pelvisOffsetY:.28,leftArmLift:92,rightArmLift:92,leftArmOut:10,rightArmOut:10,leftElbowFlex:8,rightElbowFlex:8,leftHipFlex:25,rightHipFlex:25,leftHipOut:16,rightHipOut:16,leftKneeFlex:95,rightKneeFlex:95}},matchedNotes:n,confidence:"high"}}if(be(t,["sombra boxeo","saco boxeo","shadow boxing","heavy bag","uppercut","gancho","jab","boxeo"]))return n.push("Combate / Boxeo","Combinación de guardia y golpeo"),{spec:{title:e,posture:"standing",prop:"gloves",camera:"three_quarter",frameDelayMs:70,isometricPulse:!1,autoGround:!0,poseA:{...Fe("standing"),torsoPitch:8,torsoTwist:-22,leftArmLift:92,leftElbowFlex:12,rightArmLift:65,rightElbowFlex:112,leftHipFlex:18,rightHipFlex:-12,leftKneeFlex:18,rightKneeFlex:18},poseB:{...Fe("standing"),torsoPitch:10,torsoTwist:26,leftArmLift:65,leftElbowFlex:112,rightArmLift:95,rightElbowFlex:14,leftHipFlex:-12,rightHipFlex:18,leftKneeFlex:18,rightKneeFlex:18}},matchedNotes:n,confidence:"high"};if(be(t,["swing","balanceo"]))return n.push("Potencia de cadera","Kettlebell Swing"),{spec:{title:e,posture:"standing",prop:"kettlebell",camera:"side",frameDelayMs:75,isometricPulse:!1,autoGround:!0,poseA:{...Fe("standing"),pelvisOffsetY:-.18,torsoPitch:48,leftHipFlex:65,rightHipFlex:65,leftKneeFlex:38,rightKneeFlex:38,leftArmLift:20,rightArmLift:20,leftHipOut:16,rightHipOut:16},poseB:{...Fe("standing"),pelvisOffsetY:0,torsoPitch:-4,leftArmLift:92,rightArmLift:92,leftHipOut:16,rightHipOut:16}},matchedNotes:n,confidence:"high"};if(be(t,["patada tricep","kickback","fondos tricep","tricep dip","fondos"])){const f=be(t,["fondo","dip"]);return n.push("Fuerza de tríceps",f?"Fondos en banco/cajón":"Extensión de codo inclinado"),{spec:{title:e,posture:"standing",prop:f?"box":"dumbbells",camera:"side",frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:f?{...Fe("standing"),pelvisOffsetY:-.22,leftArmLift:-35,rightArmLift:-35,leftElbowFlex:15,rightElbowFlex:15,leftHipFlex:65,rightHipFlex:65,leftKneeFlex:75,rightKneeFlex:75}:{...Fe("standing"),torsoPitch:45,leftHipFlex:45,rightHipFlex:45,leftKneeFlex:25,rightKneeFlex:25,leftArmLift:-25,rightArmLift:-25,leftElbowFlex:110,rightElbowFlex:110},poseB:f?{...Fe("standing"),pelvisOffsetY:-.38,leftArmLift:-45,rightArmLift:-45,leftElbowFlex:95,rightElbowFlex:95,leftHipFlex:78,rightHipFlex:78,leftKneeFlex:92,rightKneeFlex:92}:{...Fe("standing"),torsoPitch:45,leftHipFlex:45,rightHipFlex:45,leftKneeFlex:25,rightKneeFlex:25,leftArmLift:-38,rightArmLift:-38,leftElbowFlex:6,rightElbowFlex:6}},matchedNotes:n,confidence:"high"}}if(be(t,["dominada","pullup","pull-up","chin-up"]))return n.push("Barra de dominadas","Tracción vertical completa"),{spec:{title:e,posture:"hanging",prop:"pullup_bar",camera:"front",frameDelayMs:85,isometricPulse:!1,autoGround:!1,poseA:{...Fe("hanging"),pelvisOffsetY:-.04,leftArmLift:172,rightArmLift:172,leftArmOut:24,rightArmOut:24,leftElbowFlex:10,rightElbowFlex:10,leftKneeFlex:32,rightKneeFlex:32},poseB:{...Fe("hanging"),pelvisOffsetY:.28,torsoPitch:-8,leftArmLift:122,rightArmLift:122,leftArmOut:56,rightArmOut:56,leftElbowFlex:122,rightElbowFlex:122,leftKneeFlex:42,rightKneeFlex:42}},matchedNotes:n,confidence:"high"};if(be(t,["plancha","plank"]))return be(t,["superman"])?(n.push("Plancha","Extensión alternada brazo/pierna"),{spec:{title:e,posture:"plank",prop:"mat",camera:"low_side",frameDelayMs:90,isometricPulse:!1,autoGround:!0,poseA:{...Fe("plank"),leftArmLift:172,rightHipFlex:-16},poseB:{...Fe("plank"),rightArmLift:172,leftHipFlex:-16}},matchedNotes:n,confidence:"high"}):be(t,["toque de hombro","shoulder tap","hombros"])?(n.push("Plancha","Toques de hombro alternados"),{spec:{title:e,posture:"plank",prop:"mat",camera:"three_quarter",frameDelayMs:75,isometricPulse:!1,autoGround:!0,poseA:{...Fe("plank"),leftArmLift:105,leftArmOut:-20,leftArmRot:35,leftElbowFlex:120},poseB:{...Fe("plank"),rightArmLift:105,rightArmOut:-20,rightArmRot:35,rightElbowFlex:120}},matchedNotes:n,confidence:"high"}):(n.push("Plancha abdominal en antebrazos"),{spec:{title:e,posture:"plank",prop:"mat",camera:"low_side",frameDelayMs:95,isometricPulse:!0,autoGround:!0,poseA:{...Fe("plank"),leftArmLift:90,rightArmLift:90,leftArmRot:20,rightArmRot:20,leftElbowFlex:88,rightElbowFlex:88,pelvisOffsetY:-.18},poseB:{...Fe("plank"),leftArmLift:90,rightArmLift:90,leftArmRot:20,rightArmRot:20,leftElbowFlex:88,rightElbowFlex:88,pelvisOffsetY:-.15,torsoPitch:3}},matchedNotes:n,confidence:"high"});if(be(t,["giro ruso","russian twist"])){n.push("Sentado en V","Rotación oblicua de tronco");const f=Fe("seated_row");return{spec:{title:e,posture:"seated_row",prop:l==="none"?"kettlebell":l,camera:"three_quarter",frameDelayMs:78,isometricPulse:!1,autoGround:!0,poseA:{...f,torsoPitch:-24,torsoTwist:-44,leftHipFlex:105,rightHipFlex:105,leftKneeFlex:68,rightKneeFlex:68,leftArmLift:58,rightArmLift:58,leftArmRot:32,rightArmRot:32,leftElbowFlex:75,rightElbowFlex:75},poseB:{...f,torsoPitch:-24,torsoTwist:44,leftHipFlex:105,rightHipFlex:105,leftKneeFlex:68,rightKneeFlex:68,leftArmLift:58,rightArmLift:58,leftArmRot:32,rightArmRot:32,leftElbowFlex:75,rightElbowFlex:75}},matchedNotes:n,confidence:"high"}}let u="standing";be(t,["boca arriba","tumbado","acostado","abdominal","crunch","hollow","v-up","sit up"])?(u="supine",n.push("Postura boca arriba")):be(t,["boca abajo","superman","lumbar","espinal"])?(u="prone",n.push("Postura boca abajo")):be(t,["rodillas","arrodillado","kneeling"])?(u="kneeling",n.push("Postura de rodillas")):be(t,["sentado","seated"])&&(u=l==="cable_low"?"seated_row":"seated_bench",n.push("Postura sentada")),l==="none"&&u!=="standing"&&(l=fo(u));const o=Fe(u),c=Fe(u);let d=po(u),h=!1;if(be(t,["sentadilla","squat","silla"]))if(h=!0,be(t,["bulgara","bulgarian"]))l="bench",d="side",n.push("Sentadilla búlgara con pie trasero elevado"),o.leftHipFlex=12,o.rightHipFlex=-28,o.rightKneeFlex=62,c.pelvisOffsetY=-.28,c.torsoPitch=14,c.leftHipFlex=82,c.leftKneeFlex=92,c.rightHipFlex=-22,c.rightKneeFlex=98,c.leftArmLift=58,c.rightArmLift=58;else{n.push("Flexión de piernas (sentadilla)");const x=be(t,["sumo","abierta"]);o.leftHipOut=x?28:8,o.rightHipOut=x?28:8,c.pelvisOffsetY=-.34,c.torsoPitch=18,c.leftHipFlex=82,c.rightHipFlex=a?25:82,c.leftHipOut=x?34:10,c.rightHipOut=x?34:10,c.leftKneeFlex=96,c.rightKneeFlex=a?10:96,c.leftArmLift=65,c.rightArmLift=65,(l==="dumbbells"||l==="kettlebell")&&(o.leftArmLift=45,o.rightArmLift=45,o.leftElbowFlex=95,o.rightElbowFlex=95,c.leftArmLift=55,c.rightArmLift=55,c.leftElbowFlex=95,c.rightElbowFlex=95)}else be(t,["zancada","estocada","lunge"])?(h=!0,n.push("Zancada"),d="side",c.pelvisOffsetY=-.26,c.leftHipFlex=78,c.leftKneeFlex=85,c.rightHipFlex=-22,c.rightKneeFlex=88,c.leftArmLift=45,c.rightArmLift=45):be(t,["flexion","pushup","push-up","lagartija"])?(h=!0,u="plank",l="mat",d="low_side",n.push("Flexiones en suelo"),Object.assign(o,Fe("plank")),Object.assign(c,Fe("plank"),{pelvisOffsetY:-.2,leftArmLift:58,rightArmLift:58,leftArmOut:28,rightArmOut:28,leftElbowFlex:105,rightElbowFlex:105})):be(t,["remo","row"])?(h=!0,l==="none"&&(l="dumbbells"),d="three_quarter",n.push(l==="cable_mid"?"Remo en polea media / banda":"Remo inclinado"),l==="cable_mid"?(o.leftArmLift=82,o.rightArmLift=82,o.leftArmRot=20,o.rightArmRot=20,o.leftElbowFlex=10,o.rightElbowFlex=10,Object.assign(c,o),c.leftArmLift=-12,c.rightArmLift=a?82:-12,c.leftElbowFlex=102,c.rightElbowFlex=a?10:102):(o.pelvisOffsetY=-.06,o.torsoPitch=38,o.headPitch=-25,o.leftHipFlex=42,o.rightHipFlex=42,o.leftKneeFlex=24,o.rightKneeFlex=24,o.leftArmLift=45,o.rightArmLift=45,Object.assign(c,o),c.leftArmLift=-10,c.leftElbowFlex=92,a?(o.rightArmLift=-10,o.rightElbowFlex=92,c.rightArmLift=45,c.rightElbowFlex=10):(c.rightArmLift=-10,c.rightElbowFlex=92))):be(t,["curl","bicep"])?(h=!0,l==="none"&&(l="dumbbells"),n.push(l==="cable_low"?"Curl de bíceps en polea baja":"Flexión de bíceps"),o.leftArmLift=l==="cable_low"?22:8,o.rightArmLift=l==="cable_low"?22:8,o.leftArmRot=l==="cable_low"?18:0,o.rightArmRot=l==="cable_low"?18:0,o.leftElbowFlex=12,o.rightElbowFlex=a?128:12,Object.assign(c,o),c.leftElbowFlex=128,c.rightElbowFlex=a?12:128):be(t,["press","hombro","militar","empuje arriba"])?(h=!0,(l==="none"||l==="bench")&&(l="dumbbells"),n.push("Empuje vertical sobre cabeza"),o.leftArmLift=42,o.rightArmLift=42,o.leftArmOut=30,o.rightArmOut=30,o.leftElbowFlex=105,o.rightElbowFlex=105,c.leftArmLift=172,c.rightArmLift=a?42:172,c.leftArmOut=10,c.rightArmOut=a?30:10,c.leftElbowFlex=8,c.rightElbowFlex=a?105:8):be(t,["lateral","vuelo","pajaro","abduccion brazo"])?(h=!0,l==="none"&&(l="dumbbells"),d="front",n.push("Elevación lateral"),o.leftArmOut=10,o.rightArmOut=10,c.leftArmOut=88,c.rightArmOut=88,c.leftElbowFlex=16,c.rightElbowFlex=16):be(t,["peso muerto","deadlift","buenos dias","good morning","bisagra"])?(h=!0,d="side",n.push("Bisagra de cadera"),c.pelvisOffsetY=-.06,c.torsoPitch=58,c.headPitch=-28,c.leftHipFlex=58,c.rightHipFlex=58,c.leftKneeFlex=20,c.rightKneeFlex=20,c.leftArmLift=58,c.rightArmLift=58):be(t,["patada","kick","rodillazo","rodilla"])?(h=!0,d="three_quarter",n.push("Patada / elevación de pierna"),o.leftArmLift=55,o.rightArmLift=55,o.leftElbowFlex=95,o.rightElbowFlex=95,Object.assign(c,o),c.leftHipFlex=95,c.leftKneeFlex=be(t,["rodilla","knee"])?95:10):be(t,["salto","jump","tijera","jack","skipping"])?(h=!0,d="front",n.push("Salto dinámico"),c.pelvisOffsetY=.14,c.leftArmOut=145,c.rightArmOut=145,c.leftHipOut=26,c.rightHipOut=26):be(t,["giro","rotacion","twist","oblicuo"])?(h=!0,n.push("Rotación de tronco"),o.torsoTwist=-38,o.leftArmLift=65,o.rightArmLift=65,o.leftArmRot=24,o.rightArmRot=24,o.leftElbowFlex=45,o.rightElbowFlex=45,Object.assign(c,o),c.torsoTwist=38):be(t,["abdominal","crunch","encogimiento","sit up"])?(h=!0,u="supine",l="mat",d="low_side",n.push("Flexión abdominal"),Object.assign(o,Fe("supine"),{leftHipFlex:58,rightHipFlex:58,leftKneeFlex:112,rightKneeFlex:112,leftArmLift:90,rightArmLift:90,leftElbowFlex:110,rightElbowFlex:110}),Object.assign(c,o,{torsoPitch:36,headPitch:25})):be(t,["elevacion","elevar","subir","levantar"])&&(h=!0,n.push("Elevación controlada"),be(t,["pierna","leg","rodilla"])?(c.leftHipFlex=78,c.rightHipFlex=a?0:78):(c.leftArmLift=155,c.rightArmLift=a?10:155));return s&&h&&(n.push("Variante isométrica"),Object.assign(o,c),c.pelvisOffsetY=Math.min(.35,c.pelvisOffsetY+.02),c.torsoPitch=Math.min(90,c.torsoPitch+2)),{spec:{title:e,posture:u,prop:l,camera:d,frameDelayMs:s?95:80,isometricPulse:s,autoGround:u!=="prone"&&l!=="bench",poseA:o,poseB:c},matchedNotes:n.length>0?n:["Postura base sugerida (ajusta Pose A y Pose B a tu gusto)"],confidence:h?"high":n.length>0?"medium":"low"}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mo="187",ru=0,Jo=1,au=2,Yr=1,pc=2,nr=3,Si=0,Qt=1,Tn=2,zi=0,rr=1,Qo=2,el=3,tl=4,su=5,Bi=100,ou=101,lu=102,cu=103,du=104,uu=200,hu=201,fu=202,pu=203,mc=204,gc=205,mu=206,gu=207,xu=208,bu=209,vu=210,_u=211,Su=212,yu=213,Mu=214,vs=0,_s=1,Ss=2,sr=3,ys=4,Ms=5,ws=6,As=7,xc=0,wu=1,Au=2,Wn=0,bc=1,vc=2,_c=3,go=4,Sc=5,yc=6,Mc=7,wc=300,Hi=301,or=302,La=303,Ua=304,Es=1e3,Hn=1001,Ts=1002,kt=1003,Eu=1004,_r=1005,Jt=1006,Oa=1007,ii=1008,sn=1009,Ac=1010,Ec=1011,lr=1012,xo=1013,Dn=1014,Pn=1015,Fn=1016,bo=1017,vo=1018,Wi=1020,Tc=35902,Rc=35899,Cc=1021,Pc=1022,Nn=1023,oi=1026,ri=1027,Nc=1028,_o=1029,yi=1030,So=1031,yo=1033,$r=33776,Zr=33777,Jr=33778,Qr=33779,Rs=35840,Cs=35841,Ps=35842,Ns=35843,Is=36196,Ds=37492,Fs=37496,Ls=37488,Us=37489,ua=37490,Os=37491,Bs=37808,ks=37809,zs=37810,Gs=37811,Hs=37812,Ws=37813,Vs=37814,js=37815,qs=37816,Xs=37817,Ks=37818,Ys=37819,$s=37820,Zs=37821,Js=36492,Qs=36494,eo=36495,to=36283,no=36284,ha=36285,io=36286,Tu=3200,ro=0,Ru=1,ni="",dn="srgb",fa="srgb-linear",pa="linear",ut="srgb",Ba=7680,Cu=519,Pu=512,Nu=513,Iu=514,Ic=515,Du=516,Fu=517,Dc=518,Fc=519,Lu=35044,nl="300 es",bn=2e3,cr=2001;function Uu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ou(){const i=ma("canvas");return i.style.display="block",i}const il={};function rl(...i){const e="THREE."+i.shift();console.log(e,...i)}function Lc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=Lc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=Lc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ea(...i){const e=i.join(" ");e in il||(il[e]=!0,Xe(...i))}function Bu(i,e,t){return new Promise(function(n,r){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const ku={[vs]:vs,[Ss]:ws,[ys]:ys,[sr]:Ms,[_s]:_s,[ws]:Ss,[As]:As,[Ms]:sr};class wi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}}const Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ka=Math.PI/180,ao=180/Math.PI;function pr(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function zu(i,e){return(i%e+e)%e}function za(i,e,t){return(1-t)*i+t*e}function Gu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Mo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hu(i,e){if(e.constructor===Float32Array)return i;const t=Mo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Wu(i,e){if(e.constructor===Float32Array)return i;const t=Mo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Fo=class Fo{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Fo.prototype.isVector2=!0;let We=Fo;class Ai{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,l){let u=n[r+0],o=n[r+1],c=n[r+2],d=n[r+3],h=a[s+0],f=a[s+1],x=a[s+2],b=a[s+3];if(d!==b||u!==h||o!==f||c!==x){let p=u*h+o*f+c*x+d*b;p<0&&(h=-h,f=-f,x=-x,b=-b,p=-p);let g=1-l;if(p<.9995){const S=Math.acos(p),w=Math.sin(S);g=Math.sin(g*S)/w,l=Math.sin(l*S)/w,u=u*g+h*l,o=o*g+f*l,c=c*g+x*l,d=d*g+b*l}else{u=u*g+h*l,o=o*g+f*l,c=c*g+x*l,d=d*g+b*l;const S=1/Math.sqrt(u*u+o*o+c*c+d*d);u*=S,o*=S,c*=S,d*=S}}e[t]=u,e[t+1]=o,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,a,s){const l=n[r],u=n[r+1],o=n[r+2],c=n[r+3],d=a[s],h=a[s+1],f=a[s+2],x=a[s+3];return e[t]=l*x+c*d+u*f-o*h,e[t+1]=u*x+c*h+o*d-l*f,e[t+2]=o*x+c*f+l*h-u*d,e[t+3]=c*x-l*d-u*h-o*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,a=e._z,s=e._order,l=Math.cos,u=Math.sin,o=l(n/2),c=l(r/2),d=l(a/2),h=u(n/2),f=u(r/2),x=u(a/2);switch(s){case"XYZ":this._x=h*c*d+o*f*x,this._y=o*f*d-h*c*x,this._z=o*c*x+h*f*d,this._w=o*c*d-h*f*x;break;case"YXZ":this._x=h*c*d+o*f*x,this._y=o*f*d-h*c*x,this._z=o*c*x-h*f*d,this._w=o*c*d+h*f*x;break;case"ZXY":this._x=h*c*d-o*f*x,this._y=o*f*d+h*c*x,this._z=o*c*x+h*f*d,this._w=o*c*d-h*f*x;break;case"ZYX":this._x=h*c*d-o*f*x,this._y=o*f*d+h*c*x,this._z=o*c*x-h*f*d,this._w=o*c*d+h*f*x;break;case"YZX":this._x=h*c*d+o*f*x,this._y=o*f*d+h*c*x,this._z=o*c*x-h*f*d,this._w=o*c*d-h*f*x;break;case"XZY":this._x=h*c*d-o*f*x,this._y=o*f*d-h*c*x,this._z=o*c*x+h*f*d,this._w=o*c*d+h*f*x;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],l=t[5],u=t[9],o=t[2],c=t[6],d=t[10],h=n+l+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(c-u)*f,this._y=(a-o)*f,this._z=(s-r)*f}else if(n>l&&n>d){const f=2*Math.sqrt(1+n-l-d);this._w=(c-u)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(a+o)/f}else if(l>d){const f=2*Math.sqrt(1+l-n-d);this._w=(a-o)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(u+c)/f}else{const f=2*Math.sqrt(1+d-n-l);this._w=(s-r)/f,this._x=(a+o)/f,this._y=(u+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,a=e._z,s=e._w,l=t._x,u=t._y,o=t._z,c=t._w;return this._x=n*c+s*l+r*o-a*u,this._y=r*c+s*u+a*l-n*o,this._z=a*c+s*o+n*u-r*l,this._w=s*c-n*l-r*u-a*o,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,l=this.dot(e);l<0&&(n=-n,r=-r,a=-a,s=-s,l=-l);let u=1-t;if(l<.9995){const o=Math.acos(l),c=Math.sin(o);u=Math.sin(u*o)/c,t=Math.sin(t*o)/c,this._x=this._x*u+n*t,this._y=this._y*u+r*t,this._z=this._z*u+a*t,this._w=this._w*u+s*t,this._onChangeCallback()}else this._x=this._x*u+n*t,this._y=this._y*u+r*t,this._z=this._z*u+a*t,this._w=this._w*u+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Lo=class Lo{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(al.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(al.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,l=e.z,u=e.w,o=2*(s*r-l*n),c=2*(l*t-a*r),d=2*(a*n-s*t);return this.x=t+u*o+s*d-l*c,this.y=n+u*c+l*o-a*d,this.z=r+u*d+a*c-s*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,a=e.z,s=t.x,l=t.y,u=t.z;return this.x=r*u-a*l,this.y=a*s-n*u,this.z=n*l-r*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ga.copy(this).projectOnVector(e),this.sub(Ga)}reflect(e){return this.sub(Ga.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lo.prototype.isVector3=!0;let X=Lo;const Ga=new X,al=new Ai,Uo=class Uo{constructor(e,t,n,r,a,s,l,u,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,l,u,o)}set(e,t,n,r,a,s,l,u,o){const c=this.elements;return c[0]=e,c[1]=r,c[2]=l,c[3]=t,c[4]=a,c[5]=u,c[6]=n,c[7]=s,c[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,s=n[0],l=n[3],u=n[6],o=n[1],c=n[4],d=n[7],h=n[2],f=n[5],x=n[8],b=r[0],p=r[3],g=r[6],S=r[1],w=r[4],M=r[7],A=r[2],R=r[5],_=r[8];return a[0]=s*b+l*S+u*A,a[3]=s*p+l*w+u*R,a[6]=s*g+l*M+u*_,a[1]=o*b+c*S+d*A,a[4]=o*p+c*w+d*R,a[7]=o*g+c*M+d*_,a[2]=h*b+f*S+x*A,a[5]=h*p+f*w+x*R,a[8]=h*g+f*M+x*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],l=e[5],u=e[6],o=e[7],c=e[8];return t*s*c-t*l*o-n*a*c+n*l*u+r*a*o-r*s*u}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],l=e[5],u=e[6],o=e[7],c=e[8],d=c*s-l*o,h=l*u-c*a,f=o*a-s*u,x=t*d+n*h+r*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/x;return e[0]=d*b,e[1]=(r*o-c*n)*b,e[2]=(l*n-r*s)*b,e[3]=h*b,e[4]=(c*t-r*u)*b,e[5]=(r*a-l*t)*b,e[6]=f*b,e[7]=(n*u-o*t)*b,e[8]=(s*t-n*a)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,l){const u=Math.cos(a),o=Math.sin(a);return this.set(n*u,n*o,-n*(u*s+o*l)+s+e,-r*o,r*u,-r*(-o*s+u*l)+l+t,0,0,1),this}scale(e,t){return ea("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ha.makeScale(e,t)),this}rotate(e){return ea("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ha.makeRotation(-e)),this}translate(e,t){return ea("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ha.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Uo.prototype.isMatrix3=!0;let Ke=Uo;const Ha=new Ke,sl=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ol=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vu(){const i={enabled:!0,workingColorSpace:fa,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===ut&&(r.r=Vn(r.r),r.g=Vn(r.g),r.b=Vn(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===ut&&(r.r=Gi(r.r),r.g=Gi(r.g),r.b=Gi(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ni?pa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fa]:{primaries:e,whitePoint:n,transfer:pa,toXYZ:sl,fromXYZ:ol,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:sl,fromXYZ:ol,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}const it=Vu();function Vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ei;class ju{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ei===void 0&&(Ei=ma("canvas")),Ei.width=e.width,Ei.height=e.height;const r=Ei.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ei}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ma("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Vn(a[s]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vn(t[n]/255)*255):t[n]=Vn(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let qu=0;class wo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=pr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,l=r.length;s<l;s++)r[s].isDataTexture?a.push(Wa(r[s].image)):a.push(Wa(r[s]))}else a=Wa(r);n.url=a}return t||(e.images[this.uuid]=n),n}}function Wa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ju.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}let Xu=0;const Va=new X;class Yt extends wi{constructor(e=Yt.DEFAULT_IMAGE,t=Yt.DEFAULT_MAPPING,n=Hn,r=Hn,a=Jt,s=ii,l=Nn,u=sn,o=Yt.DEFAULT_ANISOTROPY,c=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=pr(),this.name="",this.source=new wo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=u,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Va).x}get height(){return this.source.getSize(Va).y}get depth(){return this.source.getSize(Va).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Es:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case Ts:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Es:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case Ts:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=wc;Yt.DEFAULT_ANISOTROPY=1;const Oo=class Oo{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a;const u=e.elements,o=u[0],c=u[4],d=u[8],h=u[1],f=u[5],x=u[9],b=u[2],p=u[6],g=u[10];if(Math.abs(c-h)<.01&&Math.abs(d-b)<.01&&Math.abs(x-p)<.01){if(Math.abs(c+h)<.1&&Math.abs(d+b)<.1&&Math.abs(x+p)<.1&&Math.abs(o+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(o+1)/2,M=(f+1)/2,A=(g+1)/2,R=(c+h)/4,_=(d+b)/4,E=(x+p)/4;return w>M&&w>A?w<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(w),r=R/n,a=_/n):M>A?M<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(M),n=R/r,a=E/r):A<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(A),n=_/a,r=E/a),this.set(n,r,a,t),this}let S=Math.sqrt((p-x)*(p-x)+(d-b)*(d-b)+(h-c)*(h-c));return Math.abs(S)<.001&&(S=1),this.x=(p-x)/S,this.y=(d-b)/S,this.z=(h-c)/S,this.w=Math.acos((o+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Oo.prototype.isVector4=!0;let wt=Oo;class Ku extends wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=new Yt({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new wo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class In extends Ku{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Uc extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yu extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ma=class Ma{constructor(e,t,n,r,a,s,l,u,o,c,d,h,f,x,b,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,l,u,o,c,d,h,f,x,b,p)}set(e,t,n,r,a,s,l,u,o,c,d,h,f,x,b,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=a,g[5]=s,g[9]=l,g[13]=u,g[2]=o,g[6]=c,g[10]=d,g[14]=h,g[3]=f,g[7]=x,g[11]=b,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ma().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/Ti.setFromMatrixColumn(e,0).length(),a=1/Ti.setFromMatrixColumn(e,1).length(),s=1/Ti.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),l=Math.sin(n),u=Math.cos(r),o=Math.sin(r),c=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){const h=s*c,f=s*d,x=l*c,b=l*d;t[0]=u*c,t[4]=-u*d,t[8]=o,t[1]=f+x*o,t[5]=h-b*o,t[9]=-l*u,t[2]=b-h*o,t[6]=x+f*o,t[10]=s*u}else if(e.order==="YXZ"){const h=u*c,f=u*d,x=o*c,b=o*d;t[0]=h+b*l,t[4]=x*l-f,t[8]=s*o,t[1]=s*d,t[5]=s*c,t[9]=-l,t[2]=f*l-x,t[6]=b+h*l,t[10]=s*u}else if(e.order==="ZXY"){const h=u*c,f=u*d,x=o*c,b=o*d;t[0]=h-b*l,t[4]=-s*d,t[8]=x+f*l,t[1]=f+x*l,t[5]=s*c,t[9]=b-h*l,t[2]=-s*o,t[6]=l,t[10]=s*u}else if(e.order==="ZYX"){const h=s*c,f=s*d,x=l*c,b=l*d;t[0]=u*c,t[4]=x*o-f,t[8]=h*o+b,t[1]=u*d,t[5]=b*o+h,t[9]=f*o-x,t[2]=-o,t[6]=l*u,t[10]=s*u}else if(e.order==="YZX"){const h=s*u,f=s*o,x=l*u,b=l*o;t[0]=u*c,t[4]=b-h*d,t[8]=x*d+f,t[1]=d,t[5]=s*c,t[9]=-l*c,t[2]=-o*c,t[6]=f*d+x,t[10]=h-b*d}else if(e.order==="XZY"){const h=s*u,f=s*o,x=l*u,b=l*o;t[0]=u*c,t[4]=-d,t[8]=o*c,t[1]=h*d+b,t[5]=s*c,t[9]=f*d-x,t[2]=x*d-f,t[6]=l*c,t[10]=b*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($u,e,Zu)}lookAt(e,t,n){const r=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Kn.crossVectors(n,tn),Kn.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Kn.crossVectors(n,tn)),Kn.normalize(),Sr.crossVectors(tn,Kn),r[0]=Kn.x,r[4]=Sr.x,r[8]=tn.x,r[1]=Kn.y,r[5]=Sr.y,r[9]=tn.y,r[2]=Kn.z,r[6]=Sr.z,r[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,s=n[0],l=n[4],u=n[8],o=n[12],c=n[1],d=n[5],h=n[9],f=n[13],x=n[2],b=n[6],p=n[10],g=n[14],S=n[3],w=n[7],M=n[11],A=n[15],R=r[0],_=r[4],E=r[8],I=r[12],P=r[1],F=r[5],L=r[9],V=r[13],C=r[2],H=r[6],W=r[10],B=r[14],z=r[3],N=r[7],G=r[11],K=r[15];return a[0]=s*R+l*P+u*C+o*z,a[4]=s*_+l*F+u*H+o*N,a[8]=s*E+l*L+u*W+o*G,a[12]=s*I+l*V+u*B+o*K,a[1]=c*R+d*P+h*C+f*z,a[5]=c*_+d*F+h*H+f*N,a[9]=c*E+d*L+h*W+f*G,a[13]=c*I+d*V+h*B+f*K,a[2]=x*R+b*P+p*C+g*z,a[6]=x*_+b*F+p*H+g*N,a[10]=x*E+b*L+p*W+g*G,a[14]=x*I+b*V+p*B+g*K,a[3]=S*R+w*P+M*C+A*z,a[7]=S*_+w*F+M*H+A*N,a[11]=S*E+w*L+M*W+A*G,a[15]=S*I+w*V+M*B+A*K,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],l=e[5],u=e[9],o=e[13],c=e[2],d=e[6],h=e[10],f=e[14],x=e[3],b=e[7],p=e[11],g=e[15],S=u*f-o*h,w=l*f-o*d,M=l*h-u*d,A=s*f-o*c,R=s*h-u*c,_=s*d-l*c;return t*(b*S-p*w+g*M)-n*(x*S-p*A+g*R)+r*(x*w-b*A+g*_)-a*(x*M-b*R+p*_)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],s=e[5],l=e[9],u=e[2],o=e[6],c=e[10];return t*(s*c-l*o)-n*(a*c-l*u)+r*(a*o-s*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],l=e[5],u=e[6],o=e[7],c=e[8],d=e[9],h=e[10],f=e[11],x=e[12],b=e[13],p=e[14],g=e[15],S=t*l-n*s,w=t*u-r*s,M=t*o-a*s,A=n*u-r*l,R=n*o-a*l,_=r*o-a*u,E=c*b-d*x,I=c*p-h*x,P=c*g-f*x,F=d*p-h*b,L=d*g-f*b,V=h*g-f*p,C=S*V-w*L+M*F+A*P-R*I+_*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/C;return e[0]=(l*V-u*L+o*F)*H,e[1]=(r*L-n*V-a*F)*H,e[2]=(b*_-p*R+g*A)*H,e[3]=(h*R-d*_-f*A)*H,e[4]=(u*P-s*V-o*I)*H,e[5]=(t*V-r*P+a*I)*H,e[6]=(p*M-x*_-g*w)*H,e[7]=(c*_-h*M+f*w)*H,e[8]=(s*L-l*P+o*E)*H,e[9]=(n*P-t*L-a*E)*H,e[10]=(x*R-b*M+g*S)*H,e[11]=(d*M-c*R-f*S)*H,e[12]=(l*I-s*F-u*E)*H,e[13]=(t*F-n*I+r*E)*H,e[14]=(b*w-x*A-p*S)*H,e[15]=(c*A-d*w+h*S)*H,this}scale(e){const t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,l=e.y,u=e.z,o=a*s,c=a*l;return this.set(o*s+n,o*l-r*u,o*u+r*l,0,o*l+r*u,c*l+n,c*u-r*s,0,o*u-r*l,c*u+r*s,a*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,a=t._x,s=t._y,l=t._z,u=t._w,o=a+a,c=s+s,d=l+l,h=a*o,f=a*c,x=a*d,b=s*c,p=s*d,g=l*d,S=u*o,w=u*c,M=u*d,A=n.x,R=n.y,_=n.z;return r[0]=(1-(b+g))*A,r[1]=(f+M)*A,r[2]=(x-w)*A,r[3]=0,r[4]=(f-M)*R,r[5]=(1-(h+g))*R,r[6]=(p+S)*R,r[7]=0,r[8]=(x+w)*_,r[9]=(p-S)*_,r[10]=(1-(h+b))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let s=Ti.set(r[0],r[1],r[2]).length();const l=Ti.set(r[4],r[5],r[6]).length(),u=Ti.set(r[8],r[9],r[10]).length();a<0&&(s=-s),fn.copy(this);const o=1/s,c=1/l,d=1/u;return fn.elements[0]*=o,fn.elements[1]*=o,fn.elements[2]*=o,fn.elements[4]*=c,fn.elements[5]*=c,fn.elements[6]*=c,fn.elements[8]*=d,fn.elements[9]*=d,fn.elements[10]*=d,t.setFromRotationMatrix(fn),n.x=s,n.y=l,n.z=u,this}makePerspective(e,t,n,r,a,s,l=bn,u=!1){const o=this.elements,c=2*a/(t-e),d=2*a/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r);let x,b;if(u)x=a/(s-a),b=s*a/(s-a);else if(l===bn)x=-(s+a)/(s-a),b=-2*s*a/(s-a);else if(l===cr)x=-s/(s-a),b=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=c,o[4]=0,o[8]=h,o[12]=0,o[1]=0,o[5]=d,o[9]=f,o[13]=0,o[2]=0,o[6]=0,o[10]=x,o[14]=b,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,r,a,s,l=bn,u=!1){const o=this.elements,c=2/(t-e),d=2/(n-r),h=-(t+e)/(t-e),f=-(n+r)/(n-r);let x,b;if(u)x=1/(s-a),b=s/(s-a);else if(l===bn)x=-2/(s-a),b=-(s+a)/(s-a);else if(l===cr)x=-1/(s-a),b=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=c,o[4]=0,o[8]=0,o[12]=h,o[1]=0,o[5]=d,o[9]=0,o[13]=f,o[2]=0,o[6]=0,o[10]=x,o[14]=b,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ma.prototype.isMatrix4=!0;let At=Ma;const Ti=new X,fn=new At,$u=new X(0,0,0),Zu=new X(1,1,1),Kn=new X,Sr=new X,tn=new X,ll=new At,cl=new Ai;class li{constructor(e=0,t=0,n=0,r=li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,a=r[0],s=r[4],l=r[8],u=r[1],o=r[5],c=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(h,o),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(u,o)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-s,o)):(this._y=0,this._z=Math.atan2(u,a));break;case"ZYX":this._y=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(u,a)):(this._x=0,this._z=Math.atan2(-s,o));break;case"YZX":this._z=Math.asin(nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-c,o),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-nt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,o),this._y=Math.atan2(l,a)):(this._x=Math.atan2(-c,f),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ll.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ll,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cl.setFromEuler(this),this.setFromQuaternion(cl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}li.DEFAULT_ORDER="XYZ";class Oc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ju=0;const dl=new X,Ri=new Ai,Un=new At,yr=new X,Yi=new X,Qu=new X,eh=new Ai,ul=new X(1,0,0),hl=new X(0,1,0),fl=new X(0,0,1),pl={type:"added"},th={type:"removed"},Ci={type:"childadded",child:null},ja={type:"childremoved",child:null};class zt extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ju++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zt.DEFAULT_UP.clone();const e=new X,t=new li,n=new Ai,r=new X(1,1,1);function a(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new At},normalMatrix:{value:new Ke}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.multiply(Ri),this}rotateOnWorldAxis(e,t){return Ri.setFromAxisAngle(e,t),this.quaternion.premultiply(Ri),this}rotateX(e){return this.rotateOnAxis(ul,e)}rotateY(e){return this.rotateOnAxis(hl,e)}rotateZ(e){return this.rotateOnAxis(fl,e)}translateOnAxis(e,t){return dl.copy(e).applyQuaternion(this.quaternion),this.position.add(dl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ul,e)}translateY(e){return this.translateOnAxis(hl,e)}translateZ(e){return this.translateOnAxis(fl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yr.copy(e):yr.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Yi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Yi,yr,this.up):Un.lookAt(yr,Yi,this.up),this.quaternion.setFromRotationMatrix(Un),r&&(Un.extractRotation(r.matrixWorld),Ri.setFromRotationMatrix(Un),this.quaternion.premultiply(Ri.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pl),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(th),ja.child=e,this.dispatchEvent(ja),ja.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld)),e.applyMatrix4(Un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pl),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,e,Qu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yi,eh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const a=this.children;for(let s=0,l=a.length;s<l;s++)a[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(l,u){return l[u.uuid]===void 0&&(l[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const u=l.shapes;if(Array.isArray(u))for(let o=0,c=u.length;o<c;o++){const d=u[o];a(e.shapes,d)}else a(e.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let u=0,o=this.material.length;u<o;u++)l.push(a(e.materials,this.material[u]));r.material=l}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){const u=this.animations[l];r.animations.push(a(e.animations,u))}}if(t){const l=s(e.geometries),u=s(e.materials),o=s(e.textures),c=s(e.images),d=s(e.shapes),h=s(e.skeletons),f=s(e.animations),x=s(e.nodes);l.length>0&&(n.geometries=l),u.length>0&&(n.materials=u),o.length>0&&(n.textures=o),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=r,n;function s(l){const u=[];for(const o in l){const c=l[o];delete c.metadata,u.push(c)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}zt.DEFAULT_UP=new X(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class _t extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const nh={type:"move"};class qa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null;const l=this._targetRay,u=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){s=!0;for(const b of e.hand.values()){const p=t.getJointPose(b,n),g=this._getHandJoint(o,b);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const c=o.joints["index-finger-tip"],d=o.joints["thumb-tip"],h=c.position.distanceTo(d.position),f=.02,x=.005;o.inputState.pinching&&h>f+x?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&h<=f-x&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(u.matrix.fromArray(a.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,a.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(a.linearVelocity)):u.hasLinearVelocity=!1,a.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(a.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(nh)))}return l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),o!==null&&(o.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new _t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Bc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},Mr={h:0,s:0,l:0};function Xa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class rt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=it.workingColorSpace){if(e=zu(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=Xa(s,a,e+1/3),this.g=Xa(s,a,e),this.b=Xa(s,a,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t=dn){function n(a){a!==void 0&&parseFloat(a)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const s=r[1],l=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){const n=Bc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vn(e.r),this.g=Vn(e.g),this.b=Vn(e.b),this}copyLinearToSRGB(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return it.workingToColorSpace(Vt.copy(this),e),Math.round(nt(Vt.r*255,0,255))*65536+Math.round(nt(Vt.g*255,0,255))*256+Math.round(nt(Vt.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Vt.copy(this),t);const n=Vt.r,r=Vt.g,a=Vt.b,s=Math.max(n,r,a),l=Math.min(n,r,a);let u,o;const c=(l+s)/2;if(l===s)u=0,o=0;else{const d=s-l;switch(o=c<=.5?d/(s+l):d/(2-s-l),s){case n:u=(r-a)/d+(r<a?6:0);break;case r:u=(a-n)/d+2;break;case a:u=(n-r)/d+4;break}u/=6}return e.h=u,e.s=o,e.l=c,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=dn){it.workingToColorSpace(Vt.copy(this),e);const t=Vt.r,n=Vt.g,r=Vt.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(Mr);const n=za(Yn.h,Mr.h,t),r=za(Yn.s,Mr.s,t),a=za(Yn.l,Mr.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vt=new rt;rt.NAMES=Bc;class ih extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const pn=new X,On=new X,Ka=new X,Bn=new X,Pi=new X,Ni=new X,ml=new X,Ya=new X,$a=new X,Za=new X,Ja=new wt,Qa=new wt,es=new wt;class xn{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),pn.subVectors(e,t),r.cross(pn);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){pn.subVectors(r,t),On.subVectors(n,t),Ka.subVectors(e,t);const s=pn.dot(pn),l=pn.dot(On),u=pn.dot(Ka),o=On.dot(On),c=On.dot(Ka),d=s*o-l*l;if(d===0)return a.set(0,0,0),null;const h=1/d,f=(o*u-l*c)*h,x=(s*c-l*u)*h;return a.set(1-f-x,x,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(e,t,n,r,a,s,l,u){return this.getBarycoord(e,t,n,r,Bn)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(a,Bn.x),u.addScaledVector(s,Bn.y),u.addScaledVector(l,Bn.z),u)}static getInterpolatedAttribute(e,t,n,r,a,s){return Ja.setScalar(0),Qa.setScalar(0),es.setScalar(0),Ja.fromBufferAttribute(e,t),Qa.fromBufferAttribute(e,n),es.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Ja,a.x),s.addScaledVector(Qa,a.y),s.addScaledVector(es,a.z),s}static isFrontFacing(e,t,n,r){return pn.subVectors(n,t),On.subVectors(e,t),pn.cross(On).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),pn.cross(On).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return xn.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,a=this.c;let s,l;Pi.subVectors(r,n),Ni.subVectors(a,n),Ya.subVectors(e,n);const u=Pi.dot(Ya),o=Ni.dot(Ya);if(u<=0&&o<=0)return t.copy(n);$a.subVectors(e,r);const c=Pi.dot($a),d=Ni.dot($a);if(c>=0&&d<=c)return t.copy(r);const h=u*d-c*o;if(h<=0&&u>=0&&c<=0&&u-c>0)return s=u/(u-c),t.copy(n).addScaledVector(Pi,s);Za.subVectors(e,a);const f=Pi.dot(Za),x=Ni.dot(Za);if(x>=0&&f<=x)return t.copy(a);const b=f*o-u*x;if(b<=0&&o>=0&&x<=0)return l=o/(o-x),t.copy(n).addScaledVector(Ni,l);const p=c*x-f*d;if(p<=0&&d-c>=0&&f-x>=0)return ml.subVectors(a,r),l=(d-c)/(d-c+(f-x)),t.copy(r).addScaledVector(ml,l);const g=1/(p+b+h);return s=b*g,l=h*g,t.copy(n).addScaledVector(Pi,s).addScaledVector(Ni,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class mr{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,l=a.count;s<l;s++)e.isMesh===!0?e.getVertexPosition(s,mn):mn.fromBufferAttribute(a,s),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wr.copy(n.boundingBox)),wr.applyMatrix4(e.matrixWorld),this.union(wr)}const r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($i),Ar.subVectors(this.max,$i),Ii.subVectors(e.a,$i),Di.subVectors(e.b,$i),Fi.subVectors(e.c,$i),$n.subVectors(Di,Ii),Zn.subVectors(Fi,Di),hi.subVectors(Ii,Fi);let t=[0,-$n.z,$n.y,0,-Zn.z,Zn.y,0,-hi.z,hi.y,$n.z,0,-$n.x,Zn.z,0,-Zn.x,hi.z,0,-hi.x,-$n.y,$n.x,0,-Zn.y,Zn.x,0,-hi.y,hi.x,0];return!ts(t,Ii,Di,Fi,Ar)||(t=[1,0,0,0,1,0,0,0,1],!ts(t,Ii,Di,Fi,Ar))?!1:(Er.crossVectors($n,Zn),t=[Er.x,Er.y,Er.z],ts(t,Ii,Di,Fi,Ar))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const kn=[new X,new X,new X,new X,new X,new X,new X,new X],mn=new X,wr=new mr,Ii=new X,Di=new X,Fi=new X,$n=new X,Zn=new X,hi=new X,$i=new X,Ar=new X,Er=new X,fi=new X;function ts(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){fi.fromArray(i,a);const l=r.x*Math.abs(fi.x)+r.y*Math.abs(fi.y)+r.z*Math.abs(fi.z),u=e.dot(fi),o=t.dot(fi),c=n.dot(fi);if(Math.max(-Math.max(u,o,c),Math.min(u,o,c))>l)return!1}return!0}const Nt=new X,Tr=new We;let rh=0;class bi extends wi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lu,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=e!==void 0?Mo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Tr.fromBufferAttribute(this,t),Tr.applyMatrix3(e),this.setXY(t,Tr.x,Tr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wu(e,this.array)}}class kc extends bi{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class zc extends bi{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class lt extends bi{constructor(e,t,n){super(new Float32Array(e),t,n)}}const ah=new mr,Zi=new X,ns=new X;class Ao{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):ah.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zi.subVectors(e,this.center);const t=Zi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Zi,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ns.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zi.copy(e.center).add(ns)),this.expandByPoint(Zi.copy(e.center).sub(ns))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let sh=0;const ln=new At,is=new zt,Li=new X,nn=new mr,Ji=new mr,Ut=new X;class en extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sh++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uu(e)?zc:kc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Ke().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return is.lookAt(e),is.updateMatrix(),this.applyMatrix4(is.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Li).negate(),this.translate(Li.x,Li.y,Li.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,a=e.length;r<a;r++){const s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new lt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const a=t[n];nn.setFromBufferAttribute(a),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ao);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){const l=t[a];Ji.setFromBufferAttribute(l),this.morphTargetsRelative?(Ut.addVectors(nn.min,Ji.min),nn.expandByPoint(Ut),Ut.addVectors(nn.max,Ji.max),nn.expandByPoint(Ut)):(nn.expandByPoint(Ji.min),nn.expandByPoint(Ji.max))}nn.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)Ut.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(Ut));if(t)for(let a=0,s=t.length;a<s;a++){const l=t[a],u=this.morphTargetsRelative;for(let o=0,c=l.count;o<c;o++)Ut.fromBufferAttribute(l,o),u&&(Li.fromBufferAttribute(e,o),Ut.add(Li)),r=Math.max(r,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,a=t.uv;let s=this.getAttribute("tangent");(s===void 0||s.count!==n.count)&&(s=new bi(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));const l=[],u=[],o=new Uint8Array(n.count);for(let I=0;I<n.count;I++)l[I]=new X,u[I]=new X;const c=new X,d=new X,h=new X,f=new We,x=new We,b=new We,p=new X,g=new X;function S(I,P,F){o[I]=o[P]=o[F]=1,c.fromBufferAttribute(n,I),d.fromBufferAttribute(n,P),h.fromBufferAttribute(n,F),f.fromBufferAttribute(a,I),x.fromBufferAttribute(a,P),b.fromBufferAttribute(a,F),d.sub(c),h.sub(c),x.sub(f),b.sub(f);const L=1/(x.x*b.y-b.x*x.y);isFinite(L)&&(p.copy(d).multiplyScalar(b.y).addScaledVector(h,-x.y).multiplyScalar(L),g.copy(h).multiplyScalar(x.x).addScaledVector(d,-b.x).multiplyScalar(L),l[I].add(p),l[P].add(p),l[F].add(p),u[I].add(g),u[P].add(g),u[F].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,P=w.length;I<P;++I){const F=w[I],L=F.start,V=F.count;for(let C=L,H=L+V;C<H;C+=3)S(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const M=new X,A=new X,R=new X,_=new X;function E(I){R.fromBufferAttribute(r,I),_.copy(R);const P=l[I];M.copy(P),M.sub(R.multiplyScalar(R.dot(P))).normalize(),A.crossVectors(_,P);const L=A.dot(u[I])<0?-1:1;s.setXYZW(I,M.x,M.y,M.z,L)}for(let I=0,P=n.count;I<P;++I)o[I]&&E(I);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const r=new X,a=new X,s=new X,l=new X,u=new X,o=new X,c=new X,d=new X;if(e)for(let h=0,f=e.count;h<f;h+=3){const x=e.getX(h+0),b=e.getX(h+1),p=e.getX(h+2);r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,b),s.fromBufferAttribute(t,p),c.subVectors(s,a),d.subVectors(r,a),c.cross(d),l.fromBufferAttribute(n,x),u.fromBufferAttribute(n,b),o.fromBufferAttribute(n,p),l.add(c),u.add(c),o.add(c),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(b,u.x,u.y,u.z),n.setXYZ(p,o.x,o.y,o.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),a.fromBufferAttribute(t,h+1),s.fromBufferAttribute(t,h+2),c.subVectors(s,a),d.subVectors(r,a),c.cross(d),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(l,u){const o=l.array,c=l.itemSize,d=l.normalized,h=new o.constructor(u.length*c);let f=0,x=0;for(let b=0,p=u.length;b<p;b++){l.isInterleavedBufferAttribute?f=u[b]*l.data.stride+l.offset:f=u[b]*c;for(let g=0;g<c;g++)h[x++]=o[f++]}return new bi(h,c,d)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new en,n=this.index.array,r=this.attributes;for(const l in r){const u=r[l],o=e(u,n);t.setAttribute(l,o)}const a=this.morphAttributes;for(const l in a){const u=[],o=a[l];for(let c=0,d=o.length;c<d;c++){const h=o[c],f=e(h,n);u.push(f)}t.morphAttributes[l]=u}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let l=0,u=s.length;l<u;l++){const o=s[l];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const u=this.parameters;for(const o in u)u[o]!==void 0&&(e[o]=u[o]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const u in n){const o=n[u];e.data.attributes[u]=o.toJSON(e.data)}const r={};let a=!1;for(const u in this.morphAttributes){const o=this.morphAttributes[u],c=[];for(let d=0,h=o.length;d<h;d++){const f=o[d];c.push(f.toJSON(e.data))}c.length>0&&(r[u]=c,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const o in r){const c=r[o];this.setAttribute(o,c.clone(t))}const a=e.morphAttributes;for(const o in a){const c=[],d=a[o];for(let h=0,f=d.length;h<f;h++)c.push(d[h].clone(t));this.morphAttributes[o]=c}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let o=0,c=s.length;o<c;o++){const d=s[o];this.addGroup(d.start,d.count,d.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rs=new X,oh=new X,lh=new Ke;class ei{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=rs.subVectors(n,t).cross(oh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(rs),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||lh.getNormalMatrix(e),r=this.coplanarPoint(rs).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let ch=0;class gr extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ch++}),this.uuid=pr(),this.name="",this.type="Material",this.blending=rr,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mc,this.blendDst=gc,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ba,this.stencilZFail=Ba,this.stencilZPass=Ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){const s=[];for(const l in a){const u=a[l];delete u.metadata,s.push(u)}return s}if(t){const a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ei().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new We().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const zn=new X,as=new X,Rr=new X,Cr=new X;class dh{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zn.copy(this.origin).addScaledVector(this.direction,t),zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){as.copy(e).add(t).multiplyScalar(.5),Rr.copy(t).sub(e).normalize(),Cr.copy(this.origin).sub(as);const a=e.distanceTo(t)*.5,s=-this.direction.dot(Rr),l=Cr.dot(this.direction),u=-Cr.dot(Rr),o=Cr.lengthSq(),c=Math.abs(1-s*s);let d,h,f,x;if(c>0)if(d=s*u-l,h=s*l-u,x=a*c,d>=0)if(h>=-x)if(h<=x){const b=1/c;d*=b,h*=b,f=d*(d+s*h+2*l)+h*(s*d+h+2*u)+o}else h=a,d=Math.max(0,-(s*h+l)),f=-d*d+h*(h+2*u)+o;else h=-a,d=Math.max(0,-(s*h+l)),f=-d*d+h*(h+2*u)+o;else h<=-x?(d=Math.max(0,-(-s*a+l)),h=d>0?-a:Math.min(Math.max(-a,-u),a),f=-d*d+h*(h+2*u)+o):h<=x?(d=0,h=Math.min(Math.max(-a,-u),a),f=h*(h+2*u)+o):(d=Math.max(0,-(s*a+l)),h=d>0?a:Math.min(Math.max(-a,-u),a),f=-d*d+h*(h+2*u)+o);else h=s>0?-a:a,d=Math.max(0,-(s*h+l)),f=-d*d+h*(h+2*u)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(as).addScaledVector(Rr,h),f}intersectSphere(e,t){if(e.radius<0)return null;zn.subVectors(e.center,this.origin);const n=zn.dot(this.direction),r=zn.dot(zn)-n*n,a=e.radius*e.radius;if(r>a)return null;const s=Math.sqrt(a-r),l=n-s,u=n+s;return u<0?null:l<0?this.at(u,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,l,u;const o=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,h=this.origin;return o>=0?(n=(e.min.x-h.x)*o,r=(e.max.x-h.x)*o):(n=(e.max.x-h.x)*o,r=(e.min.x-h.x)*o),c>=0?(a=(e.min.y-h.y)*c,s=(e.max.y-h.y)*c):(a=(e.max.y-h.y)*c,s=(e.min.y-h.y)*c),n>s||a>r||((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),d>=0?(l=(e.min.z-h.z)*d,u=(e.max.z-h.z)*d):(l=(e.max.z-h.z)*d,u=(e.min.z-h.z)*d),n>u||l>r)||((l>n||n!==n)&&(n=l),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,zn)!==null}intersectTriangle(e,t,n,r,a){const s=this.origin,l=this.direction,u=l.x,o=l.y,c=l.z,d=e.x-s.x,h=e.y-s.y,f=e.z-s.z,x=t.x-s.x,b=t.y-s.y,p=t.z-s.z,g=n.x-s.x,S=n.y-s.y,w=n.z-s.z,M=Math.abs(u),A=Math.abs(o),R=Math.abs(c);let _,E,I,P,F,L,V,C,H,W,B,z;if(M>=A&&M>=R?(I=u,L=d,H=x,z=g,u>=0?(_=o,E=c,P=h,F=f,V=b,C=p,W=S,B=w):(_=c,E=o,P=f,F=h,V=p,C=b,W=w,B=S)):A>=R?(I=o,L=h,H=b,z=S,o>=0?(_=c,E=u,P=f,F=d,V=p,C=x,W=w,B=g):(_=u,E=c,P=d,F=f,V=x,C=p,W=g,B=w)):(I=c,L=f,H=p,z=w,c>=0?(_=u,E=o,P=d,F=h,V=x,C=b,W=g,B=S):(_=o,E=u,P=h,F=d,V=b,C=x,W=S,B=g)),I===0)return null;const N=_/I,G=E/I,K=1/I,ie=P-N*L,ae=F-G*L,j=V-N*H,se=C-G*H,oe=W-N*z,Te=B-G*z,le=oe*se-Te*j,Ue=ie*Te-ae*oe,$e=j*ae-se*ie;if(r){if(le<0||Ue<0||$e<0)return null}else if((le<0||Ue<0||$e<0)&&(le>0||Ue>0||$e>0))return null;const Me=le+Ue+$e;if(Me===0)return null;const me=K*(le*L+Ue*H+$e*z);return(Me>0?me<0:me>0)?null:this.at(me/Me,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gc extends gr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const gl=new At,pi=new dh,Pr=new Ao,xl=new X,Nr=new X,Ir=new X,Dr=new X,ss=new X,Fr=new X,bl=new X,Lr=new X;class ke extends zt{constructor(e=new en,t=new Gc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const l=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(a&&l){Fr.set(0,0,0);for(let u=0,o=a.length;u<o;u++){const c=l[u],d=a[u];c!==0&&(ss.fromBufferAttribute(d,e),s?Fr.addScaledVector(ss,c):Fr.addScaledVector(ss.sub(t),c))}t.add(Fr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(a),pi.copy(e.ray).recast(e.near),!(Pr.containsPoint(pi.origin)===!1&&(pi.intersectSphere(Pr,xl)===null||pi.origin.distanceToSquared(xl)>(e.far-e.near)**2))&&(gl.copy(a).invert(),pi.copy(e.ray).applyMatrix4(gl),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,pi)))}_computeIntersections(e,t,n){let r;const a=this.geometry,s=this.material,l=a.index,u=a.attributes.position,o=a.attributes.uv,c=a.attributes.uv1,d=a.attributes.normal,h=a.groups,f=a.drawRange;if(l!==null)if(Array.isArray(s))for(let x=0,b=h.length;x<b;x++){const p=h[x],g=s[p.materialIndex],S=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=S,A=w;M<A;M+=3){const R=l.getX(M),_=l.getX(M+1),E=l.getX(M+2);r=Ur(this,g,e,n,o,c,d,R,_,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const x=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let p=x,g=b;p<g;p+=3){const S=l.getX(p),w=l.getX(p+1),M=l.getX(p+2);r=Ur(this,s,e,n,o,c,d,S,w,M),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(u!==void 0)if(Array.isArray(s))for(let x=0,b=h.length;x<b;x++){const p=h[x],g=s[p.materialIndex],S=Math.max(p.start,f.start),w=Math.min(u.count,Math.min(p.start+p.count,f.start+f.count));for(let M=S,A=w;M<A;M+=3){const R=M,_=M+1,E=M+2;r=Ur(this,g,e,n,o,c,d,R,_,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const x=Math.max(0,f.start),b=Math.min(u.count,f.start+f.count);for(let p=x,g=b;p<g;p+=3){const S=p,w=p+1,M=p+2;r=Ur(this,s,e,n,o,c,d,S,w,M),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function uh(i,e,t,n,r,a,s,l){let u;if(e.side===Qt?u=n.intersectTriangle(s,a,r,!0,l):u=n.intersectTriangle(r,a,s,e.side===Si,l),u===null)return null;Lr.copy(l),Lr.applyMatrix4(i.matrixWorld);const o=t.ray.origin.distanceTo(Lr);return o<t.near||o>t.far?null:{distance:o,point:Lr.clone(),object:i}}function Ur(i,e,t,n,r,a,s,l,u,o){i.getVertexPosition(l,Nr),i.getVertexPosition(u,Ir),i.getVertexPosition(o,Dr);const c=uh(i,e,t,n,Nr,Ir,Dr,bl);if(c){const d=new X;xn.getBarycoord(bl,Nr,Ir,Dr,d),r&&(c.uv=xn.getInterpolatedAttribute(r,l,u,o,d,new We)),a&&(c.uv1=xn.getInterpolatedAttribute(a,l,u,o,d,new We)),s&&(c.normal=xn.getInterpolatedAttribute(s,l,u,o,d,new X),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const h={a:l,b:u,c:o,normal:new X,materialIndex:0};xn.getNormal(Nr,Ir,Dr,h.normal),c.face=h,c.barycoord=d}return c}class hh extends Yt{constructor(e=null,t=1,n=1,r,a,s,l,u,o=kt,c=kt,d,h){super(null,s,l,u,o,c,r,a,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const mi=new Ao,fh=new We(.5,.5),Or=new X;class dr{constructor(e=new ei,t=new ei,n=new ei,r=new ei,a=new ei,s=new ei){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(r),l[4].copy(a),l[5].copy(s),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bn,n=!1){const r=this.planes,a=e.elements,s=a[0],l=a[1],u=a[2],o=a[3],c=a[4],d=a[5],h=a[6],f=a[7],x=a[8],b=a[9],p=a[10],g=a[11],S=a[12],w=a[13],M=a[14],A=a[15];if(r[0].setComponents(o-s,f-c,g-x,A-S).normalize(),r[1].setComponents(o+s,f+c,g+x,A+S).normalize(),r[2].setComponents(o+l,f+d,g+b,A+w).normalize(),r[3].setComponents(o-l,f-d,g-b,A-w).normalize(),n)r[4].setComponents(u,h,p,M).normalize(),r[5].setComponents(o-u,f-h,g-p,A-M).normalize();else if(r[4].setComponents(o-u,f-h,g-p,A-M).normalize(),t===bn)r[5].setComponents(o+u,f+h,g+p,A+M).normalize();else if(t===cr)r[5].setComponents(u,h,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(e){mi.center.set(0,0,0);const t=fh.distanceTo(e.center);return mi.radius=.7071067811865476+t,mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Or.x=r.normal.x>0?e.max.x:e.min.x,Or.y=r.normal.y>0?e.max.y:e.min.y,Or.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Or)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const vl=new At;class Eo{constructor(){this.coordinateSystem=bn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const a=t[r];vl.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new dr),n[r].setFromProjectionMatrix(vl,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new dr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new Eo().copy(this)}}class Hc extends Yt{constructor(e=[],t=Hi,n,r,a,s,l,u,o,c){super(e,t,n,r,a,s,l,u,o,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Vi extends Yt{constructor(e,t,n=Dn,r,a,s,l=kt,u=kt,o,c=oi,d=1){if(c!==oi&&c!==ri)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,a,s,l,u,c,n,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Wc extends Vi{constructor(e,t=Dn,n=Hi,r,a,s=kt,l=kt,u,o=oi){const c={width:e,height:e,depth:1},d=[c,c,c,c,c,c];super(e,e,t,n,r,a,s,l,u,o),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Vc extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ot extends en{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};const l=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);const u=[],o=[],c=[],d=[];let h=0,f=0;x("z","y","x",-1,-1,n,t,e,s,a,0),x("z","y","x",1,-1,n,t,-e,s,a,1),x("x","z","y",1,1,e,n,t,r,s,2),x("x","z","y",1,-1,e,n,-t,r,s,3),x("x","y","z",1,-1,e,t,n,r,a,4),x("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(u),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(d,2));function x(b,p,g,S,w,M,A,R,_,E,I){const P=M/_,F=A/E,L=M/2,V=A/2,C=R/2,H=_+1,W=E+1;let B=0,z=0;const N=new X;for(let G=0;G<W;G++){const K=G*F-V;for(let ie=0;ie<H;ie++){const ae=ie*P-L;N[b]=ae*S,N[p]=K*w,N[g]=C,o.push(N.x,N.y,N.z),N[b]=0,N[p]=0,N[g]=R>0?1:-1,c.push(N.x,N.y,N.z),d.push(ie/_),d.push(1-G/E),B+=1}}for(let G=0;G<E;G++)for(let K=0;K<_;K++){const ie=h+K+H*G,ae=h+K+H*(G+1),j=h+(K+1)+H*(G+1),se=h+(K+1)+H*G;u.push(ie,ae,se),u.push(ae,j,se),z+=6}l.addGroup(f,z,I),f+=z,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ot(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ga extends en{constructor(e=1,t=1,n=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));const s=[],l=[],u=[],o=[],c=t/2,d=Math.PI/2*e,h=t,f=2*d+h,x=n*2+a,b=r+1,p=new X,g=new X;for(let S=0;S<=x;S++){let w=0,M=0,A=0,R=0;if(S<=n){const I=S/n,P=I*Math.PI/2;M=-c-e*Math.cos(P),A=e*Math.sin(P),R=-e*Math.cos(P),w=I*d}else if(S<=n+a){const I=(S-n)/a;M=-c+I*t,A=e,R=0,w=d+I*h}else{const I=(S-n-a)/n,P=I*Math.PI/2;M=c+e*Math.sin(P),A=e*Math.cos(P),R=e*Math.sin(P),w=d+h+I*d}const _=Math.max(0,Math.min(1,w/f));let E=0;S===0?E=.5/r:S===x&&(E=-.5/r);for(let I=0;I<=r;I++){const P=I/r,F=P*Math.PI*2,L=Math.sin(F),V=Math.cos(F);g.x=-A*V,g.y=M,g.z=A*L,l.push(g.x,g.y,g.z),p.set(-A*V,R,A*L),p.normalize(),u.push(p.x,p.y,p.z),o.push(P+E,_)}if(S>0){const I=(S-1)*b;for(let P=0;P<r;P++){const F=I+P,L=I+P+1,V=S*b+P,C=S*b+P+1;s.push(F,L,V),s.push(L,C,V)}}}this.setIndex(s),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ga(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class To extends en{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const a=[],s=[],l=[],u=[],o=new X,c=new We;s.push(0,0,0),l.push(0,0,1),u.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const f=n+d/t*r;o.x=e*Math.cos(f),o.y=e*Math.sin(f),s.push(o.x,o.y,o.z),l.push(0,0,1),c.x=(s[h]/e+1)/2,c.y=(s[h+1]/e+1)/2,u.push(c.x,c.y)}for(let d=1;d<=t;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new To(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class jt extends en{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,l=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:l,thetaLength:u};const o=this;r=Math.floor(r),a=Math.floor(a);const c=[],d=[],h=[],f=[];let x=0;const b=[],p=n/2;let g=0;S(),s===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(c),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(f,2));function S(){const M=new X,A=new X;let R=0;const _=(t-e)/n;for(let E=0;E<=a;E++){const I=[],P=E/a,F=P*(t-e)+e;for(let L=0;L<=r;L++){const V=L/r,C=V*u+l,H=Math.sin(C),W=Math.cos(C);A.x=F*H,A.y=-P*n+p,A.z=F*W,d.push(A.x,A.y,A.z),M.set(H,_,W).normalize(),h.push(M.x,M.y,M.z),f.push(V,1-P),I.push(x++)}b.push(I)}for(let E=0;E<r;E++)for(let I=0;I<a;I++){const P=b[I][E],F=b[I+1][E],L=b[I+1][E+1],V=b[I][E+1];(e>0||I!==0)&&(c.push(P,F,V),R+=3),(t>0||I!==a-1)&&(c.push(F,L,V),R+=3)}o.addGroup(g,R,0),g+=R}function w(M){const A=x,R=new We,_=new X;let E=0;const I=M===!0?e:t,P=M===!0?1:-1;for(let L=1;L<=r;L++)d.push(0,p*P,0),h.push(0,P,0),f.push(.5,.5),x++;const F=x;for(let L=0;L<=r;L++){const C=L/r*u+l,H=Math.cos(C),W=Math.sin(C);_.x=I*W,_.y=p*P,_.z=I*H,d.push(_.x,_.y,_.z),h.push(0,P,0),R.x=H*.5+.5,R.y=W*.5*P+.5,f.push(R.x,R.y),x++}for(let L=0;L<r;L++){const V=A+L,C=F+L;M===!0?c.push(C,C+1,V):c.push(C+1,C,V),E+=3}o.addGroup(g,E,M===!0?1:2),g+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Aa extends en{constructor(e=[new We(0,-.5),new We(.5,0),new We(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=nt(r,0,Math.PI*2);const a=[],s=[],l=[],u=[],o=[],c=1/t,d=new X,h=new We,f=new X,x=new X,b=new X;let p=0,g=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:p=e[S+1].x-e[S].x,g=e[S+1].y-e[S].y,f.x=g*1,f.y=-p,f.z=g*0,b.copy(f),f.normalize(),u.push(f.x,f.y,f.z);break;case e.length-1:b.normalize(),u.push(b.x,b.y,b.z);break;default:p=e[S+1].x-e[S].x,g=e[S+1].y-e[S].y,f.x=g*1,f.y=-p,f.z=g*0,x.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),u.push(f.x,f.y,f.z),b.copy(x)}for(let S=0;S<=t;S++){const w=n+S*c*r,M=Math.sin(w),A=Math.cos(w);for(let R=0;R<=e.length-1;R++){d.x=e[R].x*M,d.y=e[R].y,d.z=e[R].x*A,s.push(d.x,d.y,d.z),h.x=S/t,h.y=R/(e.length-1),l.push(h.x,h.y);const _=u[3*R+0]*M,E=u[3*R+1],I=u[3*R+0]*A;o.push(_,E,I)}}for(let S=0;S<t;S++)for(let w=0;w<e.length-1;w++){const M=w+S*e.length,A=M,R=M+e.length,_=M+e.length+1,E=M+1;a.push(A,R,E),a.push(_,E,R)}this.setIndex(a),this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(l,2)),this.setAttribute("normal",new lt(o,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Aa(e.points,e.segments,e.phiStart,e.phiLength)}}class Ea extends en{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const a=e/2,s=t/2,l=Math.floor(n),u=Math.floor(r),o=l+1,c=u+1,d=e/l,h=t/u,f=[],x=[],b=[],p=[];for(let g=0;g<c;g++){const S=g*h-s;for(let w=0;w<o;w++){const M=w*d-a;x.push(M,-S,0),b.push(0,0,1),p.push(w/l),p.push(1-g/u)}}for(let g=0;g<u;g++)for(let S=0;S<l;S++){const w=S+o*g,M=S+o*(g+1),A=S+1+o*(g+1),R=S+1+o*g;f.push(w,M,R),f.push(M,A,R)}this.setIndex(f),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(b,3)),this.setAttribute("uv",new lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ea(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ro extends en{constructor(e=.5,t=1,n=32,r=1,a=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n),r=Math.max(1,r);const l=[],u=[],o=[],c=[];let d=e;const h=(t-e)/r,f=new X,x=new We;for(let b=0;b<=r;b++){for(let p=0;p<=n;p++){const g=a+p/n*s;f.x=d*Math.cos(g),f.y=d*Math.sin(g),u.push(f.x,f.y,f.z),o.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,c.push(x.x,x.y)}d+=h}for(let b=0;b<r;b++){const p=b*(n+1);for(let g=0;g<n;g++){const S=g+p,w=S,M=S+n+1,A=S+n+2,R=S+1;l.push(w,M,R),l.push(M,A,R)}}this.setIndex(l),this.setAttribute("position",new lt(u,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ro(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Mn extends en{constructor(e=1,t=32,n=16,r=0,a=Math.PI*2,s=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const u=Math.min(s+l,Math.PI);let o=0;const c=[],d=new X,h=new X,f=[],x=[],b=[],p=[];for(let g=0;g<=n;g++){const S=[],w=g/n,M=s+w*l,A=e*Math.cos(M),R=Math.sqrt(e*e-A*A);let _=0;g===0&&s===0?_=.5/t:g===n&&u===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){const I=E/t,P=r+I*a;d.x=-R*Math.cos(P),d.y=A,d.z=R*Math.sin(P),x.push(d.x,d.y,d.z),h.copy(d).normalize(),b.push(h.x,h.y,h.z),p.push(I+_,1-w),S.push(o++)}c.push(S)}for(let g=0;g<n;g++)for(let S=0;S<t;S++){const w=c[g][S+1],M=c[g][S],A=c[g+1][S],R=c[g+1][S+1];(g!==0||s>0)&&f.push(w,M,R),(g!==n-1||u<Math.PI)&&f.push(M,A,R)}this.setIndex(f),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(b,3)),this.setAttribute("uv",new lt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Co extends en{constructor(e=1,t=.4,n=12,r=48,a=Math.PI*2,s=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:s,thetaLength:l},n=Math.floor(n),r=Math.floor(r);const u=[],o=[],c=[],d=[],h=new X,f=new X,x=new X;for(let b=0;b<=n;b++){const p=s+b/n*l;for(let g=0;g<=r;g++){const S=g/r*a;f.x=(e+t*Math.cos(p))*Math.cos(S),f.y=(e+t*Math.cos(p))*Math.sin(S),f.z=t*Math.sin(p),o.push(f.x,f.y,f.z),h.x=e*Math.cos(S),h.y=e*Math.sin(S),x.subVectors(f,h).normalize(),c.push(x.x,x.y,x.z),d.push(g/r),d.push(b/n)}}for(let b=1;b<=n;b++)for(let p=1;p<=r;p++){const g=(r+1)*b+p-1,S=(r+1)*(b-1)+p-1,w=(r+1)*(b-1)+p,M=(r+1)*b+p;u.push(g,S,M),u.push(S,w,M)}this.setIndex(u),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Co(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ji(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(_l(r))r.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(_l(r[0])){const a=[];for(let s=0,l=r.length;s<l;s++)a[s]=r[s].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Kt(i){const e={};for(let t=0;t<i.length;t++){const n=ji(i[t]);for(const r in n)e[r]=n[r]}return e}function _l(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ph(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const mh={clone:ji,merge:Kt};var gh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mi extends gr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gh,this.fragmentShader=xh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=ph(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new rt().setHex(r.value);break;case"v2":this.uniforms[n].value=new We().fromArray(r.value);break;case"v3":this.uniforms[n].value=new X().fromArray(r.value);break;case"v4":this.uniforms[n].value=new wt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(r.value);break;case"m4":this.uniforms[n].value=new At().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class bh extends Mi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Xt extends gr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ro,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class vh extends gr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class _h extends gr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class qc extends zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Sh extends qc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const os=new At,Sl=new X,yl=new X;class yh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Sl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sl),yl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){os.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(os,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,s=r?r.z/a.x:1,l=r?r.w/a.y:1,u=r?r.x/a.x:0,o=r?r.y/a.y:0;e.coordinateSystem===cr||e.reversedDepth?t.set(.5*s,0,0,.5*s+u,0,.5*l,0,.5*l+o,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+u,0,.5*l,0,.5*l+o,0,0,.5,.5,0,0,0,1),t.multiply(os)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Br=new X,kr=new Ai,_n=new X;class Xc extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Br,kr,_n),_n.x===1&&_n.y===1&&_n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Br,kr,_n.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Br,kr,_n),_n.x===1&&_n.y===1&&_n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Br,kr,_n.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Jn=new X,Ml=new We,wl=new We;class gn extends Xc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ka*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ao*2*Math.atan(Math.tan(ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z)}getViewSize(e,t){return this.getViewBounds(e,Ml,wl),t.subVectors(wl,Ml)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ka*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const u=s.fullWidth,o=s.fullHeight;a+=s.offsetX*r/u,t-=s.offsetY*n/o,r*=s.width/u,n*=s.height/o}const l=this.filmOffset;l!==0&&(a+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Kc extends Xc{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=n-e,s=n+e,l=r+t,u=r-t;if(this.view!==null&&this.view.enabled){const o=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=o*this.view.offsetX,s=a+o*this.view.width,l-=c*this.view.offsetY,u=l-c*this.view.height}this.projectionMatrix.makeOrthographic(a,s,l,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Mh extends yh{constructor(){super(new Kc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ls extends qc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new Mh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ui=-90,Oi=1;class so extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new gn(Ui,Oi,e,t);r.layers=this.layers,this.add(r);const a=new gn(Ui,Oi,e,t);a.layers=this.layers,this.add(a);const s=new gn(Ui,Oi,e,t);s.layers=this.layers,this.add(s);const l=new gn(Ui,Oi,e,t);l.layers=this.layers,this.add(l);const u=new gn(Ui,Oi,e,t);u.layers=this.layers,this.add(u);const o=new gn(Ui,Oi,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,l,u]=t;for(const o of t)this.remove(o);if(e===bn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,s,l,u,o,c]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(n,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(d,h,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class wh extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Al(i,e,t,n){const r=Ah(n);switch(t){case Cc:return i*e;case Nc:return i*e/r.components*r.byteLength;case _o:return i*e/r.components*r.byteLength;case yi:return i*e*2/r.components*r.byteLength;case So:return i*e*2/r.components*r.byteLength;case Pc:return i*e*3/r.components*r.byteLength;case Nn:return i*e*4/r.components*r.byteLength;case yo:return i*e*4/r.components*r.byteLength;case $r:case Zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Jr:case Qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cs:case Ns:return Math.max(i,16)*Math.max(e,8)/4;case Rs:case Ps:return Math.max(i,8)*Math.max(e,8)/2;case Is:case Ds:case Ls:case Us:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fs:case ua:case Os:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ks:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zs:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Gs:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Hs:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ws:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Vs:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case js:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case qs:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xs:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ks:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ys:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $s:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Zs:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Js:case Qs:case eo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case to:case no:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ha:case io:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ah(i){switch(i){case sn:case Ac:return{byteLength:1,components:1};case lr:case Ec:case Fn:return{byteLength:2,components:1};case bo:case vo:return{byteLength:2,components:4};case Dn:case xo:case Pn:return{byteLength:4,components:1};case Tc:case Rc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mo}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yc(){let i=null,e=!1,t=null,n=null;function r(a,s){n=i.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Eh(i){const e=new WeakMap;function t(l,u){const o=l.array,c=l.usage,d=o.byteLength,h=i.createBuffer();i.bindBuffer(u,h),i.bufferData(u,o,c),l.onUploadCallback();let f;if(o instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)f=i.HALF_FLOAT;else if(o instanceof Uint16Array)l.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(o instanceof Int16Array)f=i.SHORT;else if(o instanceof Uint32Array)f=i.UNSIGNED_INT;else if(o instanceof Int32Array)f=i.INT;else if(o instanceof Int8Array)f=i.BYTE;else if(o instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:h,type:f,bytesPerElement:o.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,u,o){const c=u.array,d=u.updateRanges;if(i.bindBuffer(o,l),d.length===0)i.bufferSubData(o,0,c);else{d.sort((f,x)=>f.start-x.start);let h=0;for(let f=1;f<d.length;f++){const x=d[h],b=d[f];b.start<=x.start+x.count+1?x.count=Math.max(x.count,b.start+b.count-x.start):(++h,d[h]=b)}d.length=h+1;for(let f=0,x=d.length;f<x;f++){const b=d[f];i.bufferSubData(o,b.start*c.BYTES_PER_ELEMENT,c,b.start,b.count)}u.clearUpdateRanges()}u.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const u=e.get(l);u&&(i.deleteBuffer(u.buffer),e.delete(l))}function s(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const c=e.get(l);(!c||c.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const o=e.get(l);if(o===void 0)e.set(l,t(l,u));else if(o.version<l.version){if(o.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(o.buffer,l,u),o.version=l.version}}return{get:r,remove:a,update:s}}var Th=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rh=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ch=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ph=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ih=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Fh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lh=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Uh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Oh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kh=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,zh=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Gh=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Hh=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Wh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,$h=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Zh=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Jh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ef=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nf="gl_FragColor = linearToOutputTexel( gl_FragColor );",rf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,af=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,sf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,of=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,lf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,df=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ff=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,mf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,vf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,_f=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Af=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ef=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Tf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Pf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,If=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Df=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ff=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Of=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gf=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Vf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$f=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Zf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ep=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,np=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ap=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,dp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,up=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,hp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,fp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,mp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,xp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_p=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ep=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Tp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ip=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Fp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Lp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Up=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Hp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,qp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Kp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Yp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$p=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Jp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,em=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,nm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,im=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,am=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qe={alphahash_fragment:Th,alphahash_pars_fragment:Rh,alphamap_fragment:Ch,alphamap_pars_fragment:Ph,alphatest_fragment:Nh,alphatest_pars_fragment:Ih,aomap_fragment:Dh,aomap_pars_fragment:Fh,batching_pars_vertex:Lh,batching_vertex:Uh,begin_vertex:Oh,beginnormal_vertex:Bh,bsdfs:kh,iridescence_fragment:zh,bumpmap_pars_fragment:Gh,clipping_planes_fragment:Hh,clipping_planes_pars_fragment:Wh,clipping_planes_pars_vertex:Vh,clipping_planes_vertex:jh,color_fragment:qh,color_pars_fragment:Xh,color_pars_vertex:Kh,color_vertex:Yh,common:$h,defaultnormal_vertex:Zh,displacementmap_pars_vertex:Jh,displacementmap_vertex:Qh,emissivemap_fragment:ef,emissivemap_pars_fragment:tf,colorspace_fragment:nf,colorspace_pars_fragment:rf,envmap_fragment:af,envmap_common_pars_fragment:sf,envmap_pars_fragment:of,envmap_pars_vertex:lf,envmap_physical_pars_fragment:vf,envmap_vertex:cf,fog_vertex:df,fog_pars_vertex:uf,fog_fragment:hf,fog_pars_fragment:ff,gradientmap_pars_fragment:pf,lightmap_pars_fragment:mf,lights_lambert_fragment:gf,lights_lambert_pars_fragment:xf,lights_pars_begin:bf,lights_toon_fragment:_f,lights_toon_pars_fragment:Sf,lights_phong_fragment:yf,lights_phong_pars_fragment:Mf,lights_physical_fragment:wf,lights_physical_pars_fragment:Af,lights_fragment_begin:Ef,lights_fragment_maps:Tf,lights_fragment_end:Rf,lightprobes_pars_fragment:Cf,logdepthbuf_fragment:Pf,logdepthbuf_pars_fragment:Nf,logdepthbuf_pars_vertex:If,logdepthbuf_vertex:Df,map_fragment:Ff,map_pars_fragment:Lf,map_particle_fragment:Uf,map_particle_pars_fragment:Of,metalnessmap_fragment:Bf,metalnessmap_pars_fragment:kf,morphinstance_vertex:zf,morphcolor_vertex:Gf,morphnormal_vertex:Hf,morphtarget_pars_vertex:Wf,morphtarget_vertex:Vf,normal_fragment_begin:jf,normal_fragment_maps:qf,normal_pars_fragment:Xf,normal_pars_vertex:Kf,normal_vertex:Yf,normalmap_pars_fragment:$f,clearcoat_normal_fragment_begin:Zf,clearcoat_normal_fragment_maps:Jf,clearcoat_pars_fragment:Qf,iridescence_pars_fragment:ep,opaque_fragment:tp,packing:np,premultiplied_alpha_fragment:ip,project_vertex:rp,dithering_fragment:ap,dithering_pars_fragment:sp,roughnessmap_fragment:op,roughnessmap_pars_fragment:lp,shadowmap_pars_fragment:cp,shadowmap_pars_vertex:dp,shadowmap_vertex:up,shadowmask_pars_fragment:hp,skinbase_vertex:fp,skinning_pars_vertex:pp,skinning_vertex:mp,skinnormal_vertex:gp,specularmap_fragment:xp,specularmap_pars_fragment:bp,tonemapping_fragment:vp,tonemapping_pars_fragment:_p,transmission_fragment:Sp,transmission_pars_fragment:yp,uv_pars_fragment:Mp,uv_pars_vertex:wp,uv_vertex:Ap,worldpos_vertex:Ep,background_vert:Tp,background_frag:Rp,backgroundCube_vert:Cp,backgroundCube_frag:Pp,cube_vert:Np,cube_frag:Ip,depth_vert:Dp,depth_frag:Fp,distance_vert:Lp,distance_frag:Up,equirect_vert:Op,equirect_frag:Bp,linedashed_vert:kp,linedashed_frag:zp,meshbasic_vert:Gp,meshbasic_frag:Hp,meshlambert_vert:Wp,meshlambert_frag:Vp,meshmatcap_vert:jp,meshmatcap_frag:qp,meshnormal_vert:Xp,meshnormal_frag:Kp,meshphong_vert:Yp,meshphong_frag:$p,meshphysical_vert:Zp,meshphysical_frag:Jp,meshtoon_vert:Qp,meshtoon_frag:em,points_vert:tm,points_frag:nm,shadow_vert:im,shadow_frag:rm,sprite_vert:am,sprite_frag:sm},Ee={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},wn={basic:{uniforms:Kt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Kt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Kt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Kt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Kt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new rt(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Kt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Kt([Ee.points,Ee.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Kt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Kt([Ee.common,Ee.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Kt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Kt([Ee.sprite,Ee.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:Kt([Ee.common,Ee.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:Kt([Ee.lights,Ee.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};wn.physical={uniforms:Kt([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const zr={r:0,b:0,g:0},om=new At,$c=new Ke;$c.set(-1,0,0,0,1,0,0,0,1);function lm(i,e,t,n,r,a){const s=new rt(0);let l=r===!0?0:1,u,o,c=null,d=0,h=null;function f(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){const M=S.backgroundBlurriness>0;w=e.get(w,M)}return w}function x(S){let w=!1;const M=f(S);M===null?p(s,l):M&&M.isColor&&(p(M,1),w=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(S,w){const M=f(w);M&&M.isCubeTexture?(o===void 0&&(o=new ke(new Ot(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:ji(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(A,R,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=M,o.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(om.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply($c),o.material.toneMapped=it.getTransfer(M.colorSpace)!==ut,(c!==M||d!==M.version||h!==i.toneMapping)&&(o.material.needsUpdate=!0,c=M,d=M.version,h=i.toneMapping),o.layers.enableAll(),S.unshift(o,o.geometry,o.material,0,0,null)):M&&M.isTexture&&(u===void 0&&(u=new ke(new Ea(2,2),new Mi({name:"BackgroundMaterial",uniforms:ji(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=M,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.toneMapped=it.getTransfer(M.colorSpace)!==ut,M.matrixAutoUpdate===!0&&M.updateMatrix(),u.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||d!==M.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,c=M,d=M.version,h=i.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null))}function p(S,w){S.getRGB(zr,jc(i)),t.buffers.color.setClear(zr.r,zr.g,zr.b,w,a)}function g(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return s},setClearColor:function(S,w=1){s.set(S),l=w,p(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(s,l)},render:x,addToRenderList:b,dispose:g}}function cm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let a=r,s=!1;function l(F,L,V,C,H){let W=!1;const B=d(F,C,V,L);a!==B&&(a=B,o(a.object)),W=f(F,C,V,H),W&&x(F,C,V,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(W||s)&&(s=!1,M(F,L,V,C),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function u(){return i.createVertexArray()}function o(F){return i.bindVertexArray(F)}function c(F){return i.deleteVertexArray(F)}function d(F,L,V,C){const H=C.wireframe===!0;let W=n[L.id];W===void 0&&(W={},n[L.id]=W);const B=F.isInstancedMesh===!0?F.id:0;let z=W[B];z===void 0&&(z={},W[B]=z);let N=z[V.id];N===void 0&&(N={},z[V.id]=N);let G=N[H];return G===void 0&&(G=h(u()),N[H]=G),G}function h(F){const L=[],V=[],C=[];for(let H=0;H<t;H++)L[H]=0,V[H]=0,C[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:V,attributeDivisors:C,object:F,attributes:{},index:null}}function f(F,L,V,C){const H=a.attributes,W=L.attributes;let B=0;const z=V.getAttributes();for(const N in z)if(z[N].location>=0){const K=H[N];let ie=W[N];if(ie===void 0&&(N==="instanceMatrix"&&F.instanceMatrix&&(ie=F.instanceMatrix),N==="instanceColor"&&F.instanceColor&&(ie=F.instanceColor)),K===void 0||K.attribute!==ie||ie&&K.data!==ie.data)return!0;B++}return a.attributesNum!==B||a.index!==C}function x(F,L,V,C){const H={},W=L.attributes;let B=0;const z=V.getAttributes();for(const N in z)if(z[N].location>=0){let K=W[N];K===void 0&&(N==="instanceMatrix"&&F.instanceMatrix&&(K=F.instanceMatrix),N==="instanceColor"&&F.instanceColor&&(K=F.instanceColor));const ie={};ie.attribute=K,K&&K.data&&(ie.data=K.data),H[N]=ie,B++}a.attributes=H,a.attributesNum=B,a.index=C}function b(){const F=a.newAttributes;for(let L=0,V=F.length;L<V;L++)F[L]=0}function p(F){g(F,0)}function g(F,L){const V=a.newAttributes,C=a.enabledAttributes,H=a.attributeDivisors;V[F]=1,C[F]===0&&(i.enableVertexAttribArray(F),C[F]=1),H[F]!==L&&(i.vertexAttribDivisor(F,L),H[F]=L)}function S(){const F=a.newAttributes,L=a.enabledAttributes;for(let V=0,C=L.length;V<C;V++)L[V]!==F[V]&&(i.disableVertexAttribArray(V),L[V]=0)}function w(F,L,V,C,H,W,B){B===!0?i.vertexAttribIPointer(F,L,V,H,W):i.vertexAttribPointer(F,L,V,C,H,W)}function M(F,L,V,C){b();const H=C.attributes,W=V.getAttributes(),B=L.defaultAttributeValues;for(const z in W){const N=W[z];if(N.location>=0){let G=H[z];if(G===void 0&&(z==="instanceMatrix"&&F.instanceMatrix&&(G=F.instanceMatrix),z==="instanceColor"&&F.instanceColor&&(G=F.instanceColor)),G!==void 0){const K=G.normalized,ie=G.itemSize,ae=e.get(G);if(ae===void 0)continue;const j=ae.buffer,se=ae.type,oe=ae.bytesPerElement,Te=se===i.INT||se===i.UNSIGNED_INT||G.gpuType===xo;if(G.isInterleavedBufferAttribute){const le=G.data,Ue=le.isInterleavedBuffer===!0?le.stride:le.itemSize,$e=G.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Me=0;Me<N.locationSize;Me++)g(N.location+Me,le.meshPerAttribute);F.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Me=0;Me<N.locationSize;Me++)p(N.location+Me);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Me=0;Me<N.locationSize;Me++)w(N.location+Me,ie/N.locationSize,se,K,Ue*oe,($e+ie/N.locationSize*Me)*oe,Te)}else{if(G.isInstancedBufferAttribute){for(let le=0;le<N.locationSize;le++)g(N.location+le,G.meshPerAttribute);F.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let le=0;le<N.locationSize;le++)p(N.location+le);i.bindBuffer(i.ARRAY_BUFFER,j);for(let le=0;le<N.locationSize;le++)w(N.location+le,ie/N.locationSize,se,K,ie*oe,ie/N.locationSize*le*oe,Te)}}else if(B!==void 0){const K=B[z];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(N.location,K);break;case 3:i.vertexAttrib3fv(N.location,K);break;case 4:i.vertexAttrib4fv(N.location,K);break;default:i.vertexAttrib1fv(N.location,K)}}}}S()}function A(){I();for(const F in n){const L=n[F];for(const V in L){const C=L[V];for(const H in C){const W=C[H];for(const B in W)c(W[B].object),delete W[B];delete C[H]}}delete n[F]}}function R(F){if(n[F.id]===void 0)return;const L=n[F.id];for(const V in L){const C=L[V];for(const H in C){const W=C[H];for(const B in W)c(W[B].object),delete W[B];delete C[H]}}delete n[F.id]}function _(F){for(const L in n){const V=n[L];for(const C in V){const H=V[C];if(H[F.id]===void 0)continue;const W=H[F.id];for(const B in W)c(W[B].object),delete W[B];delete H[F.id]}}}function E(F){for(const L in n){const V=n[L],C=F.isInstancedMesh===!0?F.id:0,H=V[C];if(H!==void 0){for(const W in H){const B=H[W];for(const z in B)c(B[z].object),delete B[z];delete H[W]}delete V[C],Object.keys(V).length===0&&delete n[L]}}}function I(){P(),s=!0,a!==r&&(a=r,o(a.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:I,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:b,enableAttribute:p,disableUnusedAttributes:S}}function dm(i,e,t){let n;function r(u){n=u}function a(u,o){i.drawArrays(n,u,o),t.update(o,n,1)}function s(u,o,c){c!==0&&(i.drawArraysInstanced(n,u,o,c),t.update(o,n,c))}function l(u,o,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,o,0,c);let h=0;for(let f=0;f<c;f++)h+=o[f];t.update(h,n,1)}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=l}function um(i,e,t,n){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(_){return!(_!==Nn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(_){const E=_===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==sn&&_!==Pn&&!E&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp";const c=u(o);c!==o&&(Xe("WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:u,textureFormatReadable:s,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:M,maxSamples:A,samples:R}}function hm(i){const e=this;let t=null,n=0,r=!1,a=!1;const s=new ei,l=new Ke,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||n!==0||r;return r=h,n=d.length,f},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,h){t=c(d,h,0)},this.setState=function(d,h,f){const x=d.clippingPlanes,b=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!r||x===null||x.length===0||a&&!p)a?c(null):o();else{const S=a?0:n,w=S*4;let M=g.clippingState||null;u.value=M,M=c(x,h,w,f);for(let A=0;A!==w;++A)M[A]=t[A];g.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=S}};function o(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(d,h,f,x){const b=d!==null?d.length:0;let p=null;if(b!==0){if(p=u.value,x!==!0||p===null){const g=f+b*4,S=h.matrixWorldInverse;l.getNormalMatrix(S),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,M=f;w!==b;++w,M+=4)s.copy(d[w]).applyMatrix4(S,l),s.normal.toArray(p,M),p[M+3]=s.constant}u.value=p,u.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,p}}class Po extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Hc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ot(5,5,5),a=new Mi({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:zi});a.uniforms.tEquirect.value=t;const s=new ke(r,a),l=t.minFilter;return t.minFilter===ii&&(t.minFilter=Jt),new so(1,10,this).update(e,s),t.minFilter=l,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}}const El=256,fm=3,pm=20,Zc=256,Jc=16,mm=3,gm=new X,xm=new rt;class xa{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new so(1,10,null),this._boxMesh=new ke(new Ot(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){const{size:s=256,position:l=gm}=a,u=this._renderer;this._setSize(s);const o=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const d=u.autoClear,h=u.autoClearColor,f=u.autoClearDepth,x=u.autoClearStencil,b=e.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,b===null&&(e.background=u.getClearColor(xm));const p=new so(n,r,c);return p.position.copy(l),p.update(u,e),u.autoClear=d,u.autoClearColor=h,u.autoClearDepth=f,u.autoClearStencil=x,e.background=b,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(o,t)),this._applyPMREM(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(El,Gu(e))}_fromTexture(e,t){e.mapping===Hi||e.mapping===or?this._setSize(e.image.length===0?El:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Tl(e,!1,!1),n=Math.log2(e)-fm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=e,a.activeMipmapLevel=t;const s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Hi||e.mapping===or?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=bm(),this._integrationMaterial=vm());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Jc);for(let s=0;s<=n;s++){const l=xa.lodToRoughness(s,n);if(s>n-mm)a.roughness.value=l,this._renderCube(e,s,this._integrationMaterial);else{const u=l>0?Math.log2(t)+.5*Math.log2(6/(Zc*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=u,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_m());const n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(a,0,n)}}function Tl(i,e,t){return new Po(i,{minFilter:ii,generateMipmaps:e,type:Fn,colorSpace:fa,depthBuffer:t})}function xr(i,e,t){return new Mi({name:i,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:Qt,blending:zi,depthTest:!1,depthWrite:!1})}function bm(){return xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zc}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vm(){return xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jc}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _m(){return xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Rl(){return xr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Cl(){return xr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Sm(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,f=!1){return h==null?null:f?s(h):a(h)}function a(h){if(h&&h.isTexture){const f=h.mapping;if(f===La||f===Ua)if(e.has(h)){const x=e.get(h).texture;return l(x,h.mapping)}else{const x=h.image;if(x&&x.height>0){const b=new Po(x.height);return b.fromEquirectangularTexture(i,h),e.set(h,b),h.addEventListener("dispose",o),l(b.texture,h.mapping)}else return null}}return h}function s(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const f=h.mapping,x=f===La||f===Ua,b=f===Hi||f===or;if(x||b){let p=t.get(h);const g=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new xa(i)),p=x?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{const S=h.image;return x&&S&&S.height>0||b&&S&&u(S)?(n===null&&(n=new xa(i)),p=x?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",c),p.texture):null}}}return h}function l(h,f){return f===La?h.mapping=Hi:f===Ua&&(h.mapping=or),h}function u(h){let f=0;const x=6;for(let b=0;b<x;b++)h[b]!==void 0&&f++;return f===x}function o(h){const f=h.target;f.removeEventListener("dispose",o);const x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function c(h){const f=h.target;f.removeEventListener("dispose",c);const x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function ym(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&ea("WebGLRenderer: "+n+" extension not supported."),r}}}function Mm(i,e,t,n){const r={},a=new WeakMap,s=new FinalizationRegistry(x=>delete r[x]);function l(x){u(x.target)}function u(x){x.index!==null&&e.remove(x.index);for(const p in x.attributes)e.remove(x.attributes[p]);x.removeEventListener("dispose",l),delete r[x.id],s.unregister(x);const b=a.get(x);b&&(e.remove(b),a.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function o(x,b){return r[b.id]!==void 0||(b.addEventListener("dispose",l),r[b.id]=new WeakRef(b),s.register(b,b.id,b),t.memory.geometries++),b}function c(x){const b=x.attributes;for(const p in b)e.update(b[p],i.ARRAY_BUFFER)}function d(x){const b=x.index,p=x.attributes.position;let g=0;if(p===void 0)return;const S=b!==null?b.array.length:p.array.length/3-1,w=p.count>=65535?zc:kc,M=new w(Math.ceil(S/3)*6,1),A=M.array;if(b!==null){const _=b.array;g=b.version;for(let E=0,I=0;E<S;E+=3){const P=_[E+0],F=_[E+1],L=_[E+2];A[I++]=P,A[I++]=F,A[I++]=F,A[I++]=L,A[I++]=L,A[I++]=P}}else{g=p.version;for(let _=0,E=0;_<S;_+=3){const I=_+0,P=_+1,F=_+2;A[E++]=I,A[E++]=P,A[E++]=P,A[E++]=F,A[E++]=F,A[E++]=I}}M.version=g;const R=a.get(x);R&&e.remove(R),a.set(x,M)}function h(x){const b=a.get(x);if(b){const p=x.index;p!==null&&b.version<p.version&&d(x)}else d(x);return a.get(x)}function f(){for(const x in r){const b=r[x].deref();b!==void 0&&u(b)}}return{get:o,update:c,getWireframeAttribute:h,dispose:f}}function wm(i,e,t){let n;function r(d){n=d}let a,s;function l(d){a=d.type,s=d.bytesPerElement}function u(d,h){i.drawElements(n,h,a,d*s),t.update(h,n,1)}function o(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,a,d*s,f),t.update(h,n,f))}function c(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,a,d,0,f);let b=0;for(let p=0;p<f;p++)b+=h[p];t.update(b,n,1)}this.setMode=r,this.setIndex=l,this.render=u,this.renderInstances=o,this.renderMultiDraw=c}function Am(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,s,l){switch(t.calls++,s){case i.TRIANGLES:t.triangles+=l*(a/3);break;case i.LINES:t.lines+=l*(a/2);break;case i.LINE_STRIP:t.lines+=l*(a-1);break;case i.LINE_LOOP:t.lines+=l*a;break;case i.POINTS:t.points+=l*a;break;default:ot("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Em(i,e,t){const n=new WeakMap,r=new wt;function a(s,l,u){const o=s.morphTargetInfluences,c=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=c!==void 0?c.length:0;let h=n.get(l);if(h===void 0||h.count!==d){let I=function(){_.dispose(),n.delete(l),l.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();const f=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,b=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],S=l.morphAttributes.color||[];let w=0;f===!0&&(w=1),x===!0&&(w=2),b===!0&&(w=3);let M=l.attributes.position.count*w,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const R=new Float32Array(M*A*4*d),_=new Uc(R,M,A,d);_.type=Pn,_.needsUpdate=!0;const E=w*4;for(let P=0;P<d;P++){const F=p[P],L=g[P],V=S[P],C=M*A*4*P;for(let H=0;H<F.count;H++){const W=H*E;f===!0&&(r.fromBufferAttribute(F,H),R[C+W+0]=r.x,R[C+W+1]=r.y,R[C+W+2]=r.z,R[C+W+3]=0),x===!0&&(r.fromBufferAttribute(L,H),R[C+W+4]=r.x,R[C+W+5]=r.y,R[C+W+6]=r.z,R[C+W+7]=0),b===!0&&(r.fromBufferAttribute(V,H),R[C+W+8]=r.x,R[C+W+9]=r.y,R[C+W+10]=r.z,R[C+W+11]=V.itemSize===4?r.w:1)}}h={count:d,texture:_,size:new We(M,A)},n.set(l,h),l.addEventListener("dispose",I)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let f=0;for(let b=0;b<o.length;b++)f+=o[b];const x=l.morphTargetsRelative?1:1-f;u.getUniforms().setValue(i,"morphTargetBaseInfluence",x),u.getUniforms().setValue(i,"morphTargetInfluences",o)}u.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:a}}function Tm(i,e,t,n,r){let a=new WeakMap;function s(o){const c=r.render.frame,d=o.geometry,h=e.get(o,d);if(a.get(h)!==c&&(e.update(h),a.set(h,c)),o.isInstancedMesh&&(o.hasEventListener("dispose",u)===!1&&o.addEventListener("dispose",u),a.get(o)!==c&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),a.set(o,c))),o.isSkinnedMesh){const f=o.skeleton;a.get(f)!==c&&(f.update(),a.set(f,c))}return h}function l(){a=new WeakMap}function u(o){const c=o.target;c.removeEventListener("dispose",u),n.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:l}}const Rm={[bc]:"LINEAR_TONE_MAPPING",[vc]:"REINHARD_TONE_MAPPING",[_c]:"CINEON_TONE_MAPPING",[go]:"ACES_FILMIC_TONE_MAPPING",[yc]:"AGX_TONE_MAPPING",[Mc]:"NEUTRAL_TONE_MAPPING",[Sc]:"CUSTOM_TONE_MAPPING"};function Cm(i,e,t,n,r,a){const s=new In(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,u=null,o=null;const c=new en;c.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new lt([0,2,0,0,2,0],2));const d=new bh({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new ke(c,d),f=new Kc(-1,1,1,-1,0,1);let x=null,b=null,p=!1,g,S=null,w=[],M=!1;this.setSize=function(A,R){s.setSize(A,R),l!==null&&l.setSize(A,R),u!==null&&u.setSize(A,R);for(let _=0;_<w.length;_++){const E=w[_];E.setSize&&E.setSize(A,R)}},this.setEffects=function(A){w=A,M=w.length>0&&w[0].isRenderPass===!0;const R=s.width,_=s.height;w.length>0&&l===null&&(l=new In(R,_,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),u=new In(R,_,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));const E=r===!0&&w.some(I=>I.needsDepthTexture===!0);E!==(s.depthTexture!==null)&&(E===!0&&o===null&&(o=new Vi(R,_),a===!0&&(o.format=ri,o.type=Wi)),s.dispose(),s.depthTexture=E?o:null,s.resolveDepthBuffer=E,s.storeMultisampledDepthBuffer=E);for(let I=0;I<w.length;I++){const P=w[I];P.setSize&&P.setSize(R,_),E&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(o)}},this.begin=function(A,R){if(p||A.toneMapping===Wn&&w.length===0)return!1;if(S=R,R!==null){const _=R.width,E=R.height;(s.width!==_||s.height!==E)&&this.setSize(_,E)}return M===!1&&A.setRenderTarget(s),g=A.toneMapping,A.toneMapping=Wn,!0},this.hasRenderPass=function(){return M},this.end=function(A,R){A.toneMapping=g,p=!0;let _=s,E=l;for(let I=0;I<w.length;I++){const P=w[I];P.enabled!==!1&&(P.render(A,E,_,R),P.needsSwap!==!1&&(_=E,E=E===l?u:l))}if(x!==A.outputColorSpace||b!==A.toneMapping){x=A.outputColorSpace,b=A.toneMapping,d.defines={},it.getTransfer(x)===ut&&(d.defines.SRGB_TRANSFER="");const I=Rm[b];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(S),A.render(h,f),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){s.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),c.dispose(),d.dispose()}}const Qc=new Yt,ed=new Vi(1,1),td=new Wc(1),nd=new Uc,id=new Yu,rd=new Hc,Pl=[],Nl=[],Il=new Float32Array(16),Dl=new Float32Array(9),Fl=new Float32Array(4);function Xi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let a=Pl[r];if(a===void 0&&(a=new Float32Array(r),Pl[r]=a),e!==0){n.toArray(a,0);for(let s=1,l=0;s!==e;++s)l+=t,i[s].toArray(a,l)}return a}function It(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ta(i,e){let t=Nl[e];t===void 0&&(t=new Int32Array(e),Nl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Pm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Nm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function Im(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function Dm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function Fm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,n))return;Fl.set(n),i.uniformMatrix2fv(this.addr,!1,Fl),Dt(t,n)}}function Lm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,n))return;Dl.set(n),i.uniformMatrix3fv(this.addr,!1,Dl),Dt(t,n)}}function Um(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,n))return;Il.set(n),i.uniformMatrix4fv(this.addr,!1,Il),Dt(t,n)}}function Om(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Bm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function km(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function zm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function Gm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Hm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function Wm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function Vm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function Ra(i){return i.version===0&&(i.compareFunction=Fc,i.needsUpdate=!0),i}function jm(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_2D_SHADOW?a=Ra(ed):a=Qc,t.setTexture2D(e||a,r)}function qm(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||id,r)}function Xm(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ra(td):a=rd,t.setTextureCube(e||a,r)}function Km(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||nd,r)}function Ym(i){switch(i){case 5126:return Pm;case 35664:return Nm;case 35665:return Im;case 35666:return Dm;case 35674:return Fm;case 35675:return Lm;case 35676:return Um;case 5124:case 35670:return Om;case 35667:case 35671:return Bm;case 35668:case 35672:return km;case 35669:case 35673:return zm;case 5125:return Gm;case 36294:return Hm;case 36295:return Wm;case 36296:return Vm;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return Km}}function $m(i,e){i.uniform1fv(this.addr,e)}function Zm(i,e){const t=Xi(e,this.size,2);i.uniform2fv(this.addr,t)}function Jm(i,e){const t=Xi(e,this.size,3);i.uniform3fv(this.addr,t)}function Qm(i,e){const t=Xi(e,this.size,4);i.uniform4fv(this.addr,t)}function eg(i,e){const t=Xi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function tg(i,e){const t=Xi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ng(i,e){const t=Xi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ig(i,e){i.uniform1iv(this.addr,e)}function rg(i,e){i.uniform2iv(this.addr,e)}function ag(i,e){i.uniform3iv(this.addr,e)}function sg(i,e){i.uniform4iv(this.addr,e)}function og(i,e){i.uniform1uiv(this.addr,e)}function lg(i,e){i.uniform2uiv(this.addr,e)}function cg(i,e){i.uniform3uiv(this.addr,e)}function dg(i,e){i.uniform4uiv(this.addr,e)}function ug(i,e,t){const n=this.cache,r=e.length,a=Ta(t,r);It(n,a)||(i.uniform1iv(this.addr,a),Dt(n,a));let s;this.type===i.SAMPLER_2D_SHADOW?s=Ra(ed):s=Qc;for(let l=0;l!==r;++l)t.setTexture2D(e[l]||s,a[l])}function hg(i,e,t){const n=this.cache,r=e.length,a=Ta(t,r);It(n,a)||(i.uniform1iv(this.addr,a),Dt(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||id,a[s])}function fg(i,e,t){const n=this.cache,r=e.length,a=Ta(t,r);It(n,a)||(i.uniform1iv(this.addr,a),Dt(n,a));let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Ra(td):s=rd;for(let l=0;l!==r;++l)t.setTextureCube(e[l]||s,a[l])}function pg(i,e,t){const n=this.cache,r=e.length,a=Ta(t,r);It(n,a)||(i.uniform1iv(this.addr,a),Dt(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||nd,a[s])}function mg(i){switch(i){case 5126:return $m;case 35664:return Zm;case 35665:return Jm;case 35666:return Qm;case 35674:return eg;case 35675:return tg;case 35676:return ng;case 5124:case 35670:return ig;case 35667:case 35671:return rg;case 35668:case 35672:return ag;case 35669:case 35673:return sg;case 5125:return og;case 36294:return lg;case 36295:return cg;case 36296:return dg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return pg}}class gg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ym(t.type)}}class xg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mg(t.type)}}class bg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let a=0,s=r.length;a!==s;++a){const l=r[a];l.setValue(e,t[l.id],n)}}}const cs=/(\w+)(\])?(\[|\.)?/g;function Ll(i,e){i.seq.push(e),i.map[e.id]=e}function vg(i,e,t){const n=i.name,r=n.length;for(cs.lastIndex=0;;){const a=cs.exec(n),s=cs.lastIndex;let l=a[1];const u=a[2]==="]",o=a[3];if(u&&(l=l|0),o===void 0||o==="["&&s+2===r){Ll(t,o===void 0?new gg(l,i,e):new xg(l,i,e));break}else{let d=t.map[l];d===void 0&&(d=new bg(l),Ll(t,d)),t=d}}}class ta{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const l=e.getActiveUniform(t,s),u=e.getUniformLocation(t,l.name);vg(l,u,this)}const r=[],a=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){const a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){const l=t[a],u=n[l.id];u.needsUpdate!==!1&&l.setValue(e,u.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,a=e.length;r!==a;++r){const s=e[r];s.id in t&&n.push(s)}return n}}function Ul(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const _g=37297;let Sg=0;function yg(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){const l=s+1;n.push(`${l===e?">":" "} ${l}: ${t[s]}`)}return n.join(`
`)}const Ol=new Ke;function Mg(i){it._getMatrix(Ol,it.workingColorSpace,i);const e=`mat3( ${Ol.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case pa:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const l=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+yg(i.getShaderSource(e),l)}else return a}function wg(i,e){const t=Mg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Ag={[bc]:"Linear",[vc]:"Reinhard",[_c]:"Cineon",[go]:"ACESFilmic",[yc]:"AgX",[Mc]:"Neutral",[Sc]:"Custom"};function Eg(i,e){const t=Ag[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Gr=new X;function Tg(){it.getLuminanceCoefficients(Gr);const i=Gr.x.toFixed(4),e=Gr.y.toFixed(4),t=Gr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ir).join(`
`)}function Cg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Pg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const a=i.getActiveAttrib(e,r),s=a.name;let l=1;a.type===i.FLOAT_MAT2&&(l=2),a.type===i.FLOAT_MAT3&&(l=3),a.type===i.FLOAT_MAT4&&(l=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:l}}return t}function ir(i){return i!==""}function kl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function zl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function oo(i){return i.replace(Ng,Ig)}function Ig(i,e){const t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return oo(t)}const Dg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gl(i){return i.replace(Dg,Fg)}function Fg(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Hl(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Lg={[Yr]:"SHADOWMAP_TYPE_PCF",[nr]:"SHADOWMAP_TYPE_VSM"};function Ug(i){return Lg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Og={[or]:"ENVMAP_MODE_REFRACTION"};function Bg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Og[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const kg={[xc]:"ENVMAP_BLENDING_MULTIPLY",[wu]:"ENVMAP_BLENDING_MIX",[Au]:"ENVMAP_BLENDING_ADD"};function zg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":kg[i.combine]||"ENVMAP_BLENDING_NONE"}function Gg(i,e,t,n){const r=i.getContext(),a=t.defines;let s=t.vertexShader,l=t.fragmentShader;const u=Ug(t),o=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Bg(t),d=zg(t),h=Rg(t),f=Cg(a),x=r.createProgram();let b,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ir).join(`
`),b.length>0&&(b+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ir).join(`
`),p.length>0&&(p+=`
`)):(b=[Hl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ir).join(`
`),p=[Hl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wn?"#define TONE_MAPPING":"",t.toneMapping!==Wn?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Wn?Eg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,wg("linearToOutputTexel",t.outputColorSpace),Tg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ir).join(`
`)),s=oo(s),s=kl(s,t),s=zl(s,t),l=oo(l),l=kl(l,t),l=zl(l,t),s=Gl(s),l=Gl(l),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",t.glslVersion===nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=g+b+s,w=g+p+l,M=Ul(r,r.VERTEX_SHADER,S),A=Ul(r,r.FRAGMENT_SHADER,w);r.attachShader(x,M),r.attachShader(x,A),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(P){if(i.debug.checkShaderErrors){const F=r.getProgramInfoLog(x)||"",L=r.getShaderInfoLog(M)||"",V=r.getShaderInfoLog(A)||"",C=F.trim(),H=L.trim(),W=V.trim();let B=!0,z=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,M,A);else{const N=Bl(r,M,"vertex"),G=Bl(r,A,"fragment");ot("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+C+`
`+N+`
`+G)}else C!==""?Xe("WebGLProgram: Program Info Log:",C):(H===""||W==="")&&(z=!1);z&&(P.diagnostics={runnable:B,programLog:C,vertexShader:{log:H,prefix:b},fragmentShader:{log:W,prefix:p}})}r.deleteShader(M),r.deleteShader(A),_=new ta(r,x),E=Pg(r,x)}let _;this.getUniforms=function(){return _===void 0&&R(this),_};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(x,_g)),I},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=A,this}let Hg=0;class Wg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Vg(e),t.set(e,n)),n}}class Vg{constructor(e){this.id=Hg++,this.code=e,this.usedTimes=0}}function jg(i){return i===yi||i===ua||i===ha}function qg(i,e,t,n,r,a){const s=new Oc,l=new Wg,u=new Set,o=[],c=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return u.add(_),_===0?"uv":`uv${_}`}function x(_,E,I,P,F,L){const V=P.fog,C=F.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=e.get(_.envMap||H,W),z=h[_.type];let N=n.precision;_.precision!==null&&(N=n.getMaxPrecision(_.precision),N!==_.precision&&Xe("WebGLProgram.getParameters:",_.precision,"not supported, using",N,"instead."));const G=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,K=G!==void 0?G.length:0;let ie=0;C.morphAttributes.position!==void 0&&(ie=1),C.morphAttributes.normal!==void 0&&(ie=2),C.morphAttributes.color!==void 0&&(ie=3);let ae,j,se,oe;if(z){const Ae=wn[z];ae=Ae.vertexShader,j=Ae.fragmentShader}else{ae=_.vertexShader,j=_.fragmentShader;const Ae=l.getVertexShaderStage(_),dt=l.getFragmentShaderStage(_);l.update(_,Ae,dt),se=Ae.id,oe=dt.id}const Te=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),Ue=F.isInstancedMesh===!0,$e=F.isBatchedMesh===!0,Me=!!_.map,me=!!_.matcap,Ge=!!B,$=Ge&&B.isPMREMTexture===!0,de=!!_.aoMap,we=!!_.lightMap,Le=!!_.bumpMap&&_.wireframe===!1,Pe=!!_.normalMap,qe=!!_.displacementMap,De=!!_.emissiveMap,Ve=!!_.metalnessMap,ct=!!_.roughnessMap,mt=_.anisotropy>0,k=_.clearcoat>0,Tt=_.diffuseRoughness>0,gt=_.dispersion>0,xt=_.retroreflectivity>0,ve=_.iridescence>0,Rt=_.sheen>0,He=_.transmission>0,je=mt&&!!_.anisotropyMap,v=k&&!!_.clearcoatMap,y=k&&!!_.clearcoatNormalMap,U=k&&!!_.clearcoatRoughnessMap,ne=Tt&&!!_.diffuseRoughnessMap,ee=ve&&!!_.iridescenceMap,he=ve&&!!_.iridescenceThicknessMap,fe=Rt&&!!_.sheenColorMap,Q=Rt&&!!_.sheenRoughnessMap,te=!!_.specularMap,ge=!!_.specularColorMap,D=!!_.specularIntensityMap,re=He&&!!_.transmissionMap,J=He&&!!_.thicknessMap,_e=!!_.gradientMap,pe=!!_.alphaMap,xe=_.alphaTest>0,Be=!!_.alphaHash,Je=!!_.extensions;let ue=Wn;_.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(ue=i.toneMapping);const ze=$?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ze={shaderID:z,shaderType:_.type,shaderName:_.name,vertexShader:ae,fragmentShader:j,defines:_.defines,customVertexShaderID:se,customFragmentShaderID:oe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:N,batching:$e,batchingColor:$e&&F._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&F.instanceColor!==null,instancingMorph:Ue&&F.morphTexture!==null,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Me,matcap:me,envMap:Ge,envMapMode:Ge&&B.mapping,envMapPMREM:$,envMapMaxLod:$?ze.length-1:null,envMapSize:$?ze[0].width:null,aoMap:de,lightMap:we,bumpMap:Le,normalMap:Pe,displacementMap:qe,emissiveMap:De,normalMapObjectSpace:Pe&&_.normalMapType===Ru,normalMapTangentSpace:Pe&&_.normalMapType===ro,packedNormalMap:Pe&&_.normalMapType===ro&&jg(_.normalMap.format),metalnessMap:Ve,roughnessMap:ct,anisotropy:mt,anisotropyMap:je,clearcoat:k,clearcoatMap:v,clearcoatNormalMap:y,clearcoatRoughnessMap:U,diffuseRoughness:Tt,diffuseRoughnessMap:ne,dispersion:gt,retroreflection:xt,iridescence:ve,iridescenceMap:ee,iridescenceThicknessMap:he,sheen:Rt,sheenColorMap:fe,sheenRoughnessMap:Q,specularMap:te,specularColorMap:ge,specularIntensityMap:D,transmission:He,transmissionMap:re,thicknessMap:J,gradientMap:_e,opaque:_.transparent===!1&&_.blending===rr&&_.alphaToCoverage===!1,alphaMap:pe,alphaTest:xe,alphaHash:Be,combine:_.combine,mapUv:Me&&f(_.map.channel),aoMapUv:de&&f(_.aoMap.channel),lightMapUv:we&&f(_.lightMap.channel),bumpMapUv:Le&&f(_.bumpMap.channel),normalMapUv:Pe&&f(_.normalMap.channel),displacementMapUv:qe&&f(_.displacementMap.channel),emissiveMapUv:De&&f(_.emissiveMap.channel),metalnessMapUv:Ve&&f(_.metalnessMap.channel),roughnessMapUv:ct&&f(_.roughnessMap.channel),anisotropyMapUv:je&&f(_.anisotropyMap.channel),clearcoatMapUv:v&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(_.sheenRoughnessMap.channel),specularMapUv:te&&f(_.specularMap.channel),specularColorMapUv:ge&&f(_.specularColorMap.channel),specularIntensityMapUv:D&&f(_.specularIntensityMap.channel),transmissionMapUv:re&&f(_.transmissionMap.channel),thicknessMapUv:J&&f(_.thicknessMap.channel),alphaMapUv:pe&&f(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Pe||mt),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!C.attributes.uv&&(Me||pe),fog:!!V,useFog:_.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&Pe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:le,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ie,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:L.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:Me&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===ut,decodeVideoTextureEmissive:De&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===ut,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Tn,flipSided:_.side===Qt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Je&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&_.extensions.multiDraw===!0||$e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ze.vertexUv1s=u.has(1),Ze.vertexUv2s=u.has(2),Ze.vertexUv3s=u.has(3),u.clear(),Ze}function b(_){const E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(const I in _.defines)E.push(I),E.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(p(E,_),g(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function p(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function g(_,E){s.disableAll(),E.instancing&&s.enable(0),E.instancingColor&&s.enable(1),E.instancingMorph&&s.enable(2),E.matcap&&s.enable(3),E.envMap&&s.enable(4),E.normalMapObjectSpace&&s.enable(5),E.normalMapTangentSpace&&s.enable(6),E.clearcoat&&s.enable(7),E.iridescence&&s.enable(8),E.alphaTest&&s.enable(9),E.vertexColors&&s.enable(10),E.vertexAlphas&&s.enable(11),E.vertexUv1s&&s.enable(12),E.vertexUv2s&&s.enable(13),E.vertexUv3s&&s.enable(14),E.vertexTangents&&s.enable(15),E.anisotropy&&s.enable(16),E.alphaHash&&s.enable(17),E.batching&&s.enable(18),E.dispersion&&s.enable(19),E.retroreflection&&s.enable(24),E.diffuseRoughness&&s.enable(25),E.batchingColor&&s.enable(20),E.gradientMap&&s.enable(21),E.packedNormalMap&&s.enable(22),E.vertexNormals&&s.enable(23),_.push(s.mask),s.disableAll(),E.fog&&s.enable(0),E.useFog&&s.enable(1),E.flatShading&&s.enable(2),E.logarithmicDepthBuffer&&s.enable(3),E.reversedDepthBuffer&&s.enable(4),E.skinning&&s.enable(5),E.morphTargets&&s.enable(6),E.morphNormals&&s.enable(7),E.morphColors&&s.enable(8),E.premultipliedAlpha&&s.enable(9),E.shadowMapEnabled&&s.enable(10),E.doubleSided&&s.enable(11),E.flipSided&&s.enable(12),E.useDepthPacking&&s.enable(13),E.dithering&&s.enable(14),E.transmission&&s.enable(15),E.sheen&&s.enable(16),E.opaque&&s.enable(17),E.pointsUvs&&s.enable(18),E.decodeVideoTexture&&s.enable(19),E.decodeVideoTextureEmissive&&s.enable(20),E.alphaToCoverage&&s.enable(21),E.numLightProbeGrids>0&&s.enable(22),E.hasPositionAttribute&&s.enable(23),_.push(s.mask)}function S(_){const E=h[_.type];let I;if(E){const P=wn[E];I=mh.clone(P.uniforms)}else I=_.uniforms;return I}function w(_,E){let I=c.get(E);return I!==void 0?++I.usedTimes:(I=new Gg(i,E,_,r),o.push(I),c.set(E,I)),I}function M(_){if(--_.usedTimes===0){const E=o.indexOf(_);o[E]=o[o.length-1],o.pop(),c.delete(_.cacheKey),_.destroy()}}function A(_){l.remove(_)}function R(){l.dispose()}return{getParameters:x,getProgramCacheKey:b,getUniforms:S,acquireProgram:w,releaseProgram:M,releaseShaderCache:A,programs:o,dispose:R}}function Xg(){let i=new WeakMap;function e(s){return i.has(s)}function t(s){let l=i.get(s);return l===void 0&&(l={},i.set(s,l)),l}function n(s){i.delete(s)}function r(s,l,u){i.get(s)[l]=u}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:a}}function Kg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Wl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vl(){const i=[];let e=0;const t=[],n=[],r=[];function a(){e=0,t.length=0,n.length=0,r.length=0}function s(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function l(h,f,x,b,p,g){let S=i[e];return S===void 0?(S={id:h.id,object:h,geometry:f,material:x,materialVariant:s(h),groupOrder:b,renderOrder:h.renderOrder,z:p,group:g},i[e]=S):(S.id=h.id,S.object=h,S.geometry=f,S.material=x,S.materialVariant=s(h),S.groupOrder=b,S.renderOrder=h.renderOrder,S.z=p,S.group=g),e++,S}function u(h,f,x,b,p,g,S){S.reversedDepth===!0&&(p=-p);const w=l(h,f,x,b,p,g);x.transmission>0?n.push(w):x.transparent===!0?r.push(w):t.push(w)}function o(h,f,x,b,p,g){const S=l(h,f,x,b,p,g);x.transmission>0?n.unshift(S):x.transparent===!0?r.unshift(S):t.unshift(S)}function c(h,f){t.length>1&&t.sort(h||Kg),n.length>1&&n.sort(f||Wl),r.length>1&&r.sort(f||Wl)}function d(){for(let h=e,f=i.length;h<f;h++){const x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:r,init:a,push:u,unshift:o,finish:d,sort:c}}function Yg(){let i=new WeakMap;function e(n,r){const a=i.get(n);let s;return a===void 0?(s=new Vl,i.set(n,[s])):r>=a.length?(s=new Vl,a.push(s)):s=a[r],s}function t(){i=new WeakMap}return{get:e,dispose:t}}function $g(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new rt};break;case"SpotLight":t={position:new X,direction:new X,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function Zg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Jg=0;function Qg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function e0(i){const e=new $g,t=Zg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new X);const r=new X,a=new At,s=new At;function l(o){let c=0,d=0,h=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let f=0,x=0,b=0,p=0,g=0,S=0,w=0,M=0,A=0,R=0,_=0,E=0,I=0,P=0;o.sort(Qg);for(let L=0,V=o.length;L<V;L++){const C=o[L],H=C.color,W=C.intensity,B=C.distance;let z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===yi?z=C.shadow.map.texture:z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)c+=H.r*W,d+=H.g*W,h+=H.b*W;else if(C.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(C.sh.coefficients[N],W);P++}else if(C.isSunLight){const N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const G=C.shadow,K=t.get(C);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[x]=K,n.sunShadowMap[x]=z;const ie=G.getViewportCount();for(let ae=0;ae<ie;ae++)n.sunShadowMatrix[b+ae]=G.getMatrix(ae),n.sunShadowCascade[b+ae]=G._cascadeData[ae];b+=ie,x++}n.sun[f]=N,f++}else if(C.isDirectionalLight){const N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const G=C.shadow,K=t.get(C);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,n.directionalShadow[p]=K,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=C.shadow.matrix,A++}n.directional[p]=N,p++}else if(C.isSpotLight){const N=e.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(H).multiplyScalar(W),N.distance=B,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,n.spot[S]=N;const G=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,G.updateMatrices(C),C.castShadow&&I++),n.spotLightMatrix[S]=G.matrix,C.castShadow){const K=t.get(C);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,n.spotShadow[S]=K,n.spotShadowMap[S]=z,_++}S++}else if(C.isRectAreaLight){const N=e.get(C);N.color.copy(H).multiplyScalar(W),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),n.rectArea[w]=N,w++}else if(C.isPointLight){const N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){const G=C.shadow,K=t.get(C);K.shadowIntensity=G.intensity,K.shadowBias=G.bias,K.shadowNormalBias=G.normalBias,K.shadowRadius=G.radius,K.shadowMapSize=G.mapSize,K.shadowCameraNear=G.camera.near,K.shadowCameraFar=G.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=C.shadow.matrix,R++}n.point[g]=N,g++}else if(C.isHemisphereLight){const N=e.get(C);N.skyColor.copy(C.color).multiplyScalar(W),N.groundColor.copy(C.groundColor).multiplyScalar(W),n.hemi[M]=N,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=h;const F=n.hash;(F.sunLength!==f||F.directionalLength!==p||F.pointLength!==g||F.spotLength!==S||F.rectAreaLength!==w||F.hemiLength!==M||F.numSunShadows!==x||F.numDirectionalShadows!==A||F.numPointShadows!==R||F.numSpotShadows!==_||F.numSpotMaps!==E||F.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=p,n.spot.length=S,n.rectArea.length=w,n.point.length=g,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+E-I,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=P,F.sunLength=f,F.directionalLength=p,F.pointLength=g,F.spotLength=S,F.rectAreaLength=w,F.hemiLength=M,F.numSunShadows=x,F.numDirectionalShadows=A,F.numPointShadows=R,F.numSpotShadows=_,F.numSpotMaps=E,F.numLightProbes=P,n.version=Jg++)}function u(o,c){let d=0,h=0,f=0,x=0,b=0,p=0;const g=c.matrixWorldInverse;for(let S=0,w=o.length;S<w;S++){const M=o[S];if(M.isSunLight){const A=n.sun[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),d++}else if(M.isDirectionalLight){const A=n.directional[h];A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(g),h++}else if(M.isSpotLight){const A=n.spot[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(g),x++}else if(M.isRectAreaLight){const A=n.rectArea[b];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),s.identity(),a.copy(M.matrixWorld),a.premultiply(g),s.extractRotation(a),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(s),A.halfHeight.applyMatrix4(s),b++}else if(M.isPointLight){const A=n.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const A=n.hemi[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:l,setupView:u,state:n}}function jl(i){const e=new e0(i),t=[],n=[],r=[];function a(d){c.camera=d,t.length=0,n.length=0,r.length=0}function s(d){d.isLightProbeGrid?r.push(d):t.push(d)}function l(d){n.push(d)}function u(){e.setup(t),r.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function o(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:c,setupLights:u,setupLightsView:o,pushLight:s,pushShadow:l}}function t0(i){let e=new WeakMap;function t(r,a=0){const s=e.get(r);let l;return s===void 0?(l=new jl(i),e.set(r,[l])):a>=s.length?(l=new jl(i),s.push(l)):l=s[a],l}function n(){e=new WeakMap}return{get:t,dispose:n}}const n0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,r0=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],a0=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],ql=new At,Qi=new X,ds=new X;function s0(i,e,t){let n=new dr;const r=new We,a=new We,s=new wt,l=new vh,u=new _h,o={},c=t.maxTextureSize,d={[Si]:Qt,[Qt]:Si,[Tn]:Tn},h=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:n0,fragmentShader:i0}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const x=new en;x.setAttribute("position",new bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new ke(x,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yr;let g=this.type;this.render=function(R,_,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;this.type===pc&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yr);const I=i.getRenderTarget(),P=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),L=i.state;L.setBlending(zi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const V=g!==this.type;V&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(H=>H.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,H=R.length;C<H;C++){const W=R[C],B=W.shadow;if(B===void 0){Xe("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const z=B.getFrameExtents();r.multiply(z),a.copy(B.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(a.x=Math.floor(c/z.x),r.x=a.x*z.x,B.mapSize.x=a.x),r.y>c&&(a.y=Math.floor(c/z.y),r.y=a.y*z.y,B.mapSize.y=a.y));const N=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=N,B.map===null||V===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===nr){if(W.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new In(r.x,r.y,{format:yi,type:Fn,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new Vi(r.x,r.y,Pn),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=oi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=kt,B.map.depthTexture.magFilter=kt}else W.isPointLight?(B.map=new Po(r.x),B.map.depthTexture=new Wc(r.x,Dn)):(B.map=new In(r.x,r.y),B.map.depthTexture=new Vi(r.x,r.y,Dn)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=oi,this.type===Yr?(B.map.depthTexture.compareFunction=N?Dc:Ic,B.map.depthTexture.minFilter=Jt,B.map.depthTexture.magFilter=Jt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=kt,B.map.depthTexture.magFilter=kt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);const G=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,E);const K=B.camera.layers.mask&4294967294?B.camera.layers:E.layers;for(let ie=0;ie<G;ie++){const ae=B.getCamera(ie);if(W.isPointLight){const j=B.camera,se=B.matrix,oe=W.distance||j.far;oe!==j.far&&(j.far=oe,j.updateProjectionMatrix()),Qi.setFromMatrixPosition(W.matrixWorld),j.position.copy(Qi),ds.copy(j.position),ds.add(r0[ie]),j.up.copy(a0[ie]),j.lookAt(ds),j.updateMatrixWorld(),se.makeTranslation(-Qi.x,-Qi.y,-Qi.z),ql.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),B._frustum.setFromProjectionMatrix(ql,j.coordinateSystem,j.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ie),i.clear();else{ie===0&&(i.setRenderTarget(B.map),i.clear());const j=B.getViewport(ie);s.set(a.x*j.x,a.y*j.y,a.x*j.z,a.y*j.w),L.viewport(s)}n=B.getFrustum(ie),M(_,E,ae,W,K,this.type)}B.isPointLightShadow!==!0&&this.type===nr&&S(B,E),B.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(I,P,F)};function S(R,_){const E=e.update(b);h.defines.VSM_SAMPLES!==R.blurSamples&&(h.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null?R.mapPass=new In(r.x,r.y,{format:yi,type:Fn}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),h.uniforms.shadow_pass.value=R.map.depthTexture,h.uniforms.resolution.value.set(R.map.width,R.map.height),h.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(_,null,E,h,b,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(_,null,E,f,b,null)}function w(R,_,E,I){let P=null;const F=E.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(F!==void 0)P=F;else if(P=E.isPointLight===!0?u:l,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const L=P.uuid,V=_.uuid;let C=o[L];C===void 0&&(C={},o[L]=C);let H=C[V];H===void 0&&(H=P.clone(),C[V]=H,_.addEventListener("dispose",A)),P=H}if(P.visible=_.visible,P.wireframe=_.wireframe,I===nr?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:d[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const L=i.properties.get(P);L.light=E}return P}function M(R,_,E,I,P,F){if(R.visible===!1)return;if(R.layers.test(P)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&F===nr)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,R.matrixWorld);const C=e.update(R),H=R.material;if(Array.isArray(H)){const W=C.groups;for(let B=0,z=W.length;B<z;B++){const N=W[B],G=H[N.materialIndex];if(G&&G.visible){const K=w(R,G,I,F);R.onBeforeShadow(i,R,_,E,C,K,N),i.renderBufferDirect(E,null,C,K,R,N),R.onAfterShadow(i,R,_,E,C,K,N)}}}else if(H.visible){const W=w(R,H,I,F);R.onBeforeShadow(i,R,_,E,C,W,null),i.renderBufferDirect(E,null,C,W,R,null),R.onAfterShadow(i,R,_,E,C,W,null)}}const V=R.children;for(let C=0,H=V.length;C<H;C++)M(V[C],_,E,I,P,F)}function A(R){R.target.removeEventListener("dispose",A);for(const E in o){const I=o[E],P=R.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}}function o0(i,e){function t(){let D=!1;const re=new wt;let J=null;const _e=new wt(0,0,0,0);return{setMask:function(pe){J!==pe&&!D&&(i.colorMask(pe,pe,pe,pe),J=pe)},setLocked:function(pe){D=pe},setClear:function(pe,xe,Be,Je,ue){ue===!0&&(pe*=Je,xe*=Je,Be*=Je),re.set(pe,xe,Be,Je),_e.equals(re)===!1&&(i.clearColor(pe,xe,Be,Je),_e.copy(re))},reset:function(){D=!1,J=null,_e.set(-1,0,0,0)}}}function n(){let D=!1,re=!1,J=null,_e=null,pe=null;return{setReversed:function(xe){if(re!==xe){const Be=e.get("EXT_clip_control");xe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),re=xe;const Je=pe;pe=null,this.setClear(Je)}},getReversed:function(){return re},setTest:function(xe){xe?le(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(xe){J!==xe&&!D&&(i.depthMask(xe),J=xe)},setFunc:function(xe){if(re&&(xe=ku[xe]),_e!==xe){switch(xe){case vs:i.depthFunc(i.NEVER);break;case _s:i.depthFunc(i.ALWAYS);break;case Ss:i.depthFunc(i.LESS);break;case sr:i.depthFunc(i.LEQUAL);break;case ys:i.depthFunc(i.EQUAL);break;case Ms:i.depthFunc(i.GEQUAL);break;case ws:i.depthFunc(i.GREATER);break;case As:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=xe}},setLocked:function(xe){D=xe},setClear:function(xe){pe!==xe&&(pe=xe,re&&(xe=1-xe),i.clearDepth(xe))},reset:function(){D=!1,J=null,_e=null,pe=null,re=!1}}}function r(){let D=!1,re=null,J=null,_e=null,pe=null,xe=null,Be=null,Je=null,ue=null;return{setTest:function(ze){D||(ze?le(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(ze){re!==ze&&!D&&(i.stencilMask(ze),re=ze)},setFunc:function(ze,Ze,Ae){(J!==ze||_e!==Ze||pe!==Ae)&&(i.stencilFunc(ze,Ze,Ae),J=ze,_e=Ze,pe=Ae)},setOp:function(ze,Ze,Ae){(xe!==ze||Be!==Ze||Je!==Ae)&&(i.stencilOp(ze,Ze,Ae),xe=ze,Be=Ze,Je=Ae)},setLocked:function(ze){D=ze},setClear:function(ze){ue!==ze&&(i.clearStencil(ze),ue=ze)},reset:function(){D=!1,re=null,J=null,_e=null,pe=null,xe=null,Be=null,Je=null,ue=null}}}const a=new t,s=new n,l=new r;let u={};const o=new WeakMap;let c={},d={},h={},f=new WeakMap,x=[],b=null,p=!1,g=null,S=null,w=null,M=null,A=null,R=null,_=null,E=new rt(0,0,0),I=0,P=!1,F=null,L=null,V=null,C=null,H=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,z=0;const N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(N)[1]),B=z>=1):N.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),B=z>=2);let G=null,K={};const ie=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),j=new wt().fromArray(ie),se=new wt().fromArray(ae);function oe(D,re,J,_e){const pe=new Uint8Array(4),xe=i.createTexture();i.bindTexture(D,xe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<J;Be++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(re+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return xe}const Te={};Te[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),l.setClear(0),le(i.DEPTH_TEST),s.setFunc(sr),Le(!1),Pe(Jo),le(i.CULL_FACE),de(zi);function le(D){c[D]!==!0&&(i.enable(D),c[D]=!0)}function Ue(D){c[D]!==!1&&(i.disable(D),c[D]=!1)}function $e(D,re){return h[D]!==re?(i.bindFramebuffer(D,re),h[D]=re,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=re),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=re),!0):!1}function Me(D,re){let J=x,_e=!1;if(D){J=f.get(re),J===void 0&&(J=[],f.set(re,J));const pe=D.textures;if(J.length!==pe.length||J[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Be=pe.length;xe<Be;xe++)J[xe]=i.COLOR_ATTACHMENT0+xe;J.length=pe.length,_e=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,_e=!0);_e&&i.drawBuffers(J)}function me(D){return b!==D?(i.useProgram(D),b=D,!0):!1}const Ge={[Bi]:i.FUNC_ADD,[ou]:i.FUNC_SUBTRACT,[lu]:i.FUNC_REVERSE_SUBTRACT};Ge[cu]=i.MIN,Ge[du]=i.MAX;const $={[uu]:i.ZERO,[hu]:i.ONE,[fu]:i.SRC_COLOR,[mc]:i.SRC_ALPHA,[vu]:i.SRC_ALPHA_SATURATE,[xu]:i.DST_COLOR,[mu]:i.DST_ALPHA,[pu]:i.ONE_MINUS_SRC_COLOR,[gc]:i.ONE_MINUS_SRC_ALPHA,[bu]:i.ONE_MINUS_DST_COLOR,[gu]:i.ONE_MINUS_DST_ALPHA,[_u]:i.CONSTANT_COLOR,[Su]:i.ONE_MINUS_CONSTANT_COLOR,[yu]:i.CONSTANT_ALPHA,[Mu]:i.ONE_MINUS_CONSTANT_ALPHA};function de(D,re,J,_e,pe,xe,Be,Je,ue,ze){if(D===zi){p===!0&&(Ue(i.BLEND),p=!1);return}if(p===!1&&(le(i.BLEND),p=!0),D!==su){if(D!==g||ze!==P){if((S!==Bi||A!==Bi)&&(i.blendEquation(i.FUNC_ADD),S=Bi,A=Bi),ze)switch(D){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qo:i.blendFunc(i.ONE,i.ONE);break;case el:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",D);break}else switch(D){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case el:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tl:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",D);break}w=null,M=null,R=null,_=null,E.set(0,0,0),I=0,g=D,P=ze}return}pe=pe||re,xe=xe||J,Be=Be||_e,(re!==S||pe!==A)&&(i.blendEquationSeparate(Ge[re],Ge[pe]),S=re,A=pe),(J!==w||_e!==M||xe!==R||Be!==_)&&(i.blendFuncSeparate($[J],$[_e],$[xe],$[Be]),w=J,M=_e,R=xe,_=Be),(Je.equals(E)===!1||ue!==I)&&(i.blendColor(Je.r,Je.g,Je.b,ue),E.copy(Je),I=ue),g=D,P=!1}function we(D,re){D.side===Tn?Ue(i.CULL_FACE):le(i.CULL_FACE);let J=D.side===Qt;re&&(J=!J),Le(J),D.blending===rr&&D.transparent===!1?de(zi):de(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),a.setMask(D.colorWrite);const _e=D.stencilWrite;l.setTest(_e),_e&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),De(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(D){F!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),F=D)}function Pe(D){D!==ru?(le(i.CULL_FACE),D!==L&&(D===Jo?i.cullFace(i.BACK):D===au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),L=D}function qe(D){D!==V&&(B&&i.lineWidth(D),V=D)}function De(D,re,J){D?(le(i.POLYGON_OFFSET_FILL),(C!==re||H!==J)&&(C=re,H=J,s.getReversed()&&(re=-re,J=-J),i.polygonOffset(re,J))):Ue(i.POLYGON_OFFSET_FILL)}function Ve(D){D?le(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function ct(D){D===void 0&&(D=i.TEXTURE0+W-1),G!==D&&(i.activeTexture(D),G=D)}function mt(D,re,J){J===void 0&&(G===null?J=i.TEXTURE0+W-1:J=G);let _e=K[J];_e===void 0&&(_e={type:void 0,texture:void 0},K[J]=_e),(_e.type!==D||_e.texture!==re)&&(G!==J&&(i.activeTexture(J),G=J),i.bindTexture(D,re||Te[D]),_e.type=D,_e.texture=re)}function k(){const D=K[G];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Tt(){try{i.compressedTexImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function gt(){try{i.compressedTexImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function xt(){try{i.texSubImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function ve(){try{i.texSubImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function Rt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function je(){try{i.texStorage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function v(){try{i.texStorage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function y(){try{i.texImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function U(){try{i.texImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function ne(D){return d[D]!==void 0?d[D]:i.getParameter(D)}function ee(D,re){d[D]!==re&&(i.pixelStorei(D,re),d[D]=re)}function he(D){j.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),j.copy(D))}function fe(D){se.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),se.copy(D))}function Q(D,re){let J=o.get(re);J===void 0&&(J=new WeakMap,o.set(re,J));let _e=J.get(D);_e===void 0&&(_e=i.getUniformBlockIndex(re,D.name),i.uniformBlockBinding(re,_e,_e),J.set(D,_e))}function te(D,re,J){const pe=o.get(re).get(D);u[pe]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,pe,J),u[pe]=J)}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},d={},G=null,K={},h={},u={},f=new WeakMap,x=[],b=null,p=!1,g=null,S=null,w=null,M=null,A=null,R=null,_=null,E=new rt(0,0,0),I=0,P=!1,F=null,L=null,V=null,C=null,H=null,j.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),a.reset(),s.reset(),l.reset()}return{buffers:{color:a,depth:s,stencil:l},enable:le,disable:Ue,bindFramebuffer:$e,drawBuffers:Me,useProgram:me,setBlending:de,setMaterial:we,setFlipSided:Le,setCullFace:Pe,setLineWidth:qe,setPolygonOffset:De,setScissorTest:Ve,activeTexture:ct,bindTexture:mt,unbindTexture:k,compressedTexImage2D:Tt,compressedTexImage3D:gt,texImage2D:y,texImage3D:U,pixelStorei:ee,getParameter:ne,updateUBOMapping:Q,uniformBlockBinding:te,texStorage2D:je,texStorage3D:v,texSubImage2D:xt,texSubImage3D:ve,compressedTexSubImage2D:Rt,compressedTexSubImage3D:He,scissor:he,viewport:fe,reset:ge}}function l0(i,e,t,n,r,a,s){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new We,c=new WeakMap,d=new Set;let h;const f=new WeakMap,x=new Set,b=new FinalizationRegistry(v=>x.delete(v));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(v,y){return p?new OffscreenCanvas(v,y):ma("canvas")}function S(v,y,U){let ne=1;const ee=je(v);if((ee.width>U||ee.height>U)&&(ne=U/Math.max(ee.width,ee.height)),ne<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){const he=Math.floor(ne*ee.width),fe=Math.floor(ne*ee.height);h===void 0&&(h=g(he,fe));const Q=y?g(he,fe):h;return Q.width=he,Q.height=fe,Q.getContext("2d").drawImage(v,0,0,he,fe),Xe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+he+"x"+fe+")."),Q}else return"data"in v&&Xe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),v;return v}function w(v){return v.generateMipmaps}function M(v){i.generateMipmap(v)}function A(v){return v.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?i.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(v,y,U,ne,ee,he=!1){if(v!==null){if(i[v]!==void 0)return i[v];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let fe;ne&&(fe=e.get("EXT_texture_norm16"),fe||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=y;if(y===i.RED&&(U===i.FLOAT&&(Q=i.R32F),U===i.HALF_FLOAT&&(Q=i.R16F),U===i.UNSIGNED_BYTE&&(Q=i.R8),U===i.UNSIGNED_SHORT&&fe&&(Q=fe.R16_EXT),U===i.SHORT&&fe&&(Q=fe.R16_SNORM_EXT)),y===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(Q=i.R8UI),U===i.UNSIGNED_SHORT&&(Q=i.R16UI),U===i.UNSIGNED_INT&&(Q=i.R32UI),U===i.BYTE&&(Q=i.R8I),U===i.SHORT&&(Q=i.R16I),U===i.INT&&(Q=i.R32I)),y===i.RG&&(U===i.FLOAT&&(Q=i.RG32F),U===i.HALF_FLOAT&&(Q=i.RG16F),U===i.UNSIGNED_BYTE&&(Q=i.RG8),U===i.UNSIGNED_SHORT&&fe&&(Q=fe.RG16_EXT),U===i.SHORT&&fe&&(Q=fe.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(Q=i.RG8UI),U===i.UNSIGNED_SHORT&&(Q=i.RG16UI),U===i.UNSIGNED_INT&&(Q=i.RG32UI),U===i.BYTE&&(Q=i.RG8I),U===i.SHORT&&(Q=i.RG16I),U===i.INT&&(Q=i.RG32I)),y===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),U===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),U===i.UNSIGNED_INT&&(Q=i.RGB32UI),U===i.BYTE&&(Q=i.RGB8I),U===i.SHORT&&(Q=i.RGB16I),U===i.INT&&(Q=i.RGB32I)),y===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),U===i.UNSIGNED_INT&&(Q=i.RGBA32UI),U===i.BYTE&&(Q=i.RGBA8I),U===i.SHORT&&(Q=i.RGBA16I),U===i.INT&&(Q=i.RGBA32I)),y===i.RGB&&(U===i.UNSIGNED_SHORT&&fe&&(Q=fe.RGB16_EXT),U===i.SHORT&&fe&&(Q=fe.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),y===i.RGBA){const te=he?pa:it.getTransfer(ee);U===i.FLOAT&&(Q=i.RGBA32F),U===i.HALF_FLOAT&&(Q=i.RGBA16F),U===i.UNSIGNED_BYTE&&(Q=te===ut?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&fe&&(Q=fe.RGBA16_EXT),U===i.SHORT&&fe&&(Q=fe.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(v,y){let U;return v?y===null||y===Dn||y===Wi?U=i.DEPTH24_STENCIL8:y===Pn?U=i.DEPTH32F_STENCIL8:y===lr&&(U=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Dn||y===Wi?U=i.DEPTH_COMPONENT24:y===Pn?U=i.DEPTH_COMPONENT32F:y===lr&&(U=i.DEPTH_COMPONENT16),U}function E(v,y){return w(v)===!0||v.isFramebufferTexture&&v.minFilter!==kt&&v.minFilter!==Jt?Math.log2(Math.max(y.width,y.height))+1:v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?y.mipmaps.length:1}function I(v){const y=new WeakRef(v);n.get(v).__ref=y,x.add(y),b.register(v,y,y)}function P(v){const y=n.get(v).__ref;y!==void 0&&(x.delete(y),b.unregister(y))}function F(v){V(v.target)}function L(v){C(v.target)}function V(v){v.removeEventListener("dispose",F),P(v),W(v),v.isVideoTexture&&c.delete(v),v.isHTMLTexture&&d.delete(v)}function C(v){v.removeEventListener("dispose",L),P(v),z(v)}function H(){for(const v of x){const y=v.deref();y!==void 0&&(y.isRenderTarget===!0?C(y):V(y))}x.clear(),d.clear()}function W(v){const y=n.get(v);if(y.__webglInit===void 0)return;const U=v.source,ne=f.get(U);if(ne){const ee=ne[y.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&B(v),Object.keys(ne).length===0&&f.delete(U)}n.remove(v)}function B(v){const y=n.get(v);i.deleteTexture(y.__webglTexture);const U=v.source,ne=f.get(U);delete ne[y.__cacheKey],s.memory.textures--}function z(v){const y=n.get(v);y.__depthDisposeCallback&&y.__depthDisposeCallback();const U=v.depthTexture;if(U&&U.renderTarget===v&&V(U),v.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(y.__webglFramebuffer[ee]))for(let he=0;he<y.__webglFramebuffer[ee].length;he++)i.deleteFramebuffer(y.__webglFramebuffer[ee][he]);else i.deleteFramebuffer(y.__webglFramebuffer[ee]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[ee])}else{if(Array.isArray(y.__webglFramebuffer))for(let ee=0;ee<y.__webglFramebuffer.length;ee++)i.deleteFramebuffer(y.__webglFramebuffer[ee]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ee=0;ee<y.__webglColorRenderbuffer.length;ee++)y.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[ee]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const ne=v.textures;for(let ee=0,he=ne.length;ee<he;ee++){const fe=n.get(ne[ee]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),s.memory.textures--),n.remove(ne[ee])}n.remove(v)}let N=0;function G(){N=0}function K(){return N}function ie(v){N=v}function ae(){const v=N;return v>=r.maxTextures&&Xe("WebGLTextures: Trying to use "+(v+1)+" texture units while this GPU supports only "+r.maxTextures),N+=1,v}function j(v){const y=[];return y.push(v.wrapS),y.push(v.wrapT),y.push(v.wrapR||0),y.push(v.magFilter),y.push(v.minFilter),y.push(v.anisotropy),y.push(v.internalFormat),y.push(v.format),y.push(v.type),y.push(v.generateMipmaps),y.push(v.mipmapsAutoUpdate),y.push(v.premultiplyAlpha),y.push(v.flipY),y.push(v.unpackAlignment),y.push(v.colorSpace),y.join()}function se(v,y){const U=n.get(v);if(v.isVideoTexture&&Rt(v),v.isRenderTargetTexture===!1&&v.isExternalTexture!==!0&&v.version>0&&U.__version!==v.version){const ne=v.image;if(ne===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{we(U,v,y);return}}else v.isExternalTexture&&(U.__webglTexture=v.sourceTexture?v.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+y)}function oe(v,y){const U=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&U.__version!==v.version){we(U,v,y);return}else v.isExternalTexture&&(U.__webglTexture=v.sourceTexture?v.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+y)}function Te(v,y){const U=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&U.__version!==v.version){we(U,v,y);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+y)}function le(v,y){const U=n.get(v);if(v.version>0&&U.__version!==v.version){Le(U,v,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+y)}const Ue={[Es]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[Ts]:i.MIRRORED_REPEAT},$e={[kt]:i.NEAREST,[Eu]:i.NEAREST_MIPMAP_NEAREST,[_r]:i.NEAREST_MIPMAP_LINEAR,[Jt]:i.LINEAR,[Oa]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},Me={[Pu]:i.NEVER,[Fc]:i.ALWAYS,[Nu]:i.LESS,[Ic]:i.LEQUAL,[Iu]:i.EQUAL,[Dc]:i.GEQUAL,[Du]:i.GREATER,[Fu]:i.NOTEQUAL};function me(v,y){if(y.type===Pn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Jt||y.magFilter===Oa||y.magFilter===_r||y.magFilter===ii||y.minFilter===Jt||y.minFilter===Oa||y.minFilter===_r||y.minFilter===ii)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(v,i.TEXTURE_WRAP_S,Ue[y.wrapS]),i.texParameteri(v,i.TEXTURE_WRAP_T,Ue[y.wrapT]),(v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY)&&i.texParameteri(v,i.TEXTURE_WRAP_R,Ue[y.wrapR]),i.texParameteri(v,i.TEXTURE_MAG_FILTER,$e[y.magFilter]),i.texParameteri(v,i.TEXTURE_MIN_FILTER,$e[y.minFilter]),y.compareFunction&&(i.texParameteri(v,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(v,i.TEXTURE_COMPARE_FUNC,Me[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===kt||y.minFilter!==_r&&y.minFilter!==ii||y.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");i.texParameterf(v,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ge(v,y){let U=!1;v.__webglInit===void 0&&(v.__webglInit=!0,y.addEventListener("dispose",F),I(y));const ne=y.source;let ee=f.get(ne);ee===void 0&&(ee={},f.set(ne,ee));const he=j(y);if(he!==v.__cacheKey){ee[he]===void 0&&(ee[he]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,U=!0),ee[he].usedTimes++;const fe=ee[v.__cacheKey];fe!==void 0&&(ee[v.__cacheKey].usedTimes--,fe.usedTimes===0&&B(y)),v.__cacheKey=he,v.__webglTexture=ee[he].texture}return U}function $(v,y,U){return Math.floor(Math.floor(v/U)/y)}function de(v,y,U,ne){const he=v.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,U,ne,y.data);else{he.sort((D,re)=>D.start-re.start);let fe=0;for(let D=1;D<he.length;D++){const re=he[fe],J=he[D],_e=re.start+re.count,pe=$(J.start,y.width,4),xe=$(re.start,y.width,4);J.start<=_e+1&&pe===xe&&$(J.start+J.count-1,y.width,4)===pe?re.count=Math.max(re.count,J.start+J.count-re.start):(++fe,he[fe]=J)}he.length=fe+1;const Q=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let D=0,re=he.length;D<re;D++){const J=he[D],_e=Math.floor(J.start/4),pe=Math.ceil(J.count/4),xe=_e%y.width,Be=Math.floor(_e/y.width),Je=pe,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(i.TEXTURE_2D,0,xe,Be,Je,ue,U,ne,y.data)}v.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function we(v,y,U){let ne=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ne=i.TEXTURE_3D);const ee=Ge(v,y),he=y.source;t.bindTexture(ne,v.__webglTexture,i.TEXTURE0+U);const fe=n.get(he);if(he.version!==fe.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const ue=it.getPrimaries(it.workingColorSpace),ze=y.colorSpace===ni?null:it.getPrimaries(y.colorSpace),Ze=y.colorSpace===ni||ue===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let te=S(y.image,!1,r.maxTextureSize);te=He(y,te);const ge=a.convert(y.format,y.colorSpace),D=a.convert(y.type);let re=R(y.internalFormat,ge,D,y.normalized,y.colorSpace,y.isVideoTexture);me(ne,y);let J;const _e=y.mipmaps,pe=y.isVideoTexture!==!0,xe=fe.__version===void 0||ee===!0,Be=he.dataReady,Je=E(y,te);if(y.isDepthTexture)re=_(y.format===ri,y.type),xe&&(pe?t.texStorage2D(i.TEXTURE_2D,1,re,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,re,te.width,te.height,0,ge,D,null));else if(y.isDataTexture)if(_e.length>0){pe&&xe&&t.texStorage2D(i.TEXTURE_2D,Je,re,_e[0].width,_e[0].height);for(let ue=0,ze=_e.length;ue<ze;ue++)J=_e[ue],pe?Be&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,J.width,J.height,ge,D,J.data):t.texImage2D(i.TEXTURE_2D,ue,re,J.width,J.height,0,ge,D,J.data);y.generateMipmaps=!1}else pe?(xe&&t.texStorage2D(i.TEXTURE_2D,Je,re,te.width,te.height),Be&&de(y,te,ge,D)):t.texImage2D(i.TEXTURE_2D,0,re,te.width,te.height,0,ge,D,te.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){pe&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,re,_e[0].width,_e[0].height,te.depth);for(let ue=0,ze=_e.length;ue<ze;ue++)if(J=_e[ue],y.format!==Nn)if(ge!==null)if(pe){if(Be)if(y.layerUpdates.size>0){const Ze=Al(J.width,J.height,y.format,y.type);for(const Ae of y.layerUpdates){const dt=J.data.subarray(Ae*Ze/J.data.BYTES_PER_ELEMENT,(Ae+1)*Ze/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Ae,J.width,J.height,1,ge,dt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,J.width,J.height,te.depth,ge,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,re,J.width,J.height,te.depth,0,J.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,J.width,J.height,te.depth,ge,D,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,re,J.width,J.height,te.depth,0,ge,D,J.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{pe&&xe&&t.texStorage2D(i.TEXTURE_2D,Je,re,_e[0].width,_e[0].height);for(let ue=0,ze=_e.length;ue<ze;ue++)J=_e[ue],y.format!==Nn?ge!==null?pe?Be&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,J.width,J.height,ge,J.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,re,J.width,J.height,0,J.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Be&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,J.width,J.height,ge,D,J.data):t.texImage2D(i.TEXTURE_2D,ue,re,J.width,J.height,0,ge,D,J.data)}else if(y.isDataArrayTexture)if(pe){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,re,te.width,te.height,te.depth),Be)if(y.layerUpdates.size>0){const ue=Al(te.width,te.height,y.format,y.type);for(const ze of y.layerUpdates){const Ze=te.data.subarray(ze*ue/te.data.BYTES_PER_ELEMENT,(ze+1)*ue/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,te.width,te.height,1,ge,D,Ze)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ge,D,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,te.width,te.height,te.depth,0,ge,D,te.data);else if(y.isData3DTexture)pe?(xe&&t.texStorage3D(i.TEXTURE_3D,Je,re,te.width,te.height,te.depth),Be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ge,D,te.data)):t.texImage3D(i.TEXTURE_3D,0,re,te.width,te.height,te.depth,0,ge,D,te.data);else if(y.isFramebufferTexture){if(xe)if(pe)t.texStorage2D(i.TEXTURE_2D,Je,re,te.width,te.height);else{let ue=te.width,ze=te.height;for(let Ze=0;Ze<Je;Ze++)t.texImage2D(i.TEXTURE_2D,Ze,re,ue,ze,0,ge,D,null),ue>>=1,ze>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){const ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),te.parentNode!==ue){ue.appendChild(te),d.add(y),ue.onpaint=ze=>{const Ze=ze.changedElements;for(const Ae of d)Ze.includes(Ae.image)&&(Ae.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,te);else{const Ze=i.RGBA,Ae=i.RGBA,dt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ze,Ae,dt,te)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if(pe&&xe){const ue=je(_e[0]);t.texStorage2D(i.TEXTURE_2D,Je,re,ue.width,ue.height)}for(let ue=0,ze=_e.length;ue<ze;ue++)J=_e[ue],pe?Be&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ge,D,J):t.texImage2D(i.TEXTURE_2D,ue,re,ge,D,J);y.generateMipmaps=!1}else if(pe){if(xe){const ue=je(te);t.texStorage2D(i.TEXTURE_2D,Je,re,ue.width,ue.height)}Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,D,te)}else t.texImage2D(i.TEXTURE_2D,0,re,ge,D,te);w(y)&&y.mipmapsAutoUpdate===!0&&M(ne),fe.__version=he.version,y.onUpdate&&y.onUpdate(y)}v.__version=y.version}function Le(v,y,U){if(y.image.length!==6)return;const ne=Ge(v,y),ee=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+U);const he=n.get(ee);if(ee.version!==he.__version||ne===!0){t.activeTexture(i.TEXTURE0+U);const fe=it.getPrimaries(it.workingColorSpace),Q=y.colorSpace===ni?null:it.getPrimaries(y.colorSpace),te=y.colorSpace===ni||fe===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const ge=y.isCompressedTexture||y.image[0].isCompressedTexture,D=y.image[0]&&y.image[0].isDataTexture,re=[];for(let Ae=0;Ae<6;Ae++)!ge&&!D?re[Ae]=S(y.image[Ae],!0,r.maxCubemapSize):re[Ae]=D?y.image[Ae].image:y.image[Ae],re[Ae]=He(y,re[Ae]);const J=re[0],_e=a.convert(y.format,y.colorSpace),pe=a.convert(y.type);let xe=R(y.internalFormat,_e,pe,y.normalized,y.colorSpace);const Be=y.isVideoTexture!==!0,Je=he.__version===void 0||ne===!0,ue=ee.dataReady;let ze=E(y,J);me(i.TEXTURE_CUBE_MAP,y);let Ze;if(y.isDepthTexture){if(xe=_(y.format===ri,y.type),Je)if(Be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,J.width,J.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,xe,J.width,J.height,0,_e,pe,null)}else if(ge){Be&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,xe,J.width,J.height);for(let Ae=0;Ae<6;Ae++){Ze=re[Ae].mipmaps;for(let dt=0;dt<Ze.length;dt++){const Ft=Ze[dt];y.format!==Nn?_e!==null?Be?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,dt,0,0,Ft.width,Ft.height,_e,Ft.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,dt,xe,Ft.width,Ft.height,0,Ft.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,dt,0,0,Ft.width,Ft.height,_e,pe,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,dt,xe,Ft.width,Ft.height,0,_e,pe,Ft.data)}}}else{if(Ze=y.mipmaps,Be&&Je){Ze.length>0&&ze++;const Ae=je(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,xe,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(D){Be?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,re[Ae].width,re[Ae].height,_e,pe,re[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,xe,re[Ae].width,re[Ae].height,0,_e,pe,re[Ae].data);for(let dt=0;dt<Ze.length;dt++){const qn=Ze[dt].image[Ae].image;Be?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,dt+1,0,0,qn.width,qn.height,_e,pe,qn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,dt+1,xe,qn.width,qn.height,0,_e,pe,qn.data)}}else{Be?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,_e,pe,re[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,xe,_e,pe,re[Ae]);for(let dt=0;dt<Ze.length;dt++){const Ft=Ze[dt];Be?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,dt+1,0,0,_e,pe,Ft.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,dt+1,xe,_e,pe,Ft.image[Ae])}}}w(y)&&y.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),he.__version=ee.version,y.onUpdate&&y.onUpdate(y)}v.__version=y.version}function Pe(v,y,U,ne,ee,he){const fe=a.convert(U.format,U.colorSpace),Q=a.convert(U.type),te=R(U.internalFormat,fe,Q,U.normalized,U.colorSpace),ge=n.get(y),D=n.get(U);if(D.__renderTarget=y,!ge.__hasExternalTextures){const re=Math.max(1,y.width>>he),J=Math.max(1,y.height>>he);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,he,te,re,J,y.depth,0,fe,Q,null):t.texImage2D(ee,he,te,re,J,0,fe,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,v),ve(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ee,D.__webglTexture,0,xt(y)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ee,D.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(v,y,U){if(i.bindRenderbuffer(i.RENDERBUFFER,v),y.depthBuffer){const ne=y.depthTexture,ee=ne&&ne.isDepthTexture?ne.type:null,he=_(y.stencilBuffer,ee),fe=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(y),he,y.width,y.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(y),he,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,he,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,v)}else{const ne=y.textures;for(let ee=0;ee<ne.length;ee++){const he=ne[ee],fe=a.convert(he.format,he.colorSpace),Q=a.convert(he.type),te=R(he.internalFormat,fe,Q,he.normalized,he.colorSpace);ve(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(y),te,y.width,y.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(y),te,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,te,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(v,y,U){const ne=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,v),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=n.get(y.depthTexture);ee.__renderTarget=y;const he=ne?y.depthTexture.image[0]:y.depthTexture.image;(!ee.__webglTexture||he.width!==y.width||he.height!==y.height)&&(he.width=y.width,he.height=y.height,y.depthTexture.needsUpdate=!0),ne?le(y.depthTexture,0):se(y.depthTexture,0);const fe=ee.__webglTexture,Q=xt(y),te=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,ge=y.depthTexture.format===ri?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===oi)ve(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,te,fe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ge,te,fe,0);else if(y.depthTexture.format===ri)ve(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,te,fe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ge,te,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(v){const y=n.get(v),U=v.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==v.depthTexture){const ne=v.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ne){const ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ne.removeEventListener("dispose",ee)};ne.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=ne}if(v.depthTexture&&!y.__autoAllocateDepthBuffer)if(U)for(let ne=0;ne<6;ne++)De(y.__webglFramebuffer[ne],v,ne);else v.texture.mipmaps.length>0?De(y.__webglFramebuffer[0],v,0):De(y.__webglFramebuffer,v,0);else if(U){y.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ne]),y.__webglDepthbuffer[ne]===void 0)y.__webglDepthbuffer[ne]=i.createRenderbuffer(),qe(y.__webglDepthbuffer[ne],v,!1);else{const ee=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=y.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,he)}}else if(v.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),qe(y.__webglDepthbuffer,v,!1);else{const ee=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(v,y,U){const ne=n.get(v);y!==void 0&&Pe(ne.__webglFramebuffer,v,v.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Ve(v)}function mt(v){const y=v.texture,U=n.get(v),ne=n.get(y);v.addEventListener("dispose",L),I(v);const ee=v.textures,he=v.isWebGLCubeRenderTarget===!0,fe=ee.length>1;if(fe||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=y.version,s.memory.textures++),he){U.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(y.mipmaps.length>0){U.__webglFramebuffer[Q]=[];for(let te=0;te<y.mipmaps.length;te++)U.__webglFramebuffer[Q][te]=i.createFramebuffer()}else U.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(y.mipmaps.length>0){U.__webglFramebuffer=[];for(let Q=0;Q<y.mipmaps.length;Q++)U.__webglFramebuffer[Q]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(fe)for(let Q=0,te=ee.length;Q<te;Q++){const ge=n.get(ee[Q]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),s.memory.textures++)}if(v.samples>0&&ve(v)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let Q=0;Q<ee.length;Q++){const te=ee[Q];U.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[Q]);const ge=a.convert(te.format,te.colorSpace),D=a.convert(te.type),re=R(te.internalFormat,ge,D,te.normalized,te.colorSpace,v.isXRRenderTarget===!0),J=xt(v);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,re,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,U.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),v.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),qe(U.__webglDepthRenderbuffer,v,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),me(i.TEXTURE_CUBE_MAP,y);for(let Q=0;Q<6;Q++)if(y.mipmaps.length>0)for(let te=0;te<y.mipmaps.length;te++)Pe(U.__webglFramebuffer[Q][te],v,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,te);else Pe(U.__webglFramebuffer[Q],v,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);w(y)?M(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let Q=0,te=ee.length;Q<te;Q++){const ge=ee[Q],D=n.get(ge);let re=i.TEXTURE_2D;(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(re=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,D.__webglTexture),me(re,ge),Pe(U.__webglFramebuffer,v,ge,i.COLOR_ATTACHMENT0+Q,re,0),w(ge)&&M(re)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(Q=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,ne.__webglTexture),me(Q,y),y.mipmaps.length>0)for(let te=0;te<y.mipmaps.length;te++)Pe(U.__webglFramebuffer[te],v,y,i.COLOR_ATTACHMENT0,Q,te);else Pe(U.__webglFramebuffer,v,y,i.COLOR_ATTACHMENT0,Q,0);w(y)?M(Q):y.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}v.depthBuffer&&Ve(v)}function k(v){const y=v.textures;for(let U=0,ne=y.length;U<ne;U++){const ee=y[U];if(w(ee)&&ee.mipmapsAutoUpdate===!0){const he=A(v),fe=n.get(ee).__webglTexture;t.bindTexture(he,fe),M(he),t.unbindTexture()}}}const Tt=[];function gt(v){if(v.samples>0){if(ve(v)===!1){const y=v.textures,U=v.width,ne=v.height;let ee=i.COLOR_BUFFER_BIT;const he=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(v),Q=y.length>1;if(Q)for(let ge=0;ge<y.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),v.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ge=0;ge<y.length;ge++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ge]);const D=n.get(y[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,U,ne,0,0,U,ne,ee,i.NEAREST),u===!0&&(Tt.length=0,Tt.push(i.COLOR_ATTACHMENT0+ge),v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&Tt.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Tt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let ge=0;ge<y.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ge]);const D=n.get(y[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,D,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&u){const y=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function xt(v){return Math.min(r.maxSamples,v.samples)}function ve(v){const y=n.get(v);return v.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Rt(v){const y=s.render.frame;c.get(v)!==y&&(c.set(v,y),v.update())}function He(v,y){const U=v.colorSpace,ne=v.format,ee=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||U!==fa&&U!==ni&&(it.getTransfer(U)===ut?(ne!==Nn||ee!==sn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",U)),y}function je(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(o.width=v.naturalWidth||v.width,o.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(o.width=v.displayWidth,o.height=v.displayHeight):(o.width=v.width,o.height=v.height),o}this.allocateTextureUnit=ae,this.resetTextureUnits=G,this.getTextureUnits=K,this.setTextureUnits=ie,this.setTexture2D=se,this.setTexture2DArray=oe,this.setTexture3D=Te,this.setTextureCube=le,this.rebindTextures=ct,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=ve,this.dispose=H}function c0(i,e){function t(n,r=ni){let a;const s=it.getTransfer(r);if(n===sn)return i.UNSIGNED_BYTE;if(n===bo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ac)return i.BYTE;if(n===Ec)return i.SHORT;if(n===lr)return i.UNSIGNED_SHORT;if(n===xo)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===Cc)return i.ALPHA;if(n===Pc)return i.RGB;if(n===Nn)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===ri)return i.DEPTH_STENCIL;if(n===Nc)return i.RED;if(n===_o)return i.RED_INTEGER;if(n===yi)return i.RG;if(n===So)return i.RG_INTEGER;if(n===yo)return i.RGBA_INTEGER;if(n===$r||n===Zr||n===Jr||n===Qr)if(s===ut)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===$r)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===$r)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rs||n===Cs||n===Ps||n===Ns)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Rs)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cs)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ps)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ns)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Is||n===Ds||n===Fs||n===Ls||n===Us||n===ua||n===Os)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Is||n===Ds)return s===ut?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Fs)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ls)return a.COMPRESSED_R11_EAC;if(n===Us)return a.COMPRESSED_SIGNED_R11_EAC;if(n===ua)return a.COMPRESSED_RG11_EAC;if(n===Os)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Bs||n===ks||n===zs||n===Gs||n===Hs||n===Ws||n===Vs||n===js||n===qs||n===Xs||n===Ks||n===Ys||n===$s||n===Zs)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Bs)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ks)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zs)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gs)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hs)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ws)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vs)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===js)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qs)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xs)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ks)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ys)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$s)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zs)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Js||n===Qs||n===eo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Js)return s===ut?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qs)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===eo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===to||n===no||n===ha||n===io)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===to)return a.COMPRESSED_RED_RGTC1_EXT;if(n===no)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===io)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const d0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class h0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Vc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Mi({vertexShader:d0,fragmentShader:u0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new Ea(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class f0 extends wi{constructor(e,t){super();const n=this;let r=null,a=1,s=null,l="local-floor",u=1,o=null,c=null,d=null,h=null,f=null,x=null;const b=typeof XRWebGLBinding<"u",p=new h0,g={},S=t.getContextAttributes();let w=null,M=null;const A=[],R=[],_=new We;let E=null,I=null;const P=new gn;P.viewport=new wt;const F=new gn;F.viewport=new wt;const L=[P,F],V=new wh;let C=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let se=A[j];return se===void 0&&(se=new qa,A[j]=se),se.getTargetRaySpace()},this.getControllerGrip=function(j){let se=A[j];return se===void 0&&(se=new qa,A[j]=se),se.getGripSpace()},this.getHand=function(j){let se=A[j];return se===void 0&&(se=new qa,A[j]=se),se.getHandSpace()};function W(j){const se=R.indexOf(j.inputSource);if(se===-1)return;const oe=A[se];oe!==void 0&&(oe.update(j.inputSource,j.frame,o||s),oe.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",z);for(let j=0;j<A.length;j++){const se=R[j];se!==null&&(R[j]=null,A[j].disconnect(se))}C=null,H=null,p.reset();for(const j in g)delete g[j];if(e.setRenderTarget(w),f=null,h=null,d=null,r=null,M=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),I!==null){const j=I.camera;j.fov=I.fov,j.zoom=I.zoom,j.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){l=j,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||s},this.setReferenceSpace=function(j){o=j},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",B),r.addEventListener("inputsourceschange",z),S.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,Te=null,le=null;S.depth&&(le=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=S.stencil?ri:oi,Te=S.stencil?Wi:Dn);const Ue={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:a};d=this.getBinding(),h=d.createProjectionLayer(Ue),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new In(h.textureWidth,h.textureHeight,{format:Nn,type:sn,depthTexture:new Vi(h.textureWidth,h.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const oe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new In(f.framebufferWidth,f.framebufferHeight,{format:Nn,type:sn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(u),o=null,s=await r.requestReferenceSpace(l),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(j){for(let se=0;se<j.removed.length;se++){const oe=j.removed[se],Te=R.indexOf(oe);Te>=0&&(R[Te]=null,A[Te].disconnect(oe))}for(let se=0;se<j.added.length;se++){const oe=j.added[se];let Te=R.indexOf(oe);if(Te===-1){for(let Ue=0;Ue<A.length;Ue++)if(Ue>=R.length){R.push(oe),Te=Ue;break}else if(R[Ue]===null){R[Ue]=oe,Te=Ue;break}if(Te===-1)break}const le=A[Te];le&&le.connect(oe)}}function N(j,se){se===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(se.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let se=j.near,oe=j.far;p.texture!==null&&(p.depthNear>0&&(se=p.depthNear),p.depthFar>0&&(oe=p.depthFar)),V.near=F.near=P.near=se,V.far=F.far=P.far=oe,(C!==V.near||H!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),C=V.near,H=V.far),V.layers.mask=j.layers.mask|6,P.layers.mask=V.layers.mask&-5,F.layers.mask=V.layers.mask&-3;const Te=j.parent,le=V.cameras;N(V,Te);for(let Ue=0;Ue<le.length;Ue++)N(le[Ue],Te);V.projectionMatrix.copy(P.projectionMatrix),V.projectionMatrixInverse.copy(P.projectionMatrixInverse),I===null&&j.isPerspectiveCamera&&(I={camera:j,fov:j.fov,zoom:j.zoom}),G(j,V,Te)};function G(j,se,oe){oe===null?j.matrix.copy(se.matrixWorld):(j.matrix.copy(oe.matrixWorld),j.matrix.invert(),j.matrix.multiply(se.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(se.projectionMatrix),j.projectionMatrixInverse.copy(se.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ao*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(h===null&&f===null))return u},this.setFoveation=function(j){u=j,h!==null&&(h.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(j){return g[j]};let K=null;function ie(j,se){if(c=se.getViewerPose(o||s),x=se,c!==null){const oe=c.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Te=!1;oe.length!==V.cameras.length&&(V.cameras.length=0,Te=!0);for(let Me=0;Me<oe.length;Me++){const me=oe[Me];let Ge=null;if(f!==null)Ge=f.getViewport(me);else{const de=d.getViewSubImage(h,me);Ge=de.viewport,Me===0&&(e.setRenderTargetTextures(M,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(M))}let $=L[Me];$===void 0&&($=new gn,$.layers.enable(Me),$.viewport=new wt,L[Me]=$),$.matrix.fromArray(me.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(me.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),Me===0&&(V.matrix.copy($.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Te===!0&&V.cameras.push($)}const le=r.enabledFeatures;if(le&&le.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){d=n.getBinding();const Me=d.getDepthInformation(oe[0]);Me&&Me.isValid&&Me.texture&&p.init(Me,r.renderState)}if(le&&le.includes("camera-access")&&b){e.state.unbindTexture(),d=n.getBinding();for(let Me=0;Me<oe.length;Me++){const me=oe[Me].camera;if(me){let Ge=g[me];Ge||(Ge=new Vc,g[me]=Ge);const $=d.getCameraImage(me);Ge.sourceTexture=$}}}}for(let oe=0;oe<A.length;oe++){const Te=R[oe],le=A[oe];Te!==null&&le!==void 0&&le.update(Te,se,o||s)}K&&K(j,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),x=null}const ae=new Yc;ae.setAnimationLoop(ie),this.setAnimationLoop=function(j){K=j},this.dispose=function(){}}}const p0=new At,ad=new Ke;ad.set(-1,0,0,0,1,0,0,0,1);function m0(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,jc(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function r(p,g,S,w,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(p,g):g.isMeshLambertMaterial?(a(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(p,g),d(p,g)):g.isMeshPhongMaterial?(a(p,g),c(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(p,g),h(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(a(p,g),x(p,g)):g.isMeshDepthMaterial?a(p,g):g.isMeshDistanceMaterial?(a(p,g),b(p,g)):g.isMeshNormalMaterial?a(p,g):g.isLineBasicMaterial?(s(p,g),g.isLineDashedMaterial&&l(p,g)):g.isPointsMaterial?u(p,g,S,w):g.isSpriteMaterial?o(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Qt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Qt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const S=e.get(g),w=S.envMap,M=S.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(p0.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(ad),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function s(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function l(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function u(p,g,S,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*S,p.scale.value=w*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,S){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Qt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,g){g.matcap&&(p.matcap.value=g.matcap)}function b(p,g){const S=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function g0(i,e,t,n){let r={},a={};function s(S,w){const M=w.program;n.uniformBlockBinding(S,M,r[S.id])}function l(S,w){let M=r[S.id];M===void 0&&(x(S),M=u(S),r[S.id]=M,S.addEventListener("dispose",p));const A=w.program;n.updateUBOMapping(S,A);const R=e.render.frame;a[S.id]!==R&&(o(S),a[S.id]=R)}function u(S){const w=i.createBuffer(),M=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function o(S){const w=r[S.id],M=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let R=0,_=M.length;R<_;R++){const E=M[R];if(Array.isArray(E))for(let I=0,P=E.length;I<P;I++)c(E[I],R,I,A);else c(E,R,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(S,w,M,A){if(h(S,w,M,A)===!0){const R=S.__offset,_=S.value;if(Array.isArray(_)){let E=0;for(let I=0;I<_.length;I++){const P=_[I],F=b(P,!0);d(P,S.__data,E),E+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,S.__data)}}function d(S,w,M){typeof S=="number"||typeof S=="boolean"?w[M]=S:S.isMatrix3?(w[M]=S.elements[0],w[M+1]=S.elements[1],w[M+2]=S.elements[2],w[M+3]=0,w[M+4]=S.elements[3],w[M+5]=S.elements[4],w[M+6]=S.elements[5],w[M+7]=0,w[M+8]=S.elements[6],w[M+9]=S.elements[7],w[M+10]=S.elements[8],w[M+11]=0):ArrayBuffer.isView(S)?w.set(S.subarray(0,w.length-M),M):S.toArray(w,M)}function h(S,w,M,A){const R=S.value,_=w+"_"+M;if(Array.isArray(R)){A[_]===void 0&&(A[_]=[]);const E=A[_];let I=!1;for(let P=0;P<R.length;P++)f(R[P],E,P)===!0&&(I=!0);return I}return f(R,A,_)}function f(S,w,M){if(w[M]===void 0)return typeof S=="number"||typeof S=="boolean"?w[M]=S:ArrayBuffer.isView(S)?w[M]=S.slice():w[M]=S.clone(),!0;{const A=w[M];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return w[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function x(S){const w=S.uniforms;let M=0;const A=16;for(let _=0,E=w.length;_<E;_++){const I=Array.isArray(w[_])?w[_]:[w[_]];for(let P=0,F=I.length;P<F;P++){const L=I[P],V=Array.isArray(L.value)?L.value:[L.value],C=Array.isArray(w[_])||Array.isArray(L.value);let H=M;for(let B=0,z=V.length;B<z;B++){const N=V[B],G=b(N,C),K=M%A,ie=K%G.boundary,ae=K+ie;M+=ie,ae!==0&&A-ae<G.storage&&(M+=A-ae),B===0&&(H=M),M+=G.storage}const W=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new W((M-H)/Float32Array.BYTES_PER_ELEMENT),L.__offset=H}}const R=M%A;return R>0&&(M+=A-R),S.__size=M,S.__cache={},this}function b(S,w){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",S),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(S){const w=S.target;w.removeEventListener("dispose",p),i.deleteBuffer(r[w.id]),delete r[w.id],delete a[w.id]}function g(){for(const S in r)i.deleteBuffer(r[S]);r={},a={}}return{bind:s,update:l,dispose:g}}const x0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Sn=null;function b0(){return Sn===null&&(Sn=new hh(x0,16,16,yi,Fn),Sn.name="DFG_LUT",Sn.minFilter=Jt,Sn.magFilter=Jt,Sn.wrapS=Hn,Sn.wrapT=Hn,Sn.generateMipmaps=!1,Sn.needsUpdate=!0),Sn}class v0{constructor(e={}){const{canvas:t=Ou(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:o=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=sn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=s;const b=f,p=new Set([yo,So,_o]),g=new Set([sn,Dn,lr,Wi,bo,vo]),S=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let A=null,R=null;const _=[],E=[];let I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let F=!1,L=null,V=null,C=null,H=null;this._outputColorSpace=dn;let W=0,B=0,z=null,N=-1,G=null;const K=new wt,ie=new wt;let ae=null;const j=new rt(0);let se=0,oe=t.width,Te=t.height,le=1,Ue=null,$e=null;const Me=new wt(0,0,oe,Te),me=new wt(0,0,oe,Te);let Ge=!1;const $=new dr,de=new Eo;let we=!1,Le=!1;const Pe=new At,qe=new X,De=new wt,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function mt(){return z===null?le:1}let k=n;function Tt(T,O){return t.getContext(T,O)}let gt,xt,ve,Rt,He,je,v,y,U,ne,ee,he,fe,Q,te,ge,D,re,J,_e,pe,xe,Be;try{const T={alpha:!0,depth:r,stencil:a,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:o,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${mo}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),k===null){const O="webgl2";if(k=Tt(O,T),k===null)throw Tt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(T){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),ot("WebGLRenderer: "+T.message),T}function Je(){gt=new ym(k),gt.init(),pe=new c0(k,gt),xt=new um(k,gt,e,pe),ve=new o0(k,gt),xt.reversedDepthBuffer&&h&&ve.buffers.depth.setReversed(!0),V=k.createFramebuffer(),C=k.createFramebuffer(),H=k.createFramebuffer(),Rt=new Am(k),He=new Xg,je=new l0(k,gt,ve,He,xt,pe,Rt),v=new Sm(P),y=new Eh(k),xe=new cm(k,y),U=new Mm(k,y,Rt,xe),ne=new Tm(k,U,y,xe,Rt),re=new Em(k,xt,je),te=new hm(He),ee=new qg(P,v,gt,xt,xe,te),he=new m0(P,He),fe=new Yg,Q=new t0(gt),D=new lm(P,v,ve,ne,x,u),ge=new s0(P,ne,xt),Be=new g0(k,Rt,xt,ve),J=new dm(k,gt,Rt),_e=new wm(k,gt,Rt),Rt.programs=ee.programs,P.capabilities=xt,P.extensions=gt,P.properties=He,P.renderLists=fe,P.shadowMap=ge,P.state=ve,P.info=Rt}b!==sn&&(I=new Cm(b,t.width,t.height,l,r,a));const ue=new f0(P,k);this.xr=ue,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const T=gt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=gt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(T){T!==void 0&&(le=T,this.setSize(oe,Te,!1))},this.getSize=function(T){return T.set(oe,Te)},this.setSize=function(T,O,Z=!0){if(ue.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=T,Te=O,t.width=Math.floor(T*le),t.height=Math.floor(O*le),Z===!0&&(t.style.width=T+"px",t.style.height=O+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(oe*le,Te*le).floor()},this.setDrawingBufferSize=function(T,O,Z){oe=T,Te=O,le=Z,t.width=Math.floor(T*Z),t.height=Math.floor(O*Z),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(b===sn){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(K)},this.getViewport=function(T){return T.copy(Me)},this.setViewport=function(T,O,Z,q){T.isVector4?Me.set(T.x,T.y,T.z,T.w):Me.set(T,O,Z,q),ve.viewport(K.copy(Me).multiplyScalar(mt()).round())},this.getScissor=function(T){return T.copy(me)},this.setScissor=function(T,O,Z,q){T.isVector4?me.set(T.x,T.y,T.z,T.w):me.set(T,O,Z,q),ve.scissor(ie.copy(me).multiplyScalar(mt()).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(T){ve.setScissorTest(Ge=T)},this.setOpaqueSort=function(T){Ue=T},this.setTransparentSort=function(T){$e=T},this.getClearColor=function(T){return T.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,Z=!0){let q=0;if(T){let Y=!1;if(z!==null){const ye=z.texture.format;Y=p.has(ye)}if(Y){const ye=z.texture.type,Ce=g.has(ye),Se=D.getClearColor(),Re=D.getClearAlpha(),Oe=Se.r,Ye=Se.g,et=Se.b;Ce?(S[0]=Oe,S[1]=Ye,S[2]=et,S[3]=Re,k.clearBufferuiv(k.COLOR,0,S)):(w[0]=Oe,w[1]=Ye,w[2]=et,w[3]=Re,k.clearBufferiv(k.COLOR,0,w))}else q|=k.COLOR_BUFFER_BIT}O&&(q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),L=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),D.dispose(),fe.dispose(),Q.dispose(),je.dispose(),He.dispose(),v.dispose(),ne.dispose(),U.dispose(),xe.dispose(),Be.dispose(),ee.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",ko),ue.removeEventListener("sessionend",zo),ci.stop()};function ze(T){T.preventDefault(),rl("WebGLRenderer: Context Lost."),F=!0}function Ze(){rl("WebGLRenderer: Context Restored."),F=!1;const T=Rt.autoReset,O=ge.enabled,Z=ge.autoUpdate,q=ge.needsUpdate,Y=ge.type;Je(),Rt.autoReset=T,ge.enabled=O,ge.autoUpdate=Z,ge.needsUpdate=q,ge.type=Y}function Ae(T){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function dt(T){const O=T.target;O.removeEventListener("dispose",dt),Ft(O)}function Ft(T){qn(T),He.remove(T)}function qn(T){const O=He.get(T).programs;O!==void 0&&(O.forEach(function(Z){ee.releaseProgram(Z)}),T.isShaderMaterial&&ee.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,Z,q,Y,ye){O===null&&(O=Ve);const Ce=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Se=Cd(T,O,Z,q,Y);ve.setMaterial(q,Ce);let Re=Z.index,Oe=1;if(q.wireframe===!0){if(Re=U.getWireframeAttribute(Z),Re===void 0)return;Oe=2}const Ye=Z.drawRange,et=Z.attributes.position;let Ne=Ye.start*Oe,tt=(Ye.start+Ye.count)*Oe;ye!==null&&(Ne=Math.max(Ne,ye.start*Oe),tt=Math.min(tt,(ye.start+ye.count)*Oe)),Re!==null?(Ne=Math.max(Ne,0),tt=Math.min(tt,Re.count)):et!=null&&(Ne=Math.max(Ne,0),tt=Math.min(tt,et.count));const Pt=tt-Ne;if(Pt<0||Pt===1/0)return;xe.setup(Y,q,Se,Z,Re);let bt,ft=J;if(Re!==null&&(bt=y.get(Re),ft=_e,ft.setIndex(bt)),Y.isMesh)q.wireframe===!0?(ve.setLineWidth(q.wireframeLinewidth*mt()),ft.setMode(k.LINES)):ft.setMode(k.TRIANGLES);else if(Y.isLine){let Gt=q.linewidth;Gt===void 0&&(Gt=1),ve.setLineWidth(Gt*mt()),Y.isLineSegments?ft.setMode(k.LINES):Y.isLineLoop?ft.setMode(k.LINE_LOOP):ft.setMode(k.LINE_STRIP)}else Y.isPoints?ft.setMode(k.POINTS):Y.isSprite&&ft.setMode(k.TRIANGLES);if(Y.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))ft.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Gt=Y._multiDrawStarts,Ie=Y._multiDrawCounts,qt=Y._multiDrawCount,st=Re?y.get(Re).bytesPerElement:1,di=He.get(q).currentProgram.getUniforms();for(let Ht=0;Ht<qt;Ht++)di.setValue(k,"_gl_DrawID",Ht),ft.render(Gt[Ht]/st,Ie[Ht])}else if(Y.isInstancedMesh)ft.renderInstances(Ne,Pt,Y.count);else if(Z.isInstancedBufferGeometry){const Gt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ie=Math.min(Z.instanceCount,Gt);ft.renderInstances(Ne,Pt,Ie)}else ft.render(Ne,Pt)};function Bo(T,O,Z,q){L!==null&&T.isNodeMaterial&&L.setObject(q,T),we===!0&&te.setState(T,Z,!1),T.transparent===!0&&T.side===Tn&&T.forceSinglePass===!1?(T.side=Qt,T.needsUpdate=!0,Ki(T,O,q),T.side=Si,T.needsUpdate=!0,Ki(T,O,q),T.side=Tn):Ki(T,O,q)}this.compile=function(T,O,Z=null){Z===null&&(Z=T),L!==null&&L.renderStart(T,O,Z),R=Q.get(Z),R.init(O),E.push(R),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(R.pushLight(Y),Y.castShadow&&R.pushShadow(Y))}),T!==Z&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(R.pushLight(Y),Y.castShadow&&R.pushShadow(Y))}),R.setupLights(),L!==null&&L.updateLights(R.state.lightsArray),Le=this.localClippingEnabled,we=te.init(this.clippingPlanes,Le),we===!0&&te.setGlobalState(this.clippingPlanes,O),L!==null&&ge.render(R.state.shadowsArray,Z,O);const q=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const ye=Y.material;if(ye)if(Array.isArray(ye))for(let Ce=0;Ce<ye.length;Ce++){const Se=ye[Ce];Bo(Se,Z,O,Y),q.add(Se)}else Bo(ye,Z,O,Y),q.add(ye)}),R=E.pop(),L!==null&&L.renderEnd(),q},this.compileAsync=function(T,O,Z=null){const q=this.compile(T,O,Z);return new Promise(Y=>{function ye(){if(q.forEach(function(Ce){const Re=He.get(Ce).currentProgram;(Re===void 0||Re.isReady())&&q.delete(Ce)}),q.size===0){Y(T);return}setTimeout(ye,10)}gt.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Da=null;function Td(T){Da&&Da(T)}function ko(){ci.stop()}function zo(){ci.start()}const ci=new Yc;ci.setAnimationLoop(Td),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(T){Da=T,ue.setAnimationLoop(T),T===null?ci.stop():ci.start()},ue.addEventListener("sessionstart",ko),ue.addEventListener("sessionend",zo),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;L!==null&&L.renderStart(T,O);const Z=ue.enabled===!0&&ue.isPresenting===!0,q=I!==null&&(z===null||Z)&&I.begin(P,z);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(O),O=ue.getCamera()),T.isScene===!0&&T.onBeforeRender(P,T,O,z),R=Q.get(T,E.length),R.init(O),R.state.textureUnits=je.getTextureUnits(),E.push(R),Pe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?de.setFromArrayCamera(O):$.setFromProjectionMatrix(Pe,bn,O.reversedDepth),Le=this.localClippingEnabled,we=te.init(this.clippingPlanes,Le),A=fe.get(T,_.length),A.init(),_.push(A),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){const Ce=P.xr.getDepthSensingMesh();Ce!==null&&Fa(Ce,O,-1/0,P.sortObjects)}Fa(T,O,0,P.sortObjects),A.finish(),L!==null&&L.updateLights(R.state.lightsArray),P.sortObjects===!0&&A.sort(Ue,$e),ct=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,ct&&D.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),we===!0&&te.beginShadows();const Y=R.state.shadowsArray;if(ge.render(Y,T,O),we===!0&&te.endShadows(),(q&&I.hasRenderPass())===!1){const Ce=A.opaque,Se=A.transmissive;if(R.setupLights(),O.isArrayCamera){const Re=O.cameras;if(Se.length>0)for(let Oe=0,Ye=Re.length;Oe<Ye;Oe++){const et=Re[Oe];Ho(Ce,Se,T,et)}ct&&D.render(T);for(let Oe=0,Ye=Re.length;Oe<Ye;Oe++){const et=Re[Oe];Go(A,T,et,et.viewport)}}else Se.length>0&&Ho(Ce,Se,T,O),ct&&D.render(T),Go(A,T,O)}z!==null&&B===0&&(je.updateMultisampleRenderTarget(z),je.updateRenderTargetMipmap(z)),q&&I.end(P),T.isScene===!0&&T.onAfterRender(P,T,O),xe.resetDefaultState(),N=-1,G=null,E.pop(),E.length>0?(R=E[E.length-1],je.setTextureUnits(R.state.textureUnits),we===!0&&te.setGlobalState(P.clippingPlanes,R.state.camera)):R=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,L!==null&&L.renderEnd()};function Fa(T,O,Z,q){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)R.pushLight(T),T.castShadow&&R.pushShadow(T);else if(T.isSprite){const Ce=O.isArrayCamera?de:$;if(!T.frustumCulled||T.intersectsFrustum(Ce)){q&&De.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Pe);const Se=ne.update(T),Re=T.material;Re.visible&&A.push(T,Se,Re,Z,De.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){const Ce=O.isArrayCamera?de:$;if(!T.frustumCulled||T.intersectsFrustum(Ce)){const Se=ne.update(T),Re=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),De.copy(T.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),De.copy(Se.boundingSphere.center)),De.applyMatrix4(T.matrixWorld).applyMatrix4(Pe)),Array.isArray(Re)){const Oe=Se.groups;for(let Ye=0,et=Oe.length;Ye<et;Ye++){const Ne=Oe[Ye],tt=Re[Ne.materialIndex];tt&&tt.visible&&A.push(T,Se,tt,Z,De.z,Ne,O)}}else Re.visible&&A.push(T,Se,Re,Z,De.z,null,O)}}}const ye=T.children;for(let Ce=0,Se=ye.length;Ce<Se;Ce++)Fa(ye[Ce],O,Z,q)}function Go(T,O,Z,q){const{opaque:Y,transmissive:ye,transparent:Ce}=T;R.setupLightsView(Z),we===!0&&te.setGlobalState(P.clippingPlanes,Z),q&&ve.viewport(K.copy(q)),Y.length>0&&br(Y,O,Z),ye.length>0&&br(ye,O,Z),Ce.length>0&&br(Ce,O,Z),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Ho(T,O,Z,q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[q.id]===void 0){const Ne=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[q.id]=new In(1,1,{generateMipmaps:!0,type:Ne?Fn:sn,minFilter:ii,samples:Math.max(4,xt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}const ye=R.state.transmissionRenderTarget[q.id],Ce=q.viewport||K;ye.setSize(Ce.z*P.transmissionResolutionScale,Ce.w*P.transmissionResolutionScale);const Se=P.getRenderTarget(),Re=P.getActiveCubeFace(),Oe=P.getActiveMipmapLevel();P.setRenderTarget(ye),P.getClearColor(j),se=P.getClearAlpha(),se<1&&P.setClearColor(16777215,.5),P.clear(),ct&&D.render(Z);const Ye=P.toneMapping;P.toneMapping=Wn;const et=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),R.setupLightsView(q),we===!0&&te.setGlobalState(P.clippingPlanes,q),br(T,Z,q),je.updateMultisampleRenderTarget(ye),je.updateRenderTargetMipmap(ye),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let tt=0,Pt=O.length;tt<Pt;tt++){const bt=O[tt],{object:ft,geometry:Gt,material:Ie,group:qt}=bt;if(Ie.side===Tn&&ft.layers.test(q.layers)){const st=Ie.side;Ie.side=Qt,Ie.needsUpdate=!0,Wo(ft,Z,q,Gt,Ie,qt),Ie.side=st,Ie.needsUpdate=!0,Ne=!0}}Ne===!0&&(je.updateMultisampleRenderTarget(ye),je.updateRenderTargetMipmap(ye))}P.setRenderTarget(Se,Re,Oe),P.setClearColor(j,se),et!==void 0&&(q.viewport=et),P.toneMapping=Ye}function br(T,O,Z){const q=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,ye=T.length;Y<ye;Y++){const Ce=T[Y],{object:Se,geometry:Re,group:Oe}=Ce;let Ye=Ce.material;Ye.allowOverride===!0&&q!==null&&(Ye=q),Se.layers.test(Z.layers)&&Wo(Se,O,Z,Re,Ye,Oe)}}function Wo(T,O,Z,q,Y,ye){L!==null&&Y.isNodeMaterial&&L.setObject(T,Y),T.onBeforeRender(P,O,Z,q,Y,ye),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(P,O,Z,q,T,ye),Y.transparent===!0&&Y.side===Tn&&Y.forceSinglePass===!1?(Y.side=Qt,Y.needsUpdate=!0,P.renderBufferDirect(Z,O,q,Y,T,ye),Y.side=Si,Y.needsUpdate=!0,P.renderBufferDirect(Z,O,q,Y,T,ye),Y.side=Tn):P.renderBufferDirect(Z,O,q,Y,T,ye),T.onAfterRender(P,O,Z,q,Y,ye)}function Vo(T){let O=0;for(const Z of T)Z.texture!==null&&O++;return O}function Ki(T,O,Z){O.isScene!==!0&&(O=Ve);const q=He.get(T),Y=R.state.lights,ye=R.state.shadowsArray,Ce=Y.state.version,Se=ee.getParameters(T,Y.state,ye,O,Z,R.state.lightProbeGridArray),Re=ee.getProgramCacheKey(Se);let Oe=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;const Ye=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=v.get(T.envMap||q.environment,Ye),q.envMapRotation=q.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Oe===void 0&&(T.addEventListener("dispose",dt),Oe=new Map,q.programs=Oe,q.programVariants=new Map);let et=Oe.get(Re);if(et!==void 0){if(q.currentProgram===et&&q.lightsStateVersion===Ce)return qo(T,Se),et}else Se.uniforms=ee.getUniforms(T),L!==null&&T.isNodeMaterial&&L.build(T,Z,Se),T.onBeforeCompile(Se,P),et=ee.acquireProgram(Se,Re),Oe.set(Re,et),q.uniforms=Se.uniforms;const Ne=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ne.clippingPlanes=te.uniform),qo(T,Se),q.needsLights=Nd(T),q.lightsStateVersion=Ce,q.needsLights&&(Ne.ambientLightColor.value=Y.state.ambient,Ne.lightProbe.value=Y.state.probe,Ne.sunLights.value=Y.state.sun,Ne.sunLightShadows.value=Y.state.sunShadow,Ne.directionalLights.value=Y.state.directional,Ne.directionalLightShadows.value=Y.state.directionalShadow,Ne.spotLights.value=Y.state.spot,Ne.spotLightShadows.value=Y.state.spotShadow,Ne.rectAreaLights.value=Y.state.rectArea,Ne.ltc_1.value=Y.state.rectAreaLTC1,Ne.ltc_2.value=Y.state.rectAreaLTC2,Ne.pointLights.value=Y.state.point,Ne.pointLightShadows.value=Y.state.pointShadow,Ne.hemisphereLights.value=Y.state.hemi,Ne.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ne.sunShadowCascade.value=Y.state.sunShadowCascade,Ne.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ne.spotLightMatrix.value=Y.state.spotLightMatrix,Ne.spotLightMap.value=Y.state.spotLightMap,Ne.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=Vo(R.state.lightProbeGridArray),q.currentProgram=et,q.uniformsList=null,et}function Rd(T,O,Z,q,Y){const ye=He.get(T),Ce=ye.currentProgram.id+","+q+","+Y;let Se=ye.programVariants.get(Ce);return Se===void 0?(Se=Ki(T,O,Z),ye.programVariants.set(Ce,Se)):(ye.currentProgram=Se,ye.uniformsList=null,ye.outputColorSpace=q,ye.toneMapping=Y),Se}function jo(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=ta.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function qo(T,O){const Z=He.get(T);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function Cd(T,O,Z,q,Y){O.isScene!==!0&&(O=Ve),je.resetTextureUnits();const ye=O.fog,Ce=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,Se=z===null?P.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:it.workingColorSpace,Re=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Oe=v.get(q.envMap||Ce,Re),Ye=q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,et=!!Z.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ne=!!Z.morphAttributes.position,tt=!!Z.morphAttributes.normal,Pt=!!Z.morphAttributes.color;let bt=Wn;q.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(bt=P.toneMapping);const ft=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Gt=ft!==void 0?ft.length:0,Ie=He.get(q),qt=R.state.lights;if(we===!0&&(Le===!0||T!==G)){const St=T===G&&q.id===N;te.setState(q,T,St)}let st=!1,di=!1;q.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==qt.state.version||Y.isBatchedMesh&&Ie.batching===!1||!Y.isBatchedMesh&&Ie.batching===!0||Y.isBatchedMesh&&Ie.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ie.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ie.instancing===!1||!Y.isInstancedMesh&&Ie.instancing===!0||Y.isSkinnedMesh&&Ie.skinning===!1||!Y.isSkinnedMesh&&Ie.skinning===!0||Y.isInstancedMesh&&Ie.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ie.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ie.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ie.instancingMorph===!1&&Y.morphTexture!==null||Ie.envMap!==Oe||q.fog===!0&&Ie.fog!==ye||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==te.numPlanes||Ie.numIntersection!==te.numIntersection)||Ie.vertexAlphas!==Ye||Ie.vertexTangents!==et||Ie.morphTargets!==Ne||Ie.morphNormals!==tt||Ie.morphColors!==Pt||Ie.morphTargetsCount!==Gt||Ie.numLightProbeGrids!==Vo(R.state.lightProbeGridArray)?st=!0:(Ie.outputColorSpace!==Se||Ie.toneMapping!==bt)&&(di=!0):(st=!0,Ie.__version=q.version);let Ht=Ie.currentProgram;(st===!0||di===!0)&&(Ht=di===!0?Rd(q,O,Y,Se,bt):Ki(q,O,Y),L&&q.isNodeMaterial&&L.onUpdateProgram(q,Ht,Ie));let vr=!1,Xn=!1,ui=!1;const at=Ht.getUniforms(),Bt=Ie.uniforms;if(ve.useProgram(Ht.program)&&(vr=!0,Xn=!0,ui=!0),q.id!==N&&(N=q.id,Xn=!0),vr||G!==T){ve.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),at.setValue(k,"projectionMatrix",T.projectionMatrix),at.setValue(k,"viewMatrix",T.matrixWorldInverse);const Lt=at.map.cameraPosition;Lt!==void 0&&Lt.setValue(k,qe.setFromMatrixPosition(T.matrixWorld)),xt.logarithmicDepthBuffer&&at.setValue(k,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&at.setValue(k,"isOrthographic",T.isOrthographicCamera===!0),G!==T&&(G=T,Xn=!0,ui=!0)}if(Ie.needsLights&&(qt.state.sunShadowMap.length>0&&at.setValue(k,"sunShadowMap",qt.state.sunShadowMap,je),qt.state.directionalShadowMap.length>0&&at.setValue(k,"directionalShadowMap",qt.state.directionalShadowMap,je),qt.state.spotShadowMap.length>0&&at.setValue(k,"spotShadowMap",qt.state.spotShadowMap,je),qt.state.pointShadowMap.length>0&&at.setValue(k,"pointShadowMap",qt.state.pointShadowMap,je)),Y.isSkinnedMesh){at.setOptional(k,Y,"bindMatrix"),at.setOptional(k,Y,"bindMatrixInverse");const St=Y.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),at.setValue(k,"boneTexture",St.boneTexture,je))}Y.isBatchedMesh&&(at.setOptional(k,Y,"batchingTexture"),at.setValue(k,"batchingTexture",Y._matricesTexture,je),at.setOptional(k,Y,"batchingIdTexture"),at.setValue(k,"batchingIdTexture",Y._indirectTexture,je),at.setOptional(k,Y,"batchingColorTexture"),Y._colorsTexture!==null&&at.setValue(k,"batchingColorTexture",Y._colorsTexture,je));const hn=Z.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&re.update(Y,Z,Ht),(Xn||Ie.receiveShadow!==Y.receiveShadow)&&(Ie.receiveShadow=Y.receiveShadow,at.setValue(k,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(Bt.envMapIntensity.value=O.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=b0()),Xn){if(at.setValue(k,"toneMappingExposure",P.toneMappingExposure),Ie.needsLights&&Pd(Bt,ui),ye&&q.fog===!0&&he.refreshFogUniforms(Bt,ye),he.refreshMaterialUniforms(Bt,q,le,Te,R.state.transmissionRenderTarget[T.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){const St=M;let Lt=0;for(const Ln of R.state.lightProbeGridArray)Ln.texture!==null&&(St.textures[Lt]=Ln.texture,St.min[Lt]=Ln.boundingBox.min,St.max[Lt]=Ln.boundingBox.max,St.resolution[Lt]=Ln.resolution,Lt++);for(const Ln in St)St[Ln].length=Lt;Bt.probesSH.value=St.textures,Bt.probesMin.value=St.min,Bt.probesMax.value=St.max,Bt.probesResolution.value=St.resolution}ta.upload(k,jo(Ie),Bt,je)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ta.upload(k,jo(Ie),Bt,je),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&at.setValue(k,"center",Y.center),at.setValue(k,"modelViewMatrix",Y.modelViewMatrix),at.setValue(k,"normalMatrix",Y.normalMatrix),at.setValue(k,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){const St=q.uniformsGroups;for(let Lt=0,Ln=St.length;Lt<Ln;Lt++){const Ko=St[Lt];Be.update(Ko,Ht),Be.bind(Ko,Ht)}}return Ht}function Pd(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Nd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(T,O,Z){const q=He.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),He.get(T.texture).__webglTexture=O,He.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Z,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){const Z=He.get(T);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,Z=0){z=T,W=O,B=Z;let q=null,Y=!1,ye=!1;if(T){const Se=He.get(T);if(Se.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(k.FRAMEBUFFER,Se.__webglFramebuffer),K.copy(T.viewport),ie.copy(T.scissor),ae=T.scissorTest,ve.viewport(K),ve.scissor(ie),ve.setScissorTest(ae),N=-1;return}else if(Se.__webglFramebuffer===void 0)je.setupRenderTarget(T);else if(Se.__hasExternalTextures)je.rebindTextures(T,He.get(T.texture).__webglTexture,He.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ye=T.depthTexture;if(Se.__boundDepthTexture!==Ye){if(Ye!==null&&He.has(Ye)&&(T.width!==Ye.image.width||T.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(T)}}const Re=T.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(ye=!0);const Oe=He.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Oe[O])?q=Oe[O][Z]:q=Oe[O],Y=!0):T.samples>0&&je.useMultisampledRTT(T)===!1?q=He.get(T).__webglMultisampledFramebuffer:Array.isArray(Oe)?q=Oe[Z]:q=Oe,K.copy(T.viewport),ie.copy(T.scissor),ae=T.scissorTest}else K.copy(Me).multiplyScalar(le).floor(),ie.copy(me).multiplyScalar(le).floor(),ae=Ge;if(Z!==0&&(q=V),ve.bindFramebuffer(k.FRAMEBUFFER,q)&&ve.drawBuffers(T,q),ve.viewport(K),ve.scissor(ie),ve.setScissorTest(ae),Y){const Se=He.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,Se.__webglTexture,Z)}else if(ye){const Se=O;for(let Re=0;Re<T.textures.length;Re++){const Oe=He.get(T.textures[Re]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Re,Oe.__webglTexture,Z,Se)}}else if(T!==null&&Z!==0){const Se=He.get(T.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Se.__webglTexture,Z)}N=-1};function Xo(T){const O=He.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=xt.textureFormatReadable(T.format),O.__typeReadable=xt.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,Z,q,Y,ye,Ce,Se=0){if(!(T&&T.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=He.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(Re=Re[Ce],Array.isArray(Re)&&(Re=Re[0])),Re){ve.bindFramebuffer(k.FRAMEBUFFER,Re);try{const Oe=T.textures[Se],Ye=Oe.format,et=Oe.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Se);const Ne=Xo(Oe);if(Ne.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-q&&Z>=0&&Z<=T.height-Y&&k.readPixels(O,Z,q,Y,pe.convert(Ye),pe.convert(et),ye)}finally{const Oe=z!==null?He.get(z).__webglFramebuffer:null;ve.bindFramebuffer(k.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(T,O,Z,q,Y,ye,Ce,Se=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=He.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(Re=Re[Ce],Array.isArray(Re)&&(Re=Re[0])),Re)if(O>=0&&O<=T.width-q&&Z>=0&&Z<=T.height-Y){ve.bindFramebuffer(k.FRAMEBUFFER,Re);const Oe=T.textures[Se],Ye=Oe.format,et=Oe.type;T.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Se);const Ne=Xo(Oe);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,tt),k.bufferData(k.PIXEL_PACK_BUFFER,ye.byteLength,k.STREAM_READ),k.readPixels(O,Z,q,Y,pe.convert(Ye),pe.convert(et),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const Pt=z!==null?He.get(z).__webglFramebuffer:null;ve.bindFramebuffer(k.FRAMEBUFFER,Pt);const bt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Bu(k,bt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,tt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ye),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(tt),k.deleteSync(bt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,Z=0){const q=Math.pow(2,-Z),Y=Math.floor(T.image.width*q),ye=Math.floor(T.image.height*q),Ce=O!==null?O.x:0,Se=O!==null?O.y:0;je.setTexture2D(T,0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,Ce,Se,Y,ye),ve.unbindTexture()},this.copyTextureToTexture=function(T,O,Z=null,q=null,Y=0,ye=0){let Ce,Se,Re,Oe,Ye,et,Ne,tt,Pt;const bt=T.isCompressedTexture?T.mipmaps[ye]:T.image;if(Z!==null)Ce=Z.max.x-Z.min.x,Se=Z.max.y-Z.min.y,Re=Z.isBox3?Z.max.z-Z.min.z:1,Oe=Z.min.x,Ye=Z.min.y,et=Z.isBox3?Z.min.z:0;else{const at=Math.pow(2,-Y);Ce=Math.floor(bt.width*at),Se=Math.floor(bt.height*at),T.isDataArrayTexture?Re=bt.depth:T.isData3DTexture?Re=Math.floor(bt.depth*at):Re=1,Oe=0,Ye=0,et=0}q!==null?(Ne=q.x,tt=q.y,Pt=q.z):(Ne=0,tt=0,Pt=0);const ft=pe.convert(O.format),Gt=pe.convert(O.type);let Ie;O.isData3DTexture?(je.setTexture3D(O,0),Ie=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(je.setTexture2DArray(O,0),Ie=k.TEXTURE_2D_ARRAY):(je.setTexture2D(O,0),Ie=k.TEXTURE_2D),ve.activeTexture(k.TEXTURE0),ve.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),ve.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ve.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);const qt=ve.getParameter(k.UNPACK_ROW_LENGTH),st=ve.getParameter(k.UNPACK_IMAGE_HEIGHT),di=ve.getParameter(k.UNPACK_SKIP_PIXELS),Ht=ve.getParameter(k.UNPACK_SKIP_ROWS),vr=ve.getParameter(k.UNPACK_SKIP_IMAGES);ve.pixelStorei(k.UNPACK_ROW_LENGTH,bt.width),ve.pixelStorei(k.UNPACK_IMAGE_HEIGHT,bt.height),ve.pixelStorei(k.UNPACK_SKIP_PIXELS,Oe),ve.pixelStorei(k.UNPACK_SKIP_ROWS,Ye),ve.pixelStorei(k.UNPACK_SKIP_IMAGES,et);const Xn=T.isDataArrayTexture||T.isData3DTexture,ui=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){const at=He.get(T),Bt=He.get(O),hn=He.get(at.__renderTarget),St=He.get(Bt.__renderTarget);ve.bindFramebuffer(k.READ_FRAMEBUFFER,hn.__webglFramebuffer),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Lt=0;Lt<Re;Lt++)Xn&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,He.get(T).__webglTexture,Y,et+Lt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,He.get(O).__webglTexture,ye,Pt+Lt)),k.blitFramebuffer(Oe,Ye,Oe+Ce,Ye+Se,Ne,tt,Ne+Ce,tt+Se,k.DEPTH_BUFFER_BIT,k.NEAREST);ve.bindFramebuffer(k.READ_FRAMEBUFFER,null),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||He.has(T)){const at=He.get(T),Bt=He.get(O);ve.bindFramebuffer(k.READ_FRAMEBUFFER,C),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,H);for(let hn=0;hn<Re;hn++)Xn?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,at.__webglTexture,Y,et+hn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,at.__webglTexture,Y),ui?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Bt.__webglTexture,ye,Pt+hn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Bt.__webglTexture,ye),Y!==0?k.blitFramebuffer(Oe,Ye,Oe+Ce,Ye+Se,Ne,tt,Ne+Ce,tt+Se,k.COLOR_BUFFER_BIT,k.NEAREST):ui?k.copyTexSubImage3D(Ie,ye,Ne,tt,Pt+hn,Oe,Ye,Ce,Se):k.copyTexSubImage2D(Ie,ye,Ne,tt,Oe,Ye,Ce,Se);ve.bindFramebuffer(k.READ_FRAMEBUFFER,null),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ui?T.isDataTexture||T.isData3DTexture?k.texSubImage3D(Ie,ye,Ne,tt,Pt,Ce,Se,Re,ft,Gt,bt.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(Ie,ye,Ne,tt,Pt,Ce,Se,Re,ft,bt.data):k.texSubImage3D(Ie,ye,Ne,tt,Pt,Ce,Se,Re,ft,Gt,bt):T.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ye,Ne,tt,Ce,Se,ft,Gt,bt.data):T.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ye,Ne,tt,bt.width,bt.height,ft,bt.data):k.texSubImage2D(k.TEXTURE_2D,ye,Ne,tt,Ce,Se,ft,Gt,bt);ve.pixelStorei(k.UNPACK_ROW_LENGTH,qt),ve.pixelStorei(k.UNPACK_IMAGE_HEIGHT,st),ve.pixelStorei(k.UNPACK_SKIP_PIXELS,di),ve.pixelStorei(k.UNPACK_SKIP_ROWS,Ht),ve.pixelStorei(k.UNPACK_SKIP_IMAGES,vr),ye===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&k.generateMipmap(Ie),ve.unbindTexture()},this.initRenderTarget=function(T){He.get(T).__webglFramebuffer===void 0&&je.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?je.setTextureCube(T,0):T.isData3DTexture?je.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?je.setTexture2DArray(T,0):je.setTexture2D(T,0),ve.unbindTexture()},this.resetState=function(){W=0,B=0,z=null,ve.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}var _0={trailer:59};function sd(i=256){let e=0,t=new Uint8Array(i);return{get buffer(){return t.buffer},reset(){e=0},bytesView(){return t.subarray(0,e)},bytes(){return t.slice(0,e)},writeByte(r){n(e+1),t[e]=r,e++},writeBytes(r,a=0,s=r.length){n(e+s);for(let l=0;l<s;l++)t[e++]=r[l+a]},writeBytesView(r,a=0,s=r.byteLength){n(e+s),t.set(r.subarray(a,a+s),e),e+=s}};function n(r){var a=t.length;if(a>=r)return;var s=1024*1024;r=Math.max(r,a*(a<s?2:1.125)>>>0),a!=0&&(r=Math.max(r,256));let l=t;t=new Uint8Array(r),e>0&&t.set(l.subarray(0,e),0)}}var us=12,Xl=5003,S0=[0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535];function y0(i,e,t,n,r=sd(512),a=new Uint8Array(256),s=new Int32Array(Xl),l=new Int32Array(Xl)){let u=s.length,o=Math.max(2,n);a.fill(0),l.fill(0),s.fill(-1);let c=0,d=0,h=o+1,f=h,x=!1,b=f,p=(1<<b)-1,g=1<<h-1,S=g+1,w=g+2,M=0,A=t[0],R=0;for(let I=u;I<65536;I*=2)++R;R=8-R,r.writeByte(o),E(g);let _=t.length;for(let I=1;I<_;I++)e:{let P=t[I],F=(P<<us)+A,L=P<<R^A;if(s[L]===F){A=l[L];break e}let V=L===0?1:u-L;for(;s[L]>=0;)if(L-=V,L<0&&(L+=u),s[L]===F){A=l[L];break e}E(A),A=P,w<1<<us?(l[L]=w++,s[L]=F):(s.fill(-1),w=g+2,x=!0,E(g))}return E(A),E(S),r.writeByte(0),r.bytesView();function E(I){for(c&=S0[d],d>0?c|=I<<d:c=I,d+=b;d>=8;)a[M++]=c&255,M>=254&&(r.writeByte(M),r.writeBytesView(a,0,M),M=0),c>>=8,d-=8;if((w>p||x)&&(x?(b=f,p=(1<<b)-1,x=!1):(++b,p=b===us?1<<b:(1<<b)-1)),I==S){for(;d>0;)a[M++]=c&255,M>=254&&(r.writeByte(M),r.writeBytesView(a,0,M),M=0),c>>=8,d-=8;M>0&&(r.writeByte(M),r.writeBytesView(a,0,M),M=0)}}}var M0=y0;function od(i,e,t){return i<<8&63488|e<<2&992|t>>3}function ld(i,e,t,n){return i>>4|e&240|(t&240)<<4|(n&240)<<8}function cd(i,e,t){return i>>4<<8|e&240|t>>4}function Hr(i,e,t){return i<e?e:i>t?t:i}function na(i){return i*i}function Kl(i,e,t){var n=0,r=1e100;let a=i[e],s=a.cnt;a.ac;let l=a.rc,u=a.gc,o=a.bc;for(var c=a.fw;c!=0;c=i[c].fw){let h=i[c],f=h.cnt,x=s*f/(s+f);if(!(x>=r)){var d=0;d+=x*na(h.rc-l),!(d>=r)&&(d+=x*na(h.gc-u),!(d>=r)&&(d+=x*na(h.bc-o),!(d>=r)&&(r=d,n=c)))}}a.err=r,a.nn=n}function hs(){return{ac:0,rc:0,gc:0,bc:0,cnt:0,nn:0,fw:0,bk:0,tm:0,mtm:0,err:0}}function w0(i,e){let t=e==="rgb444"?4096:65536,n=new Array(t),r=i.length;if(e==="rgba4444")for(let a=0;a<r;++a){let s=i[a],l=s>>24&255,u=s>>16&255,o=s>>8&255,c=s&255,d=ld(c,o,u,l),h=d in n?n[d]:n[d]=hs();h.rc+=c,h.gc+=o,h.bc+=u,h.ac+=l,h.cnt++}else if(e==="rgb444")for(let a=0;a<r;++a){let s=i[a],l=s>>16&255,u=s>>8&255,o=s&255,c=cd(o,u,l),d=c in n?n[c]:n[c]=hs();d.rc+=o,d.gc+=u,d.bc+=l,d.cnt++}else for(let a=0;a<r;++a){let s=i[a],l=s>>16&255,u=s>>8&255,o=s&255,c=od(o,u,l),d=c in n?n[c]:n[c]=hs();d.rc+=o,d.gc+=u,d.bc+=l,d.cnt++}return n}function ba(i,e,t={}){let{format:n="rgb565",clearAlpha:r=!0,clearAlphaColor:a=0,clearAlphaThreshold:s=0,oneBitAlpha:l=!1}=t;if(!i||!i.buffer)throw new Error("quantize() expected RGBA Uint8Array data");if(!(i instanceof Uint8Array)&&!(i instanceof Uint8ClampedArray))throw new Error("quantize() expected RGBA Uint8Array data");let u=new Uint32Array(i.buffer),o=t.useSqrt!==!1,c=n==="rgba4444",d=w0(u,n),h=d.length,f=h-1,x=new Uint32Array(h+1);for(var b=0,p=0;p<h;++p){let C=d[p];if(C!=null){var g=1/C.cnt;c&&(C.ac*=g),C.rc*=g,C.gc*=g,C.bc*=g,d[b++]=C}}na(e)/b<.022&&(o=!1);for(var p=0;p<b-1;++p)d[p].fw=p+1,d[p+1].bk=p,o&&(d[p].cnt=Math.sqrt(d[p].cnt));o&&(d[p].cnt=Math.sqrt(d[p].cnt));var S,w,M;for(p=0;p<b;++p){Kl(d,p);var A=d[p].err;for(w=++x[0];w>1&&(M=w>>1,!(d[S=x[M]].err<=A));w=M)x[w]=S;x[w]=p}var R=b-e;for(p=0;p<R;){for(var _;;){var E=x[1];if(_=d[E],_.tm>=_.mtm&&d[_.nn].mtm<=_.tm)break;_.mtm==f?E=x[1]=x[x[0]--]:(Kl(d,E),_.tm=p);var A=d[E].err;for(w=1;(M=w+w)<=x[0]&&(M<x[0]&&d[x[M]].err>d[x[M+1]].err&&M++,!(A<=d[S=x[M]].err));w=M)x[w]=S;x[w]=E}var I=d[_.nn],P=_.cnt,F=I.cnt,g=1/(P+F);c&&(_.ac=g*(P*_.ac+F*I.ac)),_.rc=g*(P*_.rc+F*I.rc),_.gc=g*(P*_.gc+F*I.gc),_.bc=g*(P*_.bc+F*I.bc),_.cnt+=I.cnt,_.mtm=++p,d[I.bk].fw=I.fw,d[I.fw].bk=I.bk,I.mtm=f}let L=[];var V=0;for(p=0;;++V){let C=Hr(Math.round(d[p].rc),0,255),H=Hr(Math.round(d[p].gc),0,255),W=Hr(Math.round(d[p].bc),0,255),B=255;c&&(B=Hr(Math.round(d[p].ac),0,255),l&&(B=B<=(typeof l=="number"?l:127)?0:255),r&&B<=s&&(C=H=W=a,B=0));let z=c?[C,H,W,B]:[C,H,W];if(A0(L,z)||L.push(z),(p=d[p].fw)==0)break}return L}function A0(i,e){for(let t=0;t<i.length;t++){let n=i[t],r=n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2],a=n.length>=4&&e.length>=4?n[3]===e[3]:!0;if(r&&a)return!0}return!1}function va(i,e,t="rgb565"){if(!i||!i.buffer)throw new Error("quantize() expected RGBA Uint8Array data");if(!(i instanceof Uint8Array)&&!(i instanceof Uint8ClampedArray))throw new Error("quantize() expected RGBA Uint8Array data");if(e.length>256)throw new Error("applyPalette() only works with 256 colors or less");let n=new Uint32Array(i.buffer),r=n.length,a=t==="rgb444"?4096:65536,s=new Uint8Array(r),l=new Array(a);if(t==="rgba4444")for(let u=0;u<r;u++){let o=n[u],c=o>>24&255,d=o>>16&255,h=o>>8&255,f=o&255,x=ld(f,h,d,c),b=x in l?l[x]:l[x]=E0(f,h,d,c,e);s[u]=b}else{let u=t==="rgb444"?cd:od;for(let o=0;o<r;o++){let c=n[o],d=c>>16&255,h=c>>8&255,f=c&255,x=u(f,h,d),b=x in l?l[x]:l[x]=T0(f,h,d,e);s[o]=b}}return s}function E0(i,e,t,n,r){let a=0,s=1e100;for(let l=0;l<r.length;l++){let u=r[l],o=u[3],c=xi(o-n);if(c>s)continue;let d=u[0];if(c+=xi(d-i),c>s)continue;let h=u[1];if(c+=xi(h-e),c>s)continue;let f=u[2];c+=xi(f-t),!(c>s)&&(s=c,a=l)}return a}function T0(i,e,t,n){let r=0,a=1e100;for(let s=0;s<n.length;s++){let l=n[s],u=l[0],o=xi(u-i);if(o>a)continue;let c=l[1];if(o+=xi(c-e),o>a)continue;let d=l[2];o+=xi(d-t),!(o>a)&&(a=o,r=s)}return r}function xi(i){return i*i}function No(i={}){let{initialCapacity:e=4096,auto:t=!0}=i,n=sd(e),r=5003,a=new Uint8Array(256),s=new Int32Array(r),l=new Int32Array(r),u=!1;return{reset(){n.reset(),u=!1},finish(){n.writeByte(_0.trailer)},bytes(){return n.bytes()},bytesView(){return n.bytesView()},get buffer(){return n.buffer},get stream(){return n},writeHeader:o,writeFrame(c,d,h,f={}){let{transparent:x=!1,transparentIndex:b=0,delay:p=0,palette:g=null,repeat:S=0,colorDepth:w=8,dispose:M=-1}=f,A=!1;if(t?u||(A=!0,o(),u=!0):A=!!f.first,d=Math.max(0,Math.floor(d)),h=Math.max(0,Math.floor(h)),A){if(!g)throw new Error("First frame must include a { palette } option");C0(n,d,h,g,w),Yl(n,g),S>=0&&P0(n,S)}let R=Math.round(p/10);R0(n,M,R,x,b);let _=!!g&&!A;N0(n,d,h,_?g:null),_&&Yl(n,g),I0(n,c,d,h,w,a,s,l)}};function o(){dd(n,"GIF89a")}}function R0(i,e,t,n,r){i.writeByte(33),i.writeByte(249),i.writeByte(4),r<0&&(r=0,n=!1);var a,s;n?(a=1,s=2):(a=0,s=0),e>=0&&(s=e&7),s<<=2,i.writeByte(0|s|0|a),ai(i,t),i.writeByte(r||0),i.writeByte(0)}function C0(i,e,t,n,r=8){let a=1,s=0,l=Io(n.length)-1,u=a<<7|r-1<<4|s<<3|l;ai(i,e),ai(i,t),i.writeBytes([u,0,0])}function P0(i,e){i.writeByte(33),i.writeByte(255),i.writeByte(11),dd(i,"NETSCAPE2.0"),i.writeByte(3),i.writeByte(1),ai(i,e),i.writeByte(0)}function Yl(i,e){let t=1<<Io(e.length);for(let n=0;n<t;n++){let r=[0,0,0];n<e.length&&(r=e[n]),i.writeByte(r[0]),i.writeByte(r[1]),i.writeByte(r[2])}}function N0(i,e,t,n){if(i.writeByte(44),ai(i,0),ai(i,0),ai(i,e),ai(i,t),n){let r=0,a=0,s=Io(n.length)-1;i.writeByte(128|r|a|0|s)}else i.writeByte(0)}function I0(i,e,t,n,r=8,a,s,l){M0(t,n,e,r,i,a,s,l)}function ai(i,e){i.writeByte(e&255),i.writeByte(e>>8&255)}function dd(i,e){for(var t=0;t<e.length;t++)i.writeByte(e.charCodeAt(t))}function Io(i){return Math.max(Math.ceil(Math.log2(i)),1)}const yn=200,vt=Math.PI/180;function Et(i,e,t){return i+(e-i)*t}function D0(i,e,t){return{pelvisOffsetY:Et(i.pelvisOffsetY,e.pelvisOffsetY,t),pelvisOffsetZ:Et(i.pelvisOffsetZ??0,e.pelvisOffsetZ??0,t),pelvisPitch:Et(i.pelvisPitch??0,e.pelvisPitch??0,t),pelvisRoll:Et(i.pelvisRoll??0,e.pelvisRoll??0,t),torsoPitch:Et(i.torsoPitch,e.torsoPitch,t),torsoTwist:Et(i.torsoTwist,e.torsoTwist,t),torsoRoll:Et(i.torsoRoll,e.torsoRoll,t),headPitch:Et(i.headPitch,e.headPitch,t),leftArmLift:Et(i.leftArmLift,e.leftArmLift,t),rightArmLift:Et(i.rightArmLift,e.rightArmLift,t),leftArmOut:Et(i.leftArmOut,e.leftArmOut,t),rightArmOut:Et(i.rightArmOut,e.rightArmOut,t),leftArmRot:Et(i.leftArmRot??0,e.leftArmRot??0,t),rightArmRot:Et(i.rightArmRot??0,e.rightArmRot??0,t),leftElbowFlex:Et(i.leftElbowFlex,e.leftElbowFlex,t),rightElbowFlex:Et(i.rightElbowFlex,e.rightElbowFlex,t),leftHipFlex:Et(i.leftHipFlex,e.leftHipFlex,t),rightHipFlex:Et(i.rightHipFlex,e.rightHipFlex,t),leftHipOut:Et(i.leftHipOut,e.leftHipOut,t),rightHipOut:Et(i.rightHipOut,e.rightHipOut,t),leftKneeFlex:Et(i.leftKneeFlex,e.leftKneeFlex,t),rightKneeFlex:Et(i.rightKneeFlex,e.rightKneeFlex,t)}}function Qn(i,e,t,n=20){const r=t/2,a=[],s=6;for(let u=0;u<=s;u++){const o=u/s*(Math.PI/2);a.push(new We(Math.sin(o)*e,-r-Math.cos(o)*e))}a.push(new We((e+i)*.52,0));for(let u=0;u<=s;u++){const o=u/s*(Math.PI/2);a.push(new We(Math.cos(o)*i,r+Math.sin(o)*i))}const l=new Aa(a,n);return l.computeVertexNormals(),l}class Rn{constructor(e,t=320){this.canvas=e,this.outCanvas=document.createElement("canvas"),this.outCanvas.width=yn,this.outCanvas.height=yn;const n=this.outCanvas.getContext("2d",{willReadFrequently:!0});if(!n)throw new Error("No se pudo inicializar el lienzo 2D para exportar GIF.");this.outCtx=n,this.renderer=new v0({canvas:this.canvas,antialias:!0,preserveDrawingBuffer:!0,alpha:!1}),this.renderer.setSize(t,t,!1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=pc,this.renderer.toneMapping=go,this.renderer.toneMappingExposure=1.12,this.scene=new ih,this.scene.background=new rt(1054759),this.camera=new gn(34,1,.1,100);const r=new Sh(14742270,1976635,1.05);this.scene.add(r);const a=new ls(16774635,1.85);a.position.set(2.4,4.2,3.4),a.castShadow=!0,a.shadow.mapSize.set(512,512),a.shadow.camera.near=.5,a.shadow.camera.far=14,a.shadow.camera.left=-2.6,a.shadow.camera.right=2.6,a.shadow.camera.top=3.2,a.shadow.camera.bottom=-1.5,a.shadow.bias=-.001,this.scene.add(a);const s=new ls(9684477,.85);s.position.set(-3,2.2,1.8),this.scene.add(s);const l=new ls(16708551,.95);l.position.set(0,2.8,-3.2),this.scene.add(l);const u=new ke(new To(2.2,48),new Xt({color:1515571,roughness:.92,metalness:.04}));u.rotation.x=-Math.PI/2,u.receiveShadow=!0,this.scene.add(u);const o=new ke(new Ro(1.45,1.49,48),new Gc({color:3359061,side:Tn}));o.rotation.x=-Math.PI/2,o.position.y=.002,this.scene.add(o);const c=new Xt({color:9741240,roughness:.46,metalness:.12}),d=new Xt({color:15680580,roughness:.42,metalness:.04}),h=new Xt({color:12131356,roughness:.5,metalness:.05}),f=new Xt({color:14870768,roughness:.48,metalness:.06}),x=new Xt({color:988970,roughness:.75,metalness:.05}),b=new Xt({color:13358561,roughness:.25,metalness:.85}),p=new Xt({color:4674921,roughness:.45,metalness:.65}),g=new Xt({color:1976635,roughness:.55,metalness:.25}),S=new Xt({color:988970,roughness:.65,metalness:.08}),w=new Xt({color:16347926,roughness:.45,metalness:.1}),M=new Xt({color:3718648,roughness:.3,metalness:.7}),A=new Xt({color:1976635,roughness:.85,metalness:.05}),R=new Xt({color:14427686,roughness:.35,metalness:.08}),_=()=>{const de=new _t,we=new ke(new jt(.015,.015,.2,12),b);we.rotation.z=Math.PI/2,de.add(we);for(const Le of[-.075,.075]){const Pe=new ke(new jt(.055,.055,.036,16),g);Pe.rotation.z=Math.PI/2,Pe.position.x=Le,Pe.castShadow=!0,de.add(Pe)}return de},E=()=>{const we=new _t,Le=new ke(new jt(.016,.016,1.22,14),b);Le.rotation.z=Math.PI/2,Le.castShadow=!0,we.add(Le);for(const Pe of[-1,1]){const qe=new ke(new jt(.145,.145,.042,22),g);qe.rotation.z=Math.PI/2,qe.position.x=Pe*(1.22*.42),qe.castShadow=!0,we.add(qe);const De=new ke(new jt(.148,.148,.012,22),w);De.rotation.z=Math.PI/2,De.position.x=Pe*(1.22*.42),we.add(De)}return we},I=()=>{const de=new _t,we=new ke(new Mn(.088,18,14),g);we.scale.set(1,.92,1),we.position.y=-.09,we.castShadow=!0,de.add(we);const Le=new ke(new Co(.052,.014,10,20,Math.PI),b);return Le.position.y=-.01,de.add(Le),de},P=()=>{const de=new _t,we=new ke(new Ot(.34,.07,1.16),S);we.position.set(0,.39,0),we.castShadow=!0,we.receiveShadow=!0,de.add(we);const Le=new ke(new Ot(.06,.045,1.04),p);Le.position.set(0,.33,0),de.add(Le);for(const Pe of[-.44,.44]){const qe=new ke(new Ot(.055,.34,.055),p);qe.position.set(0,.17,Pe),qe.castShadow=!0,de.add(qe);const De=new ke(new Ot(.38,.03,.07),g);De.position.set(0,.015,Pe),de.add(De)}return de},F=()=>{const de=new _t,we=2.18,Le=.62;for(const qe of[-1,1]){const De=new ke(new jt(.028,.032,we,14),p);De.position.set(qe*Le,we/2,0),De.castShadow=!0,de.add(De);const Ve=new ke(new Ot(.12,.03,.65),g);Ve.position.set(qe*Le,.015,0),de.add(Ve)}const Pe=new ke(new jt(.02,.02,Le*2+.08,16),b);return Pe.rotation.z=Math.PI/2,Pe.position.set(0,we,0),Pe.castShadow=!0,de.add(Pe),de},L=()=>{const de=new _t,we=new ke(new jt(.014,.014,.32,12),b);we.rotation.z=Math.PI/2,de.add(we);const Le=new ke(new jt(.095,.095,.042,24),g);Le.rotation.z=Math.PI/2,Le.castShadow=!0,de.add(Le);const Pe=new ke(new jt(.058,.058,.046,20),w);return Pe.rotation.z=Math.PI/2,de.add(Pe),de},V=new _t,C=new _t;C.position.set(0,.92,0),V.add(C);const H=new ke(Qn(.145,.148,.14,24),d);H.scale.set(1.16,1,.78),H.position.y=.01,H.castShadow=!0,C.add(H);const W=new ke(new jt(.144,.148,.042,24),h);W.scale.set(1.16,1,.78),W.position.y=.095,W.castShadow=!0,C.add(W);const B=new _t;B.position.set(0,.1,0),C.add(B);const z=new ke(Qn(.145,.132,.16,24),c);z.scale.set(1.12,1,.72),z.position.y=.08,z.castShadow=!0,B.add(z);const N=new _t;N.position.set(0,.14,0),B.add(N);const G=[new We(.001,0),new We(.132,.01),new We(.15,.08),new We(.172,.175),new We(.165,.22),new We(.125,.252),new We(.058,.282),new We(.001,.285)],K=new Aa(G,26);K.computeVertexNormals();const ie=new ke(K,c);ie.scale.set(1.2,1,.74),ie.castShadow=!0,N.add(ie);const ae=new _t;ae.position.set(0,.275,.008),N.add(ae);const j=new ke(Qn(.047,.055,.062,18),c);j.position.y=.038,j.castShadow=!0,ae.add(j);const se=new _t;se.position.set(0,.078,.008),ae.add(se);const oe=new ke(new Mn(.1,24,20),c);oe.scale.set(.86,1.08,.96),oe.position.y=.1,oe.castShadow=!0,se.add(oe);const Te=new ke(new Mn(.066,18,14),c);Te.scale.set(.82,.85,.92),Te.position.set(0,.046,.022),Te.castShadow=!0,se.add(Te);const le=de=>{const we=new _t;we.position.set(de*.205,.215,0),N.add(we);const Le=new ke(new Mn(.058,16,14),c);Le.scale.set(.95,1.08,.92),Le.castShadow=!0,we.add(Le);const Pe=new ke(Qn(.052,.041,.22,18),c);Pe.position.y=-.135,Pe.castShadow=!0,we.add(Pe);const qe=new _t;qe.position.set(0,-.275,0),we.add(qe);const De=new ke(new Mn(.041,14,12),c);De.castShadow=!0,qe.add(De);const Ve=new ke(Qn(.042,.029,.2,18),c);Ve.position.y=-.12,Ve.castShadow=!0,qe.add(Ve);const ct=new _t;ct.position.set(0,-.245,0),qe.add(ct);const mt=new ke(new ga(.026,.055,6,12),c);mt.scale.set(.68,1,1.15),mt.position.y=-.042,mt.castShadow=!0,ct.add(mt);const k=new ke(new Mn(.054,16,14),R);k.scale.set(.95,1.18,1.02),k.position.y=-.045,k.visible=!1,k.castShadow=!0,ct.add(k);const Tt=_();return Tt.position.set(0,-.055,.015),Tt.rotation.y=Math.PI/2,Tt.visible=!1,ct.add(Tt),{shoulder:we,elbow:qe,wrist:ct,hand:mt,glove:k,dumbbell:Tt}},Ue=de=>{const we=new _t;we.position.set(de*.102,-.03,0),C.add(we);const Le=new ke(Qn(.088,.084,.14,20),d);Le.position.y=-.08,Le.castShadow=!0,we.add(Le);const Pe=new ke(Qn(.074,.054,.23,20),c);Pe.position.y=-.275,Pe.castShadow=!0,we.add(Pe);const qe=new _t;qe.position.set(0,-.43,0),we.add(qe);const De=new ke(new Mn(.054,16,14),c);De.castShadow=!0,qe.add(De);const Ve=new ke(Qn(.058,.036,.31,20),c);Ve.position.y=-.195,Ve.castShadow=!0,qe.add(Ve);const ct=new _t;ct.position.set(0,-.39,0),qe.add(ct);const mt=new ke(new ga(.04,.105,8,12),f);mt.rotation.x=Math.PI/2,mt.position.set(0,-.025,.042),mt.scale.set(1.02,1,.85),mt.castShadow=!0,ct.add(mt);const k=new ke(new Ot(.084,.02,.185),x);return k.position.set(0,-.048,.042),k.castShadow=!0,ct.add(k),{hip:we,knee:qe,ankle:ct,sole:k}};this.athlete={root:V,pelvis:C,spine:B,chest:N,neck:ae,head:se,leftArm:le(1),rightArm:le(-1),leftLeg:Ue(1),rightLeg:Ue(-1)},this.scene.add(this.athlete.root),this.propMat=new ke(new Ot(.9,.024,1.95),A),this.propMat.position.set(0,.012,0),this.propMat.receiveShadow=!0,this.scene.add(this.propMat),this.propBarbell=E(),this.scene.add(this.propBarbell),this.propKettlebell=I(),this.scene.add(this.propKettlebell),this.propBox=new ke(new Ot(.68,.38,.56),new Xt({color:3359061,roughness:.72,metalness:.1})),this.propBox.position.set(0,.19,-.18),this.propBox.castShadow=!0,this.propBox.receiveShadow=!0,this.scene.add(this.propBox),this.propBench=P(),this.scene.add(this.propBench),this.propPullupBar=F(),this.scene.add(this.propPullupBar),this.propAbWheel=L(),this.scene.add(this.propAbWheel),this.propCableTower=new _t;const $e=new ke(new Ot(.46,.04,.52),g);$e.position.set(0,.02,0),this.propCableTower.add($e);const Me=new ke(new Ot(.11,2.22,.11),p);Me.position.set(0,1.11,0),Me.castShadow=!0,this.propCableTower.add(Me);const me=new ke(new Ot(.28,.75,.14),g);me.position.set(0,.48,-.02),this.propCableTower.add(me),this.cableBoom=new ke(new Ot(.09,.07,.52),p),this.cableBoom.position.set(0,2.18,-.2),this.propCableTower.add(this.cableBoom),this.cableFootPlate=new ke(new Ot(.42,.18,.05),g),this.cableFootPlate.position.set(0,.11,-.22),this.cableFootPlate.rotation.x=-.22,this.propCableTower.add(this.cableFootPlate),this.cablePulleyWheel=new ke(new jt(.065,.065,.035,18),w),this.cablePulleyWheel.rotation.z=Math.PI/2,this.propCableTower.add(this.cablePulleyWheel),this.scene.add(this.propCableTower),this.cableLineMesh=new ke(new jt(.008,.008,1,8),M),this.scene.add(this.cableLineMesh),this.cableHandleGroup=new _t;const Ge=new ke(new jt(.015,.015,.42,12),b);Ge.rotation.z=Math.PI/2,this.cableHandleGroup.add(Ge);const $=new ke(new Mn(.026,12,10),w);this.cableHandleGroup.add($),this.scene.add(this.cableHandleGroup)}getPostureBase(e){switch(e){case"supine":return{y:.12,z:-.18,pitchRad:-1.52,rollRad:0,rootYawRad:Math.PI/2};case"prone":return{y:.11,z:0,pitchRad:1.54,rollRad:0,rootYawRad:Math.PI/2};case"plank":return{y:.56,z:-.1,pitchRad:1.38,rollRad:0,rootYawRad:Math.PI/2};case"side_plank":return{y:.36,z:0,pitchRad:0,rollRad:-78*vt,rootYawRad:0};case"quadruped":return{y:.48,z:-.16,pitchRad:1.5,rollRad:0,rootYawRad:Math.PI/2};case"kneeling":return{y:.5,z:-.22,pitchRad:0,rollRad:0,rootYawRad:Math.PI/2};case"seated_row":case"seated":return{y:.16,z:-.34,pitchRad:0,rollRad:0,rootYawRad:0};case"seated_bench":return{y:.48,z:-.1,pitchRad:0,rollRad:0,rootYawRad:0};case"hanging":return{y:1.24,z:0,pitchRad:0,rollRad:0,rootYawRad:0};case"standing":default:return{y:.92,z:0,pitchRad:0,rollRad:0,rootYawRad:0}}}static isFloorPosture(e){return e==="supine"||e==="prone"||e==="plank"||e==="side_plank"||e==="quadruped"||e==="kneeling"||e==="seated_row"||e==="seated"}static getCameraTargetY(e){return e==="hanging"?1.18:e==="seated_bench"?.78:Rn.isFloorPosture(e)?.38:.95}static getPresetOrbit(e,t){const n=Rn.isFloorPosture(t),a=t==="hanging"?3.65:n?2.75:3.25;switch(e){case"front":return{yaw:0,pitch:n?.24:.12,distance:a};case"side":return{yaw:n?.12:Math.PI/2-.05,pitch:n?.2:.1,distance:a};case"low_side":return{yaw:.72,pitch:.2,distance:n?2.85:3.1};case"overhead":return{yaw:.24,pitch:1.05,distance:3.15};case"three_quarter":default:return{yaw:.56,pitch:n?.26:.15,distance:a}}}applyCamera(e){const t=Rn.getCameraTargetY(e.posture),n=Rn.getPresetOrbit(e.camera,e.posture),r=e.orbitYaw??n.yaw,a=Math.max(-.05,Math.min(1.38,e.orbitPitch??n.pitch)),s=Math.max(1.6,Math.min(5.2,e.orbitDistance??n.distance)),l=Math.cos(a),u=s*l*Math.sin(r),o=t+s*Math.sin(a),c=s*l*Math.cos(r);this.camera.position.set(u,Math.max(.18,o),c),this.camera.lookAt(0,t,0)}applyProps(e,t){const n=this.athlete,r=e==="cable_low"||e==="cable_mid"||e==="cable_high",a=e==="bench"||t==="seated_bench";this.propMat.visible=!a&&(e==="mat"||e==="ab_wheel"||t==="supine"||t==="prone"||t==="plank"||t==="side_plank"||t==="quadruped"||t==="kneeling"||t==="seated_row"||t==="seated"),t==="side_plank"?this.propMat.rotation.y=Math.PI/2:t==="standing"||t==="seated_row"||t==="seated"||t==="seated_bench"?this.propMat.rotation.y=0:this.propMat.rotation.y=Math.PI/2,this.propBarbell.visible=e==="barbell",this.propKettlebell.visible=e==="kettlebell",this.propBox.visible=e==="box",this.propBench.visible=a,this.propPullupBar.visible=e==="pullup_bar"||t==="hanging",this.propAbWheel.visible=e==="ab_wheel",a&&(t==="supine"?(this.propBench.rotation.y=Math.PI/2,this.propBench.position.set(-.22,0,0)):t==="standing"?(this.propBench.rotation.y=Math.PI/2,this.propBench.position.set(0,0,-.58)):(this.propBench.rotation.y=0,this.propBench.position.set(0,0,-.18))),this.propCableTower.visible=r,this.cableLineMesh.visible=r,this.cableHandleGroup.visible=r,r&&(this.propCableTower.rotation.y=0,e==="cable_low"?(this.propCableTower.position.set(0,0,.86),this.cablePulleyWheel.position.set(0,.24,-.09),this.cableBoom.visible=!1,this.cableFootPlate.visible=t==="seated_row"||t==="seated"):e==="cable_mid"?(this.propCableTower.position.set(0,0,.94),this.cablePulleyWheel.position.set(0,1.12,-.09),this.cableBoom.visible=!1,this.cableFootPlate.visible=!1):(this.propCableTower.position.set(0,0,.62),this.cablePulleyWheel.position.set(0,2.12,-.38),this.cableBoom.visible=!0,this.cableFootPlate.visible=!1));for(const s of[n.leftArm,n.rightArm])s.hand.visible=e!=="gloves",s.glove.visible=e==="gloves",s.dumbbell.visible=e==="dumbbells"}applyAutoGround(e){if(e.autoGround===!1||e.posture==="hanging"||e.prop==="pullup_bar")return;const t=this.athlete;t.root.updateMatrixWorld(!0);const n=[{obj:t.leftLeg.sole,radius:.012},{obj:t.rightLeg.sole,radius:.012},{obj:t.leftLeg.knee,radius:.052},{obj:t.rightLeg.knee,radius:.052},{obj:t.leftArm.elbow,radius:.042},{obj:t.rightArm.elbow,radius:.042},{obj:t.leftArm.hand,radius:.032},{obj:t.rightArm.hand,radius:.032},{obj:t.pelvis,radius:.11}],r=new X;let a=1/0;for(const l of n){l.obj.getWorldPosition(r);const u=r.y-l.radius;u<a&&(a=u)}if(!Number.isFinite(a))return;const s=this.propMat.visible?.024:.002;a<s?t.root.position.y+=s-a:Rn.isFloorPosture(e.posture)&&a>s+.01&&a<s+.35&&(t.root.position.y-=a-s)}updateDynamicCableAndProps(e,t){const n=this.athlete;n.root.updateMatrixWorld(!0);const r=new X,a=new X;n.leftArm.hand.getWorldPosition(r),n.rightArm.hand.getWorldPosition(a);const s=r.clone().add(a).multiplyScalar(.5);if((e.prop==="barbell"||e.prop==="bench"&&e.posture==="supine")&&(this.propBarbell.visible=e.prop==="barbell"||e.prop==="bench"&&e.posture==="supine"&&r.y>.45,this.propBarbell.visible&&(this.propBarbell.position.copy(s),this.propBarbell.position.y+=.01,this.propBarbell.rotation.y=t)),e.prop==="kettlebell"&&(this.propKettlebell.position.copy(s),this.propKettlebell.position.y-=.02),e.prop==="ab_wheel"&&(this.propAbWheel.position.copy(s),this.propAbWheel.position.y=Math.max(.11,s.y-.02),this.propAbWheel.rotation.y=t),e.prop==="cable_low"||e.prop==="cable_mid"||e.prop==="cable_high"){this.propCableTower.updateMatrixWorld(!0);const l=new X;this.cablePulleyWheel.getWorldPosition(l);const u=r.distanceTo(a),o=u>.55?r.z<a.z?r.clone():a.clone():s.clone();this.cableHandleGroup.position.copy(o);const c=Math.max(.18,Math.min(.58,u+.06));this.cableHandleGroup.scale.set(c/.42,1,1);const d=o.clone().sub(l),h=Math.max(.05,d.length()),f=l.clone().add(o).multiplyScalar(.5);this.cableLineMesh.position.copy(f),this.cableLineMesh.scale.set(1,h,1);const x=new X(0,1,0),b=new Ai().setFromUnitVectors(x,d.normalize());this.cableLineMesh.quaternion.copy(b)}}applySpecAtProgress(e,t){const n=.5-.5*Math.cos(t*Math.PI*2),r=D0(e.poseA,e.poseB,n);this.applyPose(e,r)}applyStaticPose(e,t){this.applyPose(e,t==="A"?e.poseA:e.poseB)}applyPose(e,t){const n=this.athlete,r=this.getPostureBase(e.posture);n.root.position.set(0,0,0),n.root.rotation.set(0,r.rootYawRad,0),n.pelvis.position.set(0,r.y+t.pelvisOffsetY,r.z+(t.pelvisOffsetZ??0)),n.pelvis.rotation.order="YXZ",n.pelvis.rotation.set(r.pitchRad+(t.pelvisPitch??0)*vt,0,r.rollRad+(t.pelvisRoll??0)*vt),n.spine.rotation.order="YXZ",n.spine.rotation.set(t.torsoPitch*vt*.55,t.torsoTwist*vt*.55,t.torsoRoll*vt*.55),n.chest.rotation.order="YXZ",n.chest.rotation.set(t.torsoPitch*vt*.45,t.torsoTwist*vt*.45,t.torsoRoll*vt*.45),n.neck.rotation.set(0,0,0),n.head.rotation.set(t.headPitch*vt,0,0),n.leftArm.shoulder.rotation.order="XZY",n.leftArm.shoulder.rotation.set(-t.leftArmLift*vt,(t.leftArmRot??0)*vt,t.leftArmOut*vt),n.leftArm.elbow.rotation.order="XYZ",n.leftArm.elbow.rotation.set(-t.leftElbowFlex*vt,0,0),n.leftArm.wrist.rotation.set(0,0,0),n.rightArm.shoulder.rotation.order="XZY",n.rightArm.shoulder.rotation.set(-t.rightArmLift*vt,-(t.rightArmRot??0)*vt,-t.rightArmOut*vt),n.rightArm.elbow.rotation.order="XYZ",n.rightArm.elbow.rotation.set(-t.rightElbowFlex*vt,0,0),n.rightArm.wrist.rotation.set(0,0,0),n.leftLeg.hip.rotation.order="XZY",n.leftLeg.hip.rotation.set(-t.leftHipFlex*vt,0,t.leftHipOut*vt),n.leftLeg.knee.rotation.set(t.leftKneeFlex*vt,0,0),n.leftLeg.ankle.rotation.set(0,0,0),n.rightLeg.hip.rotation.order="XZY",n.rightLeg.hip.rotation.set(-t.rightHipFlex*vt,0,-t.rightHipOut*vt),n.rightLeg.knee.rotation.set(t.rightKneeFlex*vt,0,0),n.rightLeg.ankle.rotation.set(0,0,0),this.applyProps(e.prop,e.posture),this.applyAutoGround(e),this.updateDynamicCableAndProps(e,r.rootYawRad),this.applyCamera(e),this.renderer.render(this.scene,this.camera)}async exportGifDataUri(e){const n=Math.max(55,Math.min(140,e.frameDelayMs||80)),r=No();for(let h=0;h<18;h++){this.applySpecAtProgress(e,h/18),this.outCtx.clearRect(0,0,yn,yn),this.outCtx.drawImage(this.canvas,0,0,yn,yn);const x=this.outCtx.getImageData(0,0,yn,yn).data,b=ba(x,76),p=va(x,b);r.writeFrame(p,yn,yn,{palette:b,delay:n})}r.finish();const a=r.bytes(),s=32768,l=[];for(let h=0;h<a.length;h+=s)l.push(String.fromCharCode(...a.subarray(h,h+s)));const o=`data:image/gif;base64,${btoa(l.join(""))}`,c=Math.max(1,Math.round(a.length/1024)),d=new Blob([new Uint8Array(a)],{type:"image/gif"});return{mediaData:o,sizeKb:c,blob:d}}dispose(){this.renderer.dispose()}}const F0=`${Id}://import?data=`;function ud(i){if(!i||typeof i!="object")return!1;const e=i;if(e.format!=="wkt"||e.version!==1||!Array.isArray(e.routines)||e.routines.length===0)return!1;for(const t of e.routines)if(typeof t!="object"||!t||typeof t.name!="string"||!Array.isArray(t.exercises))return!1;return!0}function L0(i){if(!i)return;const e=i.trim().toLowerCase();if(e)return En.find(t=>t.label.toLowerCase()===e||t.key.toLowerCase()===e.replace(/\s+/g,"_"))}function lo(i){const e=(i.category||"Fitness").trim()||"Fitness",t=(i.sport||e).trim()||e;return{...i,category:e,sport:t,routines:i.routines.map(n=>{const r=(n.category||e).trim()||e,a=(n.sport||t).trim()||r;return{...n,category:r,sport:a,restBetweenRoutinesSeconds:Math.max(0,n.restBetweenRoutinesSeconds??0),exercises:n.exercises.map(s=>typeof s.mediaRef=="string"&&s.mediaRef.startsWith("pose3d:")?{...s}:Jd(s))}})}}function U0(i){return{...i,routines:i.routines.map(e=>({...e,exercises:e.exercises.map(t=>{var o;const n=typeof t.mediaData=="string"&&t.mediaData.startsWith("data:image/"),r=t.mediaRef||t.mediaId,a=wa(r)||L0(t.name),{mediaData:s,mediaId:l,...u}=t;return a?u.mediaRef=a.mediaRef:typeof r=="string"&&r.startsWith("pose3d:")?u.mediaRef=r:n&&((o=t.name)!=null&&o.trim())?u.mediaRef=`pose3d:${t.name.trim()}`:delete u.mediaRef,u})}))}}async function O0(i){if(!i.routines.some(t=>t.exercises.some(n=>!n.mediaData&&typeof n.mediaRef=="string"&&n.mediaRef.startsWith("pose3d:")))||typeof document>"u")return i;try{const t=document.createElement("canvas");t.width=240,t.height=240;const n=new Rn(t,240),r=new Map,a=[];for(const s of i.routines){const l=[];for(const u of s.exercises)if(!u.mediaData&&typeof u.mediaRef=="string"&&u.mediaRef.startsWith("pose3d:")){const o=u.mediaRef.slice(7).trim()||u.name.trim()||"Sentadillas";let c=r.get(o);if(!c){const f=tr(o).spec;c=(await n.exportGifDataUri(f)).mediaData,r.set(o,c)}const{mediaRef:d,...h}=u;l.push({...h,mediaData:c})}else l.push(u);a.push({...s,exercises:l})}return n.dispose(),{...i,routines:a}}catch{return i}}function hd(i){const e=U0(i),t=JSON.stringify(e);return jd(t)}function B0(i){try{const e=qd(i);if(!e)return null;const t=JSON.parse(e);return ud(t)?lo(t):null}catch(e){return console.error("Failed to decode workout from URL:",e),null}}function fd(i,e=window.location.origin+window.location.pathname,t=!0){const n=hd(i),r=new URL(e);return r.searchParams.set("wkt",n),t&&r.searchParams.set("dl","1"),r.toString()}function pd(i){const e=hd(i);return`${F0}${e}`}function Ca(i){const e=Math.max(1,i.roundCount||1),t=Math.max(0,i.workDurationSeconds||0)*e,n=Math.max(0,i.restBetweenRoundsSeconds||0)*(e-1),r=Math.max(0,i.restAfterExerciseSeconds||0),a=n+r;return{totalSeconds:t+a,workSeconds:t,restSeconds:a}}function ur(i){const e=Math.max(1,i.routineCycles||1),t=Math.max(0,i.prepareDurationSeconds||0),n=Math.max(0,i.restBetweenRoutinesSeconds||0)*Math.max(0,e-1);let r=0,a=0,s=0;for(const o of i.exercises){const c=Ca(o);r+=c.workSeconds,a+=c.restSeconds,s+=Math.max(1,o.roundCount||1)}const l=r*e,u=a*e+t+n;return{totalSeconds:l+u,tutSeconds:l,restSeconds:u,totalRounds:s*e,exerciseCount:i.exercises.length}}function Mt(i){const e=Math.max(0,Math.floor(i)),t=Math.floor(e/3600),n=Math.floor(e%3600/60),r=e%60,a=n.toString().padStart(2,"0"),s=r.toString().padStart(2,"0");return t>0?`${t.toString().padStart(2,"0")}:${a}:${s}`:`${a}:${s}`}function k0(i){const e=Math.max(0,Math.floor(i)),t=Math.floor(e/3600),n=Math.floor(e%3600/60),r=e%60;return t>0&&n>0&&r>0?`${t}h ${n}m ${r}s`:t>0&&n>0?`${t}h ${n}m`:t>0&&r>0?`${t}h ${r}s`:t>0?`${t}h`:n>0&&r>0?`${n}m ${r}s`:n>0?`${n}m`:`${r}s`}const $l=6,Wr=1080;function z0(i){return i?new Promise(e=>{const t=new Image;t.crossOrigin="anonymous";const n=setTimeout(()=>e(null),2e3);t.onload=()=>{clearTimeout(n),e(t)},t.onerror=()=>{clearTimeout(n),e(null)},t.src=i}):Promise.resolve(null)}function cn(i,e,t,n,r,a){i.beginPath(),i.moveTo(e+a,t),i.arcTo(e+n,t,e+n,t+r,a),i.arcTo(e+n,t+r,e,t+r,a),i.arcTo(e,t+r,e,t,a),i.arcTo(e,t,e+n,t,a),i.closePath()}function fs(i,e,t){if(i.measureText(e).width<=t)return e;let n=e;for(;n.length>0&&i.measureText(`${n}...`).width>t;)n=n.slice(0,-1);return`${n}...`}function Vr(i,e,t,n,r,a,s){i.font="bold 22px system-ui, -apple-system, sans-serif";const u=i.measureText(e).width+32;return cn(i,t,n,u,44,22),i.fillStyle=r,i.fill(),i.lineWidth=2,i.strokeStyle=a,i.stroke(),i.fillStyle=s,i.textAlign="left",i.fillText(e,t+16,n+30),t+u}function jr(i,e,t,n,r,a,s){i.font="bold 19px ui-monospace, SFMono-Regular, monospace";const u=i.measureText(e).width+22;return cn(i,t,n,u,36,8),i.fillStyle=r,i.fill(),i.lineWidth=1.5,i.strokeStyle=a,i.stroke(),i.fillStyle=s,i.textAlign="left",i.fillText(e,t+11,n+25),t+u}async function md(i,e,t=0){const n=t>=0&&t<i.routines.length?t:0,r=i.routines[n];if(!r)return null;const a=r.exercises.slice(0,$l),s=await Promise.all(a.map(B=>z0(ho(B)))),l=Math.max(0,r.exercises.length-$l),u=!!(r.author&&r.author.trim());let o=610;u&&(o+=42),o+=a.length*136,l>0&&(o+=84),o+=86;const c=document.createElement("canvas");c.width=Wr,c.height=Math.round(o);const d=c.getContext("2d");if(!d)return null;d.fillStyle="#020617",d.fillRect(0,0,c.width,c.height);const h=32,f=h,x=h,b=Wr-h*2,p=o-h*2,g=d.createLinearGradient(0,x,0,x+p);g.addColorStop(0,"#0f172a"),g.addColorStop(1,"#020617"),cn(d,f,x,b,p,48),d.fillStyle=g,d.fill(),d.lineWidth=3,d.strokeStyle="rgba(16, 185, 129, 0.35)",d.stroke();const S=h+44,w=Wr-h-44;let M=h+48,A=S;A=Vr(d,e.previewBadge||"✨ Rutina Compartida",A,M,"rgba(16, 185, 129, 0.15)","rgba(16, 185, 129, 0.35)","#34d399")+14;const R=r.category||i.category,_=r.sport||i.sport;R&&(A=Vr(d,`🏷️ ${R}`,A,M,"#1e293b","#334155","#cbd5e1")+14),_&&(A=Vr(d,`🏅 ${_}`,A,M,"#1e293b","#334155","#67e8f9")+14),r.routineCycles>1&&Vr(d,`🔄 ${r.routineCycles}x ${e.cycles||e.cyclesLabel||"Ciclos"}`,A,M,"rgba(6, 182, 212, 0.2)","rgba(6, 182, 212, 0.35)","#67e8f9"),M+=86,d.font="900 54px system-ui, -apple-system, sans-serif",d.fillStyle="#ffffff",d.textAlign="left";const E=fs(d,r.name||"Rutina",w-S);if(d.fillText(E,S,M),u){M+=42,d.font="600 26px system-ui, -apple-system, sans-serif",d.fillStyle="#94a3b8";const B=`👤 ${e.sharedBy||"Compartida por"}: ${r.author}`;d.fillText(fs(d,B,w-S),S,M)}M+=40;const I=ur(r),P=18,F=(w-S-P*3)/4,L=130;[{label:(e.totalTime||"TIEMPO TOTAL").toUpperCase(),value:Mt(I.totalSeconds),bg:"rgba(2, 6, 23, 0.9)",border:"#1e293b",labelColor:"#94a3b8",valColor:"#ffffff"},{label:(e.tut||"TRABAJO (TUT)").toUpperCase(),value:Mt(I.tutSeconds),bg:"rgba(15, 77, 42, 0.45)",border:"rgba(16, 185, 129, 0.4)",labelColor:"#6ee7b7",valColor:"#34d399"},{label:(e.rest||"DESCANSO").toUpperCase(),value:Mt(I.restSeconds),bg:"rgba(122, 13, 30, 0.45)",border:"rgba(244, 63, 94, 0.4)",labelColor:"#fda4af",valColor:"#fb7185"},{label:(e.totalRounds||"RONDAS TOTALES").toUpperCase(),value:`${I.totalRounds} (${I.exerciseCount})`,bg:"rgba(2, 6, 23, 0.9)",border:"#1e293b",labelColor:"#94a3b8",valColor:"#22d3ee"}].forEach((B,z)=>{const N=S+(F+P)*z;cn(d,N,M,F,L,28),d.fillStyle=B.bg,d.fill(),d.lineWidth=2.5,d.strokeStyle=B.border,d.stroke(),d.font="bold 18px system-ui, -apple-system, sans-serif",d.fillStyle=B.labelColor,d.textAlign="center",d.fillText(B.label,N+F/2,M+44),d.font="900 36px ui-monospace, SFMono-Regular, monospace",d.fillStyle=B.valColor,d.fillText(B.value,N+F/2,M+96)}),M+=L+36;const C=I.totalSeconds>0?Math.round(I.tutSeconds/I.totalSeconds*100):50,H=Math.max(0,100-C);d.font="bold 23px system-ui, -apple-system, sans-serif",d.fillStyle="#94a3b8",d.textAlign="left",d.fillText(e.workVsRestRatio||"Distribución Trabajo vs Descanso",S,M),d.fillStyle="#34d399",d.textAlign="right",d.fillText(`${C}% / ${H}%`,w,M),M+=16;const W=18;if(cn(d,S,M,w-S,W,9),d.fillStyle="#f43f5e",d.fill(),C>0){const B=Math.max(18,(w-S)*(C/100));cn(d,S,M,B,W,9),d.fillStyle="#10b981",d.fill()}if(M+=W+44,d.font="800 25px system-ui, -apple-system, sans-serif",d.fillStyle="#cbd5e1",d.textAlign="left",d.fillText(`${(e.exercisesList||"LISTA DE EJERCICIOS").toUpperCase()} (${r.exercises.length})`,S,M),r.prepareDurationSeconds>0){const B=`⏱️ ${e.prepareBadge||"Preparación"}: ${Mt(r.prepareDurationSeconds)}`;d.font="bold 22px ui-monospace, SFMono-Regular, monospace";const z=d.measureText(B).width+28,N=w-z;cn(d,N,M-30,z,40,12),d.fillStyle="rgba(94, 58, 0, 0.55)",d.fill(),d.lineWidth=2,d.strokeStyle="rgba(245, 158, 11, 0.45)",d.stroke(),d.fillStyle="#fcd34d",d.textAlign="left",d.fillText(B,N+14,M-3)}if(M+=26,a.forEach((B,z)=>{cn(d,S,M,w-S,120,26),d.fillStyle="rgba(2, 6, 23, 0.82)",d.fill(),d.lineWidth=2,d.strokeStyle="#1e293b",d.stroke();const G=S+22,K=M+34;cn(d,G,K,52,52,14),d.fillStyle="rgba(16, 185, 129, 0.15)",d.fill(),d.lineWidth=2,d.strokeStyle="rgba(16, 185, 129, 0.35)",d.stroke(),d.font="900 24px system-ui, -apple-system, sans-serif",d.fillStyle="#34d399",d.textAlign="center",d.fillText(String(z+1),G+26,K+35);const ie=s[z];let ae=S+94;if(ie){const le=S+88,Ue=M+20,$e=80;d.save(),cn(d,le,Ue,$e,$e,18),d.fillStyle="#101827",d.fill(),d.clip(),d.drawImage(ie,le,Ue,$e,$e),d.restore(),cn(d,le,Ue,$e,$e,18),d.lineWidth=2,d.strokeStyle="#334155",d.stroke(),ae=S+186}d.font="bold 28px system-ui, -apple-system, sans-serif",d.fillStyle="#f1f5f9",d.textAlign="left";const j=w-ae-195;d.fillText(fs(d,B.name||`Ejercicio ${z+1}`,j),ae,M+48);let se=ae;const oe=M+64;se=jr(d,`🔄 ${B.roundCount} ${e.rounds||"Rondas"}`,se,oe,"#1e293b","#334155","#67e8f9")+10,se=jr(d,`⚡ ${Mt(B.workDurationSeconds)}`,se,oe,"rgba(15, 77, 42, 0.65)","rgba(16, 185, 129, 0.45)","#6ee7b7")+10,B.restBetweenRoundsSeconds>0&&(se=jr(d,`💨 ${Mt(B.restBetweenRoundsSeconds)}`,se,oe,"rgba(122, 13, 30, 0.65)","rgba(244, 63, 94, 0.45)","#fda4af")+10),B.restAfterExerciseSeconds>0&&jr(d,`🛑 ${Mt(B.restAfterExerciseSeconds)}`,se,oe,"rgba(94, 58, 0, 0.65)","rgba(245, 158, 11, 0.45)","#fcd34d");const Te=Ca(B);d.font="bold 16px system-ui, -apple-system, sans-serif",d.fillStyle="#64748b",d.textAlign="right",d.fillText((e.subtotal||"SUBTOTAL").replace(":","").toUpperCase(),w-24,M+48),d.font="bold 26px ui-monospace, SFMono-Regular, monospace",d.fillStyle="#e2e8f0",d.fillText(Mt(Te.totalSeconds),w-24,M+84),M+=136}),l>0){cn(d,S,M,w-S,68,20),d.fillStyle="#1e293b",d.fill(),d.lineWidth=2,d.strokeStyle="#334155",d.stroke(),d.font="bold 24px system-ui, -apple-system, sans-serif",d.fillStyle="#34d399",d.textAlign="center";const B=l===1?e.cardMoreOne||"+1 ejercicio más en la rutina completa...":(e.cardMoreMany||"+{n} ejercicios más en la rutina completa...").replace("{n}",String(l));d.fillText(B,(S+w)/2,M+42),M+=84}return d.font="21px system-ui, -apple-system, sans-serif",d.fillStyle="#64748b",d.textAlign="center",d.fillText(e.cardFooter||`${pt} • Abre el archivo .wkt adjunto en la App o en ${Dd}`,Wr/2,M+26),new Promise(B=>{c.toBlob(z=>B(z),"image/png",1)})}const ia=1440,ps=ia*60,qr=99;function G0(i){const e=[];(!i.name||!i.name.trim())&&e.push({field:"routine.name",message:"La rutina debe tener un nombre."}),(isNaN(i.routineCycles)||i.routineCycles<1||i.routineCycles>qr)&&e.push({field:"routine.routineCycles",message:`Los ciclos globales deben estar entre 1 y ${qr}.`});const t=i.restBetweenRoutinesSeconds??0;return(isNaN(t)||t<0||t>ps)&&e.push({field:"routine.restBetweenRoutinesSeconds",message:`El descanso entre ciclos debe estar entre 0s y ${ia} minutos.`}),isNaN(i.prepareDurationSeconds)||i.prepareDurationSeconds<0?e.push({field:"routine.prepareDurationSeconds",message:"El tiempo de preparación debe ser un número válido mayor o igual a 0."}):i.prepareDurationSeconds>ps&&e.push({field:"routine.prepareDurationSeconds",message:`El tiempo de preparación no puede exceder ${ia} minutos (24 horas).`}),!i.exercises||i.exercises.length===0?(e.push({field:"routine.exercises",message:"La rutina debe incluir al menos un ejercicio."}),{isValid:!1,errors:e}):(i.exercises.forEach((n,r)=>{const a=n.name?n.name.trim():"";a||e.push({field:"name",exerciseIndex:r,message:`El ejercicio #${r+1} debe tener un nombre.`}),(isNaN(n.roundCount)||n.roundCount<1||n.roundCount>qr)&&e.push({field:"roundCount",exerciseIndex:r,message:`El ejercicio "${a||"#"+(r+1)}" debe tener entre 1 y ${qr} rondas.`});const s=[{key:"workDurationSeconds",label:"Tiempo de trabajo",min:1},{key:"restBetweenRoundsSeconds",label:"Pausa entre rondas",min:0},{key:"restAfterExerciseSeconds",label:"Pausa final",min:0}];for(const l of s){const u=n[l.key];isNaN(u)||u<l.min?e.push({field:l.key,exerciseIndex:r,message:`El campo "${l.label}" del ejercicio "${a||"#"+(r+1)}" debe ser un número válido (mínimo ${l.min}s).`}):u>ps&&e.push({field:l.key,exerciseIndex:r,message:`El campo "${l.label}" del ejercicio "${a||"#"+(r+1)}" no puede superar ${ia} minutos (24 horas).`})}}),{isValid:e.length===0,errors:e})}const H0=({metrics:i,t:e=si.es})=>m.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 my-4",children:[m.jsxs("div",{className:"bg-slate-800/80 border border-slate-700/60 rounded-xl p-3 flex items-center space-x-3",children:[m.jsx("div",{className:"p-2.5 rounded-lg bg-slate-700/50 text-white",children:m.jsx(Yo,{size:22})}),m.jsxs("div",{children:[m.jsx("p",{className:"text-xs text-slate-400 font-medium",children:e.totalTime}),m.jsx("p",{className:"text-xl font-bold text-white",children:Mt(i.totalSeconds)})]})]}),m.jsxs("div",{className:"bg-[#0F4D2A]/40 border border-emerald-500/40 rounded-xl p-3 flex items-center space-x-3",children:[m.jsx("div",{className:"p-2.5 rounded-lg bg-emerald-500/20 text-emerald-400",children:m.jsx(Fd,{size:22})}),m.jsxs("div",{children:[m.jsx("p",{className:"text-xs text-emerald-300 font-medium",children:e.tut}),m.jsx("p",{className:"text-xl font-bold text-emerald-400",children:Mt(i.tutSeconds)})]})]}),m.jsxs("div",{className:"bg-[#7A0D1E]/40 border border-rose-500/40 rounded-xl p-3 flex items-center space-x-3",children:[m.jsx("div",{className:"p-2.5 rounded-lg bg-rose-500/20 text-rose-400",children:m.jsx(Yo,{size:22})}),m.jsxs("div",{children:[m.jsx("p",{className:"text-xs text-rose-300 font-medium",children:e.rest}),m.jsx("p",{className:"text-xl font-bold text-rose-400",children:Mt(i.restSeconds)})]})]}),m.jsxs("div",{className:"bg-slate-800/80 border border-slate-700/60 rounded-xl p-3 flex items-center space-x-3",children:[m.jsx("div",{className:"p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400",children:m.jsx("span",{className:"font-bold text-base",children:"#"})}),m.jsxs("div",{children:[m.jsx("p",{className:"text-xs text-slate-400 font-medium",children:e.exercisesRoundsLabel||"Ejercicios / Rondas"}),m.jsxs("p",{className:"text-xl font-bold text-cyan-400",children:[i.exerciseCount," ",m.jsxs("span",{className:"text-xs text-slate-400",children:["(",i.totalRounds," r)"]})]})]})]})]});var vi={},gd={},jn={};Object.defineProperty(jn,"__esModule",{value:!0});jn.loop=jn.conditional=jn.parse=void 0;var W0=function i(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:n;if(Array.isArray(t))t.forEach(function(s){return i(e,s,n,r)});else if(typeof t=="function")t(e,n,r,i);else{var a=Object.keys(t)[0];Array.isArray(t[a])?(r[a]={},i(e,t[a],n,r[a])):r[a]=t[a](e,n,r,i)}return n};jn.parse=W0;var V0=function(e,t){return function(n,r,a,s){t(n,r,a)&&s(n,e,r,a)}};jn.conditional=V0;var j0=function(e,t){return function(n,r,a,s){for(var l=[],u=n.pos;t(n,r,a);){var o={};if(s(n,e,r,o),n.pos===u)break;u=n.pos,l.push(o)}return l}};jn.loop=j0;var Ct={};Object.defineProperty(Ct,"__esModule",{value:!0});Ct.readBits=Ct.readArray=Ct.readUnsigned=Ct.readString=Ct.peekBytes=Ct.readBytes=Ct.peekByte=Ct.readByte=Ct.buildStream=void 0;var q0=function(e){return{data:e,pos:0}};Ct.buildStream=q0;var xd=function(){return function(e){return e.data[e.pos++]}};Ct.readByte=xd;var X0=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return function(t){return t.data[t.pos+e]}};Ct.peekByte=X0;var Pa=function(e){return function(t){return t.data.subarray(t.pos,t.pos+=e)}};Ct.readBytes=Pa;var K0=function(e){return function(t){return t.data.subarray(t.pos,t.pos+e)}};Ct.peekBytes=K0;var Y0=function(e){return function(t){return Array.from(Pa(e)(t)).map(function(n){return String.fromCharCode(n)}).join("")}};Ct.readString=Y0;var $0=function(e){return function(t){var n=Pa(2)(t);return e?(n[1]<<8)+n[0]:(n[0]<<8)+n[1]}};Ct.readUnsigned=$0;var Z0=function(e,t){return function(n,r,a){for(var s=typeof t=="function"?t(n,r,a):t,l=Pa(e),u=new Array(s),o=0;o<s;o++)u[o]=l(n);return u}};Ct.readArray=Z0;var J0=function(e,t,n){for(var r=0,a=0;a<n;a++)r+=e[t+a]&&Math.pow(2,n-a-1);return r},Q0=function(e){return function(t){for(var n=xd()(t),r=new Array(8),a=0;a<8;a++)r[7-a]=!!(n&1<<a);return Object.keys(e).reduce(function(s,l){var u=e[l];return u.length?s[l]=J0(r,u.index,u.length):s[l]=r[u.index],s},{})}};Ct.readBits=Q0;(function(i){Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var e=jn,t=Ct,n={blocks:function(h){for(var f=0,x=[],b=h.data.length,p=0,g=(0,t.readByte)()(h);g!==f&&g;g=(0,t.readByte)()(h)){if(h.pos+g>=b){var S=b-h.pos;x.push((0,t.readBytes)(S)(h)),p+=S;break}x.push((0,t.readBytes)(g)(h)),p+=g}for(var w=new Uint8Array(p),M=0,A=0;A<x.length;A++)w.set(x[A],M),M+=x[A].length;return w}},r=(0,e.conditional)({gce:[{codes:(0,t.readBytes)(2)},{byteSize:(0,t.readByte)()},{extras:(0,t.readBits)({future:{index:0,length:3},disposal:{index:3,length:3},userInput:{index:6},transparentColorGiven:{index:7}})},{delay:(0,t.readUnsigned)(!0)},{transparentColorIndex:(0,t.readByte)()},{terminator:(0,t.readByte)()}]},function(d){var h=(0,t.peekBytes)(2)(d);return h[0]===33&&h[1]===249}),a=(0,e.conditional)({image:[{code:(0,t.readByte)()},{descriptor:[{left:(0,t.readUnsigned)(!0)},{top:(0,t.readUnsigned)(!0)},{width:(0,t.readUnsigned)(!0)},{height:(0,t.readUnsigned)(!0)},{lct:(0,t.readBits)({exists:{index:0},interlaced:{index:1},sort:{index:2},future:{index:3,length:2},size:{index:5,length:3}})}]},(0,e.conditional)({lct:(0,t.readArray)(3,function(d,h,f){return Math.pow(2,f.descriptor.lct.size+1)})},function(d,h,f){return f.descriptor.lct.exists}),{data:[{minCodeSize:(0,t.readByte)()},n]}]},function(d){return(0,t.peekByte)()(d)===44}),s=(0,e.conditional)({text:[{codes:(0,t.readBytes)(2)},{blockSize:(0,t.readByte)()},{preData:function(h,f,x){return(0,t.readBytes)(x.text.blockSize)(h)}},n]},function(d){var h=(0,t.peekBytes)(2)(d);return h[0]===33&&h[1]===1}),l=(0,e.conditional)({application:[{codes:(0,t.readBytes)(2)},{blockSize:(0,t.readByte)()},{id:function(h,f,x){return(0,t.readString)(x.blockSize)(h)}},n]},function(d){var h=(0,t.peekBytes)(2)(d);return h[0]===33&&h[1]===255}),u=(0,e.conditional)({comment:[{codes:(0,t.readBytes)(2)},n]},function(d){var h=(0,t.peekBytes)(2)(d);return h[0]===33&&h[1]===254}),o=[{header:[{signature:(0,t.readString)(3)},{version:(0,t.readString)(3)}]},{lsd:[{width:(0,t.readUnsigned)(!0)},{height:(0,t.readUnsigned)(!0)},{gct:(0,t.readBits)({exists:{index:0},resolution:{index:1,length:3},sort:{index:4},size:{index:5,length:3}})},{backgroundColorIndex:(0,t.readByte)()},{pixelAspectRatio:(0,t.readByte)()}]},(0,e.conditional)({gct:(0,t.readArray)(3,function(d,h){return Math.pow(2,h.lsd.gct.size+1)})},function(d,h){return h.lsd.gct.exists}),{frames:(0,e.loop)([r,l,u,a,s],function(d){var h=(0,t.peekByte)()(d);return h===33||h===44})}],c=o;i.default=c})(gd);var Na={};Object.defineProperty(Na,"__esModule",{value:!0});Na.deinterlace=void 0;var ex=function(e,t){for(var n=new Array(e.length),r=e.length/t,a=function(h,f){var x=e.slice(f*t,(f+1)*t);n.splice.apply(n,[h*t,t].concat(x))},s=[0,4,2,1],l=[8,8,4,2],u=0,o=0;o<4;o++)for(var c=s[o];c<r;c+=l[o])a(c,u),u++;return n};Na.deinterlace=ex;var Ia={};Object.defineProperty(Ia,"__esModule",{value:!0});Ia.lzw=void 0;var tx=function(e,t,n){var r=4096,a=-1,s=n,l,u,o,c,d,h,f,R,x,b,A,p,_,E,P,I,g=new Array(n),S=new Array(r),w=new Array(r),M=new Array(r+1);for(p=e,u=1<<p,d=u+1,l=u+2,f=a,c=p+1,o=(1<<c)-1,x=0;x<u;x++)S[x]=0,w[x]=x;var A,R,_,E,I,P;for(A=R=_=E=I=P=0,b=0;b<s;){if(E===0){if(R<c){A+=t[P]<<R,R+=8,P++;continue}if(x=A&o,A>>=c,R-=c,x>l||x==d)break;if(x==u){c=p+1,o=(1<<c)-1,l=u+2,f=a;continue}if(f==a){M[E++]=w[x],f=x,_=x;continue}for(h=x,x==l&&(M[E++]=_,x=f);x>u;)M[E++]=w[x],x=S[x];_=w[x]&255,M[E++]=_,l<r&&(S[l]=f,w[l]=_,l++,!(l&o)&&l<r&&(c++,o+=l)),f=h}E--,g[I++]=M[E],b++}for(b=I;b<s;b++)g[b]=0;return g};Ia.lzw=tx;Object.defineProperty(vi,"__esModule",{value:!0});var bd=vi.decompressFrames=vi.decompressFrame=vd=vi.parseGIF=void 0,nx=ox(gd),ix=jn,rx=Ct,ax=Na,sx=Ia;function ox(i){return i&&i.__esModule?i:{default:i}}var lx=function(e){var t=new Uint8Array(e);return(0,ix.parse)((0,rx.buildStream)(t),nx.default)},vd=vi.parseGIF=lx,cx=function(e){for(var t=e.pixels.length,n=new Uint8ClampedArray(t*4),r=0;r<t;r++){var a=r*4,s=e.pixels[r],l=e.colorTable[s]||[0,0,0];n[a]=l[0],n[a+1]=l[1],n[a+2]=l[2],n[a+3]=s!==e.transparentIndex?255:0}return n},_d=function(e,t,n){if(!e.image){console.warn("gif frame does not have associated image.");return}var r=e.image,a=r.descriptor.width*r.descriptor.height,s=(0,sx.lzw)(r.data.minCodeSize,r.data.blocks,a);r.descriptor.lct.interlaced&&(s=(0,ax.deinterlace)(s,r.descriptor.width));var l={pixels:s,dims:{top:e.image.descriptor.top,left:e.image.descriptor.left,width:e.image.descriptor.width,height:e.image.descriptor.height}};return r.descriptor.lct&&r.descriptor.lct.exists?l.colorTable=r.lct:l.colorTable=t,e.gce&&(l.delay=(e.gce.delay||10)*10,l.disposalType=e.gce.extras.disposal,e.gce.extras.transparentColorGiven&&(l.transparentIndex=e.gce.transparentColorIndex)),n&&(l.patch=cx(l)),l};vi.decompressFrame=_d;var dx=function(e,t){return e.frames.filter(function(n){return n.image}).map(function(n){return _d(n,e.gct,t)})};bd=vi.decompressFrames=dx;const ux=240,hx=220,Zl=180,Jl=85,fx=240*1024,px=280*1024,ms=60;function mx(i){if(i.length<6)return!1;const e=String.fromCharCode(i[0],i[1],i[2],i[3],i[4],i[5]);return e==="GIF87a"||e==="GIF89a"}function gx(i){const t=[];for(let n=0;n<i.length;n+=32768){const r=i.subarray(n,n+32768);t.push(String.fromCharCode(...r))}return btoa(t.join(""))}function Sd(i,e,t){if(i<=0||e<=0)return{width:t,height:t};if(i<=t&&e<=t)return{width:i,height:e};const n=Math.min(t/i,t/e);return{width:Math.max(1,Math.round(i*n)),height:Math.max(1,Math.round(e*n))}}function xx(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e;const r=n.getContext("2d",{willReadFrequently:!0});if(!r)return[];const a=document.createElement("canvas"),s=a.getContext("2d");if(!s)return[];const l=[];let u=0;for(let h=0;h<t.length;h++){const f=t[h].delay&&t[h].delay>0?t[h].delay:100,x=Math.max(f,20);h===0?(l.push({frameIdx:0,delayMs:x}),u=0):(u+=x,(u>=Jl||h===t.length-1)&&(l.push({frameIdx:h,delayMs:u}),u=0))}let o;if(l.length>ms){o=new Map;const h=l.length/ms;for(let f=0;f<ms;f++){const x=Math.floor(f*h),b=Math.min(l.length,Math.floor((f+1)*h));let p=0;for(let g=x;g<b;g++)p+=l[g].delayMs;o.set(l[x].frameIdx,Math.max(Jl,p))}}else o=new Map(l.map(h=>[h.frameIdx,h.delayMs]));const c=[];let d=null;for(let h=0;h<t.length;h++){const f=t[h],{width:x,height:b,left:p,top:g}=f.dims;if(f.disposalType===3&&(d=r.getImageData(0,0,i,e)),x>0&&b>0&&f.patch&&f.patch.length===x*b*4){a.width=x,a.height=b;const w=new ImageData(new Uint8ClampedArray(f.patch),x,b);s.putImageData(w,0,0),r.drawImage(a,p,g)}const S=o.get(h);if(S!==void 0){const w=document.createElement("canvas");w.width=i,w.height=e;const M=w.getContext("2d");M&&(M.fillStyle="#0F172A",M.fillRect(0,0,i,e),M.drawImage(n,0,0),c.push({canvas:w,delayMs:S}))}f.disposalType===2?r.clearRect(p,g,x,b):f.disposalType===3&&d&&(r.putImageData(d,0,0),d=null)}return c}function gs(i,e,t,n,r,a){const{width:s,height:l}=Sd(e,t,n),u=document.createElement("canvas");u.width=s,u.height=l;const o=u.getContext("2d",{willReadFrequently:!0});if(!o)return null;const c=No();let d=0;for(let h=0;h<i.length;h+=a){const f=i[h];let x=f.delayMs;if(a>1)for(let S=h+1;S<Math.min(h+a,i.length);S++)x+=i[S].delayMs;o.fillStyle="#0F172A",o.fillRect(0,0,s,l),o.drawImage(f.canvas,0,0,s,l);const b=o.getImageData(0,0,s,l).data,p=ba(b,r,{format:"rgb565"}),g=va(b,p,"rgb565");c.writeFrame(g,s,l,{palette:p,delay:x,repeat:d===0?0:void 0}),d++}return d===0?null:(c.finish(),c.bytes())}async function bx(i){const e=URL.createObjectURL(i);try{const t=await new Promise((c,d)=>{const h=new Image;h.onload=()=>c(h),h.onerror=()=>d(new Error("No se pudo decodificar la imagen.")),h.src=e}),{width:n,height:r}=Sd(t.naturalWidth||t.width,t.naturalHeight||t.height,ux),a=document.createElement("canvas");a.width=n,a.height=r;const s=a.getContext("2d");if(!s)throw new Error("Canvas no disponible.");s.fillStyle="#0F172A",s.fillRect(0,0,n,r),s.drawImage(t,0,0,n,r);let l=a.toDataURL("image/webp",.8);l.startsWith("data:image/webp")||(l=a.toDataURL("image/jpeg",.82));const u=l.slice(l.indexOf("base64,")+7).length,o=Math.max(1,Math.round(u*3/4/1024));return{mediaData:l,sizeKb:o,isAnimated:!1}}finally{URL.revokeObjectURL(e)}}async function vx(i){const e=await i.arrayBuffer(),t=new Uint8Array(e);if(mx(t)||i.type==="image/gif")try{const r=vd(e),a=bd(r,!0);if(a.length>1){const s=r.lsd.width||a[0].dims.width,l=r.lsd.height||a[0].dims.height,u=xx(s,l,a);if(u.length>1){let o=gs(u,s,l,hx,64,1);if(o&&o.length>fx&&(o=gs(u,s,l,Zl,32,1)),o&&o.length>px&&(o=gs(u,s,l,Zl,32,2)),o&&o.length>0){const c=`data:image/gif;base64,${gx(o)}`,d=Math.max(1,Math.round(o.length/1024));return{mediaData:c,sizeKb:d,isAnimated:!0}}}}}catch(r){console.warn("Fallo al re-codificar GIF en navegador, usando modo estático:",r)}return bx(i)}const er=86;function An(i,e){const t=typeof i=="number"&&Number.isFinite(i)?i:Number(i);return Number.isFinite(t)?Math.max(4,Math.min(96,t)):e}function rn(i,e){if(Array.isArray(i)&&i.length>=2)return[An(i[0],e[0]),An(i[1],e[1])];if(i&&typeof i=="object"){const t=i;return[An(t.x,e[0]),An(t.y,e[1])]}return e}const yd={facing:"right",head:[52,22],shoulder:[50,31],hip:[46,51],leftElbow:[55,42],leftWrist:[60,34],rightElbow:[56,43],rightWrist:[62,35],leftKnee:[50,68],leftAnkle:[48,84],leftToe:[55,85.5],rightKnee:[52,68],rightAnkle:[50,84],rightToe:[57,85.5]},_x={...yd,head:[54,34],shoulder:[51,43],hip:[38,60],leftKnee:[55,62],rightKnee:[57,62]};function Ql(i,e){const t=i&&typeof i=="object"?i:{};return{facing:t.facing==="left"?"left":"right",head:rn(t.head,e.head),shoulder:rn(t.shoulder,e.shoulder),hip:rn(t.hip,e.hip),leftElbow:rn(t.leftElbow,e.leftElbow),leftWrist:rn(t.leftWrist,e.leftWrist),rightElbow:rn(t.rightElbow,e.rightElbow),rightWrist:rn(t.rightWrist,e.rightWrist),leftKnee:rn(t.leftKnee,e.leftKnee),leftAnkle:rn(t.leftAnkle,e.leftAnkle),leftToe:rn(t.leftToe,e.leftToe),rightKnee:rn(t.rightKnee,e.rightKnee),rightAnkle:rn(t.rightAnkle,e.rightAnkle),rightToe:rn(t.rightToe,e.rightToe)}}function Sx(i){const e=i.replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/i,"").trim(),t=e.indexOf("{"),n=e.lastIndexOf("}"),r=t>=0&&n>t?e.slice(t,n+1):e,a=JSON.parse(r),s=a.equipment&&typeof a.equipment=="object"?a.equipment:{},l=["none","bench","incline_bench","mat","box","pullup_bar","cable"],u=String(s.type||"none").toLowerCase(),o=l.includes(u)?u:"none",c=["none","dumbbells","barbell","kettlebell"],d=String(s.handheld||"none").toLowerCase(),h=c.includes(d)?d:"none",f=["leftWrist","rightWrist","bothWrists","leftAnkle","rightAnkle"],x=String(s.cableAttach||"bothWrists"),b=f.includes(x)?x:"bothWrists",p={type:o,x1:s.x1!==void 0?An(s.x1,25):void 0,y1:s.y1!==void 0?An(s.y1,60):void 0,x2:s.x2!==void 0?An(s.x2,75):void 0,y2:s.y2!==void 0?An(s.y2,60):void 0,pulleyX:s.pulleyX!==void 0?An(s.pulleyX,84):void 0,pulleyY:s.pulleyY!==void 0?An(s.pulleyY,24):void 0,cableAttach:b,handheld:h},g=Ql(a.poseStart,yd),S=Ql(a.posePeak,_x);return{equipment:p,poseStart:g,posePeak:S}}function un(i,e,t){return i+(e-i)*t}function an(i,e,t){return[un(i[0],e[0],t),un(i[1],e[1],t)]}function yx(i,e,t){return{facing:t<.5?i.facing:e.facing,head:an(i.head,e.head,t),shoulder:an(i.shoulder,e.shoulder,t),hip:an(i.hip,e.hip,t),leftElbow:an(i.leftElbow,e.leftElbow,t),leftWrist:an(i.leftWrist,e.leftWrist,t),rightElbow:an(i.rightElbow,e.rightElbow,t),rightWrist:an(i.rightWrist,e.rightWrist,t),leftKnee:an(i.leftKnee,e.leftKnee,t),leftAnkle:an(i.leftAnkle,e.leftAnkle,t),leftToe:an(i.leftToe,e.leftToe,t),rightKnee:an(i.rightKnee,e.rightKnee,t),rightAnkle:an(i.rightAnkle,e.rightAnkle,t),rightToe:an(i.rightToe,e.rightToe,t)}}function $t(i,e,t,n,r,a,s,l){const u=r-e,o=a-t,c=Math.hypot(u,o);if(i.fillStyle=l,c<.001){i.beginPath(),i.arc(e,t,Math.max(n,s),0,Math.PI*2),i.fill();return}const d=Math.atan2(o,u),h=Math.max(-.98,Math.min(.98,(n-s)/c)),f=Math.asin(h);i.beginPath(),i.arc(e,t,n,d+Math.PI/2-f,d+Math.PI*3/2+f),i.arc(r,a,s,d-Math.PI/2+f,d+Math.PI/2-f),i.closePath(),i.fill()}function Xr(i,e,t,n,r,a,s,l,u){const[o,c]=l(e),[d,h]=l(t),f=un(o,d,n),x=un(c,h,n);$t(i,o,c,r*u,f,x,a*u,s)}function ec(i,e,t,n,r,a,s){const[l,u]=a(e),[o,c]=a(t);$t(i,l,u,2.15*s,o,c,1.85*s,n);const d=o-l,h=c-u,f=Math.hypot(d,h)||1,x=-h/f,b=d/f,p=b>=0?1:-1;i.strokeStyle=r,i.lineWidth=1.05*s,i.lineCap="round",i.beginPath(),i.moveTo(l+x*p*1.6*s,u+b*p*1.6*s),i.lineTo(o+x*p*1.5*s,c+b*p*1.5*s),i.stroke()}function Mx(i,e,t,n,r){const[,a]=n([50,er]);i.strokeStyle="#E2E8F0",i.lineWidth=1.2*r,i.lineCap="round";const[s]=n([10,er]),[l]=n([90,er]);if(i.beginPath(),i.moveTo(s,a),i.lineTo(l,a),i.stroke(),e.type==="mat"){const[u,o]=n([e.x1??14,er-.8]),[c]=n([e.x2??86,er-.8]);i.fillStyle="#94A3B8",i.beginPath(),i.roundRect(Math.min(u,c),o,Math.abs(c-u),2.1*r,1*r),i.fill()}else if(e.type==="bench"||e.type==="incline_bench"){const u=e.x1??52,o=e.y1??60,c=e.x2??86,d=e.type==="incline_bench"?e.y2??40:e.y2??o,[h,f]=n([u,o]),[x,b]=n([c,d]),p=un(h,x,.16),g=un(f,b,.16),S=un(h,x,.84),w=un(f,b,.84);i.strokeStyle="#64748B",i.lineWidth=2.2*r,i.lineCap="round",i.beginPath(),i.moveTo(p,g+1.2*r),i.lineTo(p,a),i.moveTo(S,w+1.2*r),i.lineTo(S,a),i.stroke(),$t(i,h,f,2.3*r,x,b,2.3*r,"#334155")}else if(e.type==="box"){const u=e.x1??56,o=e.x2??82,c=e.y1??64,[d,h]=n([Math.min(u,o),c]),[f]=n([Math.max(u,o),c]);i.fillStyle="#475569",i.beginPath(),i.roundRect(d,h,Math.max(8*r,f-d),Math.max(6*r,a-h),1.6*r),i.fill()}else if(e.type==="pullup_bar"){const u=e.x1??50,o=e.y1??12,[c,d]=n([u,o]),[h]=n([u+20,o]);i.strokeStyle="#475569",i.lineWidth=2.4*r,i.beginPath(),i.moveTo(h,a),i.lineTo(h,d),i.lineTo(c-12*r,d),i.stroke(),i.fillStyle="#0F172A",i.beginPath(),i.arc(c,d,1.9*r,0,Math.PI*2),i.fill()}else if(e.type==="cable"){const u=e.pulleyX??86,o=e.pulleyY??26,[c,d]=n([u,o]),[,h]=n([u,12]);i.strokeStyle="#64748B",i.lineWidth=2.6*r,i.beginPath(),i.moveTo(c,a),i.lineTo(c,h),i.stroke(),i.fillStyle="#334155",i.beginPath(),i.arc(c,d,2.2*r,0,Math.PI*2),i.fill();let f=t.rightWrist;e.cableAttach==="leftWrist"?f=t.leftWrist:e.cableAttach==="leftAnkle"?f=t.leftAnkle:e.cableAttach==="rightAnkle"?f=t.rightAnkle:e.cableAttach==="bothWrists"&&(f=[(t.leftWrist[0]+t.rightWrist[0])/2,(t.leftWrist[1]+t.rightWrist[1])/2]);const[x,b]=n(f);i.strokeStyle="#0F172A",i.lineWidth=.85*r,i.beginPath(),i.moveTo(c,d),i.lineTo(x,b),i.stroke()}}function wx(i,e,t,n,r){if(!e||e==="none")return;const[a,s]=n(t.leftWrist),[l,u]=n(t.rightWrist);if(e==="dumbbells")for(const[o,c]of[[a,s],[l,u]])i.fillStyle="#0F172A",i.beginPath(),i.roundRect(o-3.6*r,c-1.5*r,7.2*r,3*r,1*r),i.fill(),i.fillStyle="#334155",i.beginPath(),i.roundRect(o-4.1*r,c-2.6*r,2.1*r,5.2*r,.8*r),i.roundRect(o+2*r,c-2.6*r,2.1*r,5.2*r,.8*r),i.fill();else if(e==="barbell"){const o=(a+l)/2,c=(s+u)/2;i.strokeStyle="#475569",i.lineWidth=1.3*r,i.beginPath(),i.moveTo(o-8*r,c),i.lineTo(o+8*r,c),i.stroke(),i.fillStyle="#0F172A",i.beginPath(),i.arc(o,c,4.6*r,0,Math.PI*2),i.fill(),i.fillStyle="#94A3B8",i.beginPath(),i.arc(o,c,1.5*r,0,Math.PI*2),i.fill()}else if(e==="kettlebell"){const o=(a+l)/2,c=(s+u)/2;i.strokeStyle="#334155",i.lineWidth=1.4*r,i.beginPath(),i.arc(o,c+.8*r,2.3*r,Math.PI,0),i.stroke(),i.fillStyle="#0F172A",i.beginPath(),i.arc(o,c+3.4*r,3.3*r,0,Math.PI*2),i.fill()}}function co(i,e,t){const n=i.getContext("2d",{willReadFrequently:!0});if(!n)return;const r=i.width,a=i.height;n.fillStyle="#FFFFFF",n.fillRect(0,0,r,a);const s=Math.min(r,a),l=(r-s)/2,u=(a-s)/2,o=s/100,c=C=>[l+C[0]*o,u+C[1]*o];Mx(n,t,e,c,o);const d="#D69A76",h="#F1B693",f="#172554",x="#1E3A8A",b="#475569",p="#64748B",g="#334155",S="#0F172A",w=e.facing!=="left",M=w?{knee:e.leftKnee,ankle:e.leftAnkle,toe:e.leftToe}:{knee:e.rightKnee,ankle:e.rightAnkle,toe:e.rightToe},A=w?{knee:e.rightKnee,ankle:e.rightAnkle,toe:e.rightToe}:{knee:e.leftKnee,ankle:e.leftAnkle,toe:e.leftToe},R=w?{elbow:e.leftElbow,wrist:e.leftWrist}:{elbow:e.rightElbow,wrist:e.rightWrist},_=w?{elbow:e.rightElbow,wrist:e.rightWrist}:{elbow:e.leftElbow,wrist:e.leftWrist},[E,I]=c(e.shoulder),[P,F]=c(e.hip),[L,V]=c(e.head);{const[C,H]=c(R.elbow),[W,B]=c(R.wrist);$t(n,E,I,2.5*o,C,H,2*o,d),$t(n,C,H,1.95*o,W,B,1.45*o,d),Xr(n,e.shoulder,R.elbow,.48,2.85,2.45,f,c,o)}{const[C,H]=c(M.knee),[W,B]=c(M.ankle);$t(n,P,F,3.6*o,C,H,2.55*o,d),$t(n,C,H,2.45*o,W,B,1.65*o,d),Xr(n,e.hip,M.knee,.52,3.95,3.25,b,c,o),ec(n,M.ankle,M.toe,g,"#CBD5E1",c,o)}{const C=un(E,L,.35),H=un(I,V,.35);$t(n,E,I,2.2*o,C,H,1.8*o,h);const W=4.5*o;n.fillStyle=h,n.beginPath(),n.arc(L,V,W,0,Math.PI*2),n.fill();const B=Math.atan2(I-V,E-L),z=e.facing==="left"?-1:1;n.fillStyle="#0F172A",n.beginPath(),n.arc(L-z*.6*o,V-.8*o,W*.98,B+Math.PI*.55,B+Math.PI*1.55),n.closePath(),n.fill()}{const C=un(E,P,.72),H=un(I,F,.72);$t(n,C,H,3.9*o,P,F,4.15*o,p),$t(n,E,I,4.7*o,C,H,3.95*o,x)}{const[C,H]=c(A.knee),[W,B]=c(A.ankle);$t(n,P,F,3.8*o,C,H,2.65*o,h),$t(n,C,H,2.55*o,W,B,1.7*o,h),Xr(n,e.hip,A.knee,.52,4.15,3.4,p,c,o),ec(n,A.ankle,A.toe,S,"#E2E8F0",c,o)}{const[C,H]=c(_.elbow),[W,B]=c(_.wrist);$t(n,E,I,2.65*o,C,H,2.1*o,h),$t(n,C,H,2.05*o,W,B,1.5*o,h),Xr(n,e.shoulder,_.elbow,.48,3.05,2.6,x,c,o),n.fillStyle=h,n.beginPath(),n.arc(W,B,1.65*o,0,Math.PI*2),n.fill()}wx(n,t.handheld,e,c,o)}function Ax(i){const r=document.createElement("canvas");r.width=880,r.height=495;const a=r.getContext("2d");if(!a)throw new Error("Canvas 2D unavailable");a.fillStyle="#FFFFFF",a.fillRect(0,0,880,495);const s=document.createElement("canvas");s.width=440,s.height=495,co(s,i.poseStart,i.equipment);const l=document.createElement("canvas");return l.width=440,l.height=495,co(l,i.posePeak,i.equipment),a.drawImage(s,0,0),a.drawImage(l,440,0),{base64:r.toDataURL("image/png").replace(/^data:image\/png;base64,/,""),mimeType:"image/png"}}const _a="gemini_user_api_key",tc="https://aistudio.google.com/apikey",hr="https://generativelanguage.googleapis.com/v1beta",Md=["gemini-3.8-flash","gemini-3.5-flash","gemini-3.1-flash-lite","gemini-3-flash-preview","gemini-2.5-flash"],Ex=["gemini-3.1-flash-image","gemini-3.1-flash-image-preview","gemini-3.5-flash-image","gemini-3.8-flash-image","gemini-3-pro-image-preview","gemini-2.5-flash-image"],ti=220,wd=550;class ht extends Error{constructor(e,t,n,r){super(t),this.name="GeminiGeneratorError",this.code=e,this.httpStatus=n,this.detail=r}}let Gn=null,_i=null,Sa=null,ya=null;function xs(){try{return(localStorage.getItem(_a)||"").trim()}catch{return""}}function nc(i){const e=i.trim();Gn&&Gn.apiKey!==e&&(Gn=null,_i=null,Sa=null,ya=null);try{e?localStorage.setItem(_a,e):localStorage.removeItem(_a)}catch{}return e}function Tx(){Gn=null,_i=null,Sa=null,ya=null;try{localStorage.removeItem(_a)}catch{}}function Rx(i,e){var a,s;const t=((a=e==null?void 0:e.error)==null?void 0:a.message)||"",n=(((s=e==null?void 0:e.error)==null?void 0:s.status)||"").toUpperCase(),r=t.toLowerCase();return i===401||i===403||n==="PERMISSION_DENIED"||n==="UNAUTHENTICATED"||r.includes("api key not valid")||r.includes("api_key_invalid")||r.includes("invalid api key")?new ht("INVALID_API_KEY","Invalid or unauthorized Gemini API Key.",i,t):i===404||n==="NOT_FOUND"||r.includes("no longer available")||r.includes("is not found for api version")||r.includes("not supported for generatecontent")||r.includes("deprecated")?new ht("MODEL_UNAVAILABLE",t||`Model unavailable (HTTP ${i})`,i,t):i===429||n==="RESOURCE_EXHAUSTED"||r.includes("quota")||r.includes("rate limit")?new ht("QUOTA_EXCEEDED","Gemini API quota exceeded (429).",i,t):i===503||i===500||n==="UNAVAILABLE"||n==="INTERNAL"||r.includes("high demand")||r.includes("overloaded")||r.includes("try again later")?new ht("MODEL_OVERLOADED",t||`Gemini model temporarily overloaded (HTTP ${i}).`,i,t):r.includes("safety")||r.includes("blocked")||r.includes("prohibited")?new ht("SAFETY_BLOCKED","Request blocked by Gemini safety filters.",i,t):new ht("API_ERROR",t||`Gemini API HTTP ${i}`,i,t)}function Cx(i){var n,r,a;const e=(n=i.promptFeedback)==null?void 0:n.blockReason;if(e&&e!=="BLOCK_REASON_UNSPECIFIED")throw new ht("SAFETY_BLOCKED",`Blocked by safety filter: ${e}`,void 0,e);const t=(a=(r=i.candidates)==null?void 0:r[0])==null?void 0:a.finishReason;if(t==="SAFETY"||t==="IMAGE_SAFETY"||t==="PROHIBITED_CONTENT"||t==="BLOCKLIST"||t==="SPII")throw new ht("SAFETY_BLOCKED",`Generation stopped by safety filter: ${t}`,void 0,t)}async function fr(i,e){let t;try{t=await fetch(i,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)})}catch(r){throw new ht("NETWORK_ERROR",r instanceof Error?r.message:"Network error contacting Gemini API.")}let n=null;try{n=await t.json()}catch{n=null}if(!t.ok)throw Rx(t.status,n);if(!n)throw new ht("API_ERROR","Empty response from Gemini API.",t.status);return Cx(n),n}function Kr(i){const e=i.match(/gemini-(\d+)(?:\.(\d+))?/i);if(!e)return 0;const t=parseInt(e[1],10)||0,n=parseInt(e[2]||"0",10)||0;return t*100+n}async function Do(i){if(Gn&&Gn.apiKey===i)return Gn;try{const e=await fetch(`${hr}/models?key=${encodeURIComponent(i)}`);if(!e.ok)return{apiKey:i,textModels:[],imageModels:[]};const n=((await e.json()).models||[]).filter(s=>(s.supportedGenerationMethods||[]).includes("generateContent")).map(s=>(s.name||"").replace(/^models\//,"").trim()).filter(Boolean),r=n.filter(s=>/image/i.test(s)&&!/imagen-/i.test(s)&&!/embedding/i.test(s)).sort((s,l)=>{const u=Kr(l)-Kr(s);if(u!==0)return u;const o=/flash/i.test(s)?1:0,c=/flash/i.test(l)?1:0;return o!==c?c-o:s.length-l.length}),a=n.filter(s=>/^gemini-/i.test(s)&&!/image|tts|audio|embedding|live|robotics|computer-use|veo|lyria/i.test(s)).sort((s,l)=>{const u=/flash/i.test(s)?1:0,o=/flash/i.test(l)?1:0;if(u!==o)return o-u;const c=Kr(l)-Kr(s);if(c!==0)return c;const d=/lite/i.test(s)?1:0,h=/lite/i.test(l)?1:0;return d!==h?d-h:s.length-l.length});return Gn={apiKey:i,textModels:a,imageModels:r},Gn}catch{return{apiKey:i,textModels:[],imageModels:[]}}}function Px(i){return new Promise(e=>window.setTimeout(e,i))}function qi(i){const e=new Set,t=[];for(const n of i){const r=(n||"").trim();r&&!e.has(r)&&(e.add(r),t.push(r))}return t}async function Nx(i,e){var c,d,h,f,x,b;const t=e.trim();if(!t)throw new ht("EMPTY_API_KEY","Gemini API Key is empty.");const n=i.trim();if(!n)throw new ht("EMPTY_DESCRIPTION","Exercise description is empty.");const a={contents:[{parts:[{text:["You are an expert biomechanics and fitness illustration director.","Translate the following exercise description into clear English and expand it with strict anatomical and biomechanical precision for a 2-step side-by-side fitness vector illustration.","Explicitly specify:","1) Exact support/contact points (hands, forearms, knees, feet, bench, mat, floor, bar, or cable).","2) Exact joint angles and limb positions for the LEFT frame (starting/bottom position) and the RIGHT frame (peak/top contracted position).","3) Exact unilateral left/right side if applicable, plus clear side-profile camera perspective so the movement is unmistakable.","4) Equipment position remaining completely stationary between both frames.","Output ONLY the concise English description (2 to 4 plain sentences). No markdown, no bullet points, no headings, no quotes.",`User exercise description: ${n}`].join(`
`)}]}],generationConfig:{temperature:.3,maxOutputTokens:1024}};let s=qi([_i,...Md]),l=!1,u=null;const o=[];for(let p=0;p<s.length;p++){const g=s[p],S=`${hr}/models/${encodeURIComponent(g)}:generateContent?key=${encodeURIComponent(t)}`;try{const A=(((h=(d=(c=(await fr(S,a)).candidates)==null?void 0:c[0])==null?void 0:d.content)==null?void 0:h.parts)||[]).filter(R=>!R.thought&&typeof R.text=="string").map(R=>R.text||"").join(" ").replace(/\s+/g," ").trim();if(A)return _i=g,A;u=new ht("API_ERROR","Gemini did not return an optimized prompt.")}catch(w){if(u=w,w instanceof ht&&(w.code==="MODEL_UNAVAILABLE"||w.code==="MODEL_OVERLOADED")){if(w.code==="MODEL_OVERLOADED"&&o.push(g),!l){l=!0;const M=await Do(t);M.textModels.length>0&&(s=qi([...s,...M.textModels]))}continue}throw w}}if(o.length>0){await Px(1600);const p=o[0],g=`${hr}/models/${encodeURIComponent(p)}:generateContent?key=${encodeURIComponent(t)}`;try{const M=(((b=(x=(f=(await fr(g,a)).candidates)==null?void 0:f[0])==null?void 0:x.content)==null?void 0:b.parts)||[]).filter(A=>!A.thought&&typeof A.text=="string").map(A=>A.text||"").join(" ").replace(/\s+/g," ").trim();if(M)return _i=p,M}catch(S){u=S}}throw u||new ht("API_ERROR","No compatible Gemini text model is available for this API Key.")}async function Ix(i,e,t){var o,c,d;const n=t.trim(),a={contents:[{parts:[{text:["You are an expert 2D biomechanics animator generating exact 2D joint coordinates on a 100x100 grid.","Coordinate system:","- X goes from 0 (left) to 100 (right), centered around X=50.","- Y goes from 0 (ceiling/top) to 100 (bottom). THE FLOOR LINE IS EXACTLY AT Y = 85.5.","- Keep consistent anatomical segment lengths in BOTH poses:","  * head-to-shoulder: ~9 units","  * shoulder-to-hip (torso): ~20 units","  * shoulder-to-elbow (upper arm): ~12 units","  * elbow-to-wrist (forearm): ~11 units","  * hip-to-knee (thigh): ~16 units","  * knee-to-ankle (shin): ~15 units","  * ankle-to-toe (foot): ~6.5 units","Strict biomechanical rules:","1) Side-profile view: if the active limb is on the RIGHT side (or bilateral), set facing='right' (rightArm/rightLeg are rendered in the foreground). If the active unilateral limb is on the LEFT side, set facing='left' so leftArm/leftLeg are in the foreground.","2) Any foot, knee, elbow, hand, or back resting on the floor MUST sit at Y = 84 to 85.5.","3) If the exercise uses a bench (equipment.type='bench', e.g. x1=54, y1=58, x2=86, y2=58), any forearm (elbow & wrist), hand, back, or rear foot resting on the bench MUST sit directly on top of the bench at Y = y1 - 1.5 within X = x1..x2!","4) Equipment is stationary and identical between poseStart (starting/bottom position) and posePeak (peak/contracted position).","5) Make the movement amplitude between poseStart and posePeak clear, natural, and anatomically accurate (respecting exact requested angles such as 90-degree knee bend kicking heel toward ceiling Y~24).","","Return ONLY valid JSON matching this exact structure (no markdown fences, no extra text):","{",'  "equipment": {','    "type": "none" | "bench" | "incline_bench" | "mat" | "box" | "pullup_bar" | "cable",','    "x1": 54, "y1": 58, "x2": 86, "y2": 58,','    "pulleyX": 86, "pulleyY": 24,','    "cableAttach": "bothWrists" | "rightWrist" | "leftWrist" | "rightAnkle" | "leftAnkle",','    "handheld": "none" | "dumbbells" | "barbell" | "kettlebell"',"  },",'  "poseStart": {','    "facing": "right",','    "head": [x,y], "shoulder": [x,y], "hip": [x,y],','    "leftElbow": [x,y], "leftWrist": [x,y], "rightElbow": [x,y], "rightWrist": [x,y],','    "leftKnee": [x,y], "leftAnkle": [x,y], "leftToe": [x,y],','    "rightKnee": [x,y], "rightAnkle": [x,y], "rightToe": [x,y]',"  },",'  "posePeak": { ...same fields as poseStart... }',"}","",`Original user description: ${i}`,`Biomechanical specification: ${e}`].join(`
`)}]}],generationConfig:{temperature:.2,maxOutputTokens:2048,responseMimeType:"application/json"}};let s=qi([_i,...Md]),l=!1,u=null;for(let h=0;h<s.length;h++){const f=s[h],x=`${hr}/models/${encodeURIComponent(f)}:generateContent?key=${encodeURIComponent(n)}`;try{const g=(((d=(c=(o=(await fr(x,a)).candidates)==null?void 0:o[0])==null?void 0:c.content)==null?void 0:d.parts)||[]).filter(S=>!S.thought&&typeof S.text=="string").map(S=>S.text||"").join("").trim();if(g){const S=Sx(g);return _i=f,S}}catch(b){if(u=b,b instanceof ht&&(b.code==="MODEL_UNAVAILABLE"||b.code==="MODEL_OVERLOADED")){if(!l){l=!0;const p=await Do(n);p.textModels.length>0&&(s=qi([...s,...p.textModels]))}continue}if(b instanceof SyntaxError)continue;throw b}}throw u||new ht("API_ERROR","Could not synthesize biomechanical poses with Gemini.")}async function Dx(i,e,t=""){const n=e.trim();if(!n)throw new ht("EMPTY_API_KEY","Gemini API Key is empty.");const r=async()=>{const d=await Ix(t||i,i,n),h=Ax(d);return{base64:h.base64,mimeType:h.mimeType,vectorScene:d}};if(ya===n)return r();const a=`Clean flat vector fitness illustration on a pure solid white background (#FFFFFF). Side-by-side 2-step sequence (left frame: starting/bottom position, right frame: peak/top position) of the exact same athletic person wearing dark blue t-shirt and grey shorts performing: ${i}. Strict biomechanical accuracy, identical character proportions, clothing, and equipment position in both halves, no text, no arrows, no watermarks.`,s={contents:[{parts:[{text:a}]}],generationConfig:{responseModalities:["IMAGE"],imageConfig:{aspectRatio:"16:9"}}},l={contents:[{parts:[{text:`${a} Wide 16:9 horizontal canvas.`}]}],generationConfig:{responseModalities:["TEXT","IMAGE"]}},u=async d=>{var w,M,A,R,_,E,I;const h=`${hr}/models/${encodeURIComponent(d)}:generateContent?key=${encodeURIComponent(n)}`;let f;try{f=await fr(h,s)}catch(P){if(P instanceof ht&&P.code==="API_ERROR"&&P.httpStatus===400&&/imageconfig|responsemodalities|aspectratio/i.test(P.detail||P.message))f=await fr(h,l);else throw P}const x=((A=(M=(w=f.candidates)==null?void 0:w[0])==null?void 0:M.content)==null?void 0:A.parts)||[],b=x.find(P=>{var F,L;return((F=P.inlineData)==null?void 0:F.data)||((L=P.inline_data)==null?void 0:L.data)}),p=((R=b==null?void 0:b.inlineData)==null?void 0:R.data)||((_=b==null?void 0:b.inline_data)==null?void 0:_.data),g=((E=b==null?void 0:b.inlineData)==null?void 0:E.mimeType)||((I=b==null?void 0:b.inline_data)==null?void 0:I.mime_type)||"image/png";if(p)return Sa=d,{base64:p,mimeType:g};const S=x.filter(P=>!P.thought&&P.text).map(P=>P.text||"").join(" ").trim();throw new ht("NO_IMAGE_RETURNED",S||"Gemini did not return an image.",void 0,S||void 0)};let o=qi([Sa,...Ex]),c=!1;for(let d=0;d<o.length;d++){const h=o[d];try{return await u(h)}catch(f){if(f instanceof ht){if(f.code==="INVALID_API_KEY"||f.code==="SAFETY_BLOCKED"||f.code==="NETWORK_ERROR")throw f;if(f.code==="QUOTA_EXCEEDED")return ya=n,r();if(f.code==="MODEL_UNAVAILABLE"||f.code==="MODEL_OVERLOADED"){if(!c){c=!0;const x=await Do(n);x.imageModels.length>0&&(o=qi([...o,...x.imageModels]))}continue}}return r()}}return r()}function Fx(i){return new Promise((e,t)=>{const n=new Image;n.onload=()=>e(n),n.onerror=()=>t(new ht("NO_IMAGE_RETURNED","Could not decode returned image.")),n.src=i})}function ic(i,e,t,n,r){const a=document.createElement("canvas");a.width=r,a.height=r;const s=a.getContext("2d",{willReadFrequently:!0});if(!s)throw new ht("API_ERROR","Canvas 2D context unavailable.");s.fillStyle="#FFFFFF",s.fillRect(0,0,r,r);const u=r-4*2,o=Math.min(u/Math.max(1,t),u/Math.max(1,n)),c=Math.max(1,Math.round(t*o)),d=Math.max(1,Math.round(n*o)),h=Math.round((r-c)/2),f=Math.round((r-d)/2);return s.imageSmoothingEnabled=!0,s.imageSmoothingQuality="high",s.drawImage(i,e,0,t,n,h,f,c,d),a}async function Lx(i,e="image/png"){const t=`data:${e};base64,${i}`,n=await Fx(t),r=n.naturalWidth||n.width,a=n.naturalHeight||n.height;if(r<2||a<2)throw new ht("NO_IMAGE_RETURNED","Generated sprite sheet has invalid dimensions.");const s=Math.floor(r/2),l=r-s,u=ic(n,0,s,a,ti),o=ic(n,s,l,a,ti);return{leftCanvas:u,rightCanvas:o,leftDataUrl:u.toDataURL("image/png"),rightDataUrl:o.toDataURL("image/png"),spriteSheetDataUrl:t}}function Ux(i){const t=[];for(let n=0;n<i.length;n+=32768){const r=i.subarray(n,n+32768);t.push(String.fromCharCode(...r))}return btoa(t.join(""))}function Ad(i,e){const t=Math.max(200,Math.min(1500,Math.round((e==null?void 0:e.delayMs)??wd))),n=No();if(i.vectorScene){const o=i.vectorScene,c=e!=null&&e.swapOrder?o.posePeak:o.poseStart,d=e!=null&&e.swapOrder?o.poseStart:o.posePeak,h=14,f=Math.max(45,Math.round(t*2/h)),x=document.createElement("canvas");x.width=ti,x.height=ti;const b=x.getContext("2d",{willReadFrequently:!0});if(!b)throw new ht("API_ERROR","Canvas 2D context unavailable.");for(let p=0;p<h;p++){const g=p/h*Math.PI*2,S=(1-Math.cos(g))/2,w=yx(c,d,S);co(x,w,o.equipment);const A=b.getImageData(0,0,ti,ti).data,R=ba(A,64),_=va(A,R),E=p===0||p===h/2;n.writeFrame(_,ti,ti,{palette:R,delay:E?Math.round(f*1.9):f,repeat:p===0?0:void 0})}}else{const o=e!=null&&e.swapOrder?[i.rightCanvas,i.leftCanvas]:[i.leftCanvas,i.rightCanvas];for(let c=0;c<o.length;c++){const d=o[c],h=d.getContext("2d",{willReadFrequently:!0});if(!h)throw new ht("API_ERROR","Canvas 2D context unavailable.");const x=h.getImageData(0,0,d.width,d.height).data,b=ba(x,96),p=va(x,b);n.writeFrame(p,d.width,d.height,{palette:b,delay:t,repeat:c===0?0:void 0})}}n.finish();const r=n.bytes(),s=`data:image/gif;base64,${Ux(r)}`,l=Math.max(1,Math.round(r.length/1024)),u=new Blob([new Uint8Array(r)],{type:"image/gif"});return{mediaData:s,blob:u,sizeKb:l}}async function Ox(i){const{description:e,apiKey:t,delayMs:n=wd,onStageChange:r}=i;r==null||r("optimizing");let a;try{a=await Nx(e,t)}catch(o){if(o instanceof ht&&o.code==="MODEL_OVERLOADED")a=e.trim();else throw o}r==null||r("drawing");const s=await Dx(a,t,e);r==null||r("creating_gif");const l=await Lx(s.base64,s.mimeType);s.vectorScene&&(l.vectorScene=s.vectorScene);const u=Ad(l,{delayMs:n,swapOrder:!1});return{englishPrompt:a,frames:l,gif:u}}function bs(i,e){if(i instanceof ht)switch(i.code){case"EMPTY_API_KEY":return e.geminiErrEmptyKey||"Ingresa y guarda tu Gemini API Key antes de generar.";case"EMPTY_DESCRIPTION":return e.geminiErrEmptyDesc||"Escribe una descripción del ejercicio antes de generar.";case"INVALID_API_KEY":return e.geminiErrInvalidKey||"API Key inválida o sin permisos. Verifica tu clave en Google AI Studio.";case"QUOTA_EXCEEDED":return e.geminiErrQuota||"Cuota de Gemini excedida (429). Espera unos segundos o revisa tus límites en Google AI Studio.";case"MODEL_OVERLOADED":return e.geminiErrOverloaded||"Los servidores de Google Gemini tienen alta demanda temporal (503). Intenta de nuevo en unos segundos.";case"SAFETY_BLOCKED":return e.geminiErrSafety||"La solicitud fue bloqueada por el filtro de seguridad de Gemini. Reformula la postura en términos deportivos.";case"NO_IMAGE_RETURNED":return e.geminiErrNoImage||"Gemini no devolvió ninguna imagen para esta descripción. Intenta detallar mejor la posición inicial y final.";case"NETWORK_ERROR":return e.geminiErrNetwork||"Error de red al conectar con la API de Google Gemini. Verifica tu conexión a internet.";default:{const t=e.geminiErrGeneric||"Error de la API de Google Gemini";return i.detail?`${t}: ${i.detail}`:`${t}: ${i.message}`}}return i instanceof Error&&i.message?i.message:e.geminiErrGeneric||"Error inesperado al generar el GIF con Gemini."}const Bx=({initialExerciseName:i,initialSaveAsName:e,standalone:t=!1,t:n=si.es,onApplyGif:r})=>{const a=ce.useRef(null),[s,l]=ce.useState(()=>xs()),[u,o]=ce.useState(()=>xs()),[c,d]=ce.useState(()=>!xs()),[h,f]=ce.useState(null),[x,b]=ce.useState(i.trim()||""),[p,g]=ce.useState((e??i).trim()||""),[S,w]=ce.useState("idle"),[M,A]=ce.useState(null),[R,_]=ce.useState(null),[E,I]=ce.useState(null),[P,F]=ce.useState(""),[L,V]=ce.useState(null),[C,H]=ce.useState(550),[W,B]=ce.useState(!1);ce.useEffect(()=>{const me=i.trim();me&&(b(me),g((e??me).trim()))},[i,e]);const z=ce.useMemo(()=>[n.geminiEx1,n.geminiEx2,n.geminiEx3,n.geminiEx4].filter(me=>!!(me&&me.trim())),[n]),N=S!=="idle",G=()=>{var $;const me=u.trim();if(!me){A(n.geminiErrEmptyKey||"Ingresa y guarda tu Gemini API Key antes de generar."),($=a.current)==null||$.focus();return}const Ge=nc(me);l(Ge),o(Ge),d(!1),A(null),f(n.geminiKeySavedNotice||"✅ API Key guardada en este navegador."),window.setTimeout(()=>f(null),3e3)},K=()=>{Tx(),l(""),o(""),d(!0),f(null)},ie=()=>{const me=p.trim();if(me)return me;const Ge=x.trim().slice(0,48);return Ge||i.trim()||"Ejercicio IA"},ae=async me=>{const Ge=x.trim(),$=(s||u).trim();if(!$){d(!0),A(n.geminiErrEmptyKey||"Ingresa y guarda tu Gemini API Key antes de generar."),window.setTimeout(()=>{var de;return(de=a.current)==null?void 0:de.focus()},40);return}if($!==s&&(nc($),l($),d(!1)),!Ge){A(n.geminiErrEmptyDesc||"Escribe una descripción del ejercicio antes de generar.");return}p.trim()||g(Ge.slice(0,48)),A(null),_(null);try{const de=await Ox({description:Ge,apiKey:$,delayMs:C,onStageChange:we=>w(we)});I(de.frames),F(de.englishPrompt),B(!1),V(de.gif),_(`${n.geminiGeneratedNotice||"✅ GIF generado con Gemini"} (${de.gif.sizeKb} KB)`)}catch(de){A(bs(de,n))}finally{w("idle")}},j=(me,Ge)=>{if(E)try{const $=Ad(E,{delayMs:me,swapOrder:Ge});V($)}catch($){A(bs($,n))}},se=me=>{H(me),j(me,W)},oe=()=>{const me=!W;B(me),j(C,me)},Te=()=>{if(!L)return;const me=ie();ar({label:me,category:"Gemini IA",mediaData:L.mediaData,sourceQuery:x.trim()||me}),_(`✅ "${me}" (${L.sizeKb} KB)`),r(L.mediaData,me,x.trim()||me)},le=async()=>{if(!L)return;const me=ie();try{ar({label:me,category:"Gemini IA",mediaData:L.mediaData,sourceQuery:x.trim()||me});const Ge=await uo(L.blob,me);Ge&&_(`${n.gifSavedNotice||"💾 GIF guardado"}: "${Ge}" (${L.sizeKb} KB)`)}catch(Ge){A(bs(Ge,n))}},Ue=(()=>{switch(S){case"optimizing":return`⏳ ${n.geminiStageOptimizing||"Optimizando postura..."}`;case"drawing":return`🎨 ${n.geminiStageDrawing||"Dibujando ejercicio..."}`;case"creating_gif":return`🎞️ ${n.geminiStageCreatingGif||"Creando GIF..."}`;default:return n.geminiGenerateBtn||"✨ Generar GIF con Gemini"}})(),$e=E?W?E.rightDataUrl:E.leftDataUrl:null,Me=E?W?E.leftDataUrl:E.rightDataUrl:null;return m.jsxs("div",{className:"space-y-3.5",children:[m.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-xl p-3 space-y-2",children:[!c&&s?m.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs",children:[m.jsxs("div",{className:"flex items-center gap-2 min-w-0",children:[m.jsx("span",{className:"font-bold text-emerald-300",children:n.geminiKeySavedBadge||"🟢 API Key de Gemini guardada localmente"}),m.jsxs("span",{className:"text-[11px] font-mono text-slate-500 hidden sm:inline",children:["••••",s.slice(-4)]})]}),m.jsxs("div",{className:"flex items-center gap-1.5",children:[m.jsx("a",{href:tc,target:"_blank",rel:"noopener noreferrer",className:"text-[11px] text-cyan-400 hover:text-cyan-300 underline underline-offset-2 mr-1",children:"Google AI Studio ↗"}),m.jsx("button",{type:"button",onClick:()=>{o(s),d(!0)},className:"px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-bold text-slate-200 transition cursor-pointer",children:n.geminiKeyChangeBtn||"Cambiar"}),m.jsx("button",{type:"button",onClick:K,className:"px-2 py-1 rounded-lg bg-slate-900 hover:bg-rose-500/20 border border-slate-700 hover:border-rose-500/40 text-[11px] font-bold text-rose-300 transition cursor-pointer",children:n.geminiKeyClearBtn||"Quitar"})]})]}):m.jsxs("div",{className:"space-y-2",children:[m.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[m.jsx("label",{htmlFor:"gemini-api-key-input",className:"text-[11px] font-extrabold uppercase tracking-wider text-emerald-400",children:n.geminiKeyTitle||"🔑 Tu Gemini API Key (BYOK)"}),m.jsx("a",{href:tc,target:"_blank",rel:"noopener noreferrer",className:"text-[11px] font-bold text-cyan-400 hover:text-cyan-300 underline underline-offset-2",children:n.geminiKeyFreeLink||"Obtener API Key gratis en Google AI Studio ↗"})]}),m.jsxs("div",{className:"flex gap-1.5",children:[m.jsx("input",{ref:a,id:"gemini-api-key-input",type:"password",autoComplete:"off",value:u,onChange:me=>o(me.target.value),onKeyDown:me=>{me.key==="Enter"&&(me.preventDefault(),G())},placeholder:n.geminiKeyPlaceholder||"Pega aquí tu API Key de Google Gemini (AIza...)",className:"flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 font-mono"}),m.jsx("button",{type:"button",onClick:G,className:"px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition shrink-0 cursor-pointer",children:n.geminiKeySaveBtn||"Guardar"})]}),m.jsx("p",{className:"text-[11px] text-slate-400",children:n.geminiKeyFreeHint||"Es gratis y se guarda solo en tu navegador (localStorage)."})]}),h&&m.jsx("p",{className:"text-[11px] text-emerald-300 font-semibold",children:h})]}),m.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-xl p-3 space-y-2.5",children:[m.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-[1.6fr_1fr] gap-2.5",children:[m.jsxs("div",{children:[m.jsx("label",{htmlFor:"gemini-exercise-desc",className:"block text-[11px] font-extrabold uppercase tracking-wider text-emerald-400 mb-1",children:n.geminiDescLabel||"✨ Describe la postura y movimiento del ejercicio"}),m.jsx("textarea",{id:"gemini-exercise-desc",rows:2,value:x,onChange:me=>b(me.target.value),placeholder:n.geminiDescPlaceholder||"Ej. Con los antebrazos apoyados en el banco, pierna derecha a 90 grados subiendo el talón al techo...",className:"w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 resize-none"})]}),m.jsxs("div",{className:"flex flex-col justify-between gap-2",children:[m.jsxs("div",{children:[m.jsx("label",{htmlFor:"gemini-save-name",className:"block text-[11px] font-extrabold uppercase tracking-wider text-cyan-400 mb-1",children:n.geminiSaveNameLabel||"🏷️ Guardar GIF con el nombre:"}),m.jsx("input",{id:"gemini-save-name",type:"text",value:p,onChange:me=>g(me.target.value),placeholder:n.geminiSaveNamePlaceholder||"Ej. Patada de glúteo en banco",className:"w-full bg-slate-900 border border-cyan-500/40 rounded-lg px-2.5 py-2 text-xs text-cyan-100 font-semibold placeholder-slate-500 focus:outline-none focus:border-cyan-400"})]}),m.jsx("button",{type:"button",disabled:N,onClick:()=>void ae(),className:"w-full py-2 px-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:opacity-70 text-slate-950 font-black text-xs transition cursor-pointer flex items-center justify-center gap-1.5",children:m.jsx("span",{children:Ue})})]})]}),z.length>0&&m.jsx("div",{className:"flex flex-wrap gap-1.5",children:z.map((me,Ge)=>m.jsx("button",{type:"button",disabled:N,onClick:()=>{b(me),p.trim()||g(me.slice(0,42))},className:"px-2 py-0.5 rounded-md bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-[10px] font-semibold text-slate-300 transition cursor-pointer text-left",children:me.length>68?`${me.slice(0,68)}…`:me},Ge))}),M&&m.jsxs("div",{role:"alert",className:"rounded-xl bg-rose-500/15 border border-rose-500/40 px-3 py-2 text-xs text-rose-200 font-semibold flex items-start gap-2",children:[m.jsx("span",{className:"shrink-0",children:"⚠️"}),m.jsx("span",{children:M})]})]}),m.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-[268px_1fr] gap-3.5 items-start",children:[m.jsx("div",{className:"flex flex-col items-center gap-2",children:m.jsx("div",{className:"w-[260px] h-[260px] rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 relative shadow-inner flex items-center justify-center",children:L?m.jsxs(m.Fragment,{children:[m.jsx("img",{src:L.mediaData,alt:ie(),className:"w-full h-full object-contain bg-white"}),m.jsxs("span",{className:"absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-slate-950/85 text-[10px] font-mono font-bold text-emerald-300 border border-emerald-500/40",children:["GIF · ",L.sizeKb," KB"]})]}):m.jsxs("div",{className:"p-5 text-center space-y-2",children:[m.jsx("span",{className:"text-3xl block",children:N?"⏳":"✨"}),m.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:N?Ue:n.geminiPreviewEmpty||"Describe un ejercicio y pulsa Generar para crear el GIF animado de 2 poses"})]})})}),m.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-3 space-y-3",children:[m.jsxs("div",{className:"grid grid-cols-2 gap-2.5",children:[m.jsxs("div",{className:"rounded-xl border border-slate-800 bg-slate-900/70 p-2 flex flex-col items-center gap-1.5",children:[m.jsx("span",{className:"text-[10px] font-extrabold uppercase tracking-wider text-emerald-400",children:n.geminiPoseStartLabel||"Pose 1 (Inicio)"}),m.jsx("div",{className:"w-28 h-28 rounded-lg overflow-hidden border border-slate-700 bg-white/95 flex items-center justify-center",children:$e?m.jsx("img",{src:$e,alt:n.geminiPoseStartLabel||"Pose 1",className:"w-full h-full object-contain"}):m.jsx("span",{className:"text-xs font-bold text-slate-400",children:"1"})})]}),m.jsxs("div",{className:"rounded-xl border border-slate-800 bg-slate-900/70 p-2 flex flex-col items-center gap-1.5",children:[m.jsx("span",{className:"text-[10px] font-extrabold uppercase tracking-wider text-cyan-400",children:n.geminiPoseEndLabel||"Pose 2 (Final)"}),m.jsx("div",{className:"w-28 h-28 rounded-lg overflow-hidden border border-slate-700 bg-white/95 flex items-center justify-center",children:Me?m.jsx("img",{src:Me,alt:n.geminiPoseEndLabel||"Pose 2",className:"w-full h-full object-contain"}):m.jsx("span",{className:"text-xs font-bold text-slate-400",children:"2"})})]})]}),m.jsxs("div",{className:"space-y-2 pt-1 border-t border-slate-800/80",children:[m.jsxs("div",{className:"flex items-center gap-2 text-[11px]",children:[m.jsx("span",{className:"w-28 text-slate-300 font-semibold truncate",children:n.geminiSpeedLabel||"Velocidad GIF"}),m.jsx("input",{type:"range",min:250,max:1200,step:50,value:C,disabled:!E||N,onChange:me=>se(Number(me.target.value)),className:"flex-1 accent-emerald-500 cursor-pointer h-1.5 disabled:opacity-40"}),m.jsxs("span",{className:"w-14 text-right font-mono text-emerald-300 font-bold",children:[C,"ms"]})]}),m.jsx("div",{className:"flex flex-wrap items-center justify-between gap-2",children:m.jsx("button",{type:"button",disabled:!E||N,onClick:oe,className:"px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-[11px] font-bold text-cyan-300 transition cursor-pointer",children:n.geminiSwapPosesBtn||"⇄ Invertir poses (A ↔ B)"})}),P&&m.jsxs("details",{className:"text-[11px] text-slate-400",children:[m.jsx("summary",{className:"cursor-pointer font-semibold text-slate-300 hover:text-emerald-300",children:n.geminiPromptToggleLabel||"Ver prompt biomecánico optimizado (EN)"}),m.jsx("p",{className:"mt-1.5 p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 leading-relaxed",children:P})]})]})]})]}),m.jsxs("div",{className:"flex flex-wrap items-center gap-2 pt-1",children:[m.jsx("button",{type:"button",disabled:!L||N,onClick:Te,className:"flex-1 py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-black text-xs sm:text-sm transition cursor-pointer",children:t?`${n.saveToGalleryBtn||"⭐ Guardar en mi galería"} ("${ie()}")`:`${n.geminiApplyGifBtn||"✨ Guardar y aplicar GIF"} ("${ie()}")`}),m.jsx("button",{type:"button",disabled:!L||N,onClick:()=>void le(),className:"py-2.5 px-3.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 disabled:opacity-50 text-cyan-200 font-bold text-xs border border-cyan-500/40 transition cursor-pointer",title:n.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:n.saveGifBtn||"💾 Guardar GIF"})]}),R&&m.jsx("p",{className:"text-xs text-emerald-300 font-semibold",children:R})]})},kx=[{id:"standing",label:"De pie"},{id:"plank",label:"Plancha"},{id:"side_plank",label:"Plancha lateral"},{id:"seated_row",label:"Sentado remo"},{id:"seated_bench",label:"Sentado banco"},{id:"kneeling",label:"De rodillas"},{id:"supine",label:"Boca arriba"},{id:"prone",label:"Boca abajo"},{id:"quadruped",label:"4 apoyos"},{id:"hanging",label:"Colgado"}],zx=[{id:"none",label:"Sin equipo"},{id:"mat",label:"Colchoneta"},{id:"cable_low",label:"Polea baja"},{id:"cable_mid",label:"Polea media"},{id:"cable_high",label:"Polea alta"},{id:"bench",label:"Banco"},{id:"dumbbells",label:"Mancuernas"},{id:"barbell",label:"Barra"},{id:"kettlebell",label:"Kettlebell"},{id:"pullup_bar",label:"Barra dominadas"},{id:"ab_wheel",label:"Rueda abd."},{id:"box",label:"Cajón"},{id:"gloves",label:"Guantes"}],Gx=[{id:"three_quarter",label:"3/4"},{id:"front",label:"Frontal"},{id:"side",label:"Lateral"},{id:"low_side",label:"Suelo"},{id:"overhead",label:"Arriba"}],Hx=[{label:"Estirados al frente",patch:{leftArmLift:80,rightArmLift:80,leftArmOut:8,rightArmOut:8,leftArmRot:20,rightArmRot:20,leftElbowFlex:10,rightElbowFlex:10}},{label:"Tirón de remo",patch:{leftArmLift:-18,rightArmLift:-18,leftArmOut:12,rightArmOut:12,leftArmRot:26,rightArmRot:26,leftElbowFlex:104,rightElbowFlex:104}},{label:"Arriba (Techo)",patch:{leftArmLift:170,rightArmLift:170,leftArmOut:18,rightArmOut:18,leftArmRot:0,rightArmRot:0,leftElbowFlex:10,rightElbowFlex:10}},{label:"Jalón al pecho",patch:{leftArmLift:58,rightArmLift:58,leftArmOut:62,rightArmOut:62,leftArmRot:-15,rightArmRot:-15,leftElbowFlex:118,rightElbowFlex:118}},{label:"Apoyo antebrazo izq.",patch:{leftArmLift:0,leftArmOut:80,leftArmRot:0,leftElbowFlex:90,rightArmLift:0,rightArmOut:90,rightArmRot:0,rightElbowFlex:8}},{label:"Manos en cadera",patch:{leftArmLift:8,rightArmLift:8,leftArmOut:42,rightArmOut:42,leftArmRot:48,rightArmRot:48,leftElbowFlex:105,rightElbowFlex:105}},{label:"Guardia boxeo",patch:{leftArmLift:72,rightArmLift:65,leftArmOut:12,rightArmOut:14,leftArmRot:25,rightArmRot:25,leftElbowFlex:110,rightElbowFlex:115}},{label:"Relajados",patch:{leftArmLift:8,rightArmLift:8,leftArmOut:8,rightArmOut:8,leftArmRot:0,rightArmRot:0,leftElbowFlex:12,rightElbowFlex:12}}],Wx=[{label:"Rectas / Neutras",patch:{leftHipFlex:0,rightHipFlex:0,leftHipOut:4,rightHipOut:4,leftKneeFlex:4,rightKneeFlex:4}},{label:"Sentadilla 90°",patch:{pelvisOffsetY:-.32,leftHipFlex:82,rightHipFlex:82,leftHipOut:12,rightHipOut:12,leftKneeFlex:95,rightKneeFlex:95}},{label:"Sentado remo",patch:{leftHipFlex:88,rightHipFlex:88,leftHipOut:6,rightHipOut:6,leftKneeFlex:18,rightKneeFlex:18}},{label:"Sentado banco 90°",patch:{leftHipFlex:88,rightHipFlex:88,leftHipOut:12,rightHipOut:12,leftKneeFlex:90,rightKneeFlex:90}},{label:"Abiertas (Sumo)",patch:{leftHipFlex:10,rightHipFlex:10,leftHipOut:32,rightHipOut:32,leftKneeFlex:12,rightKneeFlex:12}},{label:"Abducción der. (Estrella)",patch:{leftHipFlex:0,rightHipFlex:0,leftHipOut:2,rightHipOut:46,leftKneeFlex:4,rightKneeFlex:4}}],yt=({label:i,value:e,min:t,max:n,step:r=1,unit:a="°",onChange:s})=>m.jsxs("div",{className:"flex items-center gap-2 text-[11px]",children:[m.jsx("span",{className:"w-32 text-slate-300 font-medium truncate",title:i,children:i}),m.jsx("input",{type:"range",min:t,max:n,step:r,value:e,onChange:l=>s(Number(l.target.value)),className:"flex-1 accent-emerald-500 cursor-pointer h-1.5"}),m.jsxs("span",{className:"w-12 text-right font-mono text-emerald-300 font-bold",children:[r<1?e.toFixed(2):Math.round(e),a]})]}),Vx=35,Ed=({initialExerciseName:i,initialSaveAsName:e,editingSourceLabel:t,standalone:n=!1,t:r=si.es,onApplyGif:a})=>{const[s,l]=ce.useState(()=>t?"3d":"ai"),u=ce.useRef(null),o=ce.useRef(null),[c,d]=ce.useState(i.trim()||""),[h,f]=ce.useState((e??i).trim()||""),[x,b]=ce.useState(()=>i.trim()?tr(i).spec:eu("standing")),[p,g]=ce.useState([]),[S,w]=ce.useState([]),[M,A]=ce.useState(()=>i.trim()?tr(i).matchedNotes:["Elige una plantilla rápida, describe el ejercicio o ajusta las poses"]),[R,_]=ce.useState("play"),[E,I]=ce.useState(.5),[P,F]=ce.useState("B"),[L,V]=ce.useState(!1),[C,H]=ce.useState(!1),[W,B]=ce.useState(!1),[z,N]=ce.useState("arms"),[G,K]=ce.useState(!1),[ie,ae]=ce.useState(null),[j,se]=ce.useState(null),oe=ce.useRef({active:!1,lastX:0,lastY:0}),Te=ce.useRef(x);Te.current=x;const le=ce.useRef(R);le.current=R;const Ue=ce.useRef(E);Ue.current=E;const $e=ce.useMemo(()=>{const v=new Map;for(const y of iu){const U=v.get(y.family)||[];U.push(y),v.set(y.family,U)}return Array.from(v.entries())},[]),Me=ce.useCallback(v=>{b(y=>{const U=typeof v=="function"?v(y):v;return g(ne=>[...ne.slice(-34),y]),w([]),U})},[]),me=ce.useCallback(()=>{g(v=>{if(v.length===0)return v;const y=v[v.length-1];return w(U=>[Te.current,...U.slice(0,Vx-1)]),b(y),v.slice(0,-1)})},[]),Ge=ce.useCallback(()=>{w(v=>{if(v.length===0)return v;const[y,...U]=v;return g(ne=>[...ne.slice(-34),Te.current]),b(y),U})},[]);ce.useEffect(()=>{const v=i.trim();if(!v)return;d(v),f((e??v).trim());const y=tr(v);b(y.spec),g([]),w([]),A(y.matchedNotes)},[i,e]),ce.useEffect(()=>{if(s!=="3d")return;const v=u.current;if(!v)return;let y=0;const U=performance.now();se(null);try{const ne=new Rn(v,340);o.current=ne;const ee=he=>{const fe=Te.current,Q=le.current;if(Q==="A"||Q==="B")ne.applyStaticPose(fe,Q);else if(Q==="scrub")ne.applySpecAtProgress(fe,Ue.current*.5);else{const te=Math.max(900,(fe.frameDelayMs||80)*18),ge=(he-U)%te/te;ne.applySpecAtProgress(fe,ge)}y=requestAnimationFrame(ee)};return y=requestAnimationFrame(ee),()=>{cancelAnimationFrame(y),ne.dispose(),o.current=null}}catch(ne){se(ne instanceof Error?ne.message:"No se pudo iniciar WebGL 3D en este navegador.")}},[s]);const $=v=>{v.stopPropagation(),v.currentTarget.setPointerCapture(v.pointerId),oe.current={active:!0,lastX:v.clientX,lastY:v.clientY}},de=v=>{if(!oe.current.active)return;v.stopPropagation();const y=v.clientX-oe.current.lastX,U=v.clientY-oe.current.lastY;oe.current.lastX=v.clientX,oe.current.lastY=v.clientY,b(ne=>{const ee=Rn.getPresetOrbit(ne.camera,ne.posture),he=(ne.orbitYaw??ee.yaw)-y*.012,fe=Math.max(-.02,Math.min(1.35,(ne.orbitPitch??ee.pitch)+U*.01));return{...ne,orbitYaw:he,orbitPitch:fe,orbitDistance:ne.orbitDistance??ee.distance}})},we=v=>{if(oe.current.active){oe.current.active=!1;try{v.currentTarget.releasePointerCapture(v.pointerId)}catch{}}},Le=v=>{v.preventDefault(),v.stopPropagation();const y=v.deltaY>0?.18:-.18;b(U=>{const ne=Rn.getPresetOrbit(U.camera,U.posture),ee=Math.max(1.7,Math.min(5,(U.orbitDistance??ne.distance)+y));return{...U,orbitYaw:U.orbitYaw??ne.yaw,orbitPitch:U.orbitPitch??ne.pitch,orbitDistance:ee}})},Pe=()=>{Me(v=>{const{orbitYaw:y,orbitPitch:U,orbitDistance:ne,...ee}=v;return ee})},qe=v=>{const y=(v??c).trim();if(!y)return;v!==void 0?(d(v),f(v)):h.trim()||f(y);const U=tr(y);Me(U.spec),A(U.matchedNotes),_("play"),ae(null)},De=P==="A"?x.poseA:x.poseB,Ve=v=>{Me(y=>{const ne={...P==="A"?y.poseA:y.poseB,...v};return P==="A"?{...y,poseA:ne}:{...y,poseB:ne}})},ct=v=>{const y=Fe(v);Me(U=>({...U,posture:v,prop:fo(v),camera:po(v),orbitYaw:void 0,orbitPitch:void 0,orbitDistance:void 0,poseA:L?{...U.poseA,pelvisOffsetY:0,pelvisOffsetZ:0,pelvisPitch:0,pelvisRoll:0}:{...y},poseB:L?{...U.poseB,pelvisOffsetY:0,pelvisOffsetZ:0,pelvisPitch:0,pelvisRoll:0}:{...y}}))},mt=()=>{Me(v=>({...v,poseB:{...v.poseA}})),F("B"),_("B")},k=()=>{Me(v=>({...v,poseA:{...v.poseB},poseB:{...v.poseA}}))};function Tt(v){return v&&v.replace(/\bderecha\b/g,"__TEMP_LEFT_LOWER__").replace(/\bDerecha\b/g,"__TEMP_LEFT_CAP__").replace(/\bDERECHA\b/g,"__TEMP_LEFT_UPPER__").replace(/\bizquierda\b/g,"derecha").replace(/\bIzquierda\b/g,"Derecha").replace(/\bIZQUIERDA\b/g,"DERECHA").replace(/__TEMP_LEFT_LOWER__/g,"izquierda").replace(/__TEMP_LEFT_CAP__/g,"Izquierda").replace(/__TEMP_LEFT_UPPER__/g,"IZQUIERDA").replace(/\bderecho\b/g,"__TEMP_MALE_LOWER__").replace(/\bDerecho\b/g,"__TEMP_MALE_CAP__").replace(/\bDERECHO\b/g,"__TEMP_MALE_UPPER__").replace(/\bizquierdo\b/g,"derecho").replace(/\bIzquierdo\b/g,"Derecho").replace(/\bIZQUIERDO\b/g,"DERECHO").replace(/__TEMP_MALE_LOWER__/g,"izquierdo").replace(/__TEMP_MALE_CAP__/g,"Izquierdo").replace(/__TEMP_MALE_UPPER__/g,"IZQUIERDO").replace(/\bder\b/g,"__TEMP_SHORT_LOWER__").replace(/\bDer\b/g,"__TEMP_SHORT_CAP__").replace(/\bDER\b/g,"__TEMP_SHORT_UPPER__").replace(/\bizq\b/g,"der").replace(/\bIzq\b/g,"Der").replace(/\bIZQ\b/g,"DER").replace(/__TEMP_SHORT_LOWER__/g,"izq").replace(/__TEMP_SHORT_CAP__/g,"Izq").replace(/__TEMP_SHORT_UPPER__/g,"IZQ")}const gt=()=>{Me(v=>P==="A"?{...v,poseA:ki(v.poseA)}:{...v,poseB:ki(v.poseB)})},xt=()=>{Me(v=>({...v,orbitYaw:typeof v.orbitYaw=="number"?-v.orbitYaw:v.orbitYaw,poseA:ki(v.poseA),poseB:ki(v.poseB)})),f(v=>Tt(v)),d(v=>Tt(v))},ve=()=>h.trim()||c.trim()||i.trim()||"Ejercicio 3D",Rt=async()=>{const v=o.current;if(!v)return;const y=ve();K(!0),ae("Renderizando 18 cuadros 3D...");try{const U=await v.exportGifDataUri(x);ar({label:y,category:"Mi Catálogo",mediaData:U.mediaData,sourceQuery:c.trim()||y}),ae(`✅ GIF guardado como "${y}" (${U.sizeKb} KB)`),a(U.mediaData,y,c.trim()||y)}catch(U){ae(U instanceof Error?`⚠️ ${U.message}`:"⚠️ Error al generar GIF")}finally{K(!1)}},He=async()=>{const v=o.current;if(!v)return;const y=ve();K(!0),ae(r.creatingGifBtn||"⏳ Generando GIF...");try{const U=await v.exportGifDataUri(x);ar({label:y,category:"Mi Catálogo",mediaData:U.mediaData,sourceQuery:c.trim()||y});const ne=await uo(U.blob,y);ae(ne?`${r.gifSavedNotice||"💾 GIF guardado"}: "${ne}" (${U.sizeKb} KB)`:"Guardado cancelado.")}catch(U){ae(U instanceof Error?`⚠️ ${U.message}`:"⚠️ Error al exportar GIF")}finally{K(!1)}},je=x.orbitYaw!==void 0||x.orbitPitch!==void 0||x.orbitDistance!==void 0;return m.jsxs("div",{className:"space-y-3.5",onMouseDown:v=>v.stopPropagation(),onClick:v=>v.stopPropagation(),children:[m.jsxs("div",{className:"grid grid-cols-2 gap-1.5 bg-slate-950/90 border border-slate-800 rounded-xl p-1",children:[m.jsx("button",{type:"button",onClick:()=>l("ai"),className:`py-2 px-3 rounded-lg text-xs font-extrabold transition cursor-pointer ${s==="ai"?"bg-emerald-500 text-slate-950 shadow-sm":"text-slate-300 hover:text-white hover:bg-slate-800/80"}`,children:r.gifEngineAiTab||"✨ Generador IA (Gemini)"}),m.jsx("button",{type:"button",onClick:()=>l("3d"),className:`py-2 px-3 rounded-lg text-xs font-extrabold transition cursor-pointer ${s==="3d"?"bg-cyan-500 text-slate-950 shadow-sm":"text-slate-300 hover:text-white hover:bg-slate-800/80"}`,children:r.gifEngine3dTab||"🤖 Maniquí 3D (Manual)"})]}),s==="ai"?m.jsx(Bx,{initialExerciseName:i,initialSaveAsName:e,standalone:n,t:r,onApplyGif:a}):m.jsxs(m.Fragment,{children:[t&&m.jsxs("div",{className:"bg-amber-500/15 border border-amber-500/40 rounded-xl px-3.5 py-2 flex items-center justify-between gap-2 text-xs text-amber-200",children:[m.jsxs("span",{children:["✏️ ",m.jsx("strong",{children:"Editando GIF del catálogo:"})," ",t]}),m.jsx("span",{className:"text-[11px] text-amber-300/90",children:"Modifica la pose y guárdalo con otro nombre"})]}),m.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-xl p-3 space-y-2.5",children:[m.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-2.5",children:[m.jsxs("div",{children:[m.jsx("label",{className:"block text-[11px] font-extrabold uppercase tracking-wider text-amber-400 mb-1",children:"⚡ Plantillas listas por familia"}),m.jsxs("select",{value:"",onChange:v=>{v.target.value&&qe(v.target.value)},className:"w-full bg-slate-900 border border-amber-500/40 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 font-semibold focus:outline-none focus:border-amber-400 cursor-pointer",children:[m.jsx("option",{value:"",children:"Elegir plantilla base (Planchas, Poleas, Banco)..."}),$e.map(([v,y])=>m.jsx("optgroup",{label:v,children:y.map(U=>m.jsx("option",{value:U.query,children:U.label},U.id))},v))]})]}),m.jsxs("div",{children:[m.jsx("label",{className:"block text-[11px] font-extrabold uppercase tracking-wider text-emerald-400 mb-1",children:r.describeExerciseLabel||"✨ Describe cualquier ejercicio"}),m.jsxs("div",{className:"flex gap-1.5",children:[m.jsx("input",{type:"text",value:c,onChange:v=>d(v.target.value),onMouseDown:v=>v.stopPropagation(),onClick:v=>v.stopPropagation(),onKeyDown:v=>{v.key==="Enter"&&(v.preventDefault(),qe())},placeholder:r.describePlaceholder||"Ej. Plancha lateral, remo bajo con polea...",className:"flex-1 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"}),m.jsx("button",{type:"button",onClick:()=>qe(),className:"px-2.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition shrink-0 cursor-pointer",children:r.generatePoseBtn||"Generar"})]})]}),m.jsxs("div",{children:[m.jsx("label",{className:"block text-[11px] font-extrabold uppercase tracking-wider text-cyan-400 mb-1",children:"🏷️ Guardar GIF con el nombre:"}),m.jsx("input",{type:"text",value:h,onChange:v=>f(v.target.value),onMouseDown:v=>v.stopPropagation(),onClick:v=>v.stopPropagation(),placeholder:"Ej. Remo Bajo Gironda (Personalizado)",className:"w-full bg-slate-900 border border-cyan-500/40 rounded-lg px-2.5 py-1.5 text-xs text-cyan-100 font-semibold placeholder-slate-500 focus:outline-none focus:border-cyan-400"})]})]}),m.jsx("div",{className:"flex flex-wrap gap-1.5",children:nu.map(v=>m.jsx("button",{type:"button",onClick:()=>qe(v),className:"px-2 py-0.5 rounded-md bg-slate-800 hover:bg-slate-700 text-[10px] font-semibold text-slate-300 transition cursor-pointer",children:v},v))}),M.length>0&&m.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400",children:[m.jsxs("span",{children:["🎯 ",M.join(" · ")]}),m.jsxs("div",{className:"flex items-center gap-1.5",children:[m.jsx("button",{type:"button",disabled:p.length===0,onClick:me,title:"Deshacer último cambio",className:"px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-35 text-[10px] font-bold text-slate-200 cursor-pointer",children:"↶ Deshacer"}),m.jsx("button",{type:"button",disabled:S.length===0,onClick:Ge,title:"Rehacer cambio",className:"px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-35 text-[10px] font-bold text-slate-200 cursor-pointer",children:"↷ Rehacer"})]})]})]}),m.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-[268px_1fr] gap-3.5 items-start",children:[m.jsxs("div",{className:"flex flex-col items-center gap-2",children:[m.jsxs("div",{className:"w-[260px] h-[260px] rounded-2xl overflow-hidden border border-slate-700 bg-[#101827] relative shadow-inner group",children:[m.jsx("canvas",{ref:u,width:340,height:340,onPointerDown:$,onPointerMove:de,onPointerUp:we,onPointerCancel:we,onWheel:Le,title:"Arrastra para girar la cámara 3D · Usa la rueda para acercar/alejar",className:"w-full h-full block cursor-grab active:cursor-grabbing touch-none"}),m.jsx("span",{className:"pointer-events-none absolute top-2 left-2 px-2 py-0.5 rounded-md bg-slate-950/75 text-[9px] font-bold text-slate-300 border border-slate-800",children:"🖱️ Arrastra para rotar · Rueda = Zoom"}),je&&m.jsx("button",{type:"button",onClick:Pe,className:"absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-slate-900/90 hover:bg-slate-800 text-[10px] font-bold text-cyan-300 border border-cyan-500/40 cursor-pointer",children:"🎯 Centrar cámara"}),j&&m.jsx("div",{className:"absolute inset-0 bg-slate-950/90 p-3 flex items-center justify-center text-center text-xs text-rose-400",children:j})]}),m.jsx("div",{className:"grid grid-cols-3 gap-1 w-[260px]",children:[["play",r.animPreview||"▶ Animación"],["A",r.poseABtn||"Pose A (0%)"],["B",r.poseBBtn||"Pose B (100%)"]].map(([v,y])=>m.jsx("button",{type:"button",onClick:()=>{_(v),(v==="A"||v==="B")&&F(v)},className:`py-1 rounded-lg text-[10px] font-bold border transition cursor-pointer ${R===v?"bg-emerald-500/20 border-emerald-400 text-emerald-300":"bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200"}`,children:y},v))}),m.jsxs("div",{className:"w-[260px] flex items-center gap-2 px-1",children:[m.jsx("span",{className:"text-[10px] font-bold text-slate-400",children:"Cuadro:"}),m.jsx("input",{type:"range",min:0,max:1,step:.02,value:R==="A"?0:R==="B"?1:E,onChange:v=>{I(Number(v.target.value)),_("scrub")},className:"flex-1 accent-cyan-400 cursor-pointer h-1.5"}),m.jsxs("span",{className:"text-[10px] font-mono text-cyan-300 w-8 text-right",children:[Math.round((R==="A"?0:R==="B"?1:E)*100),"%"]})]})]}),m.jsxs("div",{className:"space-y-2.5",children:[m.jsxs("div",{children:[m.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 mb-1",children:[m.jsx("span",{className:"text-[10px] font-bold uppercase text-slate-400",children:r.basePostureLabel||"Postura base (10 anatómicas)"}),m.jsxs("label",{className:"flex items-center gap-1.5 text-[10px] text-slate-300 cursor-pointer",children:[m.jsx("input",{type:"checkbox",checked:L,onChange:v=>V(v.target.checked),className:"accent-emerald-500"}),m.jsx("span",{children:"Conservar ángulos al cambiar postura"})]})]}),m.jsx("div",{className:"flex flex-wrap gap-1",children:kx.map(v=>m.jsx("button",{type:"button",onClick:()=>ct(v.id),className:`px-2 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${x.posture===v.id?"bg-emerald-500/20 border-emerald-400 text-emerald-300":"bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600"}`,children:v.label},v.id))})]}),m.jsxs("div",{children:[m.jsx("span",{className:"block text-[10px] font-bold uppercase text-slate-400 mb-1",children:r.propLabel||"Equipo / Poleas dinámicas / Banco"}),m.jsx("div",{className:"flex flex-wrap gap-1",children:zx.map(v=>m.jsx("button",{type:"button",onClick:()=>Me(y=>({...y,prop:v.id})),className:`px-2 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${x.prop===v.id?"bg-cyan-500/20 border-cyan-400 text-cyan-300":"bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600"}`,children:v.label},v.id))})]}),m.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[m.jsxs("div",{children:[m.jsx("span",{className:"block text-[10px] font-bold uppercase text-slate-400 mb-1",children:r.cameraLabel||"Ángulo rápido de cámara"}),m.jsx("div",{className:"flex flex-wrap gap-1",children:Gx.map(v=>m.jsx("button",{type:"button",onClick:()=>Me(y=>({...y,camera:v.id,orbitYaw:void 0,orbitPitch:void 0,orbitDistance:void 0})),className:`px-2 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${x.camera===v.id&&!je?"bg-indigo-500/20 border-indigo-400 text-indigo-300":"bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600"}`,children:v.label},v.id))})]}),m.jsxs("label",{className:"flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-semibold text-emerald-300 cursor-pointer",children:[m.jsx("input",{type:"checkbox",checked:x.autoGround!==!1,onChange:v=>Me(y=>({...y,autoGround:v.target.checked})),className:"accent-emerald-500"}),m.jsx("span",{children:"🧲 Auto-apoyo en suelo"})]})]}),m.jsx(yt,{label:r.speedLabel||"Velocidad ciclo",value:x.frameDelayMs,min:55,max:130,step:5,unit:"ms",onChange:v=>b(y=>({...y,frameDelayMs:v}))})]})]}),m.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-3 space-y-2.5",children:[m.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[m.jsx("div",{className:"flex items-center gap-1",children:["A","B"].map(v=>m.jsxs("button",{type:"button",onClick:()=>{F(v),_(v)},className:`px-2.5 py-1 rounded-lg text-xs font-extrabold border transition cursor-pointer ${P===v?"bg-emerald-500 text-slate-950 border-emerald-400":"bg-slate-900 text-slate-300 border-slate-700"}`,children:[r.editingPoseLabel||"Editando Pose"," ",v," ",v==="A"?r.startWord||"(Inicio)":r.endWord||"(Fin)"]},v))}),m.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[m.jsxs("button",{type:"button",onClick:gt,title:`Invertir izquierda y derecha en Pose ${P}`,className:"px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-cyan-300 cursor-pointer",children:["⇄ Espejar Pose ",P]}),m.jsx("button",{type:"button",onClick:xt,title:"Cambiar todo el ejercicio de lado izquierdo a derecho",className:"px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-amber-300 cursor-pointer",children:"⇄ Cambiar Lado (A+B)"}),m.jsx("button",{type:"button",onClick:mt,className:"px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-slate-300 cursor-pointer",children:r.copyAToB||"Copiar A → B"}),m.jsx("button",{type:"button",onClick:k,className:"px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-slate-300 cursor-pointer",children:"A ↔ B"})]})]}),m.jsx("div",{className:"grid grid-cols-3 gap-1",children:[["torso",r.torsoHeightTab||"Cadera y Torso"],["arms",r.armsTab||"Brazos y Agarre"],["legs",r.legsTab||"Piernas"]].map(([v,y])=>m.jsx("button",{type:"button",onClick:()=>N(v),className:`py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${z===v?"bg-slate-800 text-emerald-300 border border-emerald-500/40":"bg-slate-900/60 text-slate-400 hover:text-slate-200"}`,children:y},v))}),z==="torso"&&m.jsxs("div",{className:"space-y-1.5",children:[m.jsx(yt,{label:"Altura cadera (Y)",value:De.pelvisOffsetY,min:-.55,max:.4,step:.02,unit:"m",onChange:v=>Ve({pelvisOffsetY:v})}),m.jsx(yt,{label:"Desplazar (Z)",value:De.pelvisOffsetZ??0,min:-.45,max:.45,step:.02,unit:"m",onChange:v=>Ve({pelvisOffsetZ:v})}),m.jsx(yt,{label:"Inclinar pelvis",value:De.pelvisPitch??0,min:-60,max:60,onChange:v=>Ve({pelvisPitch:v})}),m.jsx(yt,{label:"Giro lateral pelvis",value:De.pelvisRoll??0,min:-90,max:90,onChange:v=>Ve({pelvisRoll:v})}),m.jsx(yt,{label:"Inclinar torso",value:De.torsoPitch,min:-75,max:75,onChange:v=>Ve({torsoPitch:v})}),m.jsx(yt,{label:"Giro torso",value:De.torsoTwist,min:-70,max:70,onChange:v=>Ve({torsoTwist:v})}),m.jsx(yt,{label:"Ladeo lateral torso",value:De.torsoRoll,min:-50,max:50,onChange:v=>Ve({torsoRoll:v})}),m.jsx(yt,{label:"Cabeza",value:De.headPitch,min:-40,max:40,onChange:v=>Ve({headPitch:v})})]}),z==="arms"&&m.jsxs("div",{className:"space-y-2",children:[m.jsxs("div",{className:"flex flex-wrap items-center gap-1 pb-1 border-b border-slate-800/80",children:[m.jsx("span",{className:"text-[10px] font-bold text-slate-400 mr-1",children:"Poses rápidas:"}),Hx.map(v=>m.jsx("button",{type:"button",onClick:()=>Ve(v.patch),className:"px-2 py-0.5 rounded-md bg-slate-900 hover:bg-emerald-500/20 border border-slate-700 hover:border-emerald-500/40 text-[10px] font-semibold text-slate-200 transition cursor-pointer",children:v.label},v.label))]}),m.jsxs("label",{className:"flex items-center gap-2 text-[11px] text-slate-300 cursor-pointer",children:[m.jsx("input",{type:"checkbox",checked:C,onChange:v=>H(v.target.checked),className:"accent-emerald-500"}),m.jsx("span",{children:r.symmetricArmsLabel||"Mover ambos brazos iguales (simétrico)"})]}),m.jsxs("div",{className:"space-y-1.5",children:[m.jsx(yt,{label:C?"Brazos adelante":"Brazo Izq. adelante",value:De.leftArmLift,min:-55,max:180,onChange:v=>Ve(C?{leftArmLift:v,rightArmLift:v}:{leftArmLift:v})}),!C&&m.jsx(yt,{label:"Brazo Der. adelante",value:De.rightArmLift,min:-55,max:180,onChange:v=>Ve({rightArmLift:v})}),m.jsx(yt,{label:C?"Abrir brazos":"Abrir brazo Izq.",value:De.leftArmOut,min:-30,max:165,onChange:v=>Ve(C?{leftArmOut:v,rightArmOut:v}:{leftArmOut:v})}),!C&&m.jsx(yt,{label:"Abrir brazo Der.",value:De.rightArmOut,min:-30,max:165,onChange:v=>Ve({rightArmOut:v})}),m.jsx(yt,{label:C?"Rotación hombros":"Rotación hombro Izq.",value:De.leftArmRot??0,min:-90,max:90,onChange:v=>Ve(C?{leftArmRot:v,rightArmRot:v}:{leftArmRot:v})}),!C&&m.jsx(yt,{label:"Rotación hombro Der.",value:De.rightArmRot??0,min:-90,max:90,onChange:v=>Ve({rightArmRot:v})}),m.jsx(yt,{label:C?"Flexión codos":"Codo Izq.",value:De.leftElbowFlex,min:0,max:145,onChange:v=>Ve(C?{leftElbowFlex:v,rightElbowFlex:v}:{leftElbowFlex:v})}),!C&&m.jsx(yt,{label:"Codo Der.",value:De.rightElbowFlex,min:0,max:145,onChange:v=>Ve({rightElbowFlex:v})})]})]}),z==="legs"&&m.jsxs("div",{className:"space-y-2",children:[m.jsxs("div",{className:"flex flex-wrap items-center gap-1 pb-1 border-b border-slate-800/80",children:[m.jsx("span",{className:"text-[10px] font-bold text-slate-400 mr-1",children:"Poses rápidas:"}),Wx.map(v=>m.jsx("button",{type:"button",onClick:()=>Ve(v.patch),className:"px-2 py-0.5 rounded-md bg-slate-900 hover:bg-emerald-500/20 border border-slate-700 hover:border-emerald-500/40 text-[10px] font-semibold text-slate-200 transition cursor-pointer",children:v.label},v.label))]}),m.jsxs("label",{className:"flex items-center gap-2 text-[11px] text-slate-300 cursor-pointer",children:[m.jsx("input",{type:"checkbox",checked:W,onChange:v=>B(v.target.checked),className:"accent-emerald-500"}),m.jsx("span",{children:r.symmetricLegsLabel||"Mover ambas piernas iguales (simétrico)"})]}),m.jsxs("div",{className:"space-y-1.5",children:[m.jsx(yt,{label:W?"Subir piernas":"Pierna Izq.",value:De.leftHipFlex,min:-55,max:135,onChange:v=>Ve(W?{leftHipFlex:v,rightHipFlex:v}:{leftHipFlex:v})}),!W&&m.jsx(yt,{label:"Pierna Der.",value:De.rightHipFlex,min:-55,max:135,onChange:v=>Ve({rightHipFlex:v})}),m.jsx(yt,{label:W?"Abrir piernas":"Abrir Izq.",value:De.leftHipOut,min:-30,max:70,onChange:v=>Ve(W?{leftHipOut:v,rightHipOut:v}:{leftHipOut:v})}),!W&&m.jsx(yt,{label:"Abrir Der.",value:De.rightHipOut,min:-30,max:70,onChange:v=>Ve({rightHipOut:v})}),m.jsx(yt,{label:W?"Flexión rodillas":"Rodilla Izq.",value:De.leftKneeFlex,min:0,max:145,onChange:v=>Ve(W?{leftKneeFlex:v,rightKneeFlex:v}:{leftKneeFlex:v})}),!W&&m.jsx(yt,{label:"Rodilla Der.",value:De.rightKneeFlex,min:0,max:145,onChange:v=>Ve({rightKneeFlex:v})})]})]})]}),m.jsxs("div",{className:"flex flex-wrap items-center gap-2 pt-1",children:[m.jsx("button",{type:"button",disabled:G||!!j,onClick:Rt,className:"flex-1 py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-slate-950 font-black text-xs sm:text-sm transition cursor-pointer",children:G?r.creatingGifBtn||"⏳ Generando GIF...":n?`${r.saveToGalleryBtn||"⭐ Guardar en mi galería"} ("${ve()}")`:`🎨 Guardar como "${ve()}" y aplicar`}),m.jsx("button",{type:"button",disabled:G||!!j,onClick:He,className:"py-2.5 px-3.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 disabled:opacity-60 text-cyan-200 font-bold text-xs border border-cyan-500/40 transition cursor-pointer",title:r.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:r.saveGifBtn||"💾 Guardar GIF"})]}),ie&&m.jsx("p",{className:"text-xs text-emerald-300 font-semibold",children:ie})]})]})};function gi(i){const e=i.trim();return e?/^(Ejercicio|Exercise|Exercício|Exercice|Übung|Esercizio)\s+\d+$/i.test(e):!0}const jx=({exercise:i,index:e,total:t,t:n=si.es,onChange:r,onDuplicate:a,onDelete:s,onMoveUp:l,onMoveDown:u})=>{const o=Ca(i),[c,d]=ce.useState(!1),[h,f]=ce.useState("catalog"),[x,b]=ce.useState(""),[p,g]=ce.useState("all"),[S,w]=ce.useState(!1),[M,A]=ce.useState(null),[R,_]=ce.useState(null),[E,I]=ce.useState(()=>Cn()),[P,F]=ce.useState(""),[L,V]=ce.useState(""),[C,H]=ce.useState(null),W=ce.useRef(null),B=ce.useRef(!1),z=ho(i),N=wa(i.mediaRef||i.mediaId),G=Qd(i.mediaData);ce.useEffect(()=>{c&&I(Cn())},[c]);const K=$=>{_($),setTimeout(()=>_(null),3500)},ie=ce.useMemo(()=>{const $=x.trim().toLowerCase();return En.filter(de=>p!=="all"&&de.discipline!==p?!1:$?de.label.toLowerCase().includes($)||de.category.toLowerCase().includes($)||de.key.toLowerCase().includes($)||oa(de.discipline,n).toLowerCase().includes($)||la(de.muscleGroup,n).toLowerCase().includes($)||ca(de.equipment,n).toLowerCase().includes($):!0)},[x,p,n]),ae=ce.useMemo(()=>{const $=x.trim().toLowerCase();return $?E.filter(de=>de.label.toLowerCase().includes($)||de.category.toLowerCase().includes($)):E},[E,x]),j=($,de)=>{r({...i,[$]:typeof de=="string"?de:Math.max(0,Number(de)||0)})},se=$=>{const{mediaData:de,mediaId:we,...Le}=i,Pe=gi(i.name)?$.label:i.name;r({...Le,name:Pe,mediaRef:$.mediaRef}),A(null),d(!1)},oe=$=>{const{mediaRef:de,mediaId:we,...Le}=i;r({...Le,name:$.label,mediaData:$.mediaData}),A(null),d(!1)},Te=$=>{F($.label),V(`${$.label} (Personalizado)`),H($.label),f("creator3d"),d(!0)},le=$=>{F($.sourceQuery||$.label),V(`${$.label} (Variante)`),H($.label),f("creator3d"),d(!0)},Ue=()=>{if(N)F(N.label),V(i.name.trim()&&i.name.trim().toLowerCase()!==N.label.toLowerCase()?i.name.trim():`${N.label} (Personalizado)`),H(N.label);else{const $=i.name.trim()&&!gi(i.name)?i.name.trim():"Sentadillas";F($),V(z?`${$} (Modificado)`:$),H(z?$:null)}f("creator3d"),d(!0)},$e=async($,de)=>{const we=$||z;if(!we)return;const Le=de||(gi(i.name)?N==null?void 0:N.label:i.name.trim())||"ejercicio";try{const Pe=await fc(we,Le);Pe&&K(`${n.gifSavedNotice||"💾 GIF guardado"}: ${Pe}`)}catch{K("⚠️ No se pudo guardar el archivo GIF.")}},Me=()=>{const{mediaData:$,mediaRef:de,mediaId:we,...Le}=i;r(Le),A(null),d(!1)},me=($,de,we)=>{const{mediaRef:Le,mediaId:Pe,...qe}=i,De=de&&de.trim()?de.trim():i.name;r({...qe,name:De,mediaData:$}),I(Cn()),A(null),d(!1),K(`✅ GIF "${De}" aplicado al ejercicio`)},Ge=async $=>{var we;const de=(we=$.target.files)==null?void 0:we[0];if($.target.value="",!!de){w(!0),A(null);try{const Le=await vx(de),Pe=de.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," "),qe=gi(i.name)&&Pe?Pe:i.name;ar({label:qe||Pe||"GIF Subido",category:"Subido de PC",mediaData:Le.mediaData,sourceQuery:qe||Pe}),I(Cn());const{mediaRef:De,mediaId:Ve,...ct}=i;r({...ct,name:qe,mediaData:Le.mediaData}),d(!1)}catch(Le){A(Le instanceof Error?Le.message:"No se pudo procesar la imagen o GIF seleccionado.")}finally{w(!1)}}};return m.jsxs("div",{className:"bg-slate-800/90 border border-slate-700/80 rounded-2xl p-4 shadow-sm hover:border-slate-600 transition",children:[R&&m.jsx("div",{className:"mb-3 px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center justify-between",children:m.jsx("span",{children:R})}),m.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-start justify-between gap-3.5 mb-3.5",children:[m.jsxs("div",{className:"flex items-start gap-3.5 flex-1 min-w-0",children:[m.jsxs("div",{className:"relative shrink-0",children:[m.jsx("button",{type:"button",onClick:()=>{A(null),H(null),f("catalog"),d(!0)},title:z?n.changeGifTitle||"Cambiar o editar GIF del ejercicio":n.addGifTitle||"Elegir o crear GIF animado 3D",className:`w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-2 overflow-hidden flex flex-col items-center justify-center transition cursor-pointer shadow-md ${z?"border-emerald-500/70 bg-slate-950 hover:border-emerald-400":"border-dashed border-slate-600 bg-slate-900/80 hover:border-emerald-500/60 text-slate-400 hover:text-emerald-400"}`,children:z?m.jsxs(m.Fragment,{children:[m.jsx("img",{src:z,alt:i.name||n.exerciseDefaultName||"Ejercicio",className:"w-full h-full object-contain bg-[#101827]"}),N?m.jsx("span",{className:"absolute bottom-0 left-0 right-0 bg-slate-950/85 text-[9px] font-extrabold text-emerald-400 text-center leading-tight py-0.5 truncate px-1",children:N.label}):G!==null?m.jsxs("span",{className:"absolute bottom-0 left-0 right-0 bg-slate-950/85 text-[9px] font-mono font-bold text-cyan-300 text-center leading-tight py-0.5",children:["GIF 3D · ",G,"KB"]}):null]}):m.jsxs("div",{className:"flex flex-col items-center justify-center p-2 text-center",children:[m.jsx("span",{className:"text-xl mb-1",children:"🎬"}),m.jsx("span",{className:"text-[11px] font-extrabold tracking-tight leading-tight",children:"Elegir / Crear GIF"})]})}),z&&m.jsx("button",{type:"button",onClick:Me,title:n.removeGifTitle||"Quitar GIF / imagen",className:"absolute -top-2 -right-2 w-6 h-6 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs font-black flex items-center justify-center shadow-lg cursor-pointer",children:"×"})]}),m.jsxs("div",{className:"flex-1 min-w-0 space-y-2",children:[m.jsxs("div",{className:"flex items-center gap-2",children:[m.jsx("span",{className:"flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-xs shrink-0",children:e+1}),m.jsx("input",{type:"text",value:i.name,onChange:$=>j("name",$.target.value),placeholder:n.exerciseNamePlaceholder||"Nombre del ejercicio",className:"flex-1 bg-slate-900/70 border border-slate-700 rounded-xl px-3 py-2 text-sm sm:text-base font-bold text-slate-100 focus:outline-none focus:border-emerald-500"})]}),m.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[m.jsxs("button",{type:"button",onClick:()=>{A(null),H(null),f("catalog"),d(!0)},className:"px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] font-bold transition cursor-pointer",children:["📚 ",z?"Cambiar GIF":"Catálogo GIFs"]}),m.jsxs("button",{type:"button",onClick:Ue,className:"px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/40 text-[11px] font-bold transition cursor-pointer",title:"Modificar este GIF en el editor 3D y guardarlo con otro nombre",children:["✏️ ",z?"Editar GIF 3D / Renombrar":"Crear GIF 3D"]}),z&&m.jsx("button",{type:"button",onClick:()=>void $e(),className:"px-2.5 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/40 text-[11px] font-bold transition cursor-pointer",title:n.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:n.saveGifBtn||"💾 Guardar GIF"})]})]})]}),m.jsxs("div",{className:"flex items-center space-x-1 self-end sm:self-start shrink-0",children:[m.jsx("button",{type:"button",onClick:l,disabled:e===0,className:"p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-700/60 disabled:opacity-30 disabled:cursor-not-allowed",title:n.moveUpTitle||"Mover arriba",children:m.jsx(Ld,{size:16})}),m.jsx("button",{type:"button",onClick:u,disabled:e===t-1,className:"p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-700/60 disabled:opacity-30 disabled:cursor-not-allowed",title:n.moveDownTitle||"Mover abajo",children:m.jsx(Ud,{size:16})}),m.jsx("button",{type:"button",onClick:a,className:"p-1.5 rounded-lg text-slate-400 hover:text-indigo-400 hover:bg-slate-700/60",title:n.duplicateTitle||"Duplicar",children:m.jsx(Od,{size:16})}),m.jsx("button",{type:"button",onClick:s,className:"p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-700/60",title:n.deleteTitle||"Eliminar",children:m.jsx(Bd,{size:16})})]})]}),m.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2.5",children:[m.jsxs("div",{children:[m.jsx("label",{className:"block text-[11px] font-bold text-cyan-400 mb-1",children:n.rounds}),m.jsx("input",{type:"number",min:1,value:i.roundCount,onChange:$=>j("roundCount",parseInt($.target.value)||1),className:"w-full bg-slate-900/80 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm text-cyan-300 font-mono font-bold focus:outline-none focus:border-cyan-400"})]}),m.jsxs("div",{children:[m.jsx("label",{className:"block text-[11px] font-bold text-emerald-400 mb-1",children:n.work}),m.jsx("input",{type:"number",min:1,value:i.workDurationSeconds,onChange:$=>j("workDurationSeconds",parseInt($.target.value)||0),className:"w-full bg-[#0F4D2A]/40 border border-emerald-500/40 rounded-lg px-2.5 py-1.5 text-sm text-emerald-300 font-mono font-bold focus:outline-none focus:border-emerald-400"})]}),m.jsxs("div",{children:[m.jsx("label",{className:"block text-[11px] font-bold text-rose-400 mb-1",children:n.restBetween}),m.jsx("input",{type:"number",min:0,value:i.restBetweenRoundsSeconds,onChange:$=>j("restBetweenRoundsSeconds",parseInt($.target.value)||0),className:"w-full bg-[#7A0D1E]/40 border border-rose-500/40 rounded-lg px-2.5 py-1.5 text-sm text-rose-300 font-mono font-bold focus:outline-none focus:border-rose-400"})]}),m.jsxs("div",{children:[m.jsx("label",{className:"block text-[11px] font-bold text-amber-400 mb-1",children:n.restAfter}),m.jsx("input",{type:"number",min:0,value:i.restAfterExerciseSeconds,onChange:$=>j("restAfterExerciseSeconds",parseInt($.target.value)||0),className:"w-full bg-[#5E3A00]/40 border border-amber-500/40 rounded-lg px-2.5 py-1.5 text-sm text-amber-300 font-mono font-bold focus:outline-none focus:border-amber-400"})]})]}),m.jsxs("div",{className:"mt-2.5 pt-2 border-t border-slate-700/50 flex justify-between items-center text-xs text-slate-400",children:[m.jsx("span",{children:n.estimatedDuration||"Duración estimada del ejercicio:"}),m.jsx("span",{className:"font-semibold text-slate-300 font-mono",children:Mt(o.totalSeconds)})]}),c&&m.jsx("div",{className:"fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4",onMouseDown:$=>{B.current=$.target===$.currentTarget},onClick:$=>{const de=B.current&&$.target===$.currentTarget;B.current=!1,de&&!S&&h!=="creator3d"&&d(!1)},children:m.jsxs("div",{className:`bg-slate-900 border border-slate-700 rounded-2xl w-full ${h==="creator3d"?"max-w-4xl":"max-w-2xl"} max-h-[92vh] flex flex-col shadow-2xl overflow-hidden transition-all`,onMouseDown:$=>$.stopPropagation(),onClick:$=>$.stopPropagation(),children:[m.jsxs("div",{className:"flex items-center justify-between px-5 py-3.5 border-b border-slate-800",children:[m.jsxs("div",{children:[m.jsx("h3",{className:"text-base font-black text-white",children:n.mediaModalTitle||"Animación GIF del ejercicio"}),m.jsx("p",{className:"text-xs text-slate-400",children:"Elige del catálogo, edita cualquier GIF para guardarlo con otro nombre o guárdalo en tu PC"})]}),m.jsx("button",{type:"button",onClick:()=>!S&&d(!1),className:"w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold flex items-center justify-center cursor-pointer",children:"×"})]}),m.jsxs("div",{className:"grid grid-cols-2 gap-1.5 px-4 pt-3 pb-2 bg-slate-950/60 border-b border-slate-800/80",children:[m.jsxs("button",{type:"button",onClick:()=>f("catalog"),className:`py-2 px-3 rounded-xl text-xs font-extrabold border transition cursor-pointer ${h==="catalog"?"bg-emerald-500/15 border-emerald-400 text-emerald-300":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:["📚 ",n.tabCatalog||"Catálogo"," (",En.length+E.length,") /"," ",n.tabUploadShort||"Cargar de PC"]}),m.jsx("button",{type:"button",onClick:()=>{if(!P){const $=(N==null?void 0:N.label)||(gi(i.name)?"":i.name.trim())||x.trim();F($),V(N?`${N.label} (Personalizado)`:$)}f("creator3d")},className:`py-2 px-3 rounded-xl text-xs font-extrabold border transition cursor-pointer ${h==="creator3d"?"bg-emerald-500/15 border-emerald-400 text-emerald-300":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:n.gifCreatorDualTab||"✨ Editor de GIF (IA / 3D)"})]}),m.jsx("div",{className:"p-4 space-y-4 overflow-y-auto flex-1",children:h==="creator3d"?m.jsx(Ed,{initialExerciseName:P||(N==null?void 0:N.label)||(gi(i.name)?"":i.name.trim())||x.trim(),initialSaveAsName:L||(N?`${N.label} (Personalizado)`:gi(i.name)?"":i.name.trim()),editingSourceLabel:C,t:n,onApplyGif:me}):m.jsxs(m.Fragment,{children:[m.jsxs("div",{children:[m.jsx("input",{ref:W,type:"file",accept:"image/gif,image/png,image/jpeg,image/webp",onChange:Ge,className:"hidden"}),m.jsx("button",{type:"button",disabled:S,onClick:()=>{var $;return($=W.current)==null?void 0:$.click()},className:"w-full py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-slate-950 font-extrabold text-sm transition flex items-center justify-center gap-2 cursor-pointer",children:S?m.jsx("span",{children:n.optimizingGifBtn||"⏳ Optimizando GIF / imagen (220×220)..."}):m.jsx("span",{children:"📂 Cargar GIF desde una carpeta de mi PC (se añade a tu catálogo)"})}),M&&m.jsxs("p",{className:"mt-2 text-xs text-rose-400 font-medium",children:["⚠️ ",M]})]}),m.jsx("input",{type:"text",value:x,onChange:$=>b($.target.value),placeholder:n.searchExercisePlaceholder||"Buscar ejercicio (ej. burpees, boxeo, plancha)...",className:"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"}),m.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[m.jsxs("button",{type:"button",onClick:()=>g("all"),className:`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${p==="all"?"bg-emerald-500 text-slate-950":"bg-slate-800/90 text-slate-300 hover:bg-slate-700 border border-slate-700/70"}`,children:[n.allDisciplinesLabel||"Todos"," (",En.length,")"]}),uc.map($=>{const de=En.filter(Le=>Le.discipline===$).length,we=p===$;return m.jsxs("button",{type:"button",onClick:()=>g($),className:`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${we?"bg-emerald-500 text-slate-950":"bg-slate-800/90 text-slate-300 hover:bg-slate-700 border border-slate-700/70"}`,children:[oa($,n)," (",de,")"]},$)})]}),ae.length>0&&m.jsxs("div",{className:"space-y-2",children:[m.jsxs("div",{className:"flex items-center justify-between",children:[m.jsxs("span",{className:"text-xs font-extrabold uppercase tracking-wider text-cyan-400",children:["⭐ Mi Catálogo Personal (",ae.length,")"]}),m.jsx("span",{className:"text-[11px] text-slate-400",children:"GIFs creados o editados por ti"})]}),m.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-3",children:ae.map($=>m.jsxs("div",{className:"rounded-xl p-2.5 border border-cyan-500/40 bg-slate-950/90 flex flex-col items-center gap-2 relative",children:[m.jsx("button",{type:"button",onClick:()=>{I(hc($.id))},title:"Eliminar de Mi Catálogo",className:"absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white text-xs font-bold flex items-center justify-center cursor-pointer",children:"×"}),m.jsxs("button",{type:"button",onClick:()=>oe($),className:"flex flex-col items-center gap-1.5 w-full cursor-pointer",children:[m.jsx("img",{src:$.mediaData,alt:$.label,className:"w-24 h-24 rounded-xl object-contain bg-[#101827] border border-slate-800"}),m.jsx("span",{className:"text-xs font-bold text-cyan-200 leading-tight line-clamp-2 text-center",children:$.label})]}),m.jsxs("div",{className:"grid grid-cols-2 gap-1 w-full",children:[m.jsx("button",{type:"button",onClick:()=>le($),className:"py-1 px-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 text-[10px] font-bold transition cursor-pointer",children:"✏️ Editar"}),m.jsx("button",{type:"button",onClick:()=>void $e($.mediaData,$.label),className:"py-1 px-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 text-[10px] font-bold transition cursor-pointer",title:n.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:n.saveGifShortBtn||"💾 Guardar"})]})]},$.id))})]}),m.jsxs("div",{children:[m.jsxs("div",{className:"flex items-center justify-between mb-2",children:[m.jsxs("span",{className:"text-xs font-extrabold uppercase tracking-wider text-slate-400",children:[n.integratedCatalog||"Catálogo integrado"," (",ie.length,")"]}),z&&m.jsx("button",{type:"button",onClick:Me,className:"text-xs font-bold text-rose-400 hover:text-rose-300 cursor-pointer",children:n.clearCurrent||"Quitar actual"})]}),ie.length===0?m.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 text-center space-y-2.5",children:[m.jsxs("p",{className:"text-xs text-slate-400",children:[n.noPresetFound||"No hay ningún preset llamado"," ",m.jsxs("span",{className:"text-slate-200 font-semibold",children:['"',x.trim(),'"']})," ",n.inPresetsWord||"en los"," ",En.length," ",n.presetsWord||"predefinidos."]}),m.jsxs("button",{type:"button",onClick:()=>{F(x.trim()),V(x.trim()),H(null),f("creator3d")},className:"px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black transition cursor-pointer",children:["🎨 ",n.createIn3dBtn||"Crear en el Creador 3D"," (",x.trim(),")"]})]}):m.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-3",children:ie.map($=>{const de=(N==null?void 0:N.key)===$.key;return m.jsxs("div",{className:`rounded-xl p-2.5 border text-center transition flex flex-col items-center justify-between gap-2 ${de?"border-emerald-400 bg-emerald-500/15":"border-slate-800 bg-slate-950/80 hover:border-slate-600"}`,children:[m.jsxs("button",{type:"button",onClick:()=>se($),className:"flex flex-col items-center gap-1.5 w-full cursor-pointer",children:[m.jsx("img",{src:$.url,alt:$.label,className:"w-24 h-24 rounded-xl object-contain bg-[#101827] border border-slate-800/80"}),m.jsx("span",{className:"text-xs font-bold text-slate-100 leading-tight line-clamp-2",children:$.label}),m.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-1",children:[m.jsx("span",{className:"text-[9px] font-semibold px-1.5 py-0.5 rounded bg-slate-800 text-emerald-300",children:la($.muscleGroup,n)}),m.jsx("span",{className:"text-[9px] font-medium px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800",children:ca($.equipment,n)})]})]}),m.jsxs("div",{className:"grid grid-cols-2 gap-1 w-full pt-1 border-t border-slate-800/80",children:[m.jsx("button",{type:"button",onClick:()=>Te($),className:"py-1 px-1.5 rounded-lg bg-slate-800 hover:bg-emerald-500/20 text-emerald-300 text-[10px] font-bold transition cursor-pointer",title:`Modificar "${$.label}" en 3D y guardarlo con otro nombre`,children:"✏️ Editar 3D"}),m.jsx("button",{type:"button",onClick:()=>void $e($.url,$.label),className:"py-1 px-1.5 rounded-lg bg-slate-800 hover:bg-cyan-500/20 text-cyan-300 text-[10px] font-bold transition cursor-pointer",title:n.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:n.saveGifShortBtn||"💾 Guardar"})]})]},$.key)})})]})]})})]})})]})},qx=({initialWorkout:i,activeRoutineIndex:e=0,onSelectRoutineIndex:t,t:n=si.es,onWorkoutChange:r,onSaveFile:a,onOpenFile:s,onPreviewRoutine:l,onShareWhatsApp:u})=>{const[o,c]=ce.useState(i),[d,h]=ce.useState(null),[f,x]=ce.useState(null),b=kd.useRef(null);ce.useEffect(()=>{c(z=>z===i?z:i),x(null)},[i]),ce.useEffect(()=>{r==null||r(o)},[o,r]);const p=e>=0&&e<o.routines.length?e:0,g=o.routines[p],S=g.category??o.category??"Fitness",w=g.sport??o.sport??"Fitness",M=ur(g),A=z=>{h(z),setTimeout(()=>h(null),3500)},R=()=>{var N,G;const z=G0(g);if(!z.isValid){const K=z.errors[0];if(K.field==="routine.name"){const ie=n.errRoutineNameEmpty||"⚠️ Debes ingresar un nombre para la rutina antes de guardar (ej: HIIT / Tabata).";x(ie),A(ie),(N=b.current)==null||N.focus(),(G=b.current)==null||G.scrollIntoView({behavior:"smooth",block:"center"})}else A(`⚠️ ${K.message}`);return!1}return x(null),!0},_=(z,N)=>{c(G=>{const K=[...G.routines];return K[p]={...K[p],[z]:N},{...G,...p===0?{[z]:N}:{},routines:K}})},E=(z,N)=>{z==="name"&&typeof N=="string"&&N.trim()&&x(null),c(G=>{const K=[...G.routines];let ie=N;if(typeof N!="string"){const ae=Number(N);z==="routineCycles"?ie=Math.min(99,Math.max(1,isNaN(ae)?1:Math.floor(ae))):ie=Math.min(86400,Math.max(0,isNaN(ae)?0:Math.floor(ae)))}return K[p]={...K[p],[z]:ie},{...G,routines:K}})},I=(z,N)=>{c(G=>{const K=[...G.routines],ie=[...K[p].exercises];return ie[z]=N,K[p]={...K[p],exercises:ie},{...G,routines:K}})},P=()=>{c(z=>{const N=[...z.routines],G=N[p].exercises,K=n.exerciseDefaultName||"Ejercicio",ie=new Set(G.map(oe=>oe.name.trim().toLowerCase()));let ae=G.length+1,j=`${K} ${ae}`;for(;ie.has(j.toLowerCase());)ae++,j=`${K} ${ae}`;const se={...cc,id:"ex-"+Date.now(),name:j};return N[p]={...N[p],exercises:[...G,se]},{...z,routines:N}})},F=z=>{c(N=>{const G=[...N.routines],ie={...G[p].exercises[z],id:"ex-"+Date.now()+"-"+Math.random().toString(36).slice(2,5)},ae=[...G[p].exercises];return ae.splice(z+1,0,ie),G[p]={...G[p],exercises:ae},{...N,routines:G}})},L=z=>{if(g.exercises.length<=1){alert(n.minOneExerciseAlert||"La rutina debe tener al menos un ejercicio.");return}c(N=>{const G=[...N.routines],K=G[p].exercises.filter((ie,ae)=>ae!==z);return G[p]={...G[p],exercises:K},{...N,routines:G}})},V=(z,N)=>{const G=N==="up"?z-1:z+1;G<0||G>=g.exercises.length||c(K=>{const ie=[...K.routines],ae=[...ie[p].exercises],j=ae[z];return ae[z]=ae[G],ae[G]=j,ie[p]={...ie[p],exercises:ae},{...K,routines:ie}})},C=async()=>{if(!R())return;if(u){await u(o);return}const z=g.name.toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"rutina",N=JSON.stringify(o,null,2),G=new File([N],`${z}.wkt`,{type:"application/octet-stream"}),K=fd(o,oc,!0),ie=`🔥 ¡${g.name}! • ⏱️ ${Mt(M.totalSeconds)} • 💪 ${g.exercises.length} ${n.exercisesWord||"ejercicios"}
📎 Toca la tarjeta o este enlace para abrir la rutina y descargar el archivo .wkt:
${K}`,ae=await md(o,n);if(ae){const j=new File([ae],`${z}_card.png`,{type:"image/png"});if(typeof navigator.canShare=="function"&&navigator.canShare({files:[j,G]}))try{await navigator.share({title:g.name,text:ie,files:[j,G]});return}catch(se){if((se==null?void 0:se.name)==="AbortError")return}}window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(ie)}`,"_blank")},H=()=>{if(!R())return;const z=pd(o);window.location.href=z,A(n.openingApp||"Abriendo aplicación en el móvil...")},W=()=>{R()&&(l==null||l())},B=async()=>{if(!R())return;if(a){await a(o)!==!1&&A(`💾 ${n.savedAs||"Guardado"}: ${g.name.trim()}.wkt`);return}const z=new Blob([JSON.stringify(o,null,2)],{type:"application/octet-stream"}),N=URL.createObjectURL(z),G=document.createElement("a");G.href=N,G.download=`${g.name.trim().toLowerCase().replace(/\s+/g,"_")}.wkt`,G.click(),URL.revokeObjectURL(N),A("Archivo .wkt descargado.")};return m.jsxs("div",{className:"max-w-4xl mx-auto px-4 py-8",children:[d&&m.jsx("div",{className:`fixed bottom-6 right-6 z-50 font-semibold px-4 py-3 rounded-xl shadow-lg border animate-bounce ${d.startsWith("⚠️")?"bg-rose-600 text-white border-rose-400":"bg-emerald-500 text-slate-950 border-emerald-400"}`,children:d}),m.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-800",children:[m.jsxs("div",{className:"flex items-center space-x-3",children:[m.jsx(ra,{className:"w-10 h-10 shrink-0 shadow-md rounded-xl"}),m.jsxs("div",{children:[m.jsx("h1",{className:"text-2xl font-black text-slate-100 tracking-tight",children:n.appTitle}),m.jsx("p",{className:"text-xs text-slate-400",children:n.subtitle})]})]}),m.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[l&&m.jsx("button",{type:"button",onClick:W,className:"flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/30 rounded-lg text-xs font-bold transition cursor-pointer",children:m.jsx("span",{children:n.previewModeBtn||"👁️ Vista Previa"})}),s&&m.jsxs("button",{type:"button",onClick:s,className:"flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold transition cursor-pointer",title:n.openWktBtn||"Abrir archivo .wkt",children:[m.jsx(ac,{size:16}),m.jsx("span",{children:n.openFileBtn||"Abrir Archivo"})]}),m.jsxs("button",{type:"button",onClick:B,className:"flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold transition cursor-pointer",title:n.saveAs||"Elegir dónde guardar el archivo .wkt",children:[m.jsx(sc,{size:16}),m.jsx("span",{children:n.saveLocalBtn||"Guardar Local"})]}),m.jsxs("button",{type:"button",onClick:C,className:"flex items-center space-x-1.5 px-3.5 py-1.5 bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 rounded-lg text-xs font-bold transition shadow-sm cursor-pointer",children:[m.jsx(aa,{className:"w-4 h-4 shrink-0"}),m.jsx("span",{children:n.shareWhatsApp})]}),m.jsxs("button",{type:"button",onClick:H,className:"flex items-center space-x-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition cursor-pointer",children:[m.jsx(zd,{size:16}),m.jsx("span",{children:n.openInApp})]})]})]}),o.routines.length>1&&m.jsxs("div",{className:"bg-slate-900/90 border border-slate-700/80 rounded-2xl p-3.5 mb-4",children:[m.jsx("div",{className:"flex items-center justify-between mb-2",children:m.jsxs("span",{className:"text-[11px] font-bold uppercase tracking-wider text-slate-400",children:["📚 ",n.routinesInFile||"Rutinas en archivo"," (",o.routines.length,")"]})}),m.jsx("div",{className:"flex flex-wrap gap-2",children:o.routines.map((z,N)=>{const G=N===p;return m.jsxs("button",{type:"button",onClick:()=>t==null?void 0:t(N),className:`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${G?"bg-emerald-500/20 border-emerald-500 text-emerald-300":"bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:[N+1,". ",z.name||`Rutina ${N+1}`]},N)})})]}),m.jsxs("div",{className:"bg-slate-800/60 border border-slate-700/70 rounded-2xl p-5 mb-4",children:[m.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 mb-4",children:[m.jsxs("div",{children:[m.jsxs("label",{className:"block text-xs font-semibold text-slate-300 mb-1",children:[n.routineName," ",m.jsx("span",{className:"text-rose-400",children:"*"})]}),m.jsx("input",{ref:b,type:"text",value:g.name,onChange:z=>E("name",z.target.value),placeholder:"Por ejemplo: HIIT / Tabata",className:`w-full bg-slate-900 border rounded-xl px-3 py-2 text-slate-100 font-semibold placeholder-slate-500 focus:outline-none transition ${f?"border-rose-500 ring-2 ring-rose-500/30 focus:border-rose-400":"border-slate-700 focus:border-emerald-500"}`}),f&&m.jsx("p",{className:"mt-1.5 text-xs font-bold text-rose-400",children:f})]}),m.jsxs("div",{children:[m.jsx("label",{className:"block text-xs font-semibold text-slate-300 mb-1",children:n.author}),m.jsx("input",{type:"text",value:g.author,onChange:z=>E("author",z.target.value),placeholder:"",className:"w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"})]})]}),m.jsxs("div",{className:`grid grid-cols-2 ${g.routineCycles>1?"sm:grid-cols-5":"sm:grid-cols-4"} gap-3`,children:[m.jsxs("div",{children:[m.jsx("label",{className:"block text-[11px] font-medium text-slate-400 mb-1",children:n.category}),m.jsx("input",{type:"text",value:S,onChange:z=>_("category",z.target.value),placeholder:"Fitness...",className:"w-full bg-slate-900/90 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm text-slate-200"})]}),m.jsxs("div",{children:[m.jsx("label",{className:"block text-[11px] font-medium text-slate-400 mb-1",children:n.sport}),m.jsx("input",{type:"text",value:w,onChange:z=>_("sport",z.target.value),placeholder:"HIIT...",className:"w-full bg-slate-900/90 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm text-slate-200"})]}),m.jsxs("div",{children:[m.jsx("label",{className:"block text-[11px] font-bold text-cyan-400 mb-1",children:n.cycles}),m.jsx("input",{type:"number",min:1,max:99,value:g.routineCycles,onChange:z=>E("routineCycles",z.target.value===""?1:parseInt(z.target.value,10)),className:"w-full bg-slate-900/90 border border-cyan-500/30 rounded-lg px-2.5 py-1.5 text-sm text-cyan-300 font-mono font-bold"})]}),g.routineCycles>1&&m.jsxs("div",{children:[m.jsx("label",{className:"block text-[11px] font-bold text-rose-400 mb-1",children:n.restBetweenCycles||"Pausa entre Ciclos (seg)"}),m.jsx("input",{type:"number",min:0,max:86400,value:g.restBetweenRoutinesSeconds??0,onChange:z=>E("restBetweenRoutinesSeconds",z.target.value===""?0:parseInt(z.target.value,10)),className:"w-full bg-[#7A0D1E]/35 border border-rose-500/40 rounded-lg px-2.5 py-1.5 text-sm text-rose-300 font-mono font-bold"})]}),m.jsxs("div",{children:[m.jsx("label",{className:"block text-[11px] font-bold text-amber-400 mb-1",children:n.prepareShort||"Preparación (seg)"}),m.jsx("input",{type:"number",min:0,max:86400,value:g.prepareDurationSeconds,onChange:z=>E("prepareDurationSeconds",z.target.value===""?0:parseInt(z.target.value,10)),className:"w-full bg-[#5E3A00]/35 border border-amber-500/40 rounded-lg px-2.5 py-1.5 text-sm text-amber-300 font-mono font-bold"})]})]})]}),m.jsx(H0,{metrics:M,t:n}),m.jsxs("div",{className:"my-6",children:[m.jsxs("div",{className:"flex items-center justify-between mb-3",children:[m.jsxs("h2",{className:"text-lg font-bold text-slate-200",children:[n.exercisesHeading||"Ejercicios"," (",g.exercises.length,")"]}),m.jsxs("button",{type:"button",onClick:P,className:"flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg text-xs transition cursor-pointer",children:[m.jsx($o,{size:16}),m.jsx("span",{children:n.addExercise})]})]}),m.jsx("div",{className:"space-y-3",children:g.exercises.map((z,N)=>m.jsx(jx,{exercise:z,index:N,total:g.exercises.length,t:n,onChange:G=>I(N,G),onDuplicate:()=>F(N),onDelete:()=>L(N),onMoveUp:()=>V(N,"up"),onMoveDown:()=>V(N,"down")},z.id||N))}),m.jsxs("button",{type:"button",onClick:P,className:"mt-4 w-full py-3 border-2 border-dashed border-slate-700 hover:border-emerald-500/60 rounded-xl flex items-center justify-center space-x-2 text-slate-400 hover:text-emerald-400 transition cursor-pointer",children:[m.jsx($o,{size:18}),m.jsx("span",{className:"text-sm font-semibold",children:n.addAnotherExercise})]})]})]})},Xx=({workout:i,t:e,activeRoutineIndex:t=0,onSelectRoutineIndex:n,onOpenInApp:r,onEditInWeb:a,onDownloadWkt:s,onShareWhatsApp:l,onGoHome:u})=>{const o=t>=0&&t<i.routines.length?t:0,c=i.routines[o],d=c.category||i.category,h=c.sport||i.sport,f=ur(c),x=f.totalSeconds>0?Math.round(f.tutSeconds/f.totalSeconds*100):50,b=Math.max(0,100-x);return m.jsxs("div",{className:"max-w-2xl mx-auto px-4 py-6",children:[u&&m.jsx("div",{className:"mb-3 flex justify-between items-center",children:m.jsx("button",{type:"button",onClick:u,className:"px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer",children:m.jsx("span",{children:e.homeBtn||"🏠 Inicio"})})}),i.routines.length>1&&m.jsxs("div",{className:"mb-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-3",children:[m.jsxs("span",{className:"block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2",children:["📚 ",e.routinesInFile||"Rutinas en archivo"," (",i.routines.length,")"]}),m.jsx("div",{className:"flex flex-wrap gap-2",children:i.routines.map((p,g)=>{const S=g===o;return m.jsxs("button",{type:"button",onClick:()=>n==null?void 0:n(g),className:`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${S?"bg-emerald-500/20 border-emerald-500 text-emerald-300":"bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:[g+1,". ",p.name||`Rutina ${g+1}`]},g)})})]}),m.jsxs("div",{className:"bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border border-emerald-500/30 rounded-3xl p-6 shadow-2xl relative overflow-hidden",children:[m.jsx("div",{className:"absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"}),m.jsxs("div",{className:"flex flex-wrap items-center gap-2 mb-3",children:[m.jsx("span",{className:"px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",children:e.previewBadge||"✨ Rutina Compartida"}),d&&m.jsxs("span",{className:"px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700",children:["🏷️ ",d]}),h&&m.jsxs("span",{className:"px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-800 text-cyan-300 border border-slate-700",children:["🏅 ",h]}),c.routineCycles>1&&m.jsxs("span",{className:"px-2.5 py-1 rounded-full text-xs font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30",children:["🔄 ",c.routineCycles,"x ",e.cycles||e.cyclesLabel]}),c.routineCycles>1&&(c.restBetweenRoutinesSeconds??0)>0&&m.jsxs("span",{className:"px-2.5 py-1 rounded-full text-xs font-bold bg-rose-500/15 text-rose-300 border border-rose-500/30",children:["💨 ",e.restBetweenCyclesBadge||"Pausa entre ciclos",": ",Mt(c.restBetweenRoutinesSeconds??0)]})]}),m.jsx("h1",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight",children:c.name}),c.author&&m.jsxs("p",{className:"text-xs sm:text-sm text-slate-400 mt-1.5 flex items-center gap-1.5",children:[m.jsxs("span",{children:["👤 ",e.sharedBy||"Compartida por",":"]}),m.jsx("strong",{className:"text-slate-200",children:c.author})]}),m.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-6",children:[m.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5 text-center",children:[m.jsx("span",{className:"block text-[10px] font-bold text-slate-400 uppercase tracking-wider",children:e.totalTime}),m.jsx("span",{className:"text-xl sm:text-2xl font-black text-white font-mono mt-1 block",children:Mt(f.totalSeconds)})]}),m.jsxs("div",{className:"bg-[#0F4D2A]/40 border border-emerald-500/40 rounded-2xl p-3.5 text-center",children:[m.jsx("span",{className:"block text-[10px] font-bold text-emerald-300 uppercase tracking-wider",children:e.tut}),m.jsx("span",{className:"text-xl sm:text-2xl font-black text-emerald-400 font-mono mt-1 block",children:Mt(f.tutSeconds)})]}),m.jsxs("div",{className:"bg-[#7A0D1E]/40 border border-rose-500/40 rounded-2xl p-3.5 text-center",children:[m.jsx("span",{className:"block text-[10px] font-bold text-rose-300 uppercase tracking-wider",children:e.rest}),m.jsx("span",{className:"text-xl sm:text-2xl font-black text-rose-400 font-mono mt-1 block",children:Mt(f.restSeconds)})]}),m.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5 text-center",children:[m.jsx("span",{className:"block text-[10px] font-bold text-slate-400 uppercase tracking-wider",children:e.totalRounds}),m.jsxs("span",{className:"text-xl sm:text-2xl font-black text-cyan-400 font-mono mt-1 block",children:[f.totalRounds," ",m.jsxs("span",{className:"text-xs font-normal text-slate-500",children:["(",f.exerciseCount,")"]})]})]})]}),m.jsxs("div",{className:"mb-6",children:[m.jsxs("div",{className:"flex justify-between text-[11px] font-semibold text-slate-400 mb-1.5",children:[m.jsx("span",{children:e.workVsRestRatio||"Distribución Trabajo vs Descanso"}),m.jsxs("span",{children:[m.jsxs("strong",{className:"text-emerald-400",children:[x,"%"]})," /"," ",m.jsxs("strong",{className:"text-rose-400",children:[b,"%"]})]})]}),m.jsxs("div",{className:"w-full h-2.5 bg-slate-950 rounded-full overflow-hidden flex border border-slate-800",children:[m.jsx("div",{style:{width:`${x}%`},className:"bg-emerald-500 h-full transition-all"}),m.jsx("div",{style:{width:`${b}%`},className:"bg-rose-500 h-full transition-all"})]})]}),m.jsxs("div",{className:"space-y-2.5 mb-6",children:[m.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2.5",children:[m.jsx("button",{type:"button",onClick:r,className:"w-full py-3.5 px-5 bg-emerald-500 hover:bg-emerald-400 active:scale-[0.99] text-slate-950 font-black rounded-2xl text-base shadow-lg shadow-emerald-500/20 transition flex items-center justify-center gap-2 cursor-pointer",children:m.jsx("span",{children:e.openInApp})}),m.jsxs("a",{href:`./${sa}`,download:sa,className:"w-full py-3.5 px-5 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.99] text-white font-black rounded-2xl text-sm sm:text-base shadow-lg shadow-indigo-500/20 transition flex items-center justify-center gap-2 cursor-pointer text-center",children:[m.jsx(ra,{className:"w-6 h-6 shrink-0"}),m.jsx("span",{children:e.downloadApkBtn||"Descargar App Android (.apk)"})]})]}),m.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-2",children:[m.jsx("button",{type:"button",onClick:a,className:"py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold rounded-xl text-xs border border-slate-700 transition cursor-pointer",children:e.editRoutineBtn||"✏️ Editar en Web"}),m.jsx("button",{type:"button",onClick:s,className:"py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold rounded-xl text-xs border border-slate-700 transition cursor-pointer",children:e.downloadWktBtn||"📥 Descargar (.wkt)"}),m.jsxs("button",{type:"button",onClick:l,className:"py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-emerald-300 font-bold rounded-xl text-xs border border-slate-700 transition cursor-pointer flex items-center justify-center gap-1.5",children:[m.jsx(aa,{className:"w-4 h-4 text-[#25D366] shrink-0"}),m.jsx("span",{children:e.shareWhatsApp})]})]})]}),m.jsxs("div",{children:[m.jsxs("div",{className:"flex items-center justify-between mb-3",children:[m.jsxs("h2",{className:"text-sm font-extrabold text-slate-300 uppercase tracking-wider",children:[e.exercisesList," (",c.exercises.length,")"]}),c.prepareDurationSeconds>0&&m.jsxs("span",{className:"text-xs font-mono text-amber-300 bg-[#5E3A00]/50 border border-amber-500/40 px-2.5 py-0.5 rounded-lg font-bold",children:["⏱️ ",e.prepareBadge||"Preparación",": ",Mt(c.prepareDurationSeconds)]})]}),m.jsx("div",{className:"space-y-2.5",children:c.exercises.map((p,g)=>{const S=Ca(p),w=ho(p);return m.jsxs("div",{className:"bg-slate-950/80 border border-slate-800/90 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",children:[m.jsxs("div",{className:"flex items-center gap-3",children:[m.jsx("span",{className:"w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-black text-xs flex items-center justify-center shrink-0",children:g+1}),w&&m.jsx("img",{src:w,alt:p.name,className:"w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-contain border border-slate-700 bg-[#101827] shrink-0"}),m.jsxs("div",{children:[m.jsx("h3",{className:"font-bold text-slate-100 text-sm sm:text-base",children:p.name}),m.jsxs("div",{className:"flex flex-wrap items-center gap-2 mt-1 text-[11px] font-mono",children:[m.jsxs("span",{className:"px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-cyan-300 font-semibold",children:["🔄 ",p.roundCount," ",e.rounds]}),m.jsxs("span",{className:"px-2 py-0.5 rounded bg-[#0F4D2A]/60 border border-emerald-500/40 text-emerald-300 font-bold",children:["⚡ ",Mt(p.workDurationSeconds)]}),p.restBetweenRoundsSeconds>0&&m.jsxs("span",{className:"px-2 py-0.5 rounded bg-[#7A0D1E]/60 border border-rose-500/40 text-rose-300 font-bold",children:["💨 ",Mt(p.restBetweenRoundsSeconds)]}),p.restAfterExerciseSeconds>0&&m.jsxs("span",{className:"px-2 py-0.5 rounded bg-[#5E3A00]/60 border border-amber-500/40 text-amber-300 font-bold",children:["🛑 ",Mt(p.restAfterExerciseSeconds)]})]})]})]}),m.jsxs("div",{className:"text-right sm:border-l sm:border-slate-800 sm:pl-4 flex sm:flex-col justify-between items-center sm:items-end",children:[m.jsx("span",{className:"text-[10px] uppercase text-slate-500 font-semibold",children:e.subtotal}),m.jsx("span",{className:"text-sm font-mono font-bold text-slate-200",children:Mt(S.totalSeconds)})]})]},p.id||g)})})]})]})]})},rc={es:{langCode:"es",title:"Manual de Instrucciones",subtitle:`Guía completa paso a paso de ${pt} (Web) y App Android`,printBtn:"Imprimir / PDF",printBtnShort:"PDF",printTitle:"Imprimir o guardar el manual completo como PDF",webTab:"Manual App Web",androidTab:"Manual App Android",sectionsWord:"secciones",searchPlaceholder:"🔍 Buscar en el manual (ej. GIF 3D, guardar en PC, WhatsApp, voz, tiempos)...",noResults:i=>`No se encontraron secciones para "${i}".`,tipLabel:"Consejo:",footerText:`${pt} & App Android • Compatible con archivos`,footerCompat:"y GIFs 3D",understoodBtn:"Entendido",printWebHeading:`Parte 1 · Manual de la Aplicación Web (${pt})`,printAndroidHeading:"Parte 2 · Manual de la Aplicación Android",printFooterNote:`${pt} — ${on}`,webSections:[{id:"web-inicio",badge:"Paso 1",icon:"🚀",title:"Pantalla de Inicio y Primeros Pasos",summary:"Crea una rutina desde cero, abre un archivo .wkt de tu PC, explora ejemplos o descarga la App Android.",steps:["Pulsa «+ Nueva Rutina» para abrir el editor con una plantilla en blanco lista para configurar.","Pulsa «Abrir archivo .wkt» para cargar una rutina que hayas guardado previamente en cualquier carpeta de tu computadora o recibido por WhatsApp.","Pulsa «Descargar App Android (.apk)» si deseas instalar la aplicación nativa en tu teléfono o tablet Android.","En la parte inferior de la portada puedes pulsar sobre cualquiera de las rutinas de ejemplo (Tabata Clásico, Rondas de Boxeo o HIIT Full Body) para ver su vista previa o editarlas."],tip:"En la esquina superior derecha siempre tienes el selector de Idioma con las banderas de cada país y el botón «📖 Manual»."},{id:"web-rutina",badge:"Paso 2",icon:"📋",title:"Configurar Datos de la Rutina y Validación de Nombre",summary:"Define el nombre obligatorio, autor, categoría, deporte, ciclos globales y tiempo de preparación.",steps:["Nombre de la Rutina (* Obligatorio): Al crear una nueva rutina el campo comienza en blanco con la sugerencia «Por ejemplo: HIIT / Tabata».","Validación antes de guardar: Si intentas guardar, previsualizar o compartir sin haber escrito el nombre de la rutina, el campo se resaltará en rojo y hará foco automáticamente para recordarte completarlo.","Autor / Entrenador, Categoría y Deporte: Te permiten clasificar tus entrenamientos (ej. Fitness, HIIT, Boxeo, Fuerza) para filtrarlos luego en la App Android.","Ciclos Globales y Pausa entre Ciclos: Define cuántas veces completas se repetirá todo el circuito de ejercicios y, si eliges más de 1 ciclo, configura el descanso entre un ciclo y el siguiente.","Preparación (seg): Cuenta regresiva inicial en color ámbar antes de comenzar el primer ejercicio (por defecto 5 segundos, o 0 si deseas empezar sin espera).","Archivos con múltiples rutinas: Si abres un archivo .wkt exportado desde Android con varias rutinas, aparecerá un selector superior para alternar entre ellas conservándolas todas al guardar.","Barra de Métricas: Muestra en vivo el Tiempo Total, el Trabajo neto (TUT), el Descanso acumulado y las Rondas Totales."]},{id:"web-ejercicios",badge:"Paso 3",icon:"💪",title:"Lista de Ejercicios, Rondas y Tiempos",summary:"Configura cada ejercicio con su miniatura GIF grande, rondas, trabajo y pausas.",steps:["Cada tarjeta muestra a la izquierda una miniatura GIF grande (96×96 / 112×112 px) donde puedes apreciar claramente la animación 3D del ejercicio.","Rondas: Cantidad de series que harás de ese ejercicio antes de pasar al siguiente.","Trabajo (seg): Duración activa de cada serie (en verde).","Pausa Rondas (seg): Descanso entre una serie y la siguiente del mismo ejercicio (en rojo).","Pausa Final (seg): Descanso al terminar todas las rondas de este ejercicio antes de pasar al siguiente ejercicio (en ámbar).","Usa los botones de arriba a la derecha de cada tarjeta para mover el ejercicio arriba (↑) o abajo (↓), duplicarlo (📋) o eliminarlo (🗑️). Puedes repetir ejercicios con el mismo nombre."]},{id:"web-catalogo-3d",badge:"Paso 4",icon:"🎨",title:"Catálogo de 40 GIFs, Editor GIF 3D y Guardar con Otro Nombre",summary:"Elige entre 40 animaciones 3D, modifica cualquier GIF del catálogo guardándolo con otro nombre o crea cualquier ejercicio desde cero.",steps:["Elegir del Catálogo (40 ejercicios): Haz clic en la miniatura del ejercicio o en «📚 Catálogo GIFs». Busca por nombre o categoría y haz clic en cualquier tarjeta para asignarla.","Editar un GIF del Catálogo y guardarlo con otro nombre: Pulsa «✏️ Editar GIF 3D / Renombrar» en el ejercicio (o «✏️ Editar 3D» debajo de cualquier tarjeta del catálogo). Se abrirá el Editor 3D con la animación cargada.","En el campo «🏷️ Guardar GIF / Ejercicio con el nombre:» escribe el nuevo nombre que quieras darle (ej. «Sentadilla con Salto» o «Flexiones Diamante»).","Personaliza la Postura base (De pie, Boca arriba, Boca abajo, Plancha, 4 apoyos, Sentado), el Equipo (Mancuernas, Barra, Kettlebell, Cajón, Guantes, Colchoneta), el Ángulo de Cámara, la Velocidad y los ángulos del Torso, Brazos y Piernas en Pose A (Inicio) y Pose B (Fin).","Crear cualquier ejercicio nuevo por texto: Escribe cualquier ejercicio en «✨ Movimiento base / Descripción» (ej. «Bicho muerto alternado», «Puente a una pierna») y pulsa «Generar pose».","Al pulsar «🎨 Guardar como ... y aplicar», el GIF se aplica al ejercicio con su nuevo nombre y queda guardado en «⭐ Mi Catálogo Personal» dentro de la pestaña Catálogo."],tip:"Activa las casillas «Mover ambos brazos iguales (simétrico)» o «Mover ambas piernas iguales» para editar ejercicios bilaterales en la mitad de tiempo."},{id:"web-guardar-gif-pc",badge:"Paso 5",icon:"💾",title:"Guardar GIFs en tu PC para Armar tu Propio Catálogo",summary:"Elige en qué carpeta de tu computadora guardar cada archivo .gif y vuelve a cargarlos cuando quieras.",steps:["En cualquier ejercicio que tenga un GIF asignado, pulsa el botón «💾 Guardar GIF en PC...» (también disponible como «💾 En PC» en cada tarjeta del catálogo o «💾 Guardar .gif en PC (elegir carpeta)...» dentro del Editor 3D).","Se abrirá la ventana nativa de tu sistema operativo («Guardar como...») para que elijas libremente la carpeta de tu PC y el nombre del archivo .gif.","Así puedes organizar en tu disco duro tus propias carpetas de GIFs por grupo muscular o tipo de entrenamiento.","Para usar un GIF guardado en tu PC en cualquier rutina, abre el selector de GIF y pulsa el botón verde «📂 Cargar GIF desde una carpeta de mi PC»."]},{id:"web-guardar-whatsapp",badge:"Paso 6",icon:"📲",title:"Guardar Rutina (.wkt), Vista Previa y Compartir por WhatsApp",summary:"Guarda tus archivos .wkt en la carpeta que elijas y compártelos por WhatsApp con tarjeta visual e iconos.",steps:["Guardar Local (.wkt): Pulsa «Guardar Local» en la barra superior del editor (o «Descargar (.wkt)» en la Vista Previa). Se abrirá el cuadro «Guardar como...» para elegir la carpeta donde guardar el archivo .wkt.","Vista Previa (👁️): Muestra la tarjeta resumen con el gráfico de porcentaje Trabajo vs. Descanso y la lista completa de ejercicios con sus miniaturas GIF grandes.","Compartir por WhatsApp desde PC: Al pulsar el botón verde «Compartir WhatsApp», se genera automáticamente la Tarjeta Visual (.png) con las miniaturas 3D y se copia a tu portapapeles.","En la ventana de WhatsApp puedes: 1) Pegar la tarjeta visual en el chat con Ctrl + V (o guardarla como .png), 2) Guardar el archivo .wkt para adjuntarlo al chat, y 3) Pulsar «Abrir WhatsApp con el mensaje» para enviar el resumen con todos sus iconos y enlace interactivo."]}],androidSections:[{id:"and-lista",badge:"App Android · 1",icon:"📱",title:"Pantalla Principal de Rutinas y Filtros",summary:"Organiza, busca, marca favoritas e inicia tus rutinas con un solo toque.",steps:["Usa la barra de búsqueda superior para encontrar cualquier rutina por nombre, categoría, deporte o autor.","Toca los filtros horizontales (Todas, Favoritas ⭐, HIIT, Tabata, Boxeo, Fuerza) para ver solo las rutinas de esa categoría.","En cada tarjeta de rutina puedes tocar «▶ Comenzar» para iniciar el cronómetro, «⭐» para fijarla en favoritas, «✏️» para editarla, «📋» para duplicarla, «📤» para compartirla o «🗑️» para eliminarla.","Toca la insignia de racha («🔥 Xd») arriba a la derecha para ver tus estadísticas e historial de entrenamientos completados."]},{id:"and-menu",badge:"App Android · 2",icon:"⚙️",title:"Menú General (⋮ Esquina Superior Derecha)",summary:"Accede a Estadísticas, Importar/Exportar .wkt, Estudio Web, Apariencia, Idioma/Voz y este Manual.",steps:["🔥 Estadísticas y Racha: Revisa tus días consecutivos de entrenamiento y el historial de sesiones finalizadas.","📥 Importar rutina (.wkt): Carga en la App cualquier archivo .wkt creado en la Web o recibido por WhatsApp.","📤 Exportar rutina (.wkt): Permite seleccionar una o varias rutinas a la vez para exportarlas o hacer copia de seguridad.",`🌐 Abrir Estudio Web: Abre ${on} directamente en el navegador.`,"🎨 Apariencia y Colores: Elige entre los temas Clásico, Cyberpunk, Fuego y Hielo o Alto Contraste, personaliza el color de cada fase y elige entre Modo Acentos (AMOLED) o Pantalla Completa Inmersiva.","🗣️ Idioma y Asistente de Voz: Cambia entre los 7 idiomas con sus banderas y pulsa «🔊 Probar» para escuchar la voz del entrenador.","📖 Manual de Instrucciones: Abre esta guía completa paso a paso dentro de la aplicación Android en tu idioma seleccionado."]},{id:"and-editor",badge:"App Android · 3",icon:"✏️",title:"Editor de Rutinas en el Celular y Rueda de Tiempo",summary:"Ajusta tiempos con el tambor circular, atajos rápidos y catálogo de GIFs 3D.",steps:["Toca el botón flotante «+» en la pantalla principal para crear una nueva rutina o el icono «✏️» en una existente.","Selector Circular de Tiempo (TimeWheelPicker): Desliza horas, minutos y segundos, o toca los chips rápidos inferiores (0s, 10s, 15s, 30s, 45s, 1m) para configurar en un instante.","Botón «Sin descanso»: Tócalo (o desliza horizontalmente la tarjeta de descanso) para dejar la pausa en 00:00.","Miniatura GIF del Ejercicio: Toca el recuadro de imagen a la izquierda del nombre del ejercicio para elegir cualquiera de los 40 GIFs 3D del catálogo o subir un GIF/imagen de la galería de tu teléfono."]},{id:"and-timer",badge:"App Android · 4",icon:"⏱️",title:"Temporizador Activo, Voz, Música y Segundo Plano",summary:"Entrena con alertas por voz, código de colores por fase, control de música y servicio continuo.",steps:["Código de colores automático (tema Clásico): Ámbar en Preparación, Verde en Trabajo activo («¡A ENTRENAR!») y Rojo en Descanso (personalizables en Apariencia).","Animación inteligente: Durante Trabajo activo el GIF 3D se anima dentro del anillo; durante Preparación, Descansos o Pausa queda congelado en la Posición A (postura inicial) para que te prepares con claridad.","Controles en vivo: Pausa/Reanuda (⏯), Salta al siguiente intervalo (⏭), Reinicia (🔄) o activa/silencia los pitidos (🔊) y el asistente de voz (🗣️) sin detener la rutina.","Control Multimedia y TV Cast: Controla tu música (anterior, play/pausa, siguiente y volumen deslizando verticalmente) o envía la pantalla a tu Smart TV con audio continuo sin cortes.","Funcionamiento con pantalla bloqueada: Gracias al Servicio en Segundo Plano, el temporizador y las indicaciones por voz nunca se detienen aunque apagues la pantalla o cambies de aplicación."]},{id:"and-compartir",badge:"App Android · 5",icon:"🔄",title:"Compartir e Importar entre Web, WhatsApp y Celular",summary:"Envía rutinas completas con tarjeta visual + archivo .wkt adjunto.",steps:["Desde la App Android a WhatsApp: Toca el icono de compartir en cualquier rutina y elige «Compartir tarjeta y .wkt (WhatsApp)». Se enviará en un solo paso la tarjeta visual PNG con las miniaturas 3D + el archivo .wkt + el texto resumen con iconos.","Recibir un archivo .wkt en el celular: Simplemente toca el archivo .wkt en WhatsApp o en tu carpeta de Descargas (o usa «⋮ → Importar rutina (.wkt)») y se importará con todos sus tiempos y animaciones GIF."]}]},en:{langCode:"en",title:"User Manual",subtitle:`Complete step-by-step guide for ${pt} (Web) and Android App`,printBtn:"Print / PDF",printBtnShort:"PDF",printTitle:"Print or save the complete manual as PDF",webTab:"Web App Manual",androidTab:"Android App Manual",sectionsWord:"sections",searchPlaceholder:"🔍 Search manual (e.g. 3D GIF, save to PC, WhatsApp, voice, timers)...",noResults:i=>`No sections found for "${i}".`,tipLabel:"Tip:",footerText:`${pt} & Android App • Compatible with`,footerCompat:"files and 3D GIFs",understoodBtn:"Got it",printWebHeading:`Part 1 · Web Application Manual (${pt})`,printAndroidHeading:"Part 2 · Android Application Manual",printFooterNote:`${pt} — ${on}`,webSections:[{id:"web-inicio",badge:"Step 1",icon:"🚀",title:"Home Screen and Getting Started",summary:"Create a routine from scratch, open a .wkt file from your PC, explore examples, or download the Android App.",steps:["Click «+ New Routine» to open the editor with a blank template ready to configure.","Click «Open .wkt file» to load a routine previously saved anywhere on your computer or received via WhatsApp.","Click «Download Android App (.apk)» if you want to install the native app on your Android phone or tablet.","At the bottom of the home screen, click any sample routine (Classic Tabata, Boxing Rounds, or Full Body HIIT) to preview or edit it."],tip:"In the top-right corner you always have the Language selector with country flags and the «📖 Manual» button."},{id:"web-rutina",badge:"Step 2",icon:"📋",title:"Routine Settings and Name Validation",summary:"Configure the required name, author, category, sport, global cycles, and preparation countdown.",steps:["Routine Name (* Required): When creating a new routine, the field starts blank with the hint «e.g. HIIT / Tabata».","Validation before saving: If you try to save, preview, or share without a routine name, the field highlights in red and focuses automatically.","Author / Coach, Category, and Sport: Classify your workouts (e.g. Fitness, HIIT, Boxing, Strength) so you can filter them later in the Android App.","Global Cycles & Rest Between Cycles: Define how many times the entire circuit repeats and, when using more than 1 cycle, set the rest interval between cycles.","Preparation (sec): Initial amber countdown before starting the first exercise (5 seconds by default, or 0 to start immediately).","Multi-routine files: When opening a .wkt file exported from Android containing multiple routines, a top selector lets you switch between them while preserving all routines on save.","Live Metrics Bar: Displays Total Time, net Work Time (TUT), cumulative Rest, and Total Rounds in real time."]},{id:"web-ejercicios",badge:"Step 3",icon:"💪",title:"Exercise List, Rounds, and Intervals",summary:"Configure each exercise with its large GIF thumbnail, rounds, work duration, and rest periods.",steps:["Each card shows a large GIF thumbnail (96×96 / 112×112 px) on the left so you can clearly see the 3D exercise animation.","Rounds: Number of sets to perform for that exercise before moving to the next one.","Work (sec): Active work duration for each set (green).","Round Rest (sec): Rest between consecutive sets of the same exercise (red).","Final Rest (sec): Rest after completing all rounds of this exercise before starting the next exercise (amber).","Use the top-right buttons on each card to move up (↑), move down (↓), duplicate (📋), or delete (🗑️). Repeating exercise names is supported."]},{id:"web-catalogo-3d",badge:"Step 4",icon:"🎨",title:"40-GIF Catalog, 3D GIF Editor, and Save As New Name",summary:"Pick from 40 3D animations, customize any catalog GIF under a new name, or generate any exercise from scratch.",steps:["Pick from Catalog (40 exercises): Click the exercise thumbnail or «📚 GIF Catalog». Search by name or category and click any card to assign it.","Edit a Catalog GIF and save with a new name: Click «✏️ Edit 3D GIF / Rename» on the exercise (or «✏️ Edit 3D» under any catalog card) to open the 3D Editor preloaded with that animation.","In «🏷️ Save GIF / Exercise as:», enter the new name you want to assign (e.g. «Jump Squat» or «Diamond Push-ups»).","Customize Base Posture (Standing, Supine, Prone, Plank, Quadruped, Seated), Equipment (Dumbbells, Barbell, Kettlebell, Box, Gloves, Mat), Camera Angle, Speed, and Torso/Arms/Legs angles in Pose A (Start) and Pose B (End).","Generate any new exercise from text: Type any exercise in «✨ Base movement / Description» (e.g. «Alternating dead bug», «Single-leg glute bridge») and click «Generate pose».","Click «🎨 Save as ... and apply» to apply the GIF to the exercise and save it in «⭐ My Personal Catalog» inside the Catalog tab."],tip:"Enable «Move both arms identically (symmetric)» or «Move both legs identically» to edit bilateral movements in half the time."},{id:"web-guardar-gif-pc",badge:"Step 5",icon:"💾",title:"Save GIFs to Your PC to Build Your Own Catalog",summary:"Choose any folder on your computer to save each .gif file and reload them whenever you need.",steps:["On any exercise with an assigned GIF, click «💾 Save GIF to PC...» (also available as «💾 To PC» on catalog cards or inside the 3D Editor).","Your operating system's native «Save As...» dialog opens so you can freely choose the destination folder and .gif filename.","This lets you organize your own GIF folders on disk by muscle group or workout style.","To reuse a saved GIF from your PC in any routine, open the GIF selector and click the green «📂 Load GIF from a PC folder» button."]},{id:"web-guardar-whatsapp",badge:"Step 6",icon:"📲",title:"Save Routine (.wkt), Preview, and Share on WhatsApp",summary:"Save .wkt files to any folder and share them on WhatsApp with a visual card and icons.",steps:["Save Local (.wkt): Click «Save Local» in the editor top bar (or «Download (.wkt)» in Preview). The native «Save As...» dialog lets you pick the exact folder.","Preview (👁️): Shows the summary card with the Work vs. Rest ratio chart and the full exercise list with large GIF thumbnails.","Share via WhatsApp from PC: Clicking the green «Share WhatsApp» button automatically generates the Visual Card (.png) with 3D thumbnails and copies it to your clipboard.","In the WhatsApp modal you can: 1) Paste the visual card in chat with Ctrl + V (or save it as .png), 2) Save the .wkt file to attach to the chat, and 3) Click «Open WhatsApp with message» to send the summary with all icons and interactive link."]}],androidSections:[{id:"and-lista",badge:"Android App · 1",icon:"📱",title:"Main Routines Screen and Filters",summary:"Organize, search, favorite, and start your routines with a single tap.",steps:["Use the top search bar to find any routine by name, category, sport, or author.","Tap the horizontal filters (All, Favorites ⭐, HIIT, Tabata, Boxing, Strength) to narrow your routine list.","On each routine card, tap «▶ Start» to launch the timer, «⭐» to favorite, «✏️» to edit, «📋» to duplicate, «📤» to share, or «🗑️» to delete.","Tap the streak badge («🔥 Xd») in the top-right corner to view your workout stats and completed history."]},{id:"and-menu",badge:"Android App · 2",icon:"⚙️",title:"General Menu (⋮ Top-Right Corner)",summary:"Access Statistics, Import/Export .wkt, Web Studio, Appearance, Language/Voice, and this Manual.",steps:["🔥 Stats & Streak: Review your consecutive training days and history of completed sessions.","📥 Import routine (.wkt): Load any .wkt file created in the Web Studio or received on WhatsApp.","📤 Export routine (.wkt): Select one or multiple routines at once to export or back up.",`🌐 Open Web Studio: Launches ${on} directly in your browser.`,"🎨 Appearance & Colors: Pick from Classic, Cyberpunk, Fire & Ice, or High Contrast themes, customize each phase color, and switch between Accent (AMOLED) or Full-Screen Immersive mode.","🗣️ Language & Voice Coach: Switch between all 7 languages with country flags and tap «🔊 Test» to preview the coach's voice.","📖 User Manual: Opens this complete step-by-step guide inside the Android app in your selected language."]},{id:"and-editor",badge:"Android App · 3",icon:"✏️",title:"Mobile Routine Editor and Time Wheel",summary:"Adjust intervals with the circular wheel picker, quick chips, and 3D GIF catalog.",steps:["Tap the floating «+» button on the main screen to create a new routine or «✏️» on an existing one.","Circular Time Picker (TimeWheelPicker): Scroll hours, minutes, and seconds, or tap the quick preset chips (0s, 10s, 15s, 30s, 45s, 1m) for instant setup.","«No rest» button: Tap it (or swipe the rest card horizontally) to set rest time to 00:00.","Exercise GIF Thumbnail: Tap the image box next to the exercise name to pick any of the 40 3D catalog GIFs or upload a GIF/image from your phone gallery."]},{id:"and-timer",badge:"Android App · 4",icon:"⏱️",title:"Active Timer, Voice, Music, and Background Mode",summary:"Train with voice cues, phase color coding, music controls, and uninterrupted background execution.",steps:["Automatic phase color coding (Classic theme): Amber for Prepare, Green for Active Work, and Red for Rest (fully customizable in Appearance).","Smart animation: During active Work the 3D GIF animates inside the timer ring; during Prepare, Rest, or Pause it freezes on Pose A (starting posture) so you can get ready clearly.","Live controls: Pause/Resume (⏯), Skip to next interval (⏭), Restart (🔄), or toggle beeps (🔊) and voice cues (🗣️) without stopping the workout.","Media Controls & TV Cast: Control your music player (previous, play/pause, next, and vertical volume slider) or cast your screen to a Smart TV with smooth, glitch-free audio.","Screen-off background service: Thanks to the Foreground Service, the timer and voice cues keep running accurately even if you lock the screen or switch apps."]},{id:"and-compartir",badge:"Android App · 5",icon:"🔄",title:"Share and Import Across Web, WhatsApp, and Phone",summary:"Send complete routines with a visual PNG card + attached .wkt file.",steps:["From Android App to WhatsApp: Tap Share on any routine card and select «Share card & .wkt (WhatsApp)». In one step it sends the visual PNG card with 3D thumbnails + the .wkt file + formatted text summary.","Receive a .wkt file on your phone: Tap the .wkt file in WhatsApp or your Downloads folder (or use «⋮ → Import routine (.wkt)») to import all intervals and GIF animations automatically."]}]},pt:{langCode:"pt",title:"Manual de Instruções",subtitle:`Guia completo passo a passo do ${pt} (Web) e App Android`,printBtn:"Imprimir / PDF",printBtnShort:"PDF",printTitle:"Imprimir ou salvar o manual completo em PDF",webTab:"Manual App Web",androidTab:"Manual App Android",sectionsWord:"seções",searchPlaceholder:"🔍 Buscar no manual (ex. GIF 3D, salvar no PC, WhatsApp, voz, tempos)...",noResults:i=>`Nenhuma seção encontrada para "${i}".`,tipLabel:"Dica:",footerText:`${pt} & App Android • Compatível com arquivos`,footerCompat:"e GIFs 3D",understoodBtn:"Entendido",printWebHeading:`Parte 1 · Manual do Aplicativo Web (${pt})`,printAndroidHeading:"Parte 2 · Manual do Aplicativo Android",printFooterNote:`${pt} — ${on}`,webSections:[{id:"web-inicio",badge:"Passo 1",icon:"🚀",title:"Tela Inicial e Primeiros Passos",summary:"Crie uma rotina do zero, abra um arquivo .wkt do seu PC, explore exemplos ou baixe o App Android.",steps:["Clique em «+ Nova Rotina» para abrir o editor com um modelo em branco pronto para configurar.","Clique em «Abrir arquivo .wkt» para carregar uma rotina salva anteriormente no seu computador ou recebida pelo WhatsApp.","Clique em «Baixar App Android (.apk)» para instalar o aplicativo nativo no seu celular ou tablet Android.","Na parte inferior da tela inicial, clique em qualquer rotina de exemplo (Tabata Clássico, Rounds de Boxe ou HIIT Full Body) para visualizar ou editar."],tip:"No canto superior direito você sempre encontra o seletor de Idioma com bandeiras e o botão «📖 Manual»."},{id:"web-rutina",badge:"Passo 2",icon:"📋",title:"Configurar Dados da Rotina e Validação de Nome",summary:"Defina o nome obrigatório, autor, categoria, esporte, ciclos globais e tempo de preparação.",steps:["Nome da Rotina (* Obrigatório): Ao criar uma nova rotina, o campo começa em branco com a sugestão «Ex: HIIT / Tabata».","Validação antes de salvar: Se tentar salvar, visualizar ou compartilhar sem informar o nome da rotina, o campo ficará destacado em vermelho automaticamente.","Autor / Treinador, Categoria e Esporte: Permitem classificar seus treinos (ex. Fitness, HIIT, Boxe, Força) para filtrá-los depois no App Android.","Ciclos Globais e Pausa entre Ciclos: Defina quantas vezes o circuito inteiro se repetirá e, com mais de 1 ciclo, ajuste o descanso entre cada ciclo.","Preparação (seg): Contagem regressiva inicial em âmbar antes do primeiro exercício (5 segundos por padrão, ou 0 para iniciar imediatamente).","Arquivos com várias rotinas: Ao abrir um arquivo .wkt exportado do Android com várias rotinas, um seletor superior permite alternar entre elas mantendo todas ao salvar.","Barra de Métricas: Exibe em tempo real o Tempo Total, Trabalho líquido (TUT), Descanso acumulado e Total de Séries."]},{id:"web-ejercicios",badge:"Passo 3",icon:"💪",title:"Lista de Exercícios, Séries e Tempos",summary:"Configure cada exercício com miniatura GIF grande, séries, trabalho e descansos.",steps:["Cada cartão exibe à esquerda uma miniatura GIF grande (96×96 / 112×112 px) para visualizar claramente a animação 3D do exercício.","Séries: Quantidade de rounds desse exercício antes de avançar para o próximo.","Trabalho (seg): Duração ativa de cada série (verde).","Pausa Séries (seg): Descanso entre séries consecutivas do mesmo exercício (vermelho).","Pausa Final (seg): Descanso ao concluir todas as séries antes do próximo exercício (âmbar).","Use os botões no canto superior direito do cartão para mover acima (↑), abaixo (↓), duplicar (📋) ou excluir (🗑️). É permitido repetir nomes de exercícios."]},{id:"web-catalogo-3d",badge:"Passo 4",icon:"🎨",title:"Catálogo de 40 GIFs, Editor GIF 3D e Salvar com Outro Nome",summary:"Escolha entre 40 animações 3D, personalize qualquer GIF do catálogo com outro nome ou crie qualquer exercício do zero.",steps:["Escolher do Catálogo (40 exercícios): Clique na miniatura do exercício ou em «📚 Catálogo GIFs». Busque por nome ou categoria e clique no cartão desejado.","Editar um GIF do Catálogo e salvar com outro nome: Clique em «✏️ Editar GIF 3D / Renomear» no exercício (ou «✏️ Editar 3D» no catálogo) para abrir o Editor 3D já carregado.","No campo «🏷️ Salvar GIF / Exercício com o nome:», digite o novo nome desejado (ex. «Agachamento com Salto» ou «Flexão Diamante»).","Personalize Postura base (Em pé, Deitado, Prancha, 4 apoios, Sentado), Equipamento (Halteres, Barra, Kettlebell, Caixa, Luvas, Colchonete), Ângulo da Câmera, Velocidade e ângulos na Pose A (Início) e Pose B (Fim).","Criar exercício por texto: Digite qualquer descrição em «✨ Movimento base / Descrição» e clique em «Gerar pose».","Clique em «🎨 Salvar como ... e aplicar» para aplicar o GIF ao exercício e salvá-lo em «⭐ Meu Catálogo Pessoal»."],tip:"Ative «Mover ambos os braços iguais (simétrico)» ou «Mover ambas as pernas iguais» para editar exercícios bilaterais na metade do tempo."},{id:"web-guardar-gif-pc",badge:"Passo 5",icon:"💾",title:"Salvar GIFs no PC para Montar seu Próprio Catálogo",summary:"Escolha em qual pasta do computador salvar cada arquivo .gif e carregue-os quando quiser.",steps:["Em qualquer exercício com GIF, clique em «💾 Salvar GIF no PC...» (também disponível nos cartões do catálogo e dentro do Editor 3D).","A janela nativa «Salvar como...» do sistema será aberta para você escolher livremente a pasta e o nome do arquivo .gif.","Assim você pode organizar suas próprias pastas de GIFs no computador por grupo muscular ou treino.","Para reutilizar um GIF salvo no PC em qualquer rotina, abra o seletor de GIF e clique no botão verde «📂 Carregar GIF de uma pasta do PC»."]},{id:"web-guardar-whatsapp",badge:"Passo 6",icon:"📲",title:"Salvar Rotina (.wkt), Pré-visualização e WhatsApp",summary:"Salve arquivos .wkt na pasta desejada e compartilhe no WhatsApp com cartão visual e ícones.",steps:["Salvar Local (.wkt): Clique em «Salvar Local» na barra superior (ou «Baixar (.wkt)» na Pré-visualização) e escolha a pasta no diálogo «Salvar como...».","Pré-visualização (👁️): Mostra o cartão resumo com o gráfico Trabalho vs. Descanso e a lista completa de exercícios com miniaturas GIF grandes.","Compartilhar pelo WhatsApp no PC: Ao clicar em «Compartilhar WhatsApp», o Cartão Visual (.png) com miniaturas 3D é gerado e copiado automaticamente para a área de transferência.","Na janela do WhatsApp você pode: 1) Colar o cartão no chat com Ctrl + V (ou salvar como .png), 2) Salvar o arquivo .wkt para anexar, e 3) Clicar em «Abrir WhatsApp com a mensagem» para enviar o resumo com ícones e link interativo."]}],androidSections:[{id:"and-lista",badge:"App Android · 1",icon:"📱",title:"Tela Principal de Rotinas e Filtros",summary:"Organize, busque, marque favoritas e inicie suas rotinas com um toque.",steps:["Use a barra de busca superior para encontrar qualquer rotina por nome, categoria, esporte ou autor.","Toque nos filtros horizontais (Todas, Favoritas ⭐, HIIT, Tabata, Boxe, Força) para filtrar a lista.","Em cada cartão toque em «▶ Iniciar» para começar o timer, «⭐» para favoritar, «✏️» para editar, «📋» para duplicar, «📤» para compartilhar ou «🗑️» para excluir.","Toque no selo de sequência («🔥 Xd») no canto superior direito para ver suas estatísticas e histórico."]},{id:"and-menu",badge:"App Android · 2",icon:"⚙️",title:"Menu Geral (⋮ Canto Superior Direito)",summary:"Acesse Estatísticas, Importar/Exportar .wkt, Estúdio Web, Aparência, Idioma/Voz e este Manual.",steps:["🔥 Estatísticas e Sequência: Veja seus dias consecutivos de treino e o histórico de sessões concluídas.","📥 Importar rotina (.wkt): Carregue no App qualquer arquivo .wkt criado na Web ou recebido no WhatsApp.","📤 Exportar rotina (.wkt): Selecione uma ou várias rotinas para exportar ou fazer backup.",`🌐 Abrir Estúdio Web: Abre ${on} diretamente no navegador.`,"🎨 Aparência e Cores: Escolha entre Clássico, Cyberpunk, Fogo e Gelo ou Alto Contraste, personalize as cores de cada fase e alterne entre Modo Acentos (AMOLED) ou Tela Cheia Imersiva.","🗣️ Idioma e Assistente de Voz: Alterne entre os 7 idiomas com bandeiras e toque em «🔊 Testar» para ouvir a voz do treinador.","📖 Manual de Instruções: Abre este guia completo passo a passo dentro do aplicativo no idioma selecionado."]},{id:"and-editor",badge:"App Android · 3",icon:"✏️",title:"Editor de Rotinas no Celular e Roda de Tempo",summary:"Ajuste tempos com o seletor circular, atalhos rápidos e catálogo de GIFs 3D.",steps:["Toque no botão flutuante «+» para criar uma nova rotina ou no ícone «✏️» para editar uma existente.","Seletor Circular de Tempo: Deslize horas, minutos e segundos, ou toque nos chips rápidos (0s, 10s, 15s, 30s, 45s, 1m) para configurar em um instante.","Botão «Sem descanso»: Toque nele (ou deslize o cartão de descanso) para definir a pausa em 00:00.","Miniatura GIF do Exercício: Toque no quadro de imagem à esquerda do nome para escolher um dos 40 GIFs 3D ou enviar um GIF/imagem da galeria do celular."]},{id:"and-timer",badge:"App Android · 4",icon:"⏱️",title:"Temporizador Ativo, Voz, Música e Segundo Plano",summary:"Treine com avisos de voz, cores por fase, controle de música e execução contínua.",steps:["Código de cores automático (tema Clássico): Âmbar em Preparação, Verde em Trabalho ativo e Vermelho em Descanso (personalizáveis em Aparência).","Animação inteligente: Durante o Trabalho ativo o GIF 3D fica animado no anel; durante Preparação, Descansos ou Pausa ele congela na Posição A (postura inicial) para você se preparar.","Controles ao vivo: Pausar/Retomar (⏯), Pular intervalo (⏭), Reiniciar (🔄) ou ativar/silenciar bipes (🔊) e voz (🗣️) sem parar o treino.","Controle de Mídia e TV Cast: Controle sua música (anterior, play/pausa, próxima e volume vertical) ou transmita a tela para a Smart TV com áudio limpo e sem cortes.","Segundo plano com tela bloqueada: O Serviço em Segundo Plano mantém o cronômetro e as instruções por voz funcionando com precisão mesmo com a tela apagada."]},{id:"and-compartir",badge:"App Android · 5",icon:"🔄",title:"Compartilhar e Importar entre Web, WhatsApp e Celular",summary:"Envie rotinas completas com cartão visual PNG + arquivo .wkt anexo.",steps:["Do App Android para o WhatsApp: Toque em Compartilhar em qualquer rotina e escolha «Compartilhar cartão e .wkt (WhatsApp)». Envia de uma só vez a imagem PNG com miniaturas 3D + o arquivo .wkt + texto formatado.","Receber um arquivo .wkt no celular: Toque no arquivo .wkt no WhatsApp ou na pasta Downloads (ou use «⋮ → Importar rotina (.wkt)») para importar todos os tempos e animações GIF."]}]},fr:{langCode:"fr",title:"Manuel d'Utilisation",subtitle:`Guide complet étape par étape pour ${pt} (Web) et l'App Android`,printBtn:"Imprimer / PDF",printBtnShort:"PDF",printTitle:"Imprimer ou enregistrer le manuel complet en PDF",webTab:"Manuel App Web",androidTab:"Manuel App Android",sectionsWord:"sections",searchPlaceholder:"🔍 Rechercher dans le manuel (ex. GIF 3D, enregistrer sur PC, WhatsApp, voix)...",noResults:i=>`Aucune section trouvée pour « ${i} ».`,tipLabel:"Astuce :",footerText:`${pt} & App Android • Compatible avec les fichiers`,footerCompat:"et les GIFs 3D",understoodBtn:"Compris",printWebHeading:`Partie 1 · Manuel de l'Application Web (${pt})`,printAndroidHeading:"Partie 2 · Manuel de l'Application Android",printFooterNote:`${pt} — ${on}`,webSections:[{id:"web-inicio",badge:"Étape 1",icon:"🚀",title:"Écran d'Accueil et Premiers Pas",summary:"Créez une routine de zéro, ouvrez un fichier .wkt depuis votre PC, explorez les exemples ou téléchargez l'App Android.",steps:["Cliquez sur « + Nouvelle Routine » pour ouvrir l'éditeur avec un modèle vierge prêt à être configuré.","Cliquez sur « Ouvrir un fichier .wkt » pour charger une routine enregistrée sur votre ordinateur ou reçue sur WhatsApp.","Cliquez sur « Télécharger l'App Android (.apk) » pour installer l'application native sur votre téléphone ou tablette Android.","En bas de l'accueil, cliquez sur l'une des routines d'exemple (Tabata Classique, Rounds de Boxe ou HIIT Full Body) pour la prévisualiser ou la modifier."],tip:"En haut à droite, le sélecteur de Langue avec drapeaux et le bouton « 📖 Manuel » restent toujours accessibles."},{id:"web-rutina",badge:"Étape 2",icon:"📋",title:"Paramètres de la Routine et Validation du Nom",summary:"Définissez le nom obligatoire, l'auteur, la catégorie, le sport, les cycles globaux et le temps de préparation.",steps:["Nom de la Routine (* Obligatoire) : Lors de la création, le champ est vide avec la suggestion « Ex. : HIIT / Tabata ».","Validation avant enregistrement : Si vous tentez d'enregistrer, prévisualiser ou partager sans nom, le champ s'encadre en rouge automatiquement.","Auteur / Coach, Catégorie et Sport : Classez vos séances (ex. Fitness, HIIT, Boxe, Force) pour les filtrer ensuite dans l'App Android.","Cycles Globaux et Repos entre Cycles : Définissez le nombre de répétitions du circuit complet et, au-delà de 1 cycle, le temps de repos entre les cycles.","Préparation (sec) : Compte à rebours initial en ambre avant le premier exercice (5 secondes par défaut, ou 0 pour démarrer immédiatement).","Fichiers multi-routines : Lors de l'ouverture d'un .wkt contenant plusieurs routines exportées d'Android, un sélecteur en haut permet de naviguer entre elles sans en perdre aucune.","Barre de Métriques : Affiche en direct le Temps Total, le Travail net (TUT), le Repos cumulé et le Total des Séries."]},{id:"web-ejercicios",badge:"Étape 3",icon:"💪",title:"Liste des Exercices, Séries et Durées",summary:"Configurez chaque exercice avec sa grande miniature GIF, ses séries, son travail et ses repos.",steps:["Chaque carte affiche à gauche une grande miniature GIF (96×96 / 112×112 px) montrant clairement l'animation 3D.","Séries : Nombre de répétitions de l'exercice avant de passer au suivant.","Travail (sec) : Durée active de chaque série (vert).","Repos Séries (sec) : Pause entre deux séries consécutives du même exercice (rouge).","Repos Final (sec) : Pause après toutes les séries avant l'exercice suivant (ambre).","Utilisez les boutons en haut à droite de chaque carte pour monter (↑), descendre (↓), dupliquer (📋) ou supprimer (🗑️). Les noms d'exercices répétés sont autorisés."]},{id:"web-catalogo-3d",badge:"Étape 4",icon:"🎨",title:"Catalogue de 40 GIFs, Éditeur GIF 3D et Enregistrer Sous",summary:"Choisissez parmi 40 animations 3D, modifiez n'importe quel GIF du catalogue sous un nouveau nom ou créez un exercice de zéro.",steps:["Choisir dans le Catalogue (40 exercices) : Cliquez sur la miniature ou sur « 📚 Catalogue GIFs », cherchez par nom ou catégorie et cliquez sur une carte.","Modifier un GIF du Catalogue sous un autre nom : Cliquez sur « ✏️ Éditer GIF 3D / Renommer » (ou « ✏️ Éditer 3D » dans le catalogue) pour ouvrir l'Éditeur 3D préchargé.","Dans « 🏷️ Enregistrer le GIF / Exercice sous le nom : », saisissez le nouveau nom souhaité (ex. « Squat Sauté » ou « Pompes Diamant »).","Personnalisez la Posture de base (Debout, Sur le dos, Sur le ventre, Planche, 4 appuis, Assis), l'Équipement (Haltères, Barre, Kettlebell, Box, Gants, Tapis), la Caméra, la Vitesse et les angles Pose A / Pose B.","Créer un exercice à partir d'un texte : Saisissez une description dans « ✨ Mouvement de base / Description » puis cliquez sur « Générer pose ».","Cliquez sur « 🎨 Enregistrer sous ... et appliquer » pour l'appliquer à l'exercice et l'ajouter à « ⭐ Mon Catalogue Personnel »."],tip:"Activez « Bouger les deux bras à l'identique (symétrique) » ou « Bouger les deux jambes à l'identique » pour éditer deux fois plus vite."},{id:"web-guardar-gif-pc",badge:"Étape 5",icon:"💾",title:"Enregistrer les GIFs sur votre PC pour Créer votre Catalogue",summary:"Choisissez le dossier sur votre ordinateur pour sauvegarder chaque fichier .gif et les recharger à volonté.",steps:["Sur tout exercice ayant un GIF, cliquez sur « 💾 Enregistrer le GIF sur PC... » (également disponible dans le catalogue et l'Éditeur 3D).","La fenêtre native « Enregistrer sous... » s'ouvre pour choisir librement le dossier et le nom du fichier .gif.","Organisez ainsi vos propres dossiers de GIFs par groupe musculaire ou type d'entraînement.","Pour réutiliser un GIF stocké sur votre PC, ouvrez le sélecteur de GIF et cliquez sur « 📂 Charger un GIF depuis un dossier du PC »."]},{id:"web-guardar-whatsapp",badge:"Étape 6",icon:"📲",title:"Enregistrer (.wkt), Aperçu et Partage WhatsApp",summary:"Enregistrez vos fichiers .wkt dans le dossier choisi et partagez-les sur WhatsApp avec carte visuelle et icônes.",steps:["Enregistrer localement (.wkt) : Cliquez sur « Enregistrer Local » (ou « Télécharger (.wkt) » dans l'Aperçu) et choisissez le dossier de destination.","Aperçu (👁️) : Affiche la carte récapitulative avec le ratio Travail vs. Repos et la liste complète des exercices avec grandes miniatures GIF.","Partager par WhatsApp depuis le PC : Cliquez sur « Partager WhatsApp » pour générer la Carte Visuelle (.png) avec miniatures 3D et la copier dans le presse-papiers.","Dans la fenêtre WhatsApp : 1) Collez la carte avec Ctrl + V (ou sauvegardez-la en .png), 2) Enregistrez le fichier .wkt pour le joindre, et 3) Cliquez sur « Ouvrir WhatsApp avec le message » pour envoyer le résumé complet."]}],androidSections:[{id:"and-lista",badge:"App Android · 1",icon:"📱",title:"Écran Principal des Routines et Filtres",summary:"Organisez, recherchez, mettez en favori et démarrez vos routines en un geste.",steps:["Utilisez la barre de recherche en haut pour trouver une routine par nom, catégorie, sport ou auteur.","Touchez les filtres horizontaux (Toutes, Favoris ⭐, HIIT, Tabata, Boxe, Force) pour filtrer votre liste.","Sur chaque carte, touchez « ▶ Démarrer » pour lancer le chrono, « ⭐ » pour les favoris, « ✏️ » pour modifier, « 📋 » pour dupliquer, « 📤 » pour partager ou « 🗑️ » pour supprimer.","Touchez le badge de série (« 🔥 Xj ») en haut à droite pour consulter vos statistiques et votre historique."]},{id:"and-menu",badge:"App Android · 2",icon:"⚙️",title:"Menu Général (⋮ En Haut à Droite)",summary:"Accédez aux Statistiques, Importer/Exporter .wkt, Studio Web, Apparence, Langue/Voix et ce Manuel.",steps:["🔥 Statistiques et Série : Consultez vos jours consécutifs d'entraînement et l'historique des séances terminées.","📥 Importer routine (.wkt) : Chargez dans l'App tout fichier .wkt créé sur le Web ou reçu sur WhatsApp.","📤 Exporter routine (.wkt) : Sélectionnez une ou plusieurs routines pour les exporter ou sauvegarder.",`🌐 Ouvrir le Studio Web : Ouvre ${on} directement dans le navigateur.`,"🎨 Apparence et Couleurs : Choisissez entre Classique, Cyberpunk, Feu et Glace ou Contraste Élevé, personnalisez chaque phase et passez du Mode Accents (AMOLED) au Plein Écran Immersif.","🗣️ Langue et Coach Vocal : Choisissez parmi les 7 langues avec drapeaux et appuyez sur « 🔊 Tester » pour écouter la voix.","📖 Manuel d'Utilisation : Ouvre ce guide complet étape par étape dans la langue sélectionnée."]},{id:"and-editor",badge:"App Android · 3",icon:"✏️",title:"Éditeur Mobile et Molette de Temps",summary:"Réglez les durées avec la molette circulaire, les raccourcis rapides et le catalogue de GIFs 3D.",steps:["Appuyez sur le bouton flottant « + » pour créer une routine ou sur « ✏️ » pour en modifier une.","Sélecteur Circulaire (TimeWheelPicker) : Faites défiler heures, minutes et secondes, ou touchez les puces rapides (0s, 10s, 15s, 30s, 45s, 1m).","Bouton « Sans repos » : Touchez-le (ou balayez la carte de repos) pour mettre la pause à 00:00.","Miniature GIF de l'Exercice : Touchez le cadre d'image à gauche du nom pour choisir parmi les 40 GIFs 3D ou importer un GIF/image depuis votre galerie."]},{id:"and-timer",badge:"App Android · 4",icon:"⏱️",title:"Chronomètre Actif, Voix, Musique et Arrière-Plan",summary:"Entraînez-vous avec annonces vocales, couleurs par phase, contrôle musical et service continu.",steps:["Code couleur automatique (thème Classique) : Ambre en Préparation, Vert en Travail actif et Rouge en Repos (personnalisable dans Apparence).","Animation intelligente : Pendant le Travail actif, le GIF 3D s'anime dans l'anneau ; en Préparation, Repos ou Pause, il reste figé en Position A (posture de départ).","Contrôles en direct : Pause/Reprendre (⏯), Intervalle suivant (⏭), Redémarrer (🔄), activer/couper les bips (🔊) et la voix (🗣️) en direct.","Contrôle Média et Cast TV : Pilotez votre musique (précédent, lecture/pause, suivant et volume vertical) ou diffusez sur votre Smart TV avec un audio fluide sans coupures.","Fonctionnement écran verrouillé : Le Service en Arrière-Plan maintient le chrono et la voix actifs avec précision même écran éteint."]},{id:"and-compartir",badge:"App Android · 5",icon:"🔄",title:"Partager et Importer entre Web, WhatsApp et Mobile",summary:"Envoyez des routines complètes avec carte visuelle PNG + fichier .wkt joint.",steps:["Depuis l'App Android vers WhatsApp : Touchez Partager sur une routine et choisissez « Partager carte et .wkt (WhatsApp) » pour envoyer en une fois l'image PNG 3D + le fichier .wkt + le résumé.","Recevoir un fichier .wkt sur mobile : Touchez simplement le fichier .wkt dans WhatsApp ou Téléchargements (ou via « ⋮ → Importer routine (.wkt) ») pour tout importer automatiquement."]}]},de:{langCode:"de",title:"Benutzerhandbuch",subtitle:`Vollständige Schritt-für-Schritt-Anleitung für ${pt} (Web) & Android-App`,printBtn:"Drucken / PDF",printBtnShort:"PDF",printTitle:"Vollständiges Handbuch drucken oder als PDF speichern",webTab:"Web-App Handbuch",androidTab:"Android-App Handbuch",sectionsWord:"Abschnitte",searchPlaceholder:"🔍 Im Handbuch suchen (z. B. 3D-GIF, auf PC speichern, WhatsApp, Stimme)...",noResults:i=>`Keine Abschnitte für „${i}“ gefunden.`,tipLabel:"Tipp:",footerText:`${pt} & Android-App • Kompatibel mit`,footerCompat:"Dateien & 3D-GIFs",understoodBtn:"Verstanden",printWebHeading:`Teil 1 · Handbuch der Web-App (${pt})`,printAndroidHeading:"Teil 2 · Handbuch der Android-App",printFooterNote:`${pt} — ${on}`,webSections:[{id:"web-inicio",badge:"Schritt 1",icon:"🚀",title:"Startseite und Erste Schritte",summary:"Erstelle eine Routine von Grund auf, öffne eine .wkt-Datei vom PC, teste Beispiele oder lade die Android-App herunter.",steps:["Klicke auf «+ Neue Routine», um den Editor mit einer leeren Vorlage zu öffnen.","Klicke auf «.wkt-Datei öffnen», um eine zuvor gespeicherte oder per WhatsApp erhaltene Routine zu laden.","Klicke auf «Android-App herunterladen (.apk)», um die native App auf deinem Android-Smartphone oder -Tablet zu installieren.","Unten auf der Startseite kannst du Beispielroutinen (Klassisches Tabata, Boxrunden, Full-Body HIIT) direkt ansehen oder bearbeiten."],tip:"Oben rechts findest du jederzeit die Sprachauswahl mit Länderflaggen sowie die Schaltfläche «📖 Anleitung»."},{id:"web-rutina",badge:"Schritt 2",icon:"📋",title:"Routinedaten und Namensprüfung",summary:"Lege den Pflichtnamen, Autor, Kategorie, Sportart, globale Zyklen und Vorbereitungszeit fest.",steps:["Routinename (* Pflichtfeld): Beim Erstellen einer neuen Routine ist das Feld leer mit dem Hinweis «z. B. HIIT / Tabata».","Prüfung vor dem Speichern: Fehlt der Routinename beim Speichern, Vorschau oder Teilen, wird das Feld rot hervorgehoben und fokussiert.","Autor / Trainer, Kategorie & Sportart: Ordne deine Workouts (z. B. Fitness, HIIT, Boxen, Kraft), um sie später in der Android-App zu filtern.","Globale Zyklen & Zykluspause: Bestimme, wie oft der gesamte Zirkel wiederholt wird, und stelle bei mehr als 1 Zyklus die Pause dazwischen ein.","Vorbereitung (Sek): Bernsteinfarbener Start-Countdown vor der ersten Übung (Standard 5 Sekunden oder 0 für Sofortstart).","Dateien mit mehreren Routinen: Öffnest du eine aus Android exportierte .wkt-Datei mit mehreren Routinen, erlaubt eine Auswahlleiste oben den Wechsel, ohne andere Routinen zu verlieren.","Live-Metrikleiste: Zeigt Gesamtzeit, reine Trainingszeit (TUT), Gesamtpause und Gesamtrunden in Echtzeit."]},{id:"web-ejercicios",badge:"Schritt 3",icon:"💪",title:"Übungsliste, Runden und Zeiten",summary:"Konfiguriere jede Übung mit großer GIF-Vorschau, Runden, Trainings- und Pausenzeiten.",steps:["Jede Karte zeigt links eine große GIF-Miniatur (96×96 / 112×112 px), in der die 3D-Animation klar erkennbar ist.","Runden: Anzahl der Sätze dieser Übung vor dem Wechsel zur nächsten.","Training (Sek): Aktive Belastungszeit pro Satz (grün).","Rundenpause (Sek): Pause zwischen zwei Sätzen derselben Übung (rot).","Endpause (Sek): Pause nach allen Runden vor Beginn der nächsten Übung (bernstein).","Über die Buttons oben rechts auf jeder Karte kannst du Übungen nach oben (↑), unten (↓) verschieben, duplizieren (📋) oder löschen (🗑️). Doppelte Übungsnamen sind erlaubt."]},{id:"web-catalogo-3d",badge:"Schritt 4",icon:"🎨",title:"40-GIF-Katalog, 3D-GIF-Editor und Unter Neuem Namen Speichern",summary:"Wähle aus 40 3D-Animationen, passe Katalog-GIFs unter neuem Namen an oder erstelle Übungen per Text.",steps:["Aus Katalog wählen (40 Übungen): Klicke auf die Miniatur oder «📚 GIF-Katalog», suche nach Name oder Kategorie und wähle eine Karte.","Katalog-GIF bearbeiten und umbenennen: Klicke auf «✏️ 3D-GIF bearbeiten / Umbenennen» (oder «✏️ 3D bearbeiten» im Katalog), um den 3D-Editor mit der Animation zu öffnen.","Gib unter «🏷️ GIF / Übung speichern als:» den neuen Namen ein (z. B. «Sprungkniebeuge» oder «Diamant-Liegestütze»).","Passe Grundhaltung (Stehend, Rückenlage, Bauchlage, Plank, Vierfüßler, Sitzend), Ausrüstung (Kurzhanteln, Langhantel, Kettlebell, Box, Handschuhe, Matte), Kamerawinkel, Geschwindigkeit sowie Pose A und Pose B an.","Neue Übung per Text erstellen: Gib eine Beschreibung unter «✨ Basisbewegung / Beschreibung» ein und klicke auf «Pose generieren».","Klicke auf «🎨 Speichern als ... und anwenden», um das GIF zuzuweisen und in «⭐ Mein persönlicher Katalog» zu sichern."],tip:"Aktiviere «Beide Arme symmetrisch bewegen» oder «Beide Beine symmetrisch bewegen», um bilaterale Übungen doppelt so schnell zu bearbeiten."},{id:"web-guardar-gif-pc",badge:"Schritt 5",icon:"💾",title:"GIFs auf dem PC Speichern für Deinen Eigenen Katalog",summary:"Wähle einen beliebigen Ordner auf deinem PC zum Speichern jeder .gif-Datei und lade sie jederzeit wieder.",steps:["Klicke bei einer Übung mit GIF auf «💾 GIF auf PC speichern...» (auch im Katalog und im 3D-Editor verfügbar).","Der native «Speichern unter...»-Dialog öffnet sich, damit du Ordner und Dateinamen frei wählen kannst.","So kannst du eigene GIF-Ordner nach Muskelgruppe oder Trainingsart auf deiner Festplatte verwalten.","Um ein gespeichertes GIF wiederzuverwenden, öffne die GIF-Auswahl und klicke auf «📂 GIF aus PC-Ordner laden»."]},{id:"web-guardar-whatsapp",badge:"Schritt 6",icon:"📲",title:"Routine (.wkt) Speichern, Vorschau und WhatsApp-Teilen",summary:"Speichere .wkt-Dateien im Wunschordner und teile sie per WhatsApp mit Bildkarte und Symbolen.",steps:["Lokal speichern (.wkt): Klicke auf «Lokal speichern» (oder «Herunterladen (.wkt)» in der Vorschau) und wähle den Zielordner.","Vorschau (👁️): Zeigt die Übersichtskarte mit dem Verhältnis Training vs. Pause sowie alle Übungen mit großen GIF-Vorschauen.","Per WhatsApp vom PC teilen: Ein Klick auf «WhatsApp teilen» erzeugt automatisch die Bildkarte (.png) mit 3D-Miniaturen und kopiert sie in die Zwischenablage.","Im WhatsApp-Fenster kannst du: 1) Die Karte mit Strg + V in den Chat einfügen (oder als .png speichern), 2) die .wkt-Datei zum Anhängen speichern und 3) «WhatsApp mit Nachricht öffnen» klicken."]}],androidSections:[{id:"and-lista",badge:"Android-App · 1",icon:"📱",title:"Hauptbildschirm der Routinen und Filter",summary:"Organisiere, suche, favorisiere und starte deine Routinen mit einem Tipp.",steps:["Nutze die Suchleiste oben, um Routinen nach Name, Kategorie, Sportart oder Autor zu finden.","Tippe auf die horizontalen Filter (Alle, Favoriten ⭐, HIIT, Tabata, Boxen, Kraft), um gezielt zu filtern.","Tippe auf jeder Karte auf «▶ Starten» für den Timer, «⭐» für Favoriten, «✏️» zum Bearbeiten, «📋» zum Duplizieren, «📤» zum Teilen oder «🗑️» zum Löschen.","Tippe oben rechts auf das Serien-Abzeichen («🔥 Xd»), um Statistiken und Trainingsverlauf anzusehen."]},{id:"and-menu",badge:"Android-App · 2",icon:"⚙️",title:"Hauptmenü (⋮ Oben Rechts)",summary:"Zugriff auf Statistiken, .wkt Import/Export, Web-Studio, Design, Sprache/Stimme und dieses Handbuch.",steps:["🔥 Statistiken & Serie: Prüfe deine aufeinanderfolgenden Trainingstage und abgeschlossene Einheiten.","📥 Routine importieren (.wkt): Lade jede im Web erstellte oder über WhatsApp empfangene .wkt-Datei.","📤 Routine exportieren (.wkt): Wähle eine oder mehrere Routinen gleichzeitig zum Export oder Backup.",`🌐 Web-Studio öffnen: Öffnet ${on} direkt im Browser.`,"🎨 Design & Farben: Wähle zwischen Klassisch, Cyberpunk, Feuer & Eis oder Hoher Kontrast, passe Phasenfarben an und wechsle zwischen Akzent- (AMOLED) und Vollbildmodus.","🗣️ Sprache & Sprachcoach: Wechsle zwischen allen 7 Sprachen mit Flaggen und tippe auf «🔊 Testen» für eine Hörprobe.","📖 Benutzerhandbuch: Öffnet diese komplette Anleitung direkt in der App in deiner gewählten Sprache."]},{id:"and-editor",badge:"Android-App · 3",icon:"✏️",title:"Mobiler Routinen-Editor und Zeitrad",summary:"Stelle Zeiten mit dem runden Zeitrad, Schnell-Chips und dem 3D-GIF-Katalog ein.",steps:["Tippe auf «+» zum Erstellen einer neuen Routine oder auf «✏️» bei einer vorhandenen.","Kreis-Zeitauswahl (TimeWheelPicker): Scrolle Stunden, Minuten und Sekunden oder tippe auf Schnellwerte (0s, 10s, 15s, 30s, 45s, 1m).","Button «Keine Pause»: Tippe darauf (oder wische die Pausenkarte), um die Pause auf 00:00 zu setzen.","Übungs-GIF: Tippe auf das Bildfeld links neben dem Namen, um eines der 40 3D-GIFs zu wählen oder ein GIF/Bild aus deiner Galerie hochzuladen."]},{id:"and-timer",badge:"Android-App · 4",icon:"⏱️",title:"Aktiver Timer, Stimme, Musik und Hintergrundbetrieb",summary:"Trainiere mit Sprachansagen, Phasenfarben, Musiksteuerung und stabilem Hintergrunddienst.",steps:["Automatische Phasenfarben (Klassisch): Bernstein für Vorbereitung, Grün für aktives Training und Rot für Pause (anpassbar unter Design).","Intelligente Animation: Während aktivem Training läuft das 3D-GIF im Ring; bei Vorbereitung, Pause oder Stopp friert es sauber in Position A (Ausgangshaltung) ein.","Live-Steuerung: Pause/Fortsetzen (⏯), Nächstes Intervall (⏭), Neustart (🔄) sowie Signaltöne (🔊) und Sprache (🗣️) jederzeit umschalten.","Mediensteuerung & TV-Cast: Steuere deine Musik (Zurück, Play/Pause, Weiter, vertikale Lautstärke) oder übertrage den Bildschirm ruckelfrei mit klarem Ton auf deinen Smart-TV.","Betrieb bei gesperrtem Bildschirm: Dank Vordergrunddienst laufen Timer und Sprachansagen auch bei ausgeschaltetem Display präzise weiter."]},{id:"and-compartir",badge:"Android-App · 5",icon:"🔄",title:"Teilen und Importieren zwischen Web, WhatsApp & Handy",summary:"Sende komplette Routinen mit PNG-Übersichtskarte + angehängter .wkt-Datei.",steps:["Von Android zu WhatsApp: Tippe auf Teilen und wähle «Karte & .wkt teilen (WhatsApp)». In einem Schritt werden PNG-Karte mit 3D-Miniaturen + .wkt-Datei + Text gesendet.","Eine .wkt-Datei empfangen: Tippe einfach in WhatsApp oder Downloads auf die .wkt-Datei (oder nutze «⋮ → Routine importieren (.wkt)»), um alle Zeiten und GIFs automatisch zu importieren."]}]},it:{langCode:"it",title:"Manuale di Istruzioni",subtitle:`Guida completa passo dopo passo per ${pt} (Web) e App Android`,printBtn:"Stampa / PDF",printBtnShort:"PDF",printTitle:"Stampa o salva il manuale completo in PDF",webTab:"Manuale App Web",androidTab:"Manuale App Android",sectionsWord:"sezioni",searchPlaceholder:"🔍 Cerca nel manuale (es. GIF 3D, salva su PC, WhatsApp, voce, tempi)...",noResults:i=>`Nessuna sezione trovata per "${i}".`,tipLabel:"Consiglio:",footerText:`${pt} & App Android • Compatibile con file`,footerCompat:"e GIF 3D",understoodBtn:"Capito",printWebHeading:`Parte 1 · Manuale dell'Applicazione Web (${pt})`,printAndroidHeading:"Parte 2 · Manuale dell'Applicazione Android",printFooterNote:`${pt} — ${on}`,webSections:[{id:"web-inicio",badge:"Passo 1",icon:"🚀",title:"Schermata Iniziale e Primi Passi",summary:"Crea una routine da zero, apri un file .wkt dal PC, esplora gli esempi o scarica l'App Android.",steps:["Clicca su «+ Nuova Routine» per aprire l'editor con un modello vuoto pronto da configurare.","Clicca su «Apri file .wkt» per caricare una routine salvata sul computer o ricevuta su WhatsApp.","Clicca su «Scarica App Android (.apk)» per installare l'app nativa sul tuo telefono o tablet Android.","In basso nella schermata iniziale puoi cliccare su qualsiasi routine di esempio (Tabata Classico, Round di Boxe o HIIT Full Body) per visualizzarla o modificarla."],tip:"In alto a destra trovi sempre il selettore della Lingua con le bandiere e il pulsante «📖 Manuale»."},{id:"web-rutina",badge:"Passo 2",icon:"📋",title:"Dati della Routine e Validazione del Nome",summary:"Imposta il nome obbligatorio, autore, categoria, sport, cicli globali e conto alla rovescia iniziale.",steps:["Nome della Routine (* Obbligatorio): Creando una nuova routine, il campo parte vuoto con il suggerimento «Es: HIIT / Tabata».","Validazione prima del salvataggio: Se provi a salvare, visualizzare o condividere senza nome, il campo si evidenzia in rosso automaticamente.","Autore / Coach, Categoria e Sport: Classifica i tuoi allenamenti (es. Fitness, HIIT, Boxe, Forza) per filtrarli facilmente nell'App Android.","Cicli Globali e Pausa tra Cicli: Imposta quante volte ripetere l'intero circuito e, con più di 1 ciclo, definisci il recupero tra un ciclo e il successivo.","Preparazione (sec): Conto alla rovescia iniziale ambra prima del primo esercizio (5 secondi di default, oppure 0 per iniziare subito).","File multi-routine: Aprendo un file .wkt esportato da Android con più routine, un selettore in alto consente di passare dall'una all'altra conservandole tutte al salvataggio.","Barra delle Metriche: Mostra in tempo reale Tempo Totale, Lavoro netto (TUT), Recupero totale e Round Totali."]},{id:"web-ejercicios",badge:"Passo 3",icon:"💪",title:"Elenco Esercizi, Round e Tempi",summary:"Configura ogni esercizio con miniatura GIF grande, round, lavoro e recuperi.",steps:["Ogni scheda mostra a sinistra una miniatura GIF grande (96×96 / 112×112 px) per vedere chiaramente l'animazione 3D.","Round: Numero di serie per quell'esercizio prima di passare al successivo.","Lavoro (sec): Durata attiva di ogni serie (verde).","Pausa Round (sec): Recupero tra serie consecutive dello stesso esercizio (rosso).","Pausa Finale (sec): Recupero al termine di tutti i round prima dell'esercizio successivo (ambra).","Usa i pulsanti in alto a destra su ogni scheda per spostare su (↑), giù (↓), duplicare (📋) o eliminare (🗑️). I nomi ripetuti sono consentiti."]},{id:"web-catalogo-3d",badge:"Passo 4",icon:"🎨",title:"Catalogo di 40 GIF, Editor GIF 3D e Salva con Nuovo Nome",summary:"Scegli tra 40 animazioni 3D, modifica qualsiasi GIF del catalogo salvandola con un altro nome o crea esercizi da testo.",steps:["Scegli dal Catalogo (40 esercizi): Clicca sulla miniatura o su «📚 Catalogo GIF», cerca per nome o categoria e seleziona una scheda.","Modifica una GIF del Catalogo e rinominala: Clicca su «✏️ Modifica GIF 3D / Rinomina» (o «✏️ Modifica 3D» nel catalogo) per aprire l'Editor 3D precaricato.","Nel campo «🏷️ Salva GIF / Esercizio con il nome:» digita il nuovo nome desiderato (es. «Jump Squat» o «Piegamenti Diamante»).","Personalizza Postura base (In piedi, Supino, Prono, Plank, Quadrupedia, Seduto), Attrezzatura (Manubri, Bilanciere, Kettlebell, Box, Guantoni, Tappetino), Angolo Camera, Velocità e angoli in Posa A e Posa B.","Crea qualsiasi esercizio da testo: Scrivi una descrizione in «✨ Movimento base / Descrizione» e clicca su «Genera posa».","Clicca su «🎨 Salva come ... e applica» per applicare la GIF all'esercizio e aggiungerla a «⭐ Il Mio Catalogo Personale»."],tip:"Attiva «Muovi entrambe le braccia uguali (simmetrico)» o «Muovi entrambe le gambe uguali» per dimezzare i tempi di modifica."},{id:"web-guardar-gif-pc",badge:"Passo 5",icon:"💾",title:"Salva le GIF sul PC per Creare il Tuo Catalogo",summary:"Scegli la cartella del computer dove salvare ogni file .gif e ricaricali quando vuoi.",steps:["Su qualsiasi esercizio con GIF, clicca su «💾 Salva GIF su PC...» (disponibile anche nel catalogo e dentro l'Editor 3D).","Si aprirà la finestra nativa «Salva con nome...» per scegliere liberamente cartella e nome del file .gif.","Potrai così organizzare sul disco le tue cartelle di GIF per gruppo muscolare o tipo di allenamento.","Per riutilizzare una GIF salvata sul PC, apri il selettore GIF e clicca sul pulsante verde «📂 Carica GIF da una cartella del PC»."]},{id:"web-guardar-whatsapp",badge:"Passo 6",icon:"📲",title:"Salva Routine (.wkt), Anteprima e Condivisione WhatsApp",summary:"Salva i file .wkt nella cartella desiderata e condividili su WhatsApp con scheda visiva e icone.",steps:["Salva in locale (.wkt): Clicca su «Salva Locale» nella barra in alto (o «Scarica (.wkt)» in Anteprima) e scegli la cartella di destinazione.","Anteprima (👁️): Mostra la scheda riepilogativa con il grafico Lavoro vs. Recupero e l'elenco completo degli esercizi con miniature GIF grandi.","Condividi su WhatsApp da PC: Cliccando su «Condividi WhatsApp», viene generata la Scheda Visiva (.png) con miniature 3D e copiata negli appunti.","Nella finestra WhatsApp puoi: 1) Incollare la scheda in chat con Ctrl + V (o salvarla in .png), 2) Salvare il file .wkt da allegare e 3) Cliccare su «Apri WhatsApp con il messaggio»."]}],androidSections:[{id:"and-lista",badge:"App Android · 1",icon:"📱",title:"Schermata Principale delle Routine e Filtri",summary:"Organizza, cerca, aggiungi ai preferiti e avvia le tue routine con un solo tocco.",steps:["Usa la barra di ricerca in alto per trovare una routine per nome, categoria, sport o autore.","Tocca i filtri orizzontali (Tutte, Preferiti ⭐, HIIT, Tabata, Boxe, Forza) per filtrare l'elenco.","Su ogni scheda tocca «▶ Avvia» per partire, «⭐» per i preferiti, «✏️» per modificare, «📋» per duplicare, «📤» per condividere o «🗑️» per eliminare.","Tocca il badge della serie («🔥 Xg») in alto a destra per consultare statistiche e cronologia."]},{id:"and-menu",badge:"App Android · 2",icon:"⚙️",title:"Menu Generale (⋮ In Alto a Destra)",summary:"Accedi a Statistiche, Importa/Esporta .wkt, Studio Web, Aspetto, Lingua/Voce e questo Manuale.",steps:["🔥 Statistiche e Serie: Controlla i giorni consecutivi di allenamento e lo storico delle sessioni completate.","📥 Importa routine (.wkt): Carica nell'App qualsiasi file .wkt creato sul Web o ricevuto su WhatsApp.","📤 Esporta routine (.wkt): Seleziona una o più routine contemporaneamente per esportarle o fare un backup.",`🌐 Apri Studio Web: Apre ${on} direttamente nel browser.`,"🎨 Aspetto e Colori: Scegli tra Classico, Cyberpunk, Fuoco e Ghiaccio o Alto Contrasto, personalizza i colori di ogni fase e alterna tra Modalità Accenti (AMOLED) e Schermo Intero Immersivo.","🗣️ Lingua e Assistente Vocale: Cambia tra le 7 lingue con bandiere e tocca «🔊 Prova» per ascoltare la voce.","📖 Manuale di Istruzioni: Apre questa guida completa passo dopo passo nella lingua selezionata."]},{id:"and-editor",badge:"App Android · 3",icon:"✏️",title:"Editor Routine su Smartphone e Ruota del Tempo",summary:"Regola i tempi con il selettore circolare, i tasti rapidi e il catalogo di GIF 3D.",steps:["Tocca il pulsante flottante «+» per creare una nuova routine o «✏️» su una esistente.","Selettore Circolare del Tempo (TimeWheelPicker): Scorri ore, minuti e secondi oppure tocca i chip rapidi (0s, 10s, 15s, 30s, 45s, 1m).","Pulsante «Nessuna pausa»: Toccalo (o scorri la scheda pausa) per impostare il recupero su 00:00.","Miniatura GIF dell'Esercizio: Tocca il riquadro a sinistra del nome per scegliere una delle 40 GIF 3D o caricare una GIF/immagine dalla galleria."]},{id:"and-timer",badge:"App Android · 4",icon:"⏱️",title:"Timer Attivo, Voce, Musica e Background",summary:"Allenati con guida vocale, colori per fase, controlli musicali e funzionamento continuo.",steps:["Codice colore automatico (tema Classico): Ambra in Preparazione, Verde in Lavoro attivo e Rosso in Pausa (personalizzabili in Aspetto).","Animazione intelligente: Durante il Lavoro attivo la GIF 3D si anima nell'anello; durante Preparazione, Recupero o Pausa resta ferma in Posizione A (postura iniziale).","Controlli live: Pausa/Riprendi (⏯), Salta intervallo (⏭), Riavvia (🔄), attiva/disattiva segnali acustici (🔊) e voce (🗣️) in tempo reale.","Controlli Media e TV Cast: Gestisci la tua musica (precedente, play/pausa, successiva e volume verticale) o trasmetti lo schermo alla Smart TV con audio fluido e senza interruzioni.","Funzionamento a schermo spento: Grazie al Servizio in Background, timer e voce continuano con precisione anche bloccando il telefono."]},{id:"and-compartir",badge:"App Android · 5",icon:"🔄",title:"Condividi e Importa tra Web, WhatsApp e Smartphone",summary:"Invia routine complete con scheda visiva PNG + file .wkt allegato.",steps:["Dall'App Android a WhatsApp: Tocca Condividi su una routine e scegli «Condividi scheda e .wkt (WhatsApp)» per inviare in un solo passo immagine PNG 3D + file .wkt + riepilogo.","Ricevere un file .wkt sul telefono: Tocca il file .wkt in WhatsApp o in Download (oppure usa «⋮ → Importa routine (.wkt)») per importare tempi e animazioni GIF automaticamente."]}]}};function Kx(i){const e=(i||"es").split("-")[0].toLowerCase();return rc[e]||rc.es}function Zt(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Yx(i,e,t){const n=i.steps.map((a,s)=>`<li><span class="step-num">${s+1}</span><span>${Zt(a)}</span></li>`).join(""),r=i.tip?`<div class="tip"><strong>💡 ${Zt(t)}</strong> ${Zt(i.tip)}</div>`:"";return`
    <article class="card card-${e}">
      <div class="card-head">
        <span class="card-icon">${Zt(i.icon)}</span>
        <div class="card-titles">
          <span class="badge badge-${e}">${Zt(i.badge)}</span>
          <h3>${Zt(i.title)}</h3>
          <p class="summary">${Zt(i.summary)}</p>
        </div>
      </div>
      <ol class="steps">${n}</ol>
      ${r}
    </article>
  `}function $x(i,e){const t=e==="web",n=t?i.webSections:i.androidSections,r=t?i.webTab:i.androidTab,a=t?"💻":"📱",s=t?"#059669":"#0284c7",l=n.map(u=>Yx(u,e,i.tipLabel)).join("");return`<!DOCTYPE html>
<html lang="${Zt(i.langCode)}">
<head>
  <meta charset="UTF-8" />
  <title>${Zt(r)} — ${Zt(pt)}</title>
  <style>
    @page {
      size: A4;
      margin: 14mm 14mm 16mm 14mm;
    }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    html, body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      color: #0f172a;
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      font-size: 11pt;
      line-height: 1.45;
    }
    .doc-header {
      border-bottom: 2px solid ${s};
      padding-bottom: 10px;
      margin-bottom: 16px;
    }
    .doc-header h1 {
      margin: 0;
      font-size: 19pt;
      font-weight: 900;
      color: #0f172a;
    }
    .doc-header p {
      margin: 4px 0 0 0;
      font-size: 10pt;
      color: #475569;
    }
    .card {
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      padding: 12px 14px;
      margin-bottom: 12px;
      background: #ffffff;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    .card-head {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      margin-bottom: 8px;
    }
    .card-icon {
      font-size: 18pt;
      line-height: 1.1;
      flex-shrink: 0;
    }
    .card-titles {
      flex: 1;
      min-width: 0;
    }
    .badge {
      display: inline-block;
      font-size: 7.5pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      padding: 2px 7px;
      border-radius: 999px;
      margin-bottom: 3px;
    }
    .badge-web {
      background: #d1fae5;
      color: #065f46;
    }
    .badge-android {
      background: #cffafe;
      color: #155e75;
    }
    .card-titles h3 {
      margin: 0;
      font-size: 12pt;
      font-weight: 800;
      color: #0f172a;
    }
    .summary {
      margin: 3px 0 0 0;
      font-size: 9.5pt;
      color: #475569;
    }
    .steps {
      list-style: none;
      margin: 8px 0 0 0;
      padding: 0;
    }
    .steps li {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 7px;
      padding: 6px 9px;
      margin-bottom: 5px;
      font-size: 9.5pt;
      color: #1e293b;
    }
    .step-num {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 18px;
      height: 18px;
      border-radius: 999px;
      background: #e2e8f0;
      color: #0f172a;
      font-size: 8pt;
      font-weight: 800;
      flex-shrink: 0;
      margin-top: 1px;
    }
    .tip {
      margin-top: 8px;
      background: #ecfdf5;
      border: 1px solid #a7f3d0;
      border-radius: 7px;
      padding: 7px 10px;
      font-size: 9pt;
      color: #065f46;
    }
    .doc-footer {
      margin-top: 18px;
      padding-top: 8px;
      border-top: 1px solid #cbd5e1;
      font-size: 8.5pt;
      color: #64748b;
      text-align: center;
    }
  </style>
</head>
<body>
  <header class="doc-header">
    <h1>${a} ${Zt(r)}</h1>
    <p>${Zt(i.title)} · ${Zt(i.subtitle)}</p>
  </header>

  <section>
    ${l}
  </section>

  <footer class="doc-footer">
    ${Zt(i.printFooterNote)}
  </footer>
</body>
</html>`}const Zx=({open:i,onClose:e,langKey:t})=>{const[n,r]=ce.useState("web"),[a,s]=ce.useState(""),[l,u]=ce.useState({}),o=ce.useMemo(()=>Kx(t),[t]),c=n==="web"?o.webSections:o.androidSections,d=ce.useMemo(()=>{const b=a.trim().toLowerCase();return b?c.filter(p=>p.title.toLowerCase().includes(b)||p.summary.toLowerCase().includes(b)||p.steps.some(g=>g.toLowerCase().includes(b))||p.tip&&p.tip.toLowerCase().includes(b)):c},[c,a]);if(!i)return null;const h=b=>{u(p=>({...p,[b]:p[b]===!1}))},f=()=>{var M;const b=$x(o,n),p=document.createElement("iframe");p.style.position="fixed",p.style.right="0",p.style.bottom="0",p.style.width="0",p.style.height="0",p.style.border="0",p.setAttribute("aria-hidden","true"),document.body.appendChild(p);const g=()=>{p.parentNode&&p.parentNode.removeChild(p)},S=p.contentDocument||((M=p.contentWindow)==null?void 0:M.document),w=p.contentWindow;S&&w?(S.open(),S.write(b),S.close(),w.addEventListener("afterprint",g,{once:!0}),window.setTimeout(()=>{try{w.focus(),w.print()}catch{window.print()}finally{window.setTimeout(g,6e4)}},150)):(g(),window.print())},x=n==="web"?o.webTab:o.androidTab;return m.jsx("div",{className:"manual-print-overlay fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5",onClick:e,children:m.jsxs("div",{className:"manual-print-dialog bg-slate-900 border border-slate-700 rounded-3xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden",onClick:b=>b.stopPropagation(),children:[m.jsxs("div",{className:"flex items-center justify-between px-5 py-4 border-b border-slate-800 bg-slate-950/60",children:[m.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[m.jsx("span",{className:"w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shrink-0",children:m.jsx(lc,{size:20})}),m.jsxs("div",{className:"min-w-0",children:[m.jsx("h2",{className:"text-lg sm:text-xl font-black text-white tracking-tight truncate",children:o.title}),m.jsx("p",{className:"text-xs text-slate-400 truncate sm:whitespace-normal",children:o.subtitle})]})]}),m.jsxs("div",{className:"flex items-center gap-2 shrink-0 no-print",children:[m.jsxs("button",{type:"button",onClick:f,className:"flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition cursor-pointer",title:`${o.printBtn} — ${x}`,children:[m.jsx("span",{children:"🖨️"}),m.jsx("span",{className:"hidden sm:inline",children:o.printBtn}),m.jsx("span",{className:"sm:hidden",children:o.printBtnShort})]}),m.jsx("button",{type:"button",onClick:e,className:"w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold flex items-center justify-center cursor-pointer",children:"×"})]})]}),m.jsxs("div",{className:"no-print px-5 pt-3.5 pb-3 bg-slate-950/80 border-b border-slate-800 space-y-3",children:[m.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[m.jsxs("button",{type:"button",onClick:()=>r("web"),className:`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold border transition flex items-center justify-center gap-2 cursor-pointer ${n==="web"?"bg-emerald-500/15 border-emerald-400 text-emerald-300 shadow-sm":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:[m.jsxs("span",{children:["💻 ",o.webTab]}),m.jsxs("span",{className:"text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300",children:[o.webSections.length," ",o.sectionsWord]})]}),m.jsxs("button",{type:"button",onClick:()=>r("android"),className:`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold border transition flex items-center justify-center gap-2 cursor-pointer ${n==="android"?"bg-cyan-500/15 border-cyan-400 text-cyan-300 shadow-sm":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:[m.jsxs("span",{children:["📱 ",o.androidTab]}),m.jsxs("span",{className:"text-[10px] px-1.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300",children:[o.androidSections.length," ",o.sectionsWord]})]})]}),m.jsx("input",{type:"text",value:a,onChange:b=>s(b.target.value),placeholder:o.searchPlaceholder,className:"w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"})]}),m.jsx("div",{className:"manual-print-body p-5 overflow-y-auto flex-1 space-y-3",children:d.length===0?m.jsx("div",{className:"text-center py-8 text-slate-400 text-sm",children:o.noResults(a)}):d.map(b=>{const p=l[b.id]!==!1;return m.jsxs("div",{className:"manual-print-card bg-slate-950/90 border border-slate-800 rounded-2xl overflow-hidden transition",children:[m.jsxs("button",{type:"button",onClick:()=>h(b.id),className:"w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-slate-900/80 transition cursor-pointer",children:[m.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[m.jsx("span",{className:"text-2xl shrink-0",children:b.icon}),m.jsxs("div",{className:"min-w-0",children:[m.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[m.jsx("span",{className:`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border ${n==="web"?"bg-emerald-500/15 text-emerald-400 border-emerald-500/30":"bg-cyan-500/15 text-cyan-300 border-cyan-500/30"}`,children:b.badge}),m.jsx("h3",{className:"text-sm sm:text-base font-black text-white",children:b.title})]}),m.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:b.summary})]})]}),m.jsx("span",{className:"no-print text-slate-400 text-xs font-bold shrink-0",children:p?"▴":"▾"})]}),p&&m.jsxs("div",{className:"px-4 pb-4 pt-1 border-t border-slate-800/80 space-y-2.5",children:[m.jsx("ol",{className:"space-y-2 text-xs sm:text-sm text-slate-200 list-decimal list-inside",children:b.steps.map((g,S)=>m.jsx("li",{className:"leading-relaxed bg-slate-900/70 border border-slate-800/90 rounded-xl px-3 py-2",children:g},S))}),b.tip&&m.jsxs("div",{className:"bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-3.5 py-2.5 text-xs text-emerald-300 font-medium",children:["💡 ",m.jsx("strong",{children:o.tipLabel})," ",b.tip]})]})]},b.id)})}),m.jsxs("div",{className:"no-print px-5 py-3 border-t border-slate-800 bg-slate-950/70 flex items-center justify-between gap-2",children:[m.jsxs("span",{className:"text-[11px] text-slate-400",children:[o.footerText," ",m.jsx("code",{className:"text-emerald-400 font-mono",children:".wkt"})," ",o.footerCompat]}),m.jsx("button",{type:"button",onClick:e,className:"px-4 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black transition cursor-pointer shrink-0",children:o.understoodBtn})]})]})})},Jx=({open:i,initialTab:e,t=si.es,onClose:n})=>{const[r,a]=ce.useState(e),[s,l]=ce.useState(""),[u,o]=ce.useState("all"),[c,d]=ce.useState(null),[h,f]=ce.useState(()=>Cn()),x=ce.useRef(!1);ce.useEffect(()=>{i&&(a(e),f(Cn()))},[i,e]);const b=ce.useMemo(()=>{const w=s.trim().toLowerCase();return En.filter(M=>u!=="all"&&M.discipline!==u?!1:w?M.label.toLowerCase().includes(w)||M.category.toLowerCase().includes(w)||M.key.toLowerCase().includes(w)||oa(M.discipline,t).toLowerCase().includes(w)||la(M.muscleGroup,t).toLowerCase().includes(w)||ca(M.equipment,t).toLowerCase().includes(w):!0)},[s,u,t]),p=ce.useMemo(()=>{const w=s.trim().toLowerCase();return w?h.filter(M=>M.label.toLowerCase().includes(w)||M.category.toLowerCase().includes(w)):h},[h,s]);if(!i)return null;const g=w=>{d(w),setTimeout(()=>d(null),3500)},S=async(w,M)=>{try{const A=await fc(w,M);A&&g(`${t.gifSavedNotice||"💾 GIF guardado"}: ${A}`)}catch(A){console.error(A)}};return m.jsx("div",{className:"fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4",onMouseDown:w=>{x.current=w.target===w.currentTarget},onClick:w=>{x.current&&w.target===w.currentTarget&&n(),x.current=!1},children:m.jsxs("div",{className:"bg-slate-900 border border-slate-700 rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden",onClick:w=>w.stopPropagation(),children:[m.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-b border-slate-800",children:[m.jsxs("div",{className:"flex items-center gap-2",children:[m.jsx("button",{type:"button",onClick:()=>{f(Cn()),a("gallery")},className:`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${r==="gallery"?"bg-cyan-500/20 text-cyan-300 border border-cyan-500/40":"bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-700/60"}`,children:t.gifGalleryBtn||"🖼️ Galería de GIF"}),m.jsx("button",{type:"button",onClick:()=>a("creator3d"),className:`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${r==="creator3d"?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/40":"bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-700/60"}`,children:t.gifCreatorDualTab||t.gifEditorBtn||"✨ Editor de GIF (IA / 3D)"})]}),m.jsx("button",{type:"button",onClick:n,className:"w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-bold flex items-center justify-center transition cursor-pointer","aria-label":"Cerrar",children:"✕"})]}),m.jsxs("div",{className:"flex-1 overflow-y-auto p-4 sm:p-5 space-y-4",children:[c&&m.jsx("div",{className:"px-3.5 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold",children:c}),r==="creator3d"?m.jsx(Ed,{initialExerciseName:"",t,standalone:!0,onApplyGif:()=>{f(Cn())}}):m.jsxs(m.Fragment,{children:[m.jsx("input",{type:"text",value:s,onChange:w=>l(w.target.value),placeholder:t.searchExercisePlaceholder||"Buscar ejercicio (ej. burpees, boxeo, plancha)...",className:"w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"}),m.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[m.jsxs("button",{type:"button",onClick:()=>o("all"),className:`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${u==="all"?"bg-cyan-500 text-slate-950":"bg-slate-800/90 text-slate-300 hover:bg-slate-700 border border-slate-700/70"}`,children:[t.allDisciplinesLabel||"Todos"," (",En.length,")"]}),uc.map(w=>{const M=En.filter(R=>R.discipline===w).length,A=u===w;return m.jsxs("button",{type:"button",onClick:()=>o(w),className:`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${A?"bg-cyan-500 text-slate-950":"bg-slate-800/90 text-slate-300 hover:bg-slate-700 border border-slate-700/70"}`,children:[oa(w,t)," (",M,")"]},w)})]}),p.length>0&&m.jsxs("div",{className:"space-y-2",children:[m.jsx("div",{className:"flex items-center justify-between",children:m.jsxs("span",{className:"text-xs font-extrabold uppercase tracking-wider text-cyan-400",children:["⭐ ",t.myCatalogTitle||"Mi Catálogo Personal"," (",p.length,")"]})}),m.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3",children:p.map(w=>m.jsxs("div",{className:"rounded-xl p-2.5 border border-cyan-500/40 bg-slate-950/90 flex flex-col items-center gap-2 relative",children:[m.jsx("button",{type:"button",onClick:()=>{f(hc(w.id))},title:t.deleteFromCatalogTitle||"Eliminar de Mi Catálogo",className:"absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white text-xs font-bold flex items-center justify-center cursor-pointer",children:"×"}),m.jsx("img",{src:w.mediaData,alt:w.label,className:"w-24 h-24 rounded-xl object-contain bg-[#101827] border border-slate-800"}),m.jsx("span",{className:"text-xs font-bold text-cyan-200 leading-tight line-clamp-2 text-center",children:w.label}),m.jsx("button",{type:"button",onClick:()=>void S(w.mediaData,w.label),className:"w-full py-1.5 px-2 rounded-lg bg-slate-800 hover:bg-cyan-500/20 text-cyan-300 text-[11px] font-bold transition cursor-pointer",title:t.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:t.saveGifBtn||"💾 Guardar GIF"})]},w.id))})]}),m.jsxs("div",{children:[m.jsx("div",{className:"flex items-center justify-between mb-2",children:m.jsxs("span",{className:"text-xs font-extrabold uppercase tracking-wider text-slate-400",children:[t.integratedCatalog||"Catálogo integrado"," (",b.length,")"]})}),b.length===0?m.jsx("p",{className:"text-xs text-slate-500 text-center py-6",children:t.noSearchResults||"No se encontraron resultados."}):m.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3",children:b.map(w=>m.jsxs("div",{className:"rounded-xl p-2.5 border border-slate-800 hover:border-slate-700 bg-slate-950/90 flex flex-col items-center gap-2 transition",children:[m.jsx("img",{src:w.url,alt:w.label,loading:"lazy",className:"w-24 h-24 rounded-xl object-contain bg-[#101827] border border-slate-800"}),m.jsxs("div",{className:"text-center space-y-1",children:[m.jsx("span",{className:"block text-xs font-bold text-slate-100 leading-tight line-clamp-2",children:w.label}),m.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-1",children:[m.jsx("span",{className:"text-[9px] font-semibold px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300",children:la(w.muscleGroup,t)}),m.jsx("span",{className:"text-[9px] font-medium px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800",children:ca(w.equipment,t)})]})]}),m.jsx("button",{type:"button",onClick:()=>void S(w.url,w.label),className:"w-full py-1.5 px-2 rounded-lg bg-slate-800 hover:bg-cyan-500/20 text-cyan-300 text-[11px] font-bold transition cursor-pointer",title:t.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:t.saveGifBtn||"💾 Guardar GIF"})]},w.key))})]})]})]})]})})},Qx=()=>{const[i,e]=ce.useState(()=>Zo()),[t,n]=ce.useState(0),[r,a]=ce.useState(!1),[s,l]=ce.useState(null),[u,o]=ce.useState("welcome"),[c,d]=ce.useState(()=>localStorage.getItem("timer_lang_tag")||"SYSTEM"),[h,f]=ce.useState(null),[x,b]=ce.useState(!1),[p,g]=ce.useState(null),S=ce.useRef(null),w=ce.useRef("preview"),M=ce.useMemo(()=>Gd(c),[c]),A=si[M]||si.es,R=N=>{localStorage.setItem("timer_lang_tag",N),d(N)},_=N=>{var se;const K=(((se=N.routines[0])==null?void 0:se.name)||"rutina").toLowerCase().replace(/\s+/g,"_")||"rutina",ie=new Blob([JSON.stringify(N,null,2)],{type:"application/octet-stream"}),ae=URL.createObjectURL(ie),j=document.createElement("a");j.href=ae,j.download=`${K}.wkt`,j.click(),URL.revokeObjectURL(ae)},E=async N=>{var se;const ie=`${(((se=N.routines[0])==null?void 0:se.name)||"rutina").trim().toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"rutina"}.wkt`,ae=JSON.stringify(N,null,2),j=window;if(typeof j.showSaveFilePicker=="function")try{const oe=await j.showSaveFilePicker({suggestedName:ie,types:[{description:"Rutina de entrenamiento (.wkt)",accept:{"application/json":[".wkt"],"application/octet-stream":[".wkt"]}}]}),Te=await oe.createWritable();return await Te.write(ae),await Te.close(),h&&f(le=>le?{...le,wktSavedName:oe.name}:null),!0}catch(oe){if((oe==null?void 0:oe.name)==="AbortError")return!1}return _(N),h&&f(oe=>oe?{...oe,wktSavedName:ie}:null),!0},I=()=>{h!=null&&h.cardObjectUrl&&URL.revokeObjectURL(h.cardObjectUrl),f(null)};ce.useEffect(()=>{const N=new URLSearchParams(window.location.search),G=N.get("wkt"),K=N.get("mode"),ie=N.get("dl");if(G){const ae=B0(G);ae&&(e(ae),n(0),a(!0),o(K==="edit"?"editor":"preview"),O0(ae).then(j=>{e(j),ie==="1"&&setTimeout(()=>_(j),350)}))}},[]);const P=N=>{var G;w.current=N,l(null),(G=S.current)==null||G.click()},F=async N=>{var K;const G=(K=N.target.files)==null?void 0:K[0];if(N.target.value="",!!G){if(!G.name.toLowerCase().endsWith(".wkt")){l(A.invalidWktErr||"El archivo seleccionado no tiene un formato .wkt válido.");return}try{const ie=await G.text(),ae=JSON.parse(ie);if(!ud(ae)){l(A.invalidWktErr||"El archivo seleccionado no tiene un formato .wkt válido.");return}const j=lo(ae);e(j),n(0),a(!1),l(null),o(w.current)}catch{l(A.readWktErr||"No se pudo leer el archivo .wkt seleccionado.")}}},L=()=>{window.location.href=pd(i)},V=()=>{E(i)},C=(N,G=0)=>{const K=G>=0&&G<N.routines.length?G:0,ie=N.routines[K],ae=ur(ie),j=k0(ae.totalSeconds),se=ie.exercises.length,oe=A.exercisesWord||"ejercicios",Te=A.waShareLine||"📎 Toca la tarjeta o este enlace para abrir la rutina y descargar el archivo .wkt:",le=fd(N,oc,!0);return`🔥 ¡${ie.name}! • ⏱️ ${j} • 💪 ${se} ${oe}
${Te}
${le}`},H=async(N=i)=>{const G=t>=0&&t<N.routines.length?t:0,K=N.routines[G],ie=K.name.toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"rutina",ae=JSON.stringify(N,null,2),j=new File([ae],`${ie}.wkt`,{type:"application/octet-stream"}),se=C(N,G),oe=await md(N,A,G);if(/Android|iPhone|iPad|iPod/i.test(navigator.userAgent||"")&&oe&&typeof navigator.canShare=="function"){const $e=new File([oe],`${ie}_card.png`,{type:"image/png"});if(navigator.canShare({files:[$e,j]}))try{await navigator.share({title:K.name,text:se,files:[$e,j]});return}catch(Me){if((Me==null?void 0:Me.name)==="AbortError")return}}let le=!1;if(oe&&navigator.clipboard&&typeof ClipboardItem<"u")try{await navigator.clipboard.write([new ClipboardItem({"image/png":oe})]),le=!0}catch{le=!1}h!=null&&h.cardObjectUrl&&URL.revokeObjectURL(h.cardObjectUrl);const Ue=oe?URL.createObjectURL(oe):null;f({workout:N,safeName:ie,messageText:se,cardBlob:oe,cardObjectUrl:Ue,copiedToClipboard:le,wktSavedName:null})},W=async()=>{if(!(!(h!=null&&h.cardBlob)||!navigator.clipboard||typeof ClipboardItem>"u"))try{await navigator.clipboard.write([new ClipboardItem({"image/png":h.cardBlob})]),f(N=>N?{...N,copiedToClipboard:!0}:null)}catch{}},B=async()=>{if(!(h!=null&&h.cardBlob))return;const N=`${h.safeName}_card.png`,G=window;if(typeof G.showSaveFilePicker=="function")try{const j=await(await G.showSaveFilePicker({suggestedName:N,types:[{description:"Imagen PNG (.png)",accept:{"image/png":[".png"]}}]})).createWritable();await j.write(h.cardBlob),await j.close();return}catch(ae){if((ae==null?void 0:ae.name)==="AbortError")return}const K=URL.createObjectURL(h.cardBlob),ie=document.createElement("a");ie.href=K,ie.download=N,ie.click(),URL.revokeObjectURL(K)},z=()=>{if(!h)return;const N=`https://api.whatsapp.com/send?text=${encodeURIComponent(h.messageText)}`;window.open(N,"_blank")};return m.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950",children:[m.jsx("input",{ref:S,type:"file",accept:".wkt",onChange:F,className:"hidden"}),m.jsxs("header",{className:"max-w-4xl mx-auto w-full px-4 pt-3 flex items-center justify-between gap-2",children:[m.jsx("div",{children:u==="editor"&&m.jsx("button",{type:"button",onClick:()=>o("welcome"),className:"px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/80 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer",children:m.jsx("span",{children:A.homeBtn||"🏠 Inicio"})})}),m.jsxs("div",{className:"flex items-center gap-2",children:[m.jsxs("button",{type:"button",onClick:()=>b(!0),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-emerald-500/50 text-slate-200 text-xs font-bold shadow-sm transition cursor-pointer",title:A.manualBtn||"Manual",children:[m.jsx(lc,{size:15,className:"text-emerald-400 shrink-0"}),m.jsx("span",{children:A.manualBtn||"Manual"})]}),m.jsx(Hd,{langTag:c,resolvedLangKey:M,label:A.languageLabel||"Idioma",systemLanguageName:A.systemLanguage,systemLanguageDesc:A.systemLanguageDesc,onChangeLang:R})]})]}),m.jsx(Zx,{open:x,onClose:()=>b(!1),langKey:M}),m.jsx(Jx,{open:p!==null,initialTab:p||"gallery",t:A,onClose:()=>g(null)}),r&&m.jsxs("div",{className:"bg-emerald-500/10 border-b border-emerald-500/20 text-emerald-400 py-2 px-4 mt-2 flex items-center justify-center gap-3 text-xs font-medium",children:[m.jsx("span",{children:A.sharedBanner||"✨ Rutina cargada desde enlace compartido."}),m.jsx("button",{type:"button",onClick:()=>o(u==="preview"?"editor":"preview"),className:"px-2.5 py-0.5 rounded-md bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-bold transition cursor-pointer",children:u==="preview"?A.editRoutineBtn:A.previewModeBtn})]}),m.jsx("main",{className:"flex-1",children:u==="welcome"?m.jsx("div",{className:"max-w-2xl mx-auto px-4 py-8",children:m.jsxs("div",{className:"bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-center",children:[m.jsx("div",{className:"flex justify-center mb-4",children:m.jsx(ra,{className:"w-20 h-20 shadow-xl rounded-2xl"})}),m.jsx("h1",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight",children:A.appTitle}),m.jsx("p",{className:"text-sm sm:text-base text-slate-400 mt-2 max-w-md mx-auto",children:A.welcomeDesc||"Diseña, personaliza y comparte tus rutinas de entrenamiento cronometradas (.wkt)"}),m.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3 mt-7",children:[m.jsx("button",{type:"button",onClick:()=>{e(Zo()),n(0),l(null),o("editor")},className:"w-full py-4 px-5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-2xl text-base shadow-lg shadow-emerald-500/20 transition cursor-pointer",children:A.newRoutineBtn||"+ Nueva Rutina"}),m.jsxs("button",{type:"button",onClick:()=>P("preview"),className:"w-full py-4 px-5 bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 font-bold rounded-2xl text-base transition flex items-center justify-center gap-2 cursor-pointer",children:[m.jsx(ac,{size:20}),m.jsx("span",{children:A.openWktBtn||"Abrir archivo .wkt"})]})]}),m.jsxs("a",{href:`./${sa}`,download:sa,className:"mt-3 w-full py-3.5 px-5 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.99] text-white font-black rounded-2xl text-sm sm:text-base shadow-lg shadow-indigo-500/20 transition flex items-center justify-center gap-2 cursor-pointer text-center",children:[m.jsx(ra,{className:"w-6 h-6 shrink-0"}),m.jsx("span",{children:A.downloadApkBtn||"Descargar App Android (.apk)"})]}),m.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3",children:[m.jsx("button",{type:"button",onClick:()=>g("gallery"),className:"w-full py-2.5 px-4 bg-slate-900/90 hover:bg-slate-800 text-cyan-300 border border-slate-700/80 hover:border-cyan-500/50 font-bold rounded-xl text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer",children:m.jsx("span",{children:A.gifGalleryBtn||"🖼️ Galería de GIF"})}),m.jsx("button",{type:"button",onClick:()=>g("creator3d"),className:"w-full py-2.5 px-4 bg-slate-900/90 hover:bg-slate-800 text-emerald-300 border border-slate-700/80 hover:border-emerald-500/50 font-bold rounded-xl text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer",children:m.jsx("span",{children:A.gifCreatorDualTab||A.gifEditorBtn||"✨ Editor de GIF (IA / 3D)"})})]}),s&&m.jsxs("p",{className:"mt-3 text-xs text-rose-400 font-semibold",children:["⚠️ ",s]}),m.jsxs("div",{className:"mt-8 pt-6 border-t border-slate-800/90 text-left",children:[m.jsx("h2",{className:"text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3",children:A.examplesTitle||"⚡ O explora una rutina de ejemplo:"}),m.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:Vd.map(N=>{const G=N.workout.routines[0],K=ur(G);return m.jsxs("button",{type:"button",onClick:()=>{e(lo(JSON.parse(JSON.stringify(N.workout)))),n(0),o("preview")},className:"text-left bg-slate-950/90 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-4 transition cursor-pointer",children:[m.jsxs("span",{className:"text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",children:[N.badgeIcon," ",N.workout.category]}),m.jsx("h3",{className:"text-base font-black text-white mt-1.5",children:G.name}),m.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:["⏱️ ",Mt(K.totalSeconds)," • 💪"," ",G.exercises.length," ",A.exercisesWord||"ejercicios"]})]},N.id)})})]})]})}):u==="preview"?m.jsx(Xx,{workout:i,t:A,activeRoutineIndex:t,onSelectRoutineIndex:n,onOpenInApp:L,onEditInWeb:()=>o("editor"),onDownloadWkt:V,onShareWhatsApp:()=>void H(i),onGoHome:()=>o("welcome")}):m.jsx(qx,{initialWorkout:i,activeRoutineIndex:t,onSelectRoutineIndex:n,t:A,onWorkoutChange:e,onSaveFile:E,onOpenFile:()=>P("editor"),onPreviewRoutine:()=>o("preview"),onShareWhatsApp:H})}),h&&m.jsx("div",{className:"fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4",onClick:I,children:m.jsxs("div",{className:"bg-slate-900 border border-slate-700 rounded-3xl max-w-xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden",onClick:N=>N.stopPropagation(),children:[m.jsxs("div",{className:"flex items-center justify-between px-5 py-4 border-b border-slate-800",children:[m.jsxs("div",{className:"flex items-center gap-2.5",children:[m.jsx("span",{className:"w-8 h-8 rounded-xl bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] flex items-center justify-center",children:m.jsx(aa,{className:"w-4 h-4"})}),m.jsxs("div",{children:[m.jsx("h3",{className:"text-base font-black text-white",children:A.shareWhatsApp}),m.jsx("p",{className:"text-xs text-slate-400",children:A.waCardSubtitle||"Tarjeta visual + archivo .wkt + mensaje con iconos"})]})]}),m.jsx("button",{type:"button",onClick:I,className:"w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold flex items-center justify-center cursor-pointer",children:"×"})]}),m.jsxs("div",{className:"p-5 space-y-4 overflow-y-auto flex-1",children:[h.cardObjectUrl&&m.jsxs("div",{className:"space-y-2",children:[m.jsxs("div",{className:"flex items-center justify-between",children:[m.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-emerald-400",children:A.waStep1||"1. Tarjeta visual de la rutina"}),h.copiedToClipboard&&m.jsx("span",{className:"text-[11px] font-bold text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 rounded-full",children:A.waCopiedBadge||"✓ Copiada al portapapeles (Ctrl + V en WhatsApp)"})]}),m.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-2.5 flex justify-center max-h-64 overflow-y-auto",children:m.jsx("img",{src:h.cardObjectUrl,alt:"Tarjeta de rutina",className:"max-w-full h-auto rounded-xl border border-slate-800"})}),m.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[m.jsx("button",{type:"button",onClick:W,className:"py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition cursor-pointer",children:A.waCopyBtn||"📋 Copiar imagen al portapapeles"}),m.jsx("button",{type:"button",onClick:B,className:"py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition cursor-pointer",children:A.waSavePngBtn||"🖼️ Guardar tarjeta (.png)..."})]})]}),m.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5 space-y-2",children:[m.jsxs("div",{className:"flex items-center justify-between",children:[m.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-cyan-400",children:A.waStep2||"2. Archivo de rutina (.wkt) para adjuntar"}),h.wktSavedName&&m.jsxs("span",{className:"text-[11px] font-bold text-cyan-300",children:["✓ ",A.savedAs||"Guardado",": ",h.wktSavedName]})]}),m.jsxs("button",{type:"button",onClick:()=>void E(h.workout),className:"w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold text-xs border border-cyan-500/30 transition flex items-center justify-center gap-2 cursor-pointer",children:[m.jsx(sc,{size:15}),m.jsxs("span",{children:[A.waSaveWktBtn||"Elegir dónde guardar",' "',h.safeName,'.wkt"...']})]})]}),m.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5 space-y-2",children:[m.jsx("span",{className:"block text-xs font-extrabold uppercase tracking-wider text-slate-400",children:A.waStep3||"3. Mensaje para WhatsApp (con iconos)"}),m.jsx("pre",{className:"text-xs text-slate-200 whitespace-pre-wrap font-sans bg-slate-900/90 border border-slate-800 rounded-xl p-3 leading-relaxed",children:h.messageText})]}),m.jsxs("button",{type:"button",onClick:z,className:"w-full py-3.5 px-5 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 font-black text-sm shadow-lg shadow-[#25D366]/20 transition flex items-center justify-center gap-2 cursor-pointer",children:[m.jsx(aa,{className:"w-5 h-5"}),m.jsx("span",{children:A.waOpenBtn||"Abrir WhatsApp con este mensaje"})]})]})]})}),m.jsxs("footer",{className:"border-t border-slate-900 py-4 text-center text-xs text-slate-500",children:[A.appTitle," • ",A.subtitle]})]})};document.title=pt;Wd(document.getElementById("root")).render(m.jsx(ce.StrictMode,{children:m.jsx(Qx,{})}));
