import{B as ad,a as Ze,S as ci,j as f,C as Ao,F as sd,r as we,A as od,b as ld,c as cd,T as dd,R as ud,d as Wr,e as Ll,f as Nl,W as Vr,D as hd,P as Eo,g as Dl,h as jr,G as To,i as nn,k as Il,l as pd}from"./Icons-pDL4E37c.js";const Bl={id:"",name:"Ejercicio 1",workDurationSeconds:30,roundCount:3,restBetweenRoundsSeconds:15,restAfterExerciseSeconds:30};function Co(){return{format:"wkt",version:1,category:"Fitness",sport:"Fitness",routines:[{name:"",author:"",category:"Fitness",sport:"Fitness",routineCycles:1,restBetweenRoutinesSeconds:0,prepareDurationSeconds:5,exercises:[{...Bl,id:"ex-"+Date.now()}]}]}}const fd=[{id:"tabata-clasico",badgeIcon:"⚡",workout:{format:"wkt",version:1,category:"Tabata",sport:"HIIT",routines:[{name:"Tabata Clásico (20/10)",author:"",routineCycles:1,restBetweenRoutinesSeconds:0,prepareDurationSeconds:10,exercises:[{id:"ex-tab-1",name:"Flexiones",workDurationSeconds:20,roundCount:4,restBetweenRoundsSeconds:10,restAfterExerciseSeconds:15,mediaRef:"preset:pushups"},{id:"ex-tab-2",name:"Sentadillas",workDurationSeconds:20,roundCount:4,restBetweenRoundsSeconds:10,restAfterExerciseSeconds:0,mediaRef:"preset:squats"}]}]}},{id:"rondas-boxeo",badgeIcon:"🥊",workout:{format:"wkt",version:1,category:"Combate",sport:"Boxeo",routines:[{name:"Rondas de Boxeo",author:"",routineCycles:1,restBetweenRoutinesSeconds:0,prepareDurationSeconds:10,exercises:[{id:"ex-box-1",name:"Sombra de Boxeo",workDurationSeconds:180,roundCount:2,restBetweenRoundsSeconds:60,restAfterExerciseSeconds:60,mediaRef:"preset:shadow_boxing"},{id:"ex-box-2",name:"Saco Pesado",workDurationSeconds:180,roundCount:2,restBetweenRoundsSeconds:60,restAfterExerciseSeconds:0,mediaRef:"preset:heavy_bag"}]}]}},{id:"hiit-full-body",badgeIcon:"🔥",workout:{format:"wkt",version:1,category:"Cardio / HIIT",sport:"Fitness",routines:[{name:"HIIT Full Body",author:"",routineCycles:1,restBetweenRoutinesSeconds:0,prepareDurationSeconds:10,exercises:[{id:"ex-hiit-1",name:"Burpees",workDurationSeconds:30,roundCount:3,restBetweenRoundsSeconds:15,restAfterExerciseSeconds:30,mediaRef:"preset:burpees"},{id:"ex-hiit-2",name:"Zancadas",workDurationSeconds:30,roundCount:3,restBetweenRoundsSeconds:15,restAfterExerciseSeconds:30,mediaRef:"preset:lunges"},{id:"ex-hiit-3",name:"Plancha Isométrica",workDurationSeconds:30,roundCount:3,restBetweenRoundsSeconds:15,restAfterExerciseSeconds:0,mediaRef:"preset:plank"}]}]}}],Ul="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$";function md(i){return i===null||i===""?"":bd(i,6,t=>Ul.charAt(t))}function gd(i){return i===null||i===""?null:(i=i.replace(/ /g,"+"),vd(i.length,32,e=>xd(Ul,i.charAt(e))))}function xd(i,e){return i.indexOf(e)}function bd(i,e,t){let n,r;const a={},s={};let o="",d="",l="",u=2,c=3,h=2,p="",x=0,b=0;for(let m=0;m<i.length;m+=1)if(o=i.charAt(m),Object.prototype.hasOwnProperty.call(a,o)||(a[o]=c++,s[o]=!0),d=l+o,Object.prototype.hasOwnProperty.call(a,d))l=d;else{if(Object.prototype.hasOwnProperty.call(s,l)){if(l.charCodeAt(0)<256){for(n=0;n<h;n++)x=x<<1,b===e-1?(b=0,p+=t(x),x=0):b++;for(r=l.charCodeAt(0),n=0;n<8;n++)x=x<<1|r&1,b===e-1?(b=0,p+=t(x),x=0):b++,r=r>>1}else{for(r=1,n=0;n<h;n++)x=x<<1|r,b===e-1?(b=0,p+=t(x),x=0):b++,r=0;for(r=l.charCodeAt(0),n=0;n<16;n++)x=x<<1|r&1,b===e-1?(b=0,p+=t(x),x=0):b++,r=r>>1}u--,u===0&&(u=Math.pow(2,h),h++),delete s[l]}else for(r=a[l],n=0;n<h;n++)x=x<<1|r&1,b===e-1?(b=0,p+=t(x),x=0):b++,r=r>>1;u--,u===0&&(u=Math.pow(2,h),h++),a[d]=c++,l=String(o)}if(l!==""){if(Object.prototype.hasOwnProperty.call(s,l)){if(l.charCodeAt(0)<256){for(n=0;n<h;n++)x=x<<1,b===e-1?(b=0,p+=t(x),x=0):b++;for(r=l.charCodeAt(0),n=0;n<8;n++)x=x<<1|r&1,b===e-1?(b=0,p+=t(x),x=0):b++,r=r>>1}else{for(r=1,n=0;n<h;n++)x=x<<1|r,b===e-1?(b=0,p+=t(x),x=0):b++,r=0;for(r=l.charCodeAt(0),n=0;n<16;n++)x=x<<1|r&1,b===e-1?(b=0,p+=t(x),x=0):b++,r=r>>1}u--,u===0&&(u=Math.pow(2,h),h++),delete s[l]}else for(r=a[l],n=0;n<h;n++)x=x<<1|r&1,b===e-1?(b=0,p+=t(x),x=0):b++,r=r>>1;u--,u===0&&(u=Math.pow(2,h),h++)}for(r=2,n=0;n<h;n++)x=x<<1|r&1,b===e-1?(b=0,p+=t(x),x=0):b++,r=r>>1;for(;;)if(x=x<<1,b===e-1){p+=t(x);break}else b++;return p}function vd(i,e,t){const n=[];let r=4,a=4,s=3,o="";const d=[];let l,u=0,c=0,h=Math.pow(2,2),p=1,x="";const b={val:t(0),position:e,index:1};for(let m=0;m<3;m+=1)n[m]=String(m);for(;p!==h;)c=b.val&b.position,b.position>>=1,b.position===0&&(b.position=e,b.val=t(b.index++)),u|=(c>0?1:0)*p,p<<=1;switch(u){case 0:for(u=0,h=Math.pow(2,8),p=1;p!==h;)c=b.val&b.position,b.position>>=1,b.position===0&&(b.position=e,b.val=t(b.index++)),u|=(c>0?1:0)*p,p<<=1;x=String.fromCharCode(u);break;case 1:for(u=0,h=Math.pow(2,16),p=1;p!==h;)c=b.val&b.position,b.position>>=1,b.position===0&&(b.position=e,b.val=t(b.index++)),u|=(c>0?1:0)*p,p<<=1;x=String.fromCharCode(u);break;case 2:return""}for(n[3]=x,l=x,d.push(x);;){if(b.index>i)return"";for(u=0,h=Math.pow(2,s),p=1;p!==h;)c=b.val&b.position,b.position>>=1,b.position===0&&(b.position=e,b.val=t(b.index++)),u|=(c>0?1:0)*p,p<<=1;let m;switch(m=u){case 0:for(u=0,h=Math.pow(2,8),p=1;p!==h;)c=b.val&b.position,b.position>>=1,b.position===0&&(b.position=e,b.val=t(b.index++)),u|=(c>0?1:0)*p,p<<=1;n[a++]=String.fromCharCode(u),m=a-1,r--;break;case 1:for(u=0,h=Math.pow(2,16),p=1;p!==h;)c=b.val&b.position,b.position>>=1,b.position===0&&(b.position=e,b.val=t(b.index++)),u|=(c>0?1:0)*p,p<<=1;n[a++]=String.fromCharCode(u),m=a-1,r--;break;case 2:return d.join("")}if(r===0&&(r=Math.pow(2,s),s++),n[m])o=n[m];else if(m===a)o=l+l.charAt(0);else return null;d.push(o),n[a++]=l+o.charAt(0),r--,l=o,r===0&&(r=Math.pow(2,s),s++)}}const Ol=["fuerza","calistenia","cardio","hiit","combate","movilidad"];function qr(i,e){const t={fuerza:"Fuerza",calistenia:"Calistenia",cardio:"Cardio",hiit:"HIIT",combate:"Combate",movilidad:"Movilidad"};return(e==null?void 0:e[`disc_${i}`])||t[i]}function Xr(i,e){const t={pecho:"Pecho",espalda:"Espalda",hombros:"Hombros",brazos:"Brazos",piernas:"Piernas",gluteos:"Glúteos",core:"Core",cuerpo_completo:"Cuerpo Completo"};return(e==null?void 0:e[`muscle_${i}`])||t[i]}function Kr(i,e){const t={sin_equipo:"Sin equipo",mancuernas:"Mancuernas",barra:"Barra",kettlebell:"Kettlebell",soga:"Soga",saco:"Saco",cajon:"Cajón",banda:"Banda"};return(e==null?void 0:e[`equip_${i}`])||t[i]}const Yr="timer_custom_gifs_v1";function Mn(){try{const i=localStorage.getItem(Yr);if(!i)return[];const e=JSON.parse(i);return Array.isArray(e)?e.filter(t=>!!t&&typeof t.id=="string"&&typeof t.label=="string"&&typeof t.mediaData=="string"&&t.mediaData.startsWith("data:image/")):[]}catch{return[]}}function Ja(i){var s,o;const e=i.label.trim()||"Ejercicio Personalizado",t=Mn(),n=t.findIndex(d=>d.label.toLowerCase()===e.toLowerCase()),r={id:n>=0?t[n].id:`custom-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,label:e,category:((s=i.category)==null?void 0:s.trim())||"Personalizado",mediaData:i.mediaData,sourceQuery:((o=i.sourceQuery)==null?void 0:o.trim())||e,createdAt:Date.now()},a=n>=0?t.map((d,l)=>l===n?r:d):[r,...t].slice(0,30);try{localStorage.setItem(Yr,JSON.stringify(a))}catch{try{localStorage.setItem(Yr,JSON.stringify(a.slice(0,10)))}catch{}}return a}function kl(i){const e=Mn().filter(t=>t.id!==i);try{localStorage.setItem(Yr,JSON.stringify(e))}catch{}return e}function _d(i){return i.trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9_-]+/g,"_").replace(/^_+|_+$/g,"")||"ejercicio_gif"}async function zl(i,e){const t=_d(e),n=t.endsWith(".gif")?t:`${t}.gif`,r=window;if(typeof r.showSaveFilePicker=="function")try{const o=await r.showSaveFilePicker({suggestedName:n,types:[{description:"Animación GIF (.gif)",accept:{"image/gif":[".gif"]}}]}),d=await o.createWritable();return await d.write(i),await d.close(),o.name||n}catch(o){if((o==null?void 0:o.name)==="AbortError")return null}const a=URL.createObjectURL(i),s=document.createElement("a");return s.href=a,s.download=n,document.body.appendChild(s),s.click(),document.body.removeChild(s),URL.revokeObjectURL(a),n}async function Gl(i,e){const n=await(await fetch(i)).blob();return zl(n,e)}const Sd=[["jumping_jacks","Jumping Jacks","Cardio",!0,"cardio","cuerpo_completo","sin_equipo"],["burpees","Burpees","HIIT",!0,"hiit","cuerpo_completo","sin_equipo"],["pushups","Flexiones","Fuerza",!0,"calistenia","pecho","sin_equipo"],["squats","Sentadillas","Fuerza",!0,"calistenia","piernas","sin_equipo"],["lunges","Zancadas","Fuerza",!0,"calistenia","piernas","sin_equipo"],["plank","Plancha","Core",!0,"calistenia","core","sin_equipo"],["mountain_climbers","Escaladores","HIIT",!0,"hiit","core","sin_equipo"],["high_knees","Rodillas Arriba","Cardio",!0,"cardio","piernas","sin_equipo"],["crunches","Abdominales","Core",!0,"calistenia","core","sin_equipo"],["bicycle_crunches","Bicicleta Abd.","Core",!0,"calistenia","core","sin_equipo"],["russian_twists","Giros Rusos","Core",!0,"calistenia","core","sin_equipo"],["leg_raises","Elev. Piernas","Core",!0,"calistenia","core","sin_equipo"],["jumping_rope","Saltar Soga","Cardio",!0,"cardio","cuerpo_completo","soga"],["box_jumps","Saltos Cajón","HIIT",!0,"hiit","piernas","cajon"],["kettlebell_swing","Kettlebell Swing","Fuerza",!0,"fuerza","gluteos","kettlebell"],["dumbbell_curl","Curl Bíceps","Fuerza",!0,"fuerza","brazos","mancuernas"],["shoulder_press","Press Hombros","Fuerza",!0,"fuerza","hombros","mancuernas"],["tricep_dips","Fondos Tríceps","Fuerza",!0,"calistenia","brazos","sin_equipo"],["pullups","Dominadas","Fuerza",!0,"calistenia","espalda","barra"],["deadlift","Peso Muerto","Fuerza",!0,"fuerza","espalda","barra"],["bench_press","Press Banca","Fuerza",!0,"fuerza","pecho","barra"],["shadow_boxing","Sombra Boxeo","Boxeo",!0,"combate","cuerpo_completo","sin_equipo"],["heavy_bag","Saco Boxeo","Boxeo",!0,"combate","cuerpo_completo","saco"],["stretch_cool","Estiramiento","Movilidad",!0,"movilidad","cuerpo_completo","sin_equipo"],["calf_raises","Elev. Talones","Fuerza",!1,"calistenia","piernas","sin_equipo"],["glute_bridge","Puente Glúteos","Fuerza",!1,"calistenia","gluteos","sin_equipo"],["side_plank","Plancha Lateral","Core",!1,"calistenia","core","sin_equipo"],["superman","Superman","Core",!1,"calistenia","espalda","sin_equipo"],["wall_sit","Sentadilla Pared","Fuerza",!1,"calistenia","piernas","sin_equipo"],["sumo_squat","Sentadilla Sumo","Fuerza",!1,"fuerza","piernas","kettlebell"],["bent_over_row","Remo Barra","Fuerza",!1,"fuerza","espalda","barra"],["lateral_raises","Elev. Laterales","Fuerza",!1,"fuerza","hombros","mancuernas"],["tricep_kickback","Patada Tríceps","Fuerza",!1,"fuerza","brazos","mancuernas"],["arnold_press","Press Arnold","Fuerza",!1,"fuerza","hombros","mancuernas"],["front_kick","Patada Frontal","Boxeo",!1,"combate","piernas","sin_equipo"],["uppercut_hook","Uppercut y Gancho","Boxeo",!1,"combate","brazos","sin_equipo"],["skater_jumps","Saltos Patinador","Cardio",!1,"cardio","piernas","sin_equipo"],["butt_kicks","Talones al Glúteo","Cardio",!1,"cardio","piernas","sin_equipo"],["flutter_kicks","Patadas Tijera","Core",!1,"calistenia","core","sin_equipo"],["cat_cow","Gato - Vaca","Movilidad",!1,"movilidad","espalda","sin_equipo"],["child_pose","Postura del Niño","Movilidad",!1,"movilidad","espalda","sin_equipo"],["cobra_stretch","Estiramiento Cobra","Movilidad",!1,"movilidad","core","sin_equipo"],["hip_opener","Apertura de Cadera","Movilidad",!1,"movilidad","piernas","sin_equipo"],["jump_squats","Sentadilla con Salto","HIIT",!1,"hiit","piernas","sin_equipo"],["plank_jacks","Plank Jacks","HIIT",!1,"hiit","core","sin_equipo"],["tuck_jumps","Saltos Rodillas al Pecho","HIIT",!1,"hiit","piernas","sin_equipo"],["roundhouse_kick","Patada Circular","Combate",!1,"combate","piernas","sin_equipo"],["knee_strike","Rodillazo Muay Thai","Combate",!1,"combate","cuerpo_completo","sin_equipo"],["slip_weave","Esquive de Boxeo","Combate",!1,"combate","core","sin_equipo"],["sprint_in_place","Sprint en el Lugar","Cardio",!1,"cardio","cuerpo_completo","sin_equipo"],["goblet_squat","Sentadilla Goblet","Fuerza",!1,"fuerza","piernas","kettlebell"],["romanian_deadlift","Peso Muerto Rumano","Fuerza",!1,"fuerza","gluteos","mancuernas"]],_n=Sd.map(([i,e,t,n,r,a,s])=>({key:i,label:e,category:t,discipline:r,muscleGroup:a,equipment:s,mediaRef:`preset:${i}`,url:`./exercises/${i}.gif`,bundled:n}));function ra(i){if(!i)return;const e=i.startsWith("preset:")?i.slice(7):i;return _n.find(t=>t.key.toLowerCase()===e.toLowerCase())}function yd(i){const e={...i},t=e.mediaRef||e.mediaId;if(delete e.mediaId,typeof e.mediaData=="string"&&e.mediaData.startsWith("data:image/")?e.mediaData=e.mediaData:delete e.mediaData,t&&typeof t=="string"){const n=ra(t);n?e.mediaRef=n.mediaRef:t.startsWith("preset:")?e.mediaRef=t:delete e.mediaRef}else delete e.mediaRef;return e}function Ws(i){if(!i)return null;if(typeof i.mediaData=="string"&&i.mediaData.startsWith("data:image/"))return i.mediaData;const e=ra(i.mediaRef||i.mediaId);return e?e.url:null}function Md(i){if(!i||!i.includes("base64,"))return null;const e=i.slice(i.indexOf("base64,")+7);if(!e)return null;const t=e.endsWith("==")?2:e.endsWith("=")?1:0,n=Math.max(0,Math.floor(e.length*3/4)-t);return Math.max(1,Math.round(n/1024))}const fn={pelvisOffsetY:0,pelvisOffsetZ:0,pelvisPitch:0,pelvisRoll:0,torsoPitch:0,torsoTwist:0,torsoRoll:0,headPitch:0,leftArmLift:8,rightArmLift:8,leftArmOut:8,rightArmOut:8,leftArmRot:0,rightArmRot:0,leftElbowFlex:12,rightElbowFlex:12,leftHipFlex:0,rightHipFlex:0,leftHipOut:4,rightHipOut:4,leftKneeFlex:4,rightKneeFlex:4};function Fi(i){return{...i,pelvisRoll:-i.pelvisRoll,torsoTwist:-i.torsoTwist,torsoRoll:-i.torsoRoll,leftArmLift:i.rightArmLift,rightArmLift:i.leftArmLift,leftArmOut:i.rightArmOut,rightArmOut:i.leftArmOut,leftArmRot:i.rightArmRot,rightArmRot:i.leftArmRot,leftElbowFlex:i.rightElbowFlex,rightElbowFlex:i.leftElbowFlex,leftHipFlex:i.rightHipFlex,rightHipFlex:i.leftHipFlex,leftHipOut:i.rightHipOut,rightHipOut:i.leftHipOut,leftKneeFlex:i.rightKneeFlex,rightKneeFlex:i.leftKneeFlex}}function Ue(i){switch(i){case"supine":return{...fn,headPitch:15,leftArmLift:0,rightArmLift:0,leftArmOut:12,rightArmOut:12,leftHipFlex:10,rightHipFlex:10,leftKneeFlex:10,rightKneeFlex:10};case"prone":return{...fn,headPitch:-22,leftArmLift:165,rightArmLift:165,leftArmOut:8,rightArmOut:8,leftHipFlex:-5,rightHipFlex:-5};case"plank":return{...fn,headPitch:-15,leftArmLift:88,rightArmLift:88,leftElbowFlex:6,rightElbowFlex:6,leftHipFlex:0,rightHipFlex:0};case"side_plank":return{...fn,headPitch:0,leftArmLift:0,leftArmOut:80,leftArmRot:0,leftElbowFlex:90,rightArmLift:4,rightArmOut:8,rightArmRot:0,rightElbowFlex:12,leftHipOut:2,rightHipOut:4,leftKneeFlex:4,rightKneeFlex:4};case"quadruped":return{...fn,headPitch:-18,leftArmLift:88,rightArmLift:88,leftElbowFlex:4,rightElbowFlex:4,leftHipFlex:88,rightHipFlex:88,leftKneeFlex:90,rightKneeFlex:90};case"kneeling":return{...fn,torsoPitch:4,leftArmLift:20,rightArmLift:20,leftElbowFlex:25,rightElbowFlex:25,leftHipFlex:4,rightHipFlex:4,leftKneeFlex:92,rightKneeFlex:92};case"seated_row":case"seated":return{...fn,torsoPitch:4,leftArmLift:68,rightArmLift:68,leftArmRot:18,rightArmRot:18,leftElbowFlex:18,rightElbowFlex:18,leftHipFlex:88,rightHipFlex:88,leftHipOut:6,rightHipOut:6,leftKneeFlex:18,rightKneeFlex:18};case"seated_bench":return{...fn,torsoPitch:0,leftArmLift:22,rightArmLift:22,leftElbowFlex:55,rightElbowFlex:55,leftHipFlex:88,rightHipFlex:88,leftHipOut:12,rightHipOut:12,leftKneeFlex:90,rightKneeFlex:90};case"hanging":return{...fn,leftArmLift:174,rightArmLift:174,leftArmOut:22,rightArmOut:22,leftElbowFlex:8,rightElbowFlex:8,leftHipFlex:6,rightHipFlex:6,leftKneeFlex:18,rightKneeFlex:18};case"standing":default:return{...fn}}}function Vs(i){switch(i){case"seated_row":return"cable_low";case"seated_bench":return"bench";case"hanging":return"pullup_bar";case"supine":case"prone":case"plank":case"side_plank":case"quadruped":case"kneeling":case"seated":return"mat";case"standing":default:return"none"}}function js(i){switch(i){case"side_plank":return"front";case"hanging":return"front";case"supine":case"prone":case"plank":case"quadruped":case"kneeling":return"low_side";case"seated_row":case"seated_bench":case"seated":case"standing":default:return"three_quarter"}}function wd(i,e="Ejercicio personalizado"){const t=Ue(i);return{title:e,posture:i,prop:Vs(i),camera:js(i),frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:{...t},poseB:{...t}}}function Ad(i){return i.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim()}function xe(i,e){return e.some(t=>i.includes(t))}const Ed=["Plancha lateral con elevación de cadera","Remo bajo con polea","Jalón al pecho en polea alta","Extensión de tríceps en polea","Rueda abdominal de rodillas","Hip thrust en banco","Bicho muerto alternado","Dominadas en barra"],Td=[{id:"side_plank_iso",family:"Planchas y Core",label:"Plancha lateral isométrica",query:"Plancha lateral isométrica"},{id:"side_plank_dips",family:"Planchas y Core",label:"Plancha lateral con elevación de cadera (Hip dips)",query:"Plancha lateral con elevación de cadera"},{id:"side_plank_star",family:"Planchas y Core",label:"Plancha lateral estrella (abducción pierna)",query:"Plancha lateral estrella con abducción de pierna"},{id:"ab_wheel",family:"Planchas y Core",label:"Rueda abdominal de rodillas",query:"Rueda abdominal de rodillas"},{id:"russian_twist",family:"Planchas y Core",label:"Giro ruso sentado",query:"Giro ruso sentado"},{id:"dead_bug",family:"Planchas y Core",label:"Bicho muerto alternado",query:"Bicho muerto alternado"},{id:"seated_cable_row",family:"Poleas y Tracción",label:"Remo bajo con polea (Gironda)",query:"Remo bajo con polea"},{id:"lat_pulldown",family:"Poleas y Tracción",label:"Jalón al pecho en polea alta",query:"Jalón al pecho en polea alta"},{id:"tricep_pushdown",family:"Poleas y Tracción",label:"Extensión de tríceps en polea alta",query:"Extensión de tríceps en polea alta"},{id:"face_pull",family:"Poleas y Tracción",label:"Face pull en polea media/alta",query:"Face pull en polea"},{id:"cable_curl",family:"Poleas y Tracción",label:"Curl de bíceps en polea baja",query:"Curl de bíceps en polea baja"},{id:"pallof_press",family:"Poleas y Tracción",label:"Press Pallof / Giro leñador en polea",query:"Press Pallof en polea media"},{id:"pullups",family:"Poleas y Tracción",label:"Dominadas en barra",query:"Dominadas en barra"},{id:"bench_press",family:"Banco y Piernas",label:"Press banca con barra",query:"Press banca con barra"},{id:"hip_thrust_bench",family:"Banco y Piernas",label:"Hip thrust apoyado en banco",query:"Hip thrust en banco"},{id:"db_bench_row",family:"Banco y Piernas",label:"Remo unilateral con mancuerna en banco",query:"Remo unilateral con mancuerna en banco"},{id:"seated_shoulder_press",family:"Banco y Piernas",label:"Press militar sentado en banco",query:"Press de hombros sentado con mancuernas"},{id:"bulgarian_squat",family:"Banco y Piernas",label:"Sentadilla búlgara con banco",query:"Sentadilla búlgara"}];function ji(i){const e=i.trim()||"Ejercicio personalizado",t=Ad(e),n=[],r=xe(t,["derech","right"])&&!xe(t,["izquierd","left"]),a=xe(t,["una pierna","un brazo","una mano","unilateral","single leg","single arm","alternad","alterno","alterna","izquierd","derech"]),s=xe(t,["isometric","mantener","hold","estatic","aguantar"]);let o="none";if(xe(t,["rueda abdominal","ab wheel","ab rollout","rodillo abdominal"])?(o="ab_wheel",n.push("Rueda abdominal")):xe(t,["polea alta","jalon","pulldown","pushdown"])?(o="cable_high",n.push("Polea alta")):xe(t,["polea media","banda","elastica","pallof","lenador","woodchop"])?(o="cable_mid",n.push("Polea media / Banda")):xe(t,["polea","cable","gironda"])?(o="cable_low",n.push("Polea baja")):xe(t,["dominada","pullup","pull-up","chin-up","colgado","barra fija"])?(o="pullup_bar",n.push("Barra de dominadas")):xe(t,["mancuerna","dumbbell","pesa ","pesas"])?(o="dumbbells",n.push("Mancuernas")):xe(t,["barra","barbell","press militar","peso muerto"])?(o="barbell",n.push("Barra")):xe(t,["kettlebell","pesa rusa","disco","plate"])?(o="kettlebell",n.push("Kettlebell / Disco")):xe(t,["banco","bench"])?(o="bench",n.push("Banco")):xe(t,["cajon","box","silla","step","escalon"])?(o="box",n.push("Cajón")):xe(t,["boxeo","guante","jab","cross","gancho","hook","uppercut","puno"])&&(o="gloves",n.push("Guantes de boxeo")),xe(t,["plancha","plank"])&&xe(t,["lateral","side","estrella","star"])||xe(t,["hip dip","clamshell","almeja"])){const p=xe(t,["cadera","hip dip","subir","bajar","elevacion","dinamic"])&&!xe(t,["pierna","estrella","star","abduccion"]),x=xe(t,["estrella","star","pierna","abduccion"]),b=xe(t,["rotacion","giro","twist","aguja","thread"]);n.push("Plancha lateral 90°",p?"Elevación y descenso de cadera":x?"Abducción de pierna superior (estrella)":b?"Rotación torácica bajo el tronco":"Isométrico sobre antebrazo");const m=Ue("side_plank");let g={...m,rightArmLift:8,rightArmOut:x?155:22,rightElbowFlex:x?8:95},_={...g};return p?(g={...g,pelvisOffsetY:-.14,pelvisRoll:-10,torsoRoll:12},_={...g,pelvisOffsetY:.08,pelvisRoll:8,torsoRoll:-8}):x?(g={...m,rightArmOut:95,rightElbowFlex:10,rightHipOut:8},_={...m,pelvisOffsetY:.03,rightArmOut:162,rightElbowFlex:6,rightHipOut:48}):b?(g={...m,rightArmOut:155,rightArmLift:12,rightElbowFlex:8,torsoTwist:-15},_={...m,torsoTwist:52,torsoPitch:18,rightArmLift:75,rightArmOut:-15,rightArmRot:45,rightElbowFlex:35}):(g={...m,rightArmLift:0,rightArmOut:90,rightElbowFlex:6},_={...g,pelvisOffsetY:.025,rightArmOut:94}),r&&(g=Fi(g),_=Fi(_),n.push("Apoyo lado derecho")),{spec:{title:e,posture:"side_plank",prop:"mat",camera:"front",frameDelayMs:p||x||b?80:95,isometricPulse:!p&&!x&&!b,autoGround:!0,poseA:g,poseB:_},matchedNotes:n,confidence:"high"}}if(xe(t,["remo","row","gironda"])&&xe(t,["polea","cable","sentado","seated","bajo","gironda","maquina"])&&!xe(t,["polea media","banda","de pie"])){n.push("Remo bajo sentado","Cable dinámico en polea baja");const x=Ue("seated_row"),b={...x,pelvisOffsetZ:.07,torsoPitch:18,headPitch:-8,leftArmLift:78,rightArmLift:78,leftArmOut:6,rightArmOut:6,leftArmRot:22,rightArmRot:22,leftElbowFlex:10,rightElbowFlex:10},m={...x,pelvisOffsetZ:-.05,torsoPitch:-8,headPitch:4,leftArmLift:a?76:-18,rightArmLift:-18,leftArmOut:12,rightArmOut:12,leftArmRot:28,rightArmRot:28,leftElbowFlex:a?12:104,rightElbowFlex:104,torsoTwist:a?18:0};return{spec:{title:e,posture:"seated_row",prop:"cable_low",camera:"three_quarter",frameDelayMs:80,isometricPulse:s,autoGround:!0,poseA:b,poseB:m},matchedNotes:n,confidence:"high"}}if(xe(t,["jalon","pulldown","polea alta"])&&!xe(t,["tricep","cuerda","pushdown","abdominal","crunch"])){n.push("Sentado en banco","Tracción vertical en polea alta");const p=Ue("seated_bench");return{spec:{title:e,posture:"seated_bench",prop:"cable_high",camera:"three_quarter",frameDelayMs:82,isometricPulse:s,autoGround:!0,poseA:{...p,torsoPitch:-4,leftArmLift:162,rightArmLift:162,leftArmOut:32,rightArmOut:32,leftElbowFlex:12,rightElbowFlex:12},poseB:{...p,torsoPitch:-14,headPitch:-10,leftArmLift:58,rightArmLift:58,leftArmOut:62,rightArmOut:62,leftArmRot:-15,rightArmRot:-15,leftElbowFlex:118,rightElbowFlex:118}},matchedNotes:n,confidence:"high"}}if(xe(t,["tricep","pushdown","extension en polea"])&&xe(t,["polea","cable","cuerda","pushdown"])){n.push("De pie frente a polea alta","Extensión de codos");const p=Ue("standing");return{spec:{title:e,posture:"standing",prop:"cable_high",camera:"three_quarter",frameDelayMs:78,isometricPulse:!1,autoGround:!0,poseA:{...p,torsoPitch:12,leftHipFlex:12,rightHipFlex:12,leftKneeFlex:14,rightKneeFlex:14,leftArmLift:14,rightArmLift:14,leftArmOut:8,rightArmOut:8,leftArmRot:22,rightArmRot:22,leftElbowFlex:118,rightElbowFlex:118},poseB:{...p,torsoPitch:12,leftHipFlex:12,rightHipFlex:12,leftKneeFlex:14,rightKneeFlex:14,leftArmLift:6,rightArmLift:6,leftArmOut:14,rightArmOut:14,leftArmRot:10,rightArmRot:10,leftElbowFlex:8,rightElbowFlex:8}},matchedNotes:n,confidence:"high"}}if(xe(t,["face pull","facepull","jalon a la cara","deltoides posterior en polea"])){n.push("Polea media/alta","Tracción hacia la cara con rotación externa");const p=Ue("standing");return{spec:{title:e,posture:"standing",prop:"cable_mid",camera:"three_quarter",frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:{...p,torsoPitch:-4,leftArmLift:88,rightArmLift:88,leftArmOut:14,rightArmOut:14,leftElbowFlex:12,rightElbowFlex:12},poseB:{...p,torsoPitch:-8,leftArmLift:82,rightArmLift:82,leftArmOut:78,rightArmOut:78,leftArmRot:-55,rightArmRot:-55,leftElbowFlex:108,rightElbowFlex:108}},matchedNotes:n,confidence:"high"}}if(xe(t,["pallof","lenador","woodchop"])){const p=xe(t,["lenador","woodchop","giro"]);n.push("Core anti-rotación en polea media");const x=Ue("standing");return{spec:{title:e,posture:"standing",prop:"cable_mid",camera:"three_quarter",frameDelayMs:82,isometricPulse:!1,autoGround:!0,poseA:{...x,leftKneeFlex:18,rightKneeFlex:18,leftHipOut:16,rightHipOut:16,torsoTwist:p?-36:0,leftArmLift:68,rightArmLift:68,leftArmRot:35,rightArmRot:35,leftElbowFlex:p?25:105,rightElbowFlex:p?25:105},poseB:{...x,leftKneeFlex:18,rightKneeFlex:18,leftHipOut:16,rightHipOut:16,torsoTwist:p?38:0,leftArmLift:86,rightArmLift:86,leftArmRot:22,rightArmRot:22,leftElbowFlex:10,rightElbowFlex:10}},matchedNotes:n,confidence:"high"}}if(o==="ab_wheel"||xe(t,["rueda abdominal","ab wheel","rollout"])){n.push("De rodillas","Extensión con rueda abdominal");const p=Ue("kneeling");return{spec:{title:e,posture:"kneeling",prop:"ab_wheel",camera:"low_side",frameDelayMs:88,isometricPulse:!1,autoGround:!0,poseA:{...p,pelvisOffsetZ:-.15,pelvisPitch:25,torsoPitch:32,leftHipFlex:52,rightHipFlex:52,leftKneeFlex:105,rightKneeFlex:105,leftArmLift:65,rightArmLift:65,leftArmRot:18,rightArmRot:18,leftElbowFlex:12,rightElbowFlex:12},poseB:{...p,pelvisOffsetZ:.24,pelvisOffsetY:-.18,pelvisPitch:56,torsoPitch:22,headPitch:-20,leftHipFlex:12,rightHipFlex:12,leftKneeFlex:98,rightKneeFlex:98,leftArmLift:148,rightArmLift:148,leftArmRot:18,rightArmRot:18,leftElbowFlex:8,rightElbowFlex:8}},matchedNotes:n,confidence:"high"}}if(xe(t,["remo"])&&xe(t,["banco","bench"])){n.push("Apoyo en banco","Remo unilateral con mancuerna");const p=Ue("standing");return{spec:{title:e,posture:"standing",prop:"dumbbells",camera:"side",frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:{...p,pelvisOffsetY:-.08,torsoPitch:56,headPitch:-25,leftHipFlex:55,rightHipFlex:38,leftKneeFlex:45,rightKneeFlex:22,leftArmLift:62,leftElbowFlex:12,rightArmLift:58,rightElbowFlex:10},poseB:{...p,pelvisOffsetY:-.08,torsoPitch:56,torsoTwist:-14,headPitch:-25,leftHipFlex:55,rightHipFlex:38,leftKneeFlex:45,rightKneeFlex:22,leftArmLift:62,leftElbowFlex:12,rightArmLift:-18,rightElbowFlex:102}},matchedNotes:n,confidence:"high"}}if(xe(t,["bicho muerto","dead bug","deadbug"]))return n.push("Boca arriba en colchoneta","Movimiento cruzado brazo/pierna"),{spec:{title:e,posture:"supine",prop:o==="none"?"mat":o,camera:"low_side",frameDelayMs:90,isometricPulse:s,autoGround:!0,poseA:s?{...Ue("supine"),leftArmLift:90,rightArmLift:90,leftHipFlex:90,rightHipFlex:90,leftKneeFlex:90,rightKneeFlex:90}:{...Ue("supine"),leftArmLift:165,rightArmLift:90,leftHipFlex:90,rightHipFlex:12,leftKneeFlex:90,rightKneeFlex:10},poseB:s?{...Ue("supine"),pelvisOffsetY:.02,leftArmLift:94,rightArmLift:94,leftHipFlex:86,rightHipFlex:86,leftKneeFlex:90,rightKneeFlex:90}:{...Ue("supine"),leftArmLift:90,rightArmLift:165,leftHipFlex:12,rightHipFlex:90,leftKneeFlex:10,rightKneeFlex:90}},matchedNotes:n,confidence:"high"};if(xe(t,["toque de talon","tocar talon","talones","heel touch","penguin"]))return n.push("Boca arriba","Rodillas flexionadas y balanceo lateral"),{spec:{title:e,posture:"supine",prop:"mat",camera:"three_quarter",frameDelayMs:75,isometricPulse:!1,autoGround:!0,poseA:{...Ue("supine"),torsoPitch:24,torsoTwist:-18,torsoRoll:-16,headPitch:22,leftArmLift:25,rightArmLift:15,leftArmOut:22,rightArmOut:10,leftHipFlex:58,rightHipFlex:58,leftKneeFlex:112,rightKneeFlex:112},poseB:{...Ue("supine"),torsoPitch:24,torsoTwist:18,torsoRoll:16,headPitch:22,leftArmLift:15,rightArmLift:25,leftArmOut:10,rightArmOut:22,leftHipFlex:58,rightHipFlex:58,leftKneeFlex:112,rightKneeFlex:112}},matchedNotes:n,confidence:"high"};if(xe(t,["puente","glute bridge","hip thrust","elevacion de cadera"])){const p=xe(t,["hip thrust","banco","bench"]);return n.push(p?"Espalda apoyada en banco":"Boca arriba en colchoneta",a?"A una pierna":"Extensión completa de cadera"),{spec:{title:e,posture:"supine",prop:p?"bench":"mat",camera:"low_side",frameDelayMs:85,isometricPulse:s,autoGround:!p,poseA:{...Ue("supine"),pelvisOffsetY:p?.08:0,pelvisPitch:p?18:0,torsoPitch:p?24:0,leftHipFlex:62,rightHipFlex:a?82:62,leftKneeFlex:112,rightKneeFlex:a?12:112,leftArmLift:0,rightArmLift:0,leftArmOut:p?55:14,rightArmOut:p?55:14},poseB:{...Ue("supine"),pelvisOffsetY:p?.3:.22,pelvisPitch:0,torsoPitch:p?8:22,headPitch:18,leftHipFlex:2,rightHipFlex:a?55:2,leftKneeFlex:92,rightKneeFlex:a?10:92,leftArmLift:-12,rightArmLift:-12,leftArmOut:p?55:14,rightArmOut:p?55:14}},matchedNotes:n,confidence:"high"}}if(xe(t,["cuello","neck","cervical"]))return n.push("Activación cervical",s?"Isométrico":"Movilidad de cuello"),{spec:{title:e,posture:"standing",prop:"none",camera:"three_quarter",frameDelayMs:95,isometricPulse:!0,autoGround:!0,poseA:{...Ue("standing"),headPitch:s?-6:-22,leftArmLift:65,rightArmLift:12,leftElbowFlex:115,rightElbowFlex:18},poseB:{...Ue("standing"),headPitch:s?6:22,leftArmLift:65,rightArmLift:12,leftElbowFlex:115,rightElbowFlex:18}},matchedNotes:n,confidence:"high"};if(xe(t,["bird dog","birddog","perro de caza","perro pajaro"]))return n.push("Cuatro apoyos","Extensión cruzada"),{spec:{title:e,posture:"quadruped",prop:"mat",camera:"low_side",frameDelayMs:90,isometricPulse:!1,autoGround:!0,poseA:{...Ue("quadruped"),leftArmLift:170,rightArmLift:88,leftHipFlex:88,rightHipFlex:-8,leftKneeFlex:90,rightKneeFlex:8},poseB:{...Ue("quadruped"),leftArmLift:88,rightArmLift:170,leftHipFlex:-8,rightHipFlex:88,leftKneeFlex:8,rightKneeFlex:90}},matchedNotes:n,confidence:"high"};if(xe(t,["patada de gluteo","donkey kick","glute kick","hidrante","cuatro apoyos","cuadrupedia"])){n.push("Cuatro apoyos en colchoneta");const p=xe(t,["hidrante","lateral","abduccion"]);return{spec:{title:e,posture:"quadruped",prop:"mat",camera:"low_side",frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:Ue("quadruped"),poseB:{...Ue("quadruped"),leftHipFlex:p?85:-25,leftHipOut:p?55:0,leftKneeFlex:85}},matchedNotes:n,confidence:"high"}}if(xe(t,["escalador","mountain climber","climber"]))return n.push("Plancha dinámica","Rodillas alternadas al pecho"),{spec:{title:e,posture:"plank",prop:"mat",camera:"low_side",frameDelayMs:70,isometricPulse:!1,autoGround:!0,poseA:{...Ue("plank"),leftHipFlex:75,leftKneeFlex:95,rightHipFlex:0,rightKneeFlex:5},poseB:{...Ue("plank"),leftHipFlex:0,leftKneeFlex:5,rightHipFlex:75,rightKneeFlex:95}},matchedNotes:n,confidence:"high"};if(xe(t,["burpee"]))return n.push("HIIT Completo","Sentadilla profunda a salto vertical"),{spec:{title:e,posture:"standing",prop:"mat",camera:"three_quarter",frameDelayMs:75,isometricPulse:!1,autoGround:!1,poseA:{...Ue("standing"),pelvisOffsetY:-.42,torsoPitch:45,leftHipFlex:105,rightHipFlex:105,leftKneeFlex:115,rightKneeFlex:115,leftArmLift:75,rightArmLift:75},poseB:{...Ue("standing"),pelvisOffsetY:.18,torsoPitch:-5,leftArmLift:170,rightArmLift:170,leftArmOut:18,rightArmOut:18}},matchedNotes:n,confidence:"high"};if(xe(t,["bicicleta","bicycle"]))return n.push("Core","Bicicleta abdominal alternada"),{spec:{title:e,posture:"supine",prop:"mat",camera:"low_side",frameDelayMs:75,isometricPulse:!1,autoGround:!0,poseA:{...Ue("supine"),torsoPitch:28,torsoTwist:-28,headPitch:20,leftArmLift:85,rightArmLift:85,leftElbowFlex:115,rightElbowFlex:115,leftHipFlex:88,leftKneeFlex:95,rightHipFlex:20,rightKneeFlex:10},poseB:{...Ue("supine"),torsoPitch:28,torsoTwist:28,headPitch:20,leftArmLift:85,rightArmLift:85,leftElbowFlex:115,rightElbowFlex:115,leftHipFlex:20,leftKneeFlex:10,rightHipFlex:88,rightKneeFlex:95}},matchedNotes:n,confidence:"high"};if(xe(t,["patadas tijera","flutter kick","elev. piernas","elevacion de piernas","leg raise"])){if(xe(t,["colgado","barra","hanging"]))return n.push("Colgado en barra","Elevación de piernas"),{spec:{title:e,posture:"hanging",prop:"pullup_bar",camera:"three_quarter",frameDelayMs:82,isometricPulse:!1,autoGround:!1,poseA:Ue("hanging"),poseB:{...Ue("hanging"),pelvisPitch:-15,leftHipFlex:92,rightHipFlex:92,leftKneeFlex:12,rightKneeFlex:12}},matchedNotes:n,confidence:"high"};const p=xe(t,["tijera","flutter","altern"]);return n.push("Core inferior",p?"Patadas tijera alternadas":"Elevación de piernas"),{spec:{title:e,posture:"supine",prop:"mat",camera:"low_side",frameDelayMs:p?70:85,isometricPulse:!1,autoGround:!0,poseA:{...Ue("supine"),leftHipFlex:p?55:15,rightHipFlex:15,leftKneeFlex:6,rightKneeFlex:6},poseB:{...Ue("supine"),leftHipFlex:p?15:82,rightHipFlex:p?55:82,leftKneeFlex:6,rightKneeFlex:6}},matchedNotes:n,confidence:"high"}}if(xe(t,["gato","vaca","cat cow","cat-cow"]))return n.push("Movilidad espinal en cuatro apoyos"),{spec:{title:e,posture:"quadruped",prop:"mat",camera:"low_side",frameDelayMs:90,isometricPulse:!1,autoGround:!0,poseA:{...Ue("quadruped"),torsoPitch:18,headPitch:25,pelvisOffsetY:.04},poseB:{...Ue("quadruped"),torsoPitch:-16,headPitch:-28,pelvisOffsetY:-.04}},matchedNotes:n,confidence:"high"};if(xe(t,["superman","espinal","hiperextension"])&&!xe(t,["plancha","plank"]))return n.push("Boca abajo","Extensión lumbar Superman"),{spec:{title:e,posture:"prone",prop:"mat",camera:"low_side",frameDelayMs:85,isometricPulse:!1,autoGround:!1,poseA:Ue("prone"),poseB:{...Ue("prone"),torsoPitch:-24,headPitch:-32,leftArmLift:178,rightArmLift:178,leftHipFlex:-24,rightHipFlex:-24}},matchedNotes:n,confidence:"high"};if(xe(t,["press banca","bench press","press de pecho","aperturas en banco"])){const p=xe(t,["apertura","fly"]);return n.push("Tumbado sobre banco",p?"Aperturas con mancuernas":"Press de pecho con barra"),{spec:{title:e,posture:"supine",prop:p?"dumbbells":"bench",camera:"three_quarter",frameDelayMs:80,isometricPulse:!1,autoGround:!1,poseA:{...Ue("supine"),pelvisOffsetY:.28,leftArmLift:p?78:48,rightArmLift:p?78:48,leftArmOut:p?78:55,rightArmOut:p?78:55,leftElbowFlex:p?22:105,rightElbowFlex:p?22:105,leftHipFlex:25,rightHipFlex:25,leftHipOut:16,rightHipOut:16,leftKneeFlex:95,rightKneeFlex:95},poseB:{...Ue("supine"),pelvisOffsetY:.28,leftArmLift:92,rightArmLift:92,leftArmOut:10,rightArmOut:10,leftElbowFlex:8,rightElbowFlex:8,leftHipFlex:25,rightHipFlex:25,leftHipOut:16,rightHipOut:16,leftKneeFlex:95,rightKneeFlex:95}},matchedNotes:n,confidence:"high"}}if(xe(t,["sombra boxeo","saco boxeo","shadow boxing","heavy bag","uppercut","gancho","jab","boxeo"]))return n.push("Combate / Boxeo","Combinación de guardia y golpeo"),{spec:{title:e,posture:"standing",prop:"gloves",camera:"three_quarter",frameDelayMs:70,isometricPulse:!1,autoGround:!0,poseA:{...Ue("standing"),torsoPitch:8,torsoTwist:-22,leftArmLift:92,leftElbowFlex:12,rightArmLift:65,rightElbowFlex:112,leftHipFlex:18,rightHipFlex:-12,leftKneeFlex:18,rightKneeFlex:18},poseB:{...Ue("standing"),torsoPitch:10,torsoTwist:26,leftArmLift:65,leftElbowFlex:112,rightArmLift:95,rightElbowFlex:14,leftHipFlex:-12,rightHipFlex:18,leftKneeFlex:18,rightKneeFlex:18}},matchedNotes:n,confidence:"high"};if(xe(t,["swing","balanceo"]))return n.push("Potencia de cadera","Kettlebell Swing"),{spec:{title:e,posture:"standing",prop:"kettlebell",camera:"side",frameDelayMs:75,isometricPulse:!1,autoGround:!0,poseA:{...Ue("standing"),pelvisOffsetY:-.18,torsoPitch:48,leftHipFlex:65,rightHipFlex:65,leftKneeFlex:38,rightKneeFlex:38,leftArmLift:20,rightArmLift:20,leftHipOut:16,rightHipOut:16},poseB:{...Ue("standing"),pelvisOffsetY:0,torsoPitch:-4,leftArmLift:92,rightArmLift:92,leftHipOut:16,rightHipOut:16}},matchedNotes:n,confidence:"high"};if(xe(t,["patada tricep","kickback","fondos tricep","tricep dip","fondos"])){const p=xe(t,["fondo","dip"]);return n.push("Fuerza de tríceps",p?"Fondos en banco/cajón":"Extensión de codo inclinado"),{spec:{title:e,posture:"standing",prop:p?"box":"dumbbells",camera:"side",frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:p?{...Ue("standing"),pelvisOffsetY:-.22,leftArmLift:-35,rightArmLift:-35,leftElbowFlex:15,rightElbowFlex:15,leftHipFlex:65,rightHipFlex:65,leftKneeFlex:75,rightKneeFlex:75}:{...Ue("standing"),torsoPitch:45,leftHipFlex:45,rightHipFlex:45,leftKneeFlex:25,rightKneeFlex:25,leftArmLift:-25,rightArmLift:-25,leftElbowFlex:110,rightElbowFlex:110},poseB:p?{...Ue("standing"),pelvisOffsetY:-.38,leftArmLift:-45,rightArmLift:-45,leftElbowFlex:95,rightElbowFlex:95,leftHipFlex:78,rightHipFlex:78,leftKneeFlex:92,rightKneeFlex:92}:{...Ue("standing"),torsoPitch:45,leftHipFlex:45,rightHipFlex:45,leftKneeFlex:25,rightKneeFlex:25,leftArmLift:-38,rightArmLift:-38,leftElbowFlex:6,rightElbowFlex:6}},matchedNotes:n,confidence:"high"}}if(xe(t,["dominada","pullup","pull-up","chin-up"]))return n.push("Barra de dominadas","Tracción vertical completa"),{spec:{title:e,posture:"hanging",prop:"pullup_bar",camera:"front",frameDelayMs:85,isometricPulse:!1,autoGround:!1,poseA:{...Ue("hanging"),pelvisOffsetY:-.04,leftArmLift:172,rightArmLift:172,leftArmOut:24,rightArmOut:24,leftElbowFlex:10,rightElbowFlex:10,leftKneeFlex:32,rightKneeFlex:32},poseB:{...Ue("hanging"),pelvisOffsetY:.28,torsoPitch:-8,leftArmLift:122,rightArmLift:122,leftArmOut:56,rightArmOut:56,leftElbowFlex:122,rightElbowFlex:122,leftKneeFlex:42,rightKneeFlex:42}},matchedNotes:n,confidence:"high"};if(xe(t,["plancha","plank"]))return xe(t,["superman"])?(n.push("Plancha","Extensión alternada brazo/pierna"),{spec:{title:e,posture:"plank",prop:"mat",camera:"low_side",frameDelayMs:90,isometricPulse:!1,autoGround:!0,poseA:{...Ue("plank"),leftArmLift:172,rightHipFlex:-16},poseB:{...Ue("plank"),rightArmLift:172,leftHipFlex:-16}},matchedNotes:n,confidence:"high"}):xe(t,["toque de hombro","shoulder tap","hombros"])?(n.push("Plancha","Toques de hombro alternados"),{spec:{title:e,posture:"plank",prop:"mat",camera:"three_quarter",frameDelayMs:75,isometricPulse:!1,autoGround:!0,poseA:{...Ue("plank"),leftArmLift:105,leftArmOut:-20,leftArmRot:35,leftElbowFlex:120},poseB:{...Ue("plank"),rightArmLift:105,rightArmOut:-20,rightArmRot:35,rightElbowFlex:120}},matchedNotes:n,confidence:"high"}):(n.push("Plancha abdominal en antebrazos"),{spec:{title:e,posture:"plank",prop:"mat",camera:"low_side",frameDelayMs:95,isometricPulse:!0,autoGround:!0,poseA:{...Ue("plank"),leftArmLift:90,rightArmLift:90,leftArmRot:20,rightArmRot:20,leftElbowFlex:88,rightElbowFlex:88,pelvisOffsetY:-.18},poseB:{...Ue("plank"),leftArmLift:90,rightArmLift:90,leftArmRot:20,rightArmRot:20,leftElbowFlex:88,rightElbowFlex:88,pelvisOffsetY:-.15,torsoPitch:3}},matchedNotes:n,confidence:"high"});if(xe(t,["giro ruso","russian twist"])){n.push("Sentado en V","Rotación oblicua de tronco");const p=Ue("seated_row");return{spec:{title:e,posture:"seated_row",prop:o==="none"?"kettlebell":o,camera:"three_quarter",frameDelayMs:78,isometricPulse:!1,autoGround:!0,poseA:{...p,torsoPitch:-24,torsoTwist:-44,leftHipFlex:105,rightHipFlex:105,leftKneeFlex:68,rightKneeFlex:68,leftArmLift:58,rightArmLift:58,leftArmRot:32,rightArmRot:32,leftElbowFlex:75,rightElbowFlex:75},poseB:{...p,torsoPitch:-24,torsoTwist:44,leftHipFlex:105,rightHipFlex:105,leftKneeFlex:68,rightKneeFlex:68,leftArmLift:58,rightArmLift:58,leftArmRot:32,rightArmRot:32,leftElbowFlex:75,rightElbowFlex:75}},matchedNotes:n,confidence:"high"}}let d="standing";xe(t,["boca arriba","tumbado","acostado","abdominal","crunch","hollow","v-up","sit up"])?(d="supine",n.push("Postura boca arriba")):xe(t,["boca abajo","superman","lumbar","espinal"])?(d="prone",n.push("Postura boca abajo")):xe(t,["rodillas","arrodillado","kneeling"])?(d="kneeling",n.push("Postura de rodillas")):xe(t,["sentado","seated"])&&(d=o==="cable_low"?"seated_row":"seated_bench",n.push("Postura sentada")),o==="none"&&d!=="standing"&&(o=Vs(d));const l=Ue(d),u=Ue(d);let c=js(d),h=!1;if(xe(t,["sentadilla","squat","silla"]))if(h=!0,xe(t,["bulgara","bulgarian"]))o="bench",c="side",n.push("Sentadilla búlgara con pie trasero elevado"),l.leftHipFlex=12,l.rightHipFlex=-28,l.rightKneeFlex=62,u.pelvisOffsetY=-.28,u.torsoPitch=14,u.leftHipFlex=82,u.leftKneeFlex=92,u.rightHipFlex=-22,u.rightKneeFlex=98,u.leftArmLift=58,u.rightArmLift=58;else{n.push("Flexión de piernas (sentadilla)");const x=xe(t,["sumo","abierta"]);l.leftHipOut=x?28:8,l.rightHipOut=x?28:8,u.pelvisOffsetY=-.34,u.torsoPitch=18,u.leftHipFlex=82,u.rightHipFlex=a?25:82,u.leftHipOut=x?34:10,u.rightHipOut=x?34:10,u.leftKneeFlex=96,u.rightKneeFlex=a?10:96,u.leftArmLift=65,u.rightArmLift=65,(o==="dumbbells"||o==="kettlebell")&&(l.leftArmLift=45,l.rightArmLift=45,l.leftElbowFlex=95,l.rightElbowFlex=95,u.leftArmLift=55,u.rightArmLift=55,u.leftElbowFlex=95,u.rightElbowFlex=95)}else xe(t,["zancada","estocada","lunge"])?(h=!0,n.push("Zancada"),c="side",u.pelvisOffsetY=-.26,u.leftHipFlex=78,u.leftKneeFlex=85,u.rightHipFlex=-22,u.rightKneeFlex=88,u.leftArmLift=45,u.rightArmLift=45):xe(t,["flexion","pushup","push-up","lagartija"])?(h=!0,d="plank",o="mat",c="low_side",n.push("Flexiones en suelo"),Object.assign(l,Ue("plank")),Object.assign(u,Ue("plank"),{pelvisOffsetY:-.2,leftArmLift:58,rightArmLift:58,leftArmOut:28,rightArmOut:28,leftElbowFlex:105,rightElbowFlex:105})):xe(t,["remo","row"])?(h=!0,o==="none"&&(o="dumbbells"),c="three_quarter",n.push(o==="cable_mid"?"Remo en polea media / banda":"Remo inclinado"),o==="cable_mid"?(l.leftArmLift=82,l.rightArmLift=82,l.leftArmRot=20,l.rightArmRot=20,l.leftElbowFlex=10,l.rightElbowFlex=10,Object.assign(u,l),u.leftArmLift=-12,u.rightArmLift=a?82:-12,u.leftElbowFlex=102,u.rightElbowFlex=a?10:102):(l.pelvisOffsetY=-.06,l.torsoPitch=38,l.headPitch=-25,l.leftHipFlex=42,l.rightHipFlex=42,l.leftKneeFlex=24,l.rightKneeFlex=24,l.leftArmLift=45,l.rightArmLift=45,Object.assign(u,l),u.leftArmLift=-10,u.leftElbowFlex=92,a?(l.rightArmLift=-10,l.rightElbowFlex=92,u.rightArmLift=45,u.rightElbowFlex=10):(u.rightArmLift=-10,u.rightElbowFlex=92))):xe(t,["curl","bicep"])?(h=!0,o==="none"&&(o="dumbbells"),n.push(o==="cable_low"?"Curl de bíceps en polea baja":"Flexión de bíceps"),l.leftArmLift=o==="cable_low"?22:8,l.rightArmLift=o==="cable_low"?22:8,l.leftArmRot=o==="cable_low"?18:0,l.rightArmRot=o==="cable_low"?18:0,l.leftElbowFlex=12,l.rightElbowFlex=a?128:12,Object.assign(u,l),u.leftElbowFlex=128,u.rightElbowFlex=a?12:128):xe(t,["press","hombro","militar","empuje arriba"])?(h=!0,(o==="none"||o==="bench")&&(o="dumbbells"),n.push("Empuje vertical sobre cabeza"),l.leftArmLift=42,l.rightArmLift=42,l.leftArmOut=30,l.rightArmOut=30,l.leftElbowFlex=105,l.rightElbowFlex=105,u.leftArmLift=172,u.rightArmLift=a?42:172,u.leftArmOut=10,u.rightArmOut=a?30:10,u.leftElbowFlex=8,u.rightElbowFlex=a?105:8):xe(t,["lateral","vuelo","pajaro","abduccion brazo"])?(h=!0,o==="none"&&(o="dumbbells"),c="front",n.push("Elevación lateral"),l.leftArmOut=10,l.rightArmOut=10,u.leftArmOut=88,u.rightArmOut=88,u.leftElbowFlex=16,u.rightElbowFlex=16):xe(t,["peso muerto","deadlift","buenos dias","good morning","bisagra"])?(h=!0,c="side",n.push("Bisagra de cadera"),u.pelvisOffsetY=-.06,u.torsoPitch=58,u.headPitch=-28,u.leftHipFlex=58,u.rightHipFlex=58,u.leftKneeFlex=20,u.rightKneeFlex=20,u.leftArmLift=58,u.rightArmLift=58):xe(t,["patada","kick","rodillazo","rodilla"])?(h=!0,c="three_quarter",n.push("Patada / elevación de pierna"),l.leftArmLift=55,l.rightArmLift=55,l.leftElbowFlex=95,l.rightElbowFlex=95,Object.assign(u,l),u.leftHipFlex=95,u.leftKneeFlex=xe(t,["rodilla","knee"])?95:10):xe(t,["salto","jump","tijera","jack","skipping"])?(h=!0,c="front",n.push("Salto dinámico"),u.pelvisOffsetY=.14,u.leftArmOut=145,u.rightArmOut=145,u.leftHipOut=26,u.rightHipOut=26):xe(t,["giro","rotacion","twist","oblicuo"])?(h=!0,n.push("Rotación de tronco"),l.torsoTwist=-38,l.leftArmLift=65,l.rightArmLift=65,l.leftArmRot=24,l.rightArmRot=24,l.leftElbowFlex=45,l.rightElbowFlex=45,Object.assign(u,l),u.torsoTwist=38):xe(t,["abdominal","crunch","encogimiento","sit up"])?(h=!0,d="supine",o="mat",c="low_side",n.push("Flexión abdominal"),Object.assign(l,Ue("supine"),{leftHipFlex:58,rightHipFlex:58,leftKneeFlex:112,rightKneeFlex:112,leftArmLift:90,rightArmLift:90,leftElbowFlex:110,rightElbowFlex:110}),Object.assign(u,l,{torsoPitch:36,headPitch:25})):xe(t,["elevacion","elevar","subir","levantar"])&&(h=!0,n.push("Elevación controlada"),xe(t,["pierna","leg","rodilla"])?(u.leftHipFlex=78,u.rightHipFlex=a?0:78):(u.leftArmLift=155,u.rightArmLift=a?10:155));return s&&h&&(n.push("Variante isométrica"),Object.assign(l,u),u.pelvisOffsetY=Math.min(.35,u.pelvisOffsetY+.02),u.torsoPitch=Math.min(90,u.torsoPitch+2)),{spec:{title:e,posture:d,prop:o,camera:c,frameDelayMs:s?95:80,isometricPulse:s,autoGround:d!=="prone"&&o!=="bench",poseA:l,poseB:u},matchedNotes:n.length>0?n:["Postura base sugerida (ajusta Pose A y Pose B a tu gusto)"],confidence:h?"high":n.length>0?"medium":"low"}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qs="187",Cd=0,Ro=1,Rd=2,Dr=1,Hl=2,qi=3,pi=0,Zt=1,Sn=2,Li=0,Ki=1,Po=2,Fo=3,Lo=4,Pd=5,Pi=100,Fd=101,Ld=102,Nd=103,Dd=104,Id=200,Bd=201,Ud=202,Od=203,Wl=204,Vl=205,kd=206,zd=207,Gd=208,Hd=209,Wd=210,Vd=211,jd=212,qd=213,Xd=214,Qa=0,es=1,ts=2,Yi=3,ns=4,is=5,rs=6,as=7,jl=0,Kd=1,Yd=2,Un=0,ql=1,Xl=2,Kl=3,Xs=4,Yl=5,$l=6,Zl=7,Jl=300,Di=301,$i=302,ma=303,ga=304,ss=1e3,Bn=1001,os=1002,Ot=1003,$d=1004,or=1005,$t=1006,xa=1007,$n=1008,tn=1009,Ql=1010,ec=1011,Zi=1012,Ks=1013,Cn=1014,wn=1015,Rn=1016,Ys=1017,$s=1018,Ii=1020,tc=35902,nc=35899,ic=1021,rc=1022,An=1023,Qn=1026,Zn=1027,ac=1028,Zs=1029,fi=1030,Js=1031,Qs=1033,Ir=33776,Br=33777,Ur=33778,Or=33779,ls=35840,cs=35841,ds=35842,us=35843,hs=36196,ps=37492,fs=37496,ms=37488,gs=37489,$r=37490,xs=37491,bs=37808,vs=37809,_s=37810,Ss=37811,ys=37812,Ms=37813,ws=37814,As=37815,Es=37816,Ts=37817,Cs=37818,Rs=37819,Ps=37820,Fs=37821,Ls=36492,Ns=36494,Ds=36495,Is=36283,Bs=36284,Zr=36285,Us=36286,Zd=3200,Os=0,Jd=1,Yn="",sn="srgb",Jr="srgb-linear",Qr="linear",ht="srgb",ba=7680,Qd=519,eu=512,tu=513,nu=514,sc=515,iu=516,ru=517,oc=518,lc=519,au=35044,No="300 es",pn=2e3,Ji=2001;function su(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ou(){const i=ea("canvas");return i.style.display="block",i}const Do={};function Io(...i){const e="THREE."+i.shift();console.log(e,...i)}function cc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function We(...i){i=cc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=cc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function kr(...i){const e=i.join(" ");e in Do||(Do[e]=!0,We(...i))}function lu(i,e,t){return new Promise(function(n,r){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const cu={[Qa]:Qa,[ts]:rs,[ns]:ns,[Yi]:is,[es]:es,[rs]:ts,[as]:as,[is]:Yi};class gi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}}const Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],va=Math.PI/180,ks=180/Math.PI;function tr(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function du(i,e){return(i%e+e)%e}function _a(i,e,t){return(1-t)*i+t*e}function uu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function eo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hu(i,e){if(e.constructor===Float32Array)return i;const t=eo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function pu(i,e){if(e.constructor===Float32Array)return i;const t=eo(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const co=class co{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};co.prototype.isVector2=!0;let He=co;class xi{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,o){let d=n[r+0],l=n[r+1],u=n[r+2],c=n[r+3],h=a[s+0],p=a[s+1],x=a[s+2],b=a[s+3];if(c!==b||d!==h||l!==p||u!==x){let m=d*h+l*p+u*x+c*b;m<0&&(h=-h,p=-p,x=-x,b=-b,m=-m);let g=1-o;if(m<.9995){const _=Math.acos(m),M=Math.sin(_);g=Math.sin(g*_)/M,o=Math.sin(o*_)/M,d=d*g+h*o,l=l*g+p*o,u=u*g+x*o,c=c*g+b*o}else{d=d*g+h*o,l=l*g+p*o,u=u*g+x*o,c=c*g+b*o;const _=1/Math.sqrt(d*d+l*l+u*u+c*c);d*=_,l*=_,u*=_,c*=_}}e[t]=d,e[t+1]=l,e[t+2]=u,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,r,a,s){const o=n[r],d=n[r+1],l=n[r+2],u=n[r+3],c=a[s],h=a[s+1],p=a[s+2],x=a[s+3];return e[t]=o*x+u*c+d*p-l*h,e[t+1]=d*x+u*h+l*c-o*p,e[t+2]=l*x+u*p+o*h-d*c,e[t+3]=u*x-o*c-d*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,d=Math.sin,l=o(n/2),u=o(r/2),c=o(a/2),h=d(n/2),p=d(r/2),x=d(a/2);switch(s){case"XYZ":this._x=h*u*c+l*p*x,this._y=l*p*c-h*u*x,this._z=l*u*x+h*p*c,this._w=l*u*c-h*p*x;break;case"YXZ":this._x=h*u*c+l*p*x,this._y=l*p*c-h*u*x,this._z=l*u*x-h*p*c,this._w=l*u*c+h*p*x;break;case"ZXY":this._x=h*u*c-l*p*x,this._y=l*p*c+h*u*x,this._z=l*u*x+h*p*c,this._w=l*u*c-h*p*x;break;case"ZYX":this._x=h*u*c-l*p*x,this._y=l*p*c+h*u*x,this._z=l*u*x-h*p*c,this._w=l*u*c+h*p*x;break;case"YZX":this._x=h*u*c+l*p*x,this._y=l*p*c+h*u*x,this._z=l*u*x-h*p*c,this._w=l*u*c-h*p*x;break;case"XZY":this._x=h*u*c-l*p*x,this._y=l*p*c-h*u*x,this._z=l*u*x+h*p*c,this._w=l*u*c+h*p*x;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],o=t[5],d=t[9],l=t[2],u=t[6],c=t[10],h=n+o+c;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-d)*p,this._y=(a-l)*p,this._z=(s-r)*p}else if(n>o&&n>c){const p=2*Math.sqrt(1+n-o-c);this._w=(u-d)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+l)/p}else if(o>c){const p=2*Math.sqrt(1+o-n-c);this._w=(a-l)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(d+u)/p}else{const p=2*Math.sqrt(1+c-n-o);this._w=(s-r)/p,this._x=(a+l)/p,this._y=(d+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,a=e._z,s=e._w,o=t._x,d=t._y,l=t._z,u=t._w;return this._x=n*u+s*o+r*l-a*d,this._y=r*u+s*d+a*o-n*l,this._z=a*u+s*l+n*d-r*o,this._w=s*u-n*o-r*d-a*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,a=-a,s=-s,o=-o);let d=1-t;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);d=Math.sin(d*l)/u,t=Math.sin(t*l)/u,this._x=this._x*d+n*t,this._y=this._y*d+r*t,this._z=this._z*d+a*t,this._w=this._w*d+s*t,this._onChangeCallback()}else this._x=this._x*d+n*t,this._y=this._y*d+r*t,this._z=this._z*d+a*t,this._w=this._w*d+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const uo=class uo{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,o=e.z,d=e.w,l=2*(s*r-o*n),u=2*(o*t-a*r),c=2*(a*n-s*t);return this.x=t+d*l+s*c-o*u,this.y=n+d*u+o*l-a*c,this.z=r+d*c+a*u-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,a=e.z,s=t.x,o=t.y,d=t.z;return this.x=r*d-a*o,this.y=a*s-n*d,this.z=n*o-r*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sa.copy(this).projectOnVector(e),this.sub(Sa)}reflect(e){return this.sub(Sa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};uo.prototype.isVector3=!0;let K=uo;const Sa=new K,Bo=new xi,ho=class ho{constructor(e,t,n,r,a,s,o,d,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,d,l)}set(e,t,n,r,a,s,o,d,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=d,u[6]=n,u[7]=s,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[3],d=n[6],l=n[1],u=n[4],c=n[7],h=n[2],p=n[5],x=n[8],b=r[0],m=r[3],g=r[6],_=r[1],M=r[4],y=r[7],E=r[2],C=r[5],v=r[8];return a[0]=s*b+o*_+d*E,a[3]=s*m+o*M+d*C,a[6]=s*g+o*y+d*v,a[1]=l*b+u*_+c*E,a[4]=l*m+u*M+c*C,a[7]=l*g+u*y+c*v,a[2]=h*b+p*_+x*E,a[5]=h*m+p*M+x*C,a[8]=h*g+p*y+x*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],d=e[6],l=e[7],u=e[8];return t*s*u-t*o*l-n*a*u+n*o*d+r*a*l-r*s*d}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],d=e[6],l=e[7],u=e[8],c=u*s-o*l,h=o*d-u*a,p=l*a-s*d,x=t*c+n*h+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/x;return e[0]=c*b,e[1]=(r*l-u*n)*b,e[2]=(o*n-r*s)*b,e[3]=h*b,e[4]=(u*t-r*d)*b,e[5]=(r*a-o*t)*b,e[6]=p*b,e[7]=(n*d-l*t)*b,e[8]=(s*t-n*a)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,o){const d=Math.cos(a),l=Math.sin(a);return this.set(n*d,n*l,-n*(d*s+l*o)+s+e,-r*l,r*d,-r*(-l*s+d*o)+o+t,0,0,1),this}scale(e,t){return kr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ya.makeScale(e,t)),this}rotate(e){return kr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ya.makeRotation(-e)),this}translate(e,t){return kr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ya.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ho.prototype.isMatrix3=!0;let Ve=ho;const ya=new Ve,Uo=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oo=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fu(){const i={enabled:!0,workingColorSpace:Jr,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===ht&&(r.r=On(r.r),r.g=On(r.g),r.b=On(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===ht&&(r.r=Ni(r.r),r.g=Ni(r.g),r.b=Ni(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Yn?Qr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jr]:{primaries:e,whitePoint:n,transfer:Qr,toXYZ:Uo,fromXYZ:Oo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:Uo,fromXYZ:Oo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),i}const nt=fu();function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ni(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let bi;class mu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bi===void 0&&(bi=ea("canvas")),bi.width=e.width,bi.height=e.height;const r=bi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=bi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ea("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=On(a[s]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(On(t[n]/255)*255):t[n]=On(t[n]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let gu=0;class to{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=tr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Ma(r[s].image)):a.push(Ma(r[s]))}else a=Ma(r);n.url=a}return t||(e.images[this.uuid]=n),n}}function Ma(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let xu=0;const wa=new K;class Kt extends gi{constructor(e=Kt.DEFAULT_IMAGE,t=Kt.DEFAULT_MAPPING,n=Bn,r=Bn,a=$t,s=$n,o=An,d=tn,l=Kt.DEFAULT_ANISOTROPY,u=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=tr(),this.name="",this.source=new to(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=d,this.offset=new He(0,0),this.repeat=new He(1,1),this.center=new He(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wa).x}get height(){return this.source.getSize(wa).y}get depth(){return this.source.getSize(wa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ss:e.x=e.x-Math.floor(e.x);break;case Bn:e.x=e.x<0?0:1;break;case os:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ss:e.y=e.y-Math.floor(e.y);break;case Bn:e.y=e.y<0?0:1;break;case os:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Jl;Kt.DEFAULT_ANISOTROPY=1;const po=class po{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a;const d=e.elements,l=d[0],u=d[4],c=d[8],h=d[1],p=d[5],x=d[9],b=d[2],m=d[6],g=d[10];if(Math.abs(u-h)<.01&&Math.abs(c-b)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(c+b)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,y=(p+1)/2,E=(g+1)/2,C=(u+h)/4,v=(c+b)/4,A=(x+m)/4;return M>y&&M>E?M<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(M),r=C/n,a=v/n):y>E?y<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(y),n=C/r,a=A/r):E<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(E),n=v/a,r=A/a),this.set(n,r,a,t),this}let _=Math.sqrt((m-x)*(m-x)+(c-b)*(c-b)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(m-x)/_,this.y=(c-b)/_,this.z=(h-u)/_,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};po.prototype.isVector4=!0;let Mt=po;class bu extends gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=new Kt({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new to(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class En extends bu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class dc extends Kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class vu extends Kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const ia=class ia{constructor(e,t,n,r,a,s,o,d,l,u,c,h,p,x,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,d,l,u,c,h,p,x,b,m)}set(e,t,n,r,a,s,o,d,l,u,c,h,p,x,b,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=d,g[2]=l,g[6]=u,g[10]=c,g[14]=h,g[3]=p,g[7]=x,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ia().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/vi.setFromMatrixColumn(e,0).length(),a=1/vi.setFromMatrixColumn(e,1).length(),s=1/vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),d=Math.cos(r),l=Math.sin(r),u=Math.cos(a),c=Math.sin(a);if(e.order==="XYZ"){const h=s*u,p=s*c,x=o*u,b=o*c;t[0]=d*u,t[4]=-d*c,t[8]=l,t[1]=p+x*l,t[5]=h-b*l,t[9]=-o*d,t[2]=b-h*l,t[6]=x+p*l,t[10]=s*d}else if(e.order==="YXZ"){const h=d*u,p=d*c,x=l*u,b=l*c;t[0]=h+b*o,t[4]=x*o-p,t[8]=s*l,t[1]=s*c,t[5]=s*u,t[9]=-o,t[2]=p*o-x,t[6]=b+h*o,t[10]=s*d}else if(e.order==="ZXY"){const h=d*u,p=d*c,x=l*u,b=l*c;t[0]=h-b*o,t[4]=-s*c,t[8]=x+p*o,t[1]=p+x*o,t[5]=s*u,t[9]=b-h*o,t[2]=-s*l,t[6]=o,t[10]=s*d}else if(e.order==="ZYX"){const h=s*u,p=s*c,x=o*u,b=o*c;t[0]=d*u,t[4]=x*l-p,t[8]=h*l+b,t[1]=d*c,t[5]=b*l+h,t[9]=p*l-x,t[2]=-l,t[6]=o*d,t[10]=s*d}else if(e.order==="YZX"){const h=s*d,p=s*l,x=o*d,b=o*l;t[0]=d*u,t[4]=b-h*c,t[8]=x*c+p,t[1]=c,t[5]=s*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*c+x,t[10]=h-b*c}else if(e.order==="XZY"){const h=s*d,p=s*l,x=o*d,b=o*l;t[0]=d*u,t[4]=-c,t[8]=l*u,t[1]=h*c+b,t[5]=s*u,t[9]=p*c-x,t[2]=x*c-p,t[6]=o*u,t[10]=b*c+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_u,e,Su)}lookAt(e,t,n){const r=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),Hn.crossVectors(n,Qt),Hn.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),Hn.crossVectors(n,Qt)),Hn.normalize(),lr.crossVectors(Qt,Hn),r[0]=Hn.x,r[4]=lr.x,r[8]=Qt.x,r[1]=Hn.y,r[5]=lr.y,r[9]=Qt.y,r[2]=Hn.z,r[6]=lr.z,r[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[4],d=n[8],l=n[12],u=n[1],c=n[5],h=n[9],p=n[13],x=n[2],b=n[6],m=n[10],g=n[14],_=n[3],M=n[7],y=n[11],E=n[15],C=r[0],v=r[4],A=r[8],N=r[12],L=r[1],I=r[5],B=r[9],j=r[13],F=r[2],q=r[6],$=r[10],k=r[14],G=r[3],P=r[7],z=r[11],V=r[15];return a[0]=s*C+o*L+d*F+l*G,a[4]=s*v+o*I+d*q+l*P,a[8]=s*A+o*B+d*$+l*z,a[12]=s*N+o*j+d*k+l*V,a[1]=u*C+c*L+h*F+p*G,a[5]=u*v+c*I+h*q+p*P,a[9]=u*A+c*B+h*$+p*z,a[13]=u*N+c*j+h*k+p*V,a[2]=x*C+b*L+m*F+g*G,a[6]=x*v+b*I+m*q+g*P,a[10]=x*A+b*B+m*$+g*z,a[14]=x*N+b*j+m*k+g*V,a[3]=_*C+M*L+y*F+E*G,a[7]=_*v+M*I+y*q+E*P,a[11]=_*A+M*B+y*$+E*z,a[15]=_*N+M*j+y*k+E*V,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],o=e[5],d=e[9],l=e[13],u=e[2],c=e[6],h=e[10],p=e[14],x=e[3],b=e[7],m=e[11],g=e[15],_=d*p-l*h,M=o*p-l*c,y=o*h-d*c,E=s*p-l*u,C=s*h-d*u,v=s*c-o*u;return t*(b*_-m*M+g*y)-n*(x*_-m*E+g*C)+r*(x*M-b*E+g*v)-a*(x*y-b*C+m*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],s=e[5],o=e[9],d=e[2],l=e[6],u=e[10];return t*(s*u-o*l)-n*(a*u-o*d)+r*(a*l-s*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],d=e[6],l=e[7],u=e[8],c=e[9],h=e[10],p=e[11],x=e[12],b=e[13],m=e[14],g=e[15],_=t*o-n*s,M=t*d-r*s,y=t*l-a*s,E=n*d-r*o,C=n*l-a*o,v=r*l-a*d,A=u*b-c*x,N=u*m-h*x,L=u*g-p*x,I=c*m-h*b,B=c*g-p*b,j=h*g-p*m,F=_*j-M*B+y*I+E*L-C*N+v*A;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const q=1/F;return e[0]=(o*j-d*B+l*I)*q,e[1]=(r*B-n*j-a*I)*q,e[2]=(b*v-m*C+g*E)*q,e[3]=(h*C-c*v-p*E)*q,e[4]=(d*L-s*j-l*N)*q,e[5]=(t*j-r*L+a*N)*q,e[6]=(m*y-x*v-g*M)*q,e[7]=(u*v-h*y+p*M)*q,e[8]=(s*B-o*L+l*A)*q,e[9]=(n*L-t*B-a*A)*q,e[10]=(x*C-b*y+g*_)*q,e[11]=(c*y-u*C-p*_)*q,e[12]=(o*N-s*I-d*A)*q,e[13]=(t*I-n*N+r*A)*q,e[14]=(b*M-x*E-m*_)*q,e[15]=(u*E-c*M+h*_)*q,this}scale(e){const t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,o=e.y,d=e.z,l=a*s,u=a*o;return this.set(l*s+n,l*o-r*d,l*d+r*o,0,l*o+r*d,u*o+n,u*d-r*s,0,l*d-r*o,u*d+r*s,a*d*d+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,a=t._x,s=t._y,o=t._z,d=t._w,l=a+a,u=s+s,c=o+o,h=a*l,p=a*u,x=a*c,b=s*u,m=s*c,g=o*c,_=d*l,M=d*u,y=d*c,E=n.x,C=n.y,v=n.z;return r[0]=(1-(b+g))*E,r[1]=(p+y)*E,r[2]=(x-M)*E,r[3]=0,r[4]=(p-y)*C,r[5]=(1-(h+g))*C,r[6]=(m+_)*C,r[7]=0,r[8]=(x+M)*v,r[9]=(m-_)*v,r[10]=(1-(h+b))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let s=vi.set(r[0],r[1],r[2]).length();const o=vi.set(r[4],r[5],r[6]).length(),d=vi.set(r[8],r[9],r[10]).length();a<0&&(s=-s),ln.copy(this);const l=1/s,u=1/o,c=1/d;return ln.elements[0]*=l,ln.elements[1]*=l,ln.elements[2]*=l,ln.elements[4]*=u,ln.elements[5]*=u,ln.elements[6]*=u,ln.elements[8]*=c,ln.elements[9]*=c,ln.elements[10]*=c,t.setFromRotationMatrix(ln),n.x=s,n.y=o,n.z=d,this}makePerspective(e,t,n,r,a,s,o=pn,d=!1){const l=this.elements,u=2*a/(t-e),c=2*a/(n-r),h=(t+e)/(t-e),p=(n+r)/(n-r);let x,b;if(d)x=a/(s-a),b=s*a/(s-a);else if(o===pn)x=-(s+a)/(s-a),b=-2*s*a/(s-a);else if(o===Ji)x=-s/(s-a),b=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=c,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,a,s,o=pn,d=!1){const l=this.elements,u=2/(t-e),c=2/(n-r),h=-(t+e)/(t-e),p=-(n+r)/(n-r);let x,b;if(d)x=1/(s-a),b=s/(s-a);else if(o===pn)x=-2/(s-a),b=-(s+a)/(s-a);else if(o===Ji)x=-1/(s-a),b=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=c,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ia.prototype.isMatrix4=!0;let wt=ia;const vi=new K,ln=new wt,_u=new K(0,0,0),Su=new K(1,1,1),Hn=new K,lr=new K,Qt=new K,ko=new wt,zo=new xi;class ei{constructor(e=0,t=0,n=0,r=ei.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,a=r[0],s=r[4],o=r[8],d=r[1],l=r[5],u=r[9],c=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(d,l)):(this._y=Math.atan2(-c,a),this._z=0);break;case"ZXY":this._x=Math.asin(tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-c,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(d,a));break;case"ZYX":this._y=Math.asin(-tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(d,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-c,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-tt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,p),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ko.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ko,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zo.setFromEuler(this),this.setFromQuaternion(zo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ei.DEFAULT_ORDER="XYZ";class uc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let yu=0;const Go=new K,_i=new xi,Fn=new wt,cr=new K,zi=new K,Mu=new K,wu=new xi,Ho=new K(1,0,0),Wo=new K(0,1,0),Vo=new K(0,0,1),jo={type:"added"},Au={type:"removed"},Si={type:"childadded",child:null},Aa={type:"childremoved",child:null};class kt extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kt.DEFAULT_UP.clone();const e=new K,t=new ei,n=new xi,r=new K(1,1,1);function a(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new wt},normalMatrix:{value:new Ve}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _i.setFromAxisAngle(e,t),this.quaternion.multiply(_i),this}rotateOnWorldAxis(e,t){return _i.setFromAxisAngle(e,t),this.quaternion.premultiply(_i),this}rotateX(e){return this.rotateOnAxis(Ho,e)}rotateY(e){return this.rotateOnAxis(Wo,e)}rotateZ(e){return this.rotateOnAxis(Vo,e)}translateOnAxis(e,t){return Go.copy(e).applyQuaternion(this.quaternion),this.position.add(Go.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ho,e)}translateY(e){return this.translateOnAxis(Wo,e)}translateZ(e){return this.translateOnAxis(Vo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?cr.copy(e):cr.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(zi,cr,this.up):Fn.lookAt(cr,zi,this.up),this.quaternion.setFromRotationMatrix(Fn),r&&(Fn.extractRotation(r.matrixWorld),_i.setFromRotationMatrix(Fn),this.quaternion.premultiply(_i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jo),Si.child=e,this.dispatchEvent(Si),Si.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Au),Aa.child=e,this.dispatchEvent(Aa),Aa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jo),Si.child=e,this.dispatchEvent(Si),Si.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,e,Mu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,wu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,d){return o[d.uuid]===void 0&&(o[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const d=o.shapes;if(Array.isArray(d))for(let l=0,u=d.length;l<u;l++){const c=d[l];a(e.shapes,c)}else a(e.shapes,d)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let d=0,l=this.material.length;d<l;d++)o.push(a(e.materials,this.material[d]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const d=this.animations[o];r.animations.push(a(e.animations,d))}}if(t){const o=s(e.geometries),d=s(e.materials),l=s(e.textures),u=s(e.images),c=s(e.shapes),h=s(e.skeletons),p=s(e.animations),x=s(e.nodes);o.length>0&&(n.geometries=o),d.length>0&&(n.materials=d),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),c.length>0&&(n.shapes=c),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=r,n;function s(o){const d=[];for(const l in o){const u=o[l];delete u.metadata,d.push(u)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}kt.DEFAULT_UP=new K(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class vt extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Eu={type:"move"};class Ea{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null;const o=this._targetRay,d=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(const b of e.hand.values()){const m=t.getJointPose(b,n),g=this._getHandJoint(l,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const u=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],h=u.position.distanceTo(c.position),p=.02,x=.005;l.inputState.pinching&&h>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Eu)))}return o!==null&&(o.visible=r!==null),d!==null&&(d.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const hc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},dr={h:0,s:0,l:0};function Ta(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class it{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=nt.workingColorSpace){if(e=du(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=Ta(s,a,e+1/3),this.g=Ta(s,a,e),this.b=Ta(s,a,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t=sn){function n(a){a!==void 0&&parseFloat(a)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){const n=hc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=On(e.r),this.g=On(e.g),this.b=On(e.b),this}copyLinearToSRGB(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return nt.workingToColorSpace(Wt.copy(this),e),Math.round(tt(Wt.r*255,0,255))*65536+Math.round(tt(Wt.g*255,0,255))*256+Math.round(tt(Wt.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Wt.copy(this),t);const n=Wt.r,r=Wt.g,a=Wt.b,s=Math.max(n,r,a),o=Math.min(n,r,a);let d,l;const u=(o+s)/2;if(o===s)d=0,l=0;else{const c=s-o;switch(l=u<=.5?c/(s+o):c/(2-s-o),s){case n:d=(r-a)/c+(r<a?6:0);break;case r:d=(a-n)/c+2;break;case a:d=(n-r)/c+4;break}d/=6}return e.h=d,e.s=l,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=sn){nt.workingToColorSpace(Wt.copy(this),e);const t=Wt.r,n=Wt.g,r=Wt.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(dr);const n=_a(Wn.h,dr.h,t),r=_a(Wn.s,dr.s,t),a=_a(Wn.l,dr.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wt=new it;it.NAMES=hc;class Tu extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const cn=new K,Ln=new K,Ca=new K,Nn=new K,yi=new K,Mi=new K,qo=new K,Ra=new K,Pa=new K,Fa=new K,La=new Mt,Na=new Mt,Da=new Mt;class hn{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),cn.subVectors(e,t),r.cross(cn);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){cn.subVectors(r,t),Ln.subVectors(n,t),Ca.subVectors(e,t);const s=cn.dot(cn),o=cn.dot(Ln),d=cn.dot(Ca),l=Ln.dot(Ln),u=Ln.dot(Ca),c=s*l-o*o;if(c===0)return a.set(0,0,0),null;const h=1/c,p=(l*d-o*u)*h,x=(s*u-o*d)*h;return a.set(1-p-x,x,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(e,t,n,r,a,s,o,d){return this.getBarycoord(e,t,n,r,Nn)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(a,Nn.x),d.addScaledVector(s,Nn.y),d.addScaledVector(o,Nn.z),d)}static getInterpolatedAttribute(e,t,n,r,a,s){return La.setScalar(0),Na.setScalar(0),Da.setScalar(0),La.fromBufferAttribute(e,t),Na.fromBufferAttribute(e,n),Da.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(La,a.x),s.addScaledVector(Na,a.y),s.addScaledVector(Da,a.z),s}static isFrontFacing(e,t,n,r){return cn.subVectors(n,t),Ln.subVectors(e,t),cn.cross(Ln).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),cn.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return hn.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,a=this.c;let s,o;yi.subVectors(r,n),Mi.subVectors(a,n),Ra.subVectors(e,n);const d=yi.dot(Ra),l=Mi.dot(Ra);if(d<=0&&l<=0)return t.copy(n);Pa.subVectors(e,r);const u=yi.dot(Pa),c=Mi.dot(Pa);if(u>=0&&c<=u)return t.copy(r);const h=d*c-u*l;if(h<=0&&d>=0&&u<=0&&d-u>0)return s=d/(d-u),t.copy(n).addScaledVector(yi,s);Fa.subVectors(e,a);const p=yi.dot(Fa),x=Mi.dot(Fa);if(x>=0&&p<=x)return t.copy(a);const b=p*l-d*x;if(b<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(Mi,o);const m=u*x-p*c;if(m<=0&&c-u>=0&&p-x>=0)return qo.subVectors(a,r),o=(c-u)/(c-u+(p-x)),t.copy(r).addScaledVector(qo,o);const g=1/(m+b+h);return s=b*g,o=h*g,t.copy(n).addScaledVector(yi,s).addScaledVector(Mi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class nr{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,dn):dn.fromBufferAttribute(a,s),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ur.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)),ur.applyMatrix4(e.matrixWorld),this.union(ur)}const r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gi),hr.subVectors(this.max,Gi),wi.subVectors(e.a,Gi),Ai.subVectors(e.b,Gi),Ei.subVectors(e.c,Gi),Vn.subVectors(Ai,wi),jn.subVectors(Ei,Ai),ri.subVectors(wi,Ei);let t=[0,-Vn.z,Vn.y,0,-jn.z,jn.y,0,-ri.z,ri.y,Vn.z,0,-Vn.x,jn.z,0,-jn.x,ri.z,0,-ri.x,-Vn.y,Vn.x,0,-jn.y,jn.x,0,-ri.y,ri.x,0];return!Ia(t,wi,Ai,Ei,hr)||(t=[1,0,0,0,1,0,0,0,1],!Ia(t,wi,Ai,Ei,hr))?!1:(pr.crossVectors(Vn,jn),t=[pr.x,pr.y,pr.z],Ia(t,wi,Ai,Ei,hr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Dn=[new K,new K,new K,new K,new K,new K,new K,new K],dn=new K,ur=new nr,wi=new K,Ai=new K,Ei=new K,Vn=new K,jn=new K,ri=new K,Gi=new K,hr=new K,pr=new K,ai=new K;function Ia(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){ai.fromArray(i,a);const o=r.x*Math.abs(ai.x)+r.y*Math.abs(ai.y)+r.z*Math.abs(ai.z),d=e.dot(ai),l=t.dot(ai),u=n.dot(ai);if(Math.max(-Math.max(d,l,u),Math.min(d,l,u))>o)return!1}return!0}const Pt=new K,fr=new He;let Cu=0;class ui extends gi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=au,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=e!==void 0?eo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix3(e),this.setXY(t,fr.x,fr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):pu(e,this.array)}}class pc extends ui{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class fc extends ui{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class lt extends ui{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Ru=new nr,Hi=new K,Ba=new K;class no{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Ru.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hi.subVectors(e,this.center);const t=Hi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Hi,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ba.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hi.copy(e.center).add(Ba)),this.expandByPoint(Hi.copy(e.center).sub(Ba))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Pu=0;const rn=new wt,Ua=new kt,Ti=new K,en=new nr,Wi=new nr,It=new K;class Jt extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(su(e)?fc:pc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Ve().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,n){return rn.makeTranslation(e,t,n),this.applyMatrix4(rn),this}scale(e,t,n){return rn.makeScale(e,t,n),this.applyMatrix4(rn),this}lookAt(e){return Ua.lookAt(e),Ua.updateMatrix(),this.applyMatrix4(Ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ti).negate(),this.translate(Ti.x,Ti.y,Ti.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,a=e.length;r<a;r++){const s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new lt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const a=t[n];en.setFromBufferAttribute(a),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new no);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(e){const n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){const o=t[a];Wi.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors(en.min,Wi.min),en.expandByPoint(It),It.addVectors(en.max,Wi.max),en.expandByPoint(It)):(en.expandByPoint(Wi.min),en.expandByPoint(Wi.max))}en.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)It.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(It));if(t)for(let a=0,s=t.length;a<s;a++){const o=t[a],d=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)It.fromBufferAttribute(o,l),d&&(Ti.fromBufferAttribute(e,l),It.add(Ti)),r=Math.max(r,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,a=t.uv;let s=this.getAttribute("tangent");(s===void 0||s.count!==n.count)&&(s=new ui(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));const o=[],d=[],l=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new K,d[N]=new K;const u=new K,c=new K,h=new K,p=new He,x=new He,b=new He,m=new K,g=new K;function _(N,L,I){l[N]=l[L]=l[I]=1,u.fromBufferAttribute(n,N),c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,I),p.fromBufferAttribute(a,N),x.fromBufferAttribute(a,L),b.fromBufferAttribute(a,I),c.sub(u),h.sub(u),x.sub(p),b.sub(p);const B=1/(x.x*b.y-b.x*x.y);isFinite(B)&&(m.copy(c).multiplyScalar(b.y).addScaledVector(h,-x.y).multiplyScalar(B),g.copy(h).multiplyScalar(x.x).addScaledVector(c,-b.x).multiplyScalar(B),o[N].add(m),o[L].add(m),o[I].add(m),d[N].add(g),d[L].add(g),d[I].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let N=0,L=M.length;N<L;++N){const I=M[N],B=I.start,j=I.count;for(let F=B,q=B+j;F<q;F+=3)_(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const y=new K,E=new K,C=new K,v=new K;function A(N){C.fromBufferAttribute(r,N),v.copy(C);const L=o[N];y.copy(L),y.sub(C.multiplyScalar(C.dot(L))).normalize(),E.crossVectors(v,L);const B=E.dot(d[N])<0?-1:1;s.setXYZW(N,y.x,y.y,y.z,B)}for(let N=0,L=n.count;N<L;++N)l[N]&&A(N);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ui(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const r=new K,a=new K,s=new K,o=new K,d=new K,l=new K,u=new K,c=new K;if(e)for(let h=0,p=e.count;h<p;h+=3){const x=e.getX(h+0),b=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,b),s.fromBufferAttribute(t,m),u.subVectors(s,a),c.subVectors(r,a),u.cross(c),o.fromBufferAttribute(n,x),d.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),o.add(u),d.add(u),l.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(b,d.x,d.y,d.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),a.fromBufferAttribute(t,h+1),s.fromBufferAttribute(t,h+2),u.subVectors(s,a),c.subVectors(r,a),u.cross(c),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(o,d){const l=o.array,u=o.itemSize,c=o.normalized,h=new l.constructor(d.length*u);let p=0,x=0;for(let b=0,m=d.length;b<m;b++){o.isInterleavedBufferAttribute?p=d[b]*o.data.stride+o.offset:p=d[b]*u;for(let g=0;g<u;g++)h[x++]=l[p++]}return new ui(h,u,c)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Jt,n=this.index.array,r=this.attributes;for(const o in r){const d=r[o],l=e(d,n);t.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const d=[],l=a[o];for(let u=0,c=l.length;u<c;u++){const h=l[u],p=e(h,n);d.push(p)}t.morphAttributes[o]=d}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,d=s.length;o<d;o++){const l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const d=this.parameters;for(const l in d)d[l]!==void 0&&(e[l]=d[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const d in n){const l=n[d];e.data.attributes[d]=l.toJSON(e.data)}const r={};let a=!1;for(const d in this.morphAttributes){const l=this.morphAttributes[d],u=[];for(let c=0,h=l.length;c<h;c++){const p=l[c];u.push(p.toJSON(e.data))}u.length>0&&(r[d]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(t))}const a=e.morphAttributes;for(const l in a){const u=[],c=a[l];for(let h=0,p=c.length;h<p;h++)u.push(c[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let l=0,u=s.length;l<u;l++){const c=s[l];this.addGroup(c.start,c.count,c.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Oa=new K,Fu=new K,Lu=new Ve;class Kn{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Oa.subVectors(n,t).cross(Fu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(Oa),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Lu.getNormalMatrix(e),r=this.coplanarPoint(Oa).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Nu=0;class ir extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=Ki,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wl,this.blendDst=Vl,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ba,this.stencilZFail=ba,this.stencilZPass=ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){const s=[];for(const o in a){const d=a[o];delete d.metadata,s.push(d)}return s}if(t){const a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new He().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new He().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const In=new K,ka=new K,mr=new K,gr=new K;class Du{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ka.copy(e).add(t).multiplyScalar(.5),mr.copy(t).sub(e).normalize(),gr.copy(this.origin).sub(ka);const a=e.distanceTo(t)*.5,s=-this.direction.dot(mr),o=gr.dot(this.direction),d=-gr.dot(mr),l=gr.lengthSq(),u=Math.abs(1-s*s);let c,h,p,x;if(u>0)if(c=s*d-o,h=s*o-d,x=a*u,c>=0)if(h>=-x)if(h<=x){const b=1/u;c*=b,h*=b,p=c*(c+s*h+2*o)+h*(s*c+h+2*d)+l}else h=a,c=Math.max(0,-(s*h+o)),p=-c*c+h*(h+2*d)+l;else h=-a,c=Math.max(0,-(s*h+o)),p=-c*c+h*(h+2*d)+l;else h<=-x?(c=Math.max(0,-(-s*a+o)),h=c>0?-a:Math.min(Math.max(-a,-d),a),p=-c*c+h*(h+2*d)+l):h<=x?(c=0,h=Math.min(Math.max(-a,-d),a),p=h*(h+2*d)+l):(c=Math.max(0,-(s*a+o)),h=c>0?a:Math.min(Math.max(-a,-d),a),p=-c*c+h*(h+2*d)+l);else h=s>0?-a:a,c=Math.max(0,-(s*h+o)),p=-c*c+h*(h+2*d)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(ka).addScaledVector(mr,h),p}intersectSphere(e,t){if(e.radius<0)return null;In.subVectors(e.center,this.origin);const n=In.dot(this.direction),r=In.dot(In)-n*n,a=e.radius*e.radius;if(r>a)return null;const s=Math.sqrt(a-r),o=n-s,d=n+s;return d<0?null:o<0?this.at(d,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,o,d;const l=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(a=(e.min.y-h.y)*u,s=(e.max.y-h.y)*u):(a=(e.max.y-h.y)*u,s=(e.min.y-h.y)*u),n>s||a>r||((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),c>=0?(o=(e.min.z-h.z)*c,d=(e.max.z-h.z)*c):(o=(e.max.z-h.z)*c,d=(e.min.z-h.z)*c),n>d||o>r)||((o>n||n!==n)&&(n=o),(d<r||r!==r)&&(r=d),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,r,a){const s=this.origin,o=this.direction,d=o.x,l=o.y,u=o.z,c=e.x-s.x,h=e.y-s.y,p=e.z-s.z,x=t.x-s.x,b=t.y-s.y,m=t.z-s.z,g=n.x-s.x,_=n.y-s.y,M=n.z-s.z,y=Math.abs(d),E=Math.abs(l),C=Math.abs(u);let v,A,N,L,I,B,j,F,q,$,k,G;if(y>=E&&y>=C?(N=d,B=c,q=x,G=g,d>=0?(v=l,A=u,L=h,I=p,j=b,F=m,$=_,k=M):(v=u,A=l,L=p,I=h,j=m,F=b,$=M,k=_)):E>=C?(N=l,B=h,q=b,G=_,l>=0?(v=u,A=d,L=p,I=c,j=m,F=x,$=M,k=g):(v=d,A=u,L=c,I=p,j=x,F=m,$=g,k=M)):(N=u,B=p,q=m,G=M,u>=0?(v=d,A=l,L=c,I=h,j=x,F=b,$=g,k=_):(v=l,A=d,L=h,I=c,j=b,F=x,$=_,k=g)),N===0)return null;const P=v/N,z=A/N,V=1/N,re=L-P*B,se=I-z*B,H=j-P*q,ae=F-z*q,le=$-P*G,Re=k-z*G,de=le*ae-Re*H,Fe=re*Re-se*le,$e=H*se-ae*re;if(r){if(de<0||Fe<0||$e<0)return null}else if((de<0||Fe<0||$e<0)&&(de>0||Fe>0||$e>0))return null;const Be=de+Fe+$e;if(Be===0)return null;const Je=V*(de*B+Fe*q+$e*G);return(Be>0?Je<0:Je>0)?null:this.at(Je/Be,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mc extends ir{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Xo=new wt,si=new Du,xr=new no,Ko=new K,br=new K,vr=new K,_r=new K,za=new K,Sr=new K,Yo=new K,yr=new K;class ze extends kt{constructor(e=new Jt,t=new mc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(a&&o){Sr.set(0,0,0);for(let d=0,l=a.length;d<l;d++){const u=o[d],c=a[d];u!==0&&(za.fromBufferAttribute(c,e),s?Sr.addScaledVector(za,u):Sr.addScaledVector(za.sub(t),u))}t.add(Sr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(a),si.copy(e.ray).recast(e.near),!(xr.containsPoint(si.origin)===!1&&(si.intersectSphere(xr,Ko)===null||si.origin.distanceToSquared(Ko)>(e.far-e.near)**2))&&(Xo.copy(a).invert(),si.copy(e.ray).applyMatrix4(Xo),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,si)))}_computeIntersections(e,t,n){let r;const a=this.geometry,s=this.material,o=a.index,d=a.attributes.position,l=a.attributes.uv,u=a.attributes.uv1,c=a.attributes.normal,h=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let x=0,b=h.length;x<b;x++){const m=h[x],g=s[m.materialIndex],_=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,E=M;y<E;y+=3){const C=o.getX(y),v=o.getX(y+1),A=o.getX(y+2);r=Mr(this,g,e,n,l,u,c,C,v,A),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const x=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let m=x,g=b;m<g;m+=3){const _=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);r=Mr(this,s,e,n,l,u,c,_,M,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(d!==void 0)if(Array.isArray(s))for(let x=0,b=h.length;x<b;x++){const m=h[x],g=s[m.materialIndex],_=Math.max(m.start,p.start),M=Math.min(d.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,E=M;y<E;y+=3){const C=y,v=y+1,A=y+2;r=Mr(this,g,e,n,l,u,c,C,v,A),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const x=Math.max(0,p.start),b=Math.min(d.count,p.start+p.count);for(let m=x,g=b;m<g;m+=3){const _=m,M=m+1,y=m+2;r=Mr(this,s,e,n,l,u,c,_,M,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Iu(i,e,t,n,r,a,s,o){let d;if(e.side===Zt?d=n.intersectTriangle(s,a,r,!0,o):d=n.intersectTriangle(r,a,s,e.side===pi,o),d===null)return null;yr.copy(o),yr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(yr);return l<t.near||l>t.far?null:{distance:l,point:yr.clone(),object:i}}function Mr(i,e,t,n,r,a,s,o,d,l){i.getVertexPosition(o,br),i.getVertexPosition(d,vr),i.getVertexPosition(l,_r);const u=Iu(i,e,t,n,br,vr,_r,Yo);if(u){const c=new K;hn.getBarycoord(Yo,br,vr,_r,c),r&&(u.uv=hn.getInterpolatedAttribute(r,o,d,l,c,new He)),a&&(u.uv1=hn.getInterpolatedAttribute(a,o,d,l,c,new He)),s&&(u.normal=hn.getInterpolatedAttribute(s,o,d,l,c,new K),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:d,c:l,normal:new K,materialIndex:0};hn.getNormal(br,vr,_r,h.normal),u.face=h,u.barycoord=c}return u}class Bu extends Kt{constructor(e=null,t=1,n=1,r,a,s,o,d,l=Ot,u=Ot,c,h){super(null,s,o,d,l,u,r,a,c,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const oi=new no,Uu=new He(.5,.5),wr=new K;class Qi{constructor(e=new Kn,t=new Kn,n=new Kn,r=new Kn,a=new Kn,s=new Kn){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pn,n=!1){const r=this.planes,a=e.elements,s=a[0],o=a[1],d=a[2],l=a[3],u=a[4],c=a[5],h=a[6],p=a[7],x=a[8],b=a[9],m=a[10],g=a[11],_=a[12],M=a[13],y=a[14],E=a[15];if(r[0].setComponents(l-s,p-u,g-x,E-_).normalize(),r[1].setComponents(l+s,p+u,g+x,E+_).normalize(),r[2].setComponents(l+o,p+c,g+b,E+M).normalize(),r[3].setComponents(l-o,p-c,g-b,E-M).normalize(),n)r[4].setComponents(d,h,m,y).normalize(),r[5].setComponents(l-d,p-h,g-m,E-y).normalize();else if(r[4].setComponents(l-d,p-h,g-m,E-y).normalize(),t===pn)r[5].setComponents(l+d,p+h,g+m,E+y).normalize();else if(t===Ji)r[5].setComponents(d,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(e){oi.center.set(0,0,0);const t=Uu.distanceTo(e.center);return oi.radius=.7071067811865476+t,oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(wr.x=r.normal.x>0?e.max.x:e.min.x,wr.y=r.normal.y>0?e.max.y:e.min.y,wr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const $o=new wt;class io{constructor(){this.coordinateSystem=pn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const a=t[r];$o.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new Qi),n[r].setFromProjectionMatrix($o,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Qi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new io().copy(this)}}class gc extends Kt{constructor(e=[],t=Di,n,r,a,s,o,d,l,u){super(e,t,n,r,a,s,o,d,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Bi extends Kt{constructor(e,t,n=Cn,r,a,s,o=Ot,d=Ot,l,u=Qn,c=1){if(u!==Qn&&u!==Zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:c};super(h,r,a,s,o,d,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new to(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class xc extends Bi{constructor(e,t=Cn,n=Di,r,a,s=Ot,o=Ot,d,l=Qn){const u={width:e,height:e,depth:1},c=[u,u,u,u,u,u];super(e,e,t,n,r,a,s,o,d,l),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class bc extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Bt extends Jt{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};const o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);const d=[],l=[],u=[],c=[];let h=0,p=0;x("z","y","x",-1,-1,n,t,e,s,a,0),x("z","y","x",1,-1,n,t,-e,s,a,1),x("x","z","y",1,1,e,n,t,r,s,2),x("x","z","y",1,-1,e,n,-t,r,s,3),x("x","y","z",1,-1,e,t,n,r,a,4),x("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(d),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(c,2));function x(b,m,g,_,M,y,E,C,v,A,N){const L=y/v,I=E/A,B=y/2,j=E/2,F=C/2,q=v+1,$=A+1;let k=0,G=0;const P=new K;for(let z=0;z<$;z++){const V=z*I-j;for(let re=0;re<q;re++){const se=re*L-B;P[b]=se*_,P[m]=V*M,P[g]=F,l.push(P.x,P.y,P.z),P[b]=0,P[m]=0,P[g]=C>0?1:-1,u.push(P.x,P.y,P.z),c.push(re/v),c.push(1-z/A),k+=1}}for(let z=0;z<A;z++)for(let V=0;V<v;V++){const re=h+V+q*z,se=h+V+q*(z+1),H=h+(V+1)+q*(z+1),ae=h+(V+1)+q*z;d.push(re,se,ae),d.push(se,H,ae),G+=6}o.addGroup(p,G,N),p+=G,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ta extends Jt{constructor(e=1,t=1,n=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));const s=[],o=[],d=[],l=[],u=t/2,c=Math.PI/2*e,h=t,p=2*c+h,x=n*2+a,b=r+1,m=new K,g=new K;for(let _=0;_<=x;_++){let M=0,y=0,E=0,C=0;if(_<=n){const N=_/n,L=N*Math.PI/2;y=-u-e*Math.cos(L),E=e*Math.sin(L),C=-e*Math.cos(L),M=N*c}else if(_<=n+a){const N=(_-n)/a;y=-u+N*t,E=e,C=0,M=c+N*h}else{const N=(_-n-a)/n,L=N*Math.PI/2;y=u+e*Math.sin(L),E=e*Math.cos(L),C=e*Math.sin(L),M=c+h+N*c}const v=Math.max(0,Math.min(1,M/p));let A=0;_===0?A=.5/r:_===x&&(A=-.5/r);for(let N=0;N<=r;N++){const L=N/r,I=L*Math.PI*2,B=Math.sin(I),j=Math.cos(I);g.x=-E*j,g.y=y,g.z=E*B,o.push(g.x,g.y,g.z),m.set(-E*j,C,E*B),m.normalize(),d.push(m.x,m.y,m.z),l.push(L+A,v)}if(_>0){const N=(_-1)*b;for(let L=0;L<r;L++){const I=N+L,B=N+L+1,j=_*b+L,F=_*b+L+1;s.push(I,B,j),s.push(B,F,j)}}}this.setIndex(s),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ta(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class ro extends Jt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const a=[],s=[],o=[],d=[],l=new K,u=new He;s.push(0,0,0),o.push(0,0,1),d.push(.5,.5);for(let c=0,h=3;c<=t;c++,h+=3){const p=n+c/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),s.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(s[h]/e+1)/2,u.y=(s[h+1]/e+1)/2,d.push(u.x,u.y)}for(let c=1;c<=t;c++)a.push(c,c+1,0);this.setIndex(a),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ro(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Vt extends Jt{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,o=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:d};const l=this;r=Math.floor(r),a=Math.floor(a);const u=[],c=[],h=[],p=[];let x=0;const b=[],m=n/2;let g=0;_(),s===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(p,2));function _(){const y=new K,E=new K;let C=0;const v=(t-e)/n;for(let A=0;A<=a;A++){const N=[],L=A/a,I=L*(t-e)+e;for(let B=0;B<=r;B++){const j=B/r,F=j*d+o,q=Math.sin(F),$=Math.cos(F);E.x=I*q,E.y=-L*n+m,E.z=I*$,c.push(E.x,E.y,E.z),y.set(q,v,$).normalize(),h.push(y.x,y.y,y.z),p.push(j,1-L),N.push(x++)}b.push(N)}for(let A=0;A<r;A++)for(let N=0;N<a;N++){const L=b[N][A],I=b[N+1][A],B=b[N+1][A+1],j=b[N][A+1];(e>0||N!==0)&&(u.push(L,I,j),C+=3),(t>0||N!==a-1)&&(u.push(I,B,j),C+=3)}l.addGroup(g,C,0),g+=C}function M(y){const E=x,C=new He,v=new K;let A=0;const N=y===!0?e:t,L=y===!0?1:-1;for(let B=1;B<=r;B++)c.push(0,m*L,0),h.push(0,L,0),p.push(.5,.5),x++;const I=x;for(let B=0;B<=r;B++){const F=B/r*d+o,q=Math.cos(F),$=Math.sin(F);v.x=N*$,v.y=m*L,v.z=N*q,c.push(v.x,v.y,v.z),h.push(0,L,0),C.x=q*.5+.5,C.y=$*.5*L+.5,p.push(C.x,C.y),x++}for(let B=0;B<r;B++){const j=E+B,F=I+B;y===!0?u.push(F,F+1,j):u.push(F+1,F,j),A+=3}l.addGroup(g,A,y===!0?1:2),g+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class aa extends Jt{constructor(e=[new He(0,-.5),new He(.5,0),new He(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=tt(r,0,Math.PI*2);const a=[],s=[],o=[],d=[],l=[],u=1/t,c=new K,h=new He,p=new K,x=new K,b=new K;let m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,p.x=g*1,p.y=-m,p.z=g*0,b.copy(p),p.normalize(),d.push(p.x,p.y,p.z);break;case e.length-1:b.normalize(),d.push(b.x,b.y,b.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,p.x=g*1,p.y=-m,p.z=g*0,x.copy(p),p.x+=b.x,p.y+=b.y,p.z+=b.z,p.normalize(),d.push(p.x,p.y,p.z),b.copy(x)}for(let _=0;_<=t;_++){const M=n+_*u*r,y=Math.sin(M),E=Math.cos(M);for(let C=0;C<=e.length-1;C++){c.x=e[C].x*y,c.y=e[C].y,c.z=e[C].x*E,s.push(c.x,c.y,c.z),h.x=_/t,h.y=C/(e.length-1),o.push(h.x,h.y);const v=d[3*C+0]*y,A=d[3*C+1],N=d[3*C+0]*E;l.push(v,A,N)}}for(let _=0;_<t;_++)for(let M=0;M<e.length-1;M++){const y=M+_*e.length,E=y,C=y+e.length,v=y+e.length+1,A=y+1;a.push(E,C,A),a.push(v,A,C)}this.setIndex(a),this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(o,2)),this.setAttribute("normal",new lt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new aa(e.points,e.segments,e.phiStart,e.phiLength)}}class sa extends Jt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const a=e/2,s=t/2,o=Math.floor(n),d=Math.floor(r),l=o+1,u=d+1,c=e/o,h=t/d,p=[],x=[],b=[],m=[];for(let g=0;g<u;g++){const _=g*h-s;for(let M=0;M<l;M++){const y=M*c-a;x.push(y,-_,0),b.push(0,0,1),m.push(M/o),m.push(1-g/d)}}for(let g=0;g<d;g++)for(let _=0;_<o;_++){const M=_+l*g,y=_+l*(g+1),E=_+1+l*(g+1),C=_+1+l*g;p.push(M,y,C),p.push(y,E,C)}this.setIndex(p),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(b,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sa(e.width,e.height,e.widthSegments,e.heightSegments)}}class ao extends Jt{constructor(e=.5,t=1,n=32,r=1,a=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n),r=Math.max(1,r);const o=[],d=[],l=[],u=[];let c=e;const h=(t-e)/r,p=new K,x=new He;for(let b=0;b<=r;b++){for(let m=0;m<=n;m++){const g=a+m/n*s;p.x=c*Math.cos(g),p.y=c*Math.sin(g),d.push(p.x,p.y,p.z),l.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,u.push(x.x,x.y)}c+=h}for(let b=0;b<r;b++){const m=b*(n+1);for(let g=0;g<n;g++){const _=g+m,M=_,y=_+n+1,E=_+n+2,C=_+1;o.push(M,y,C),o.push(y,E,C)}}this.setIndex(o),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ao(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class bn extends Jt{constructor(e=1,t=32,n=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const d=Math.min(s+o,Math.PI);let l=0;const u=[],c=new K,h=new K,p=[],x=[],b=[],m=[];for(let g=0;g<=n;g++){const _=[],M=g/n,y=s+M*o,E=e*Math.cos(y),C=Math.sqrt(e*e-E*E);let v=0;g===0&&s===0?v=.5/t:g===n&&d===Math.PI&&(v=-.5/t);for(let A=0;A<=t;A++){const N=A/t,L=r+N*a;c.x=-C*Math.cos(L),c.y=E,c.z=C*Math.sin(L),x.push(c.x,c.y,c.z),h.copy(c).normalize(),b.push(h.x,h.y,h.z),m.push(N+v,1-M),_.push(l++)}u.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){const M=u[g][_+1],y=u[g][_],E=u[g+1][_],C=u[g+1][_+1];(g!==0||s>0)&&p.push(M,y,C),(g!==n-1||d<Math.PI)&&p.push(y,E,C)}this.setIndex(p),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(b,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class so extends Jt{constructor(e=1,t=.4,n=12,r=48,a=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},n=Math.floor(n),r=Math.floor(r);const d=[],l=[],u=[],c=[],h=new K,p=new K,x=new K;for(let b=0;b<=n;b++){const m=s+b/n*o;for(let g=0;g<=r;g++){const _=g/r*a;p.x=(e+t*Math.cos(m))*Math.cos(_),p.y=(e+t*Math.cos(m))*Math.sin(_),p.z=t*Math.sin(m),l.push(p.x,p.y,p.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),x.subVectors(p,h).normalize(),u.push(x.x,x.y,x.z),c.push(g/r),c.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=r;m++){const g=(r+1)*b+m-1,_=(r+1)*(b-1)+m-1,M=(r+1)*(b-1)+m,y=(r+1)*b+m;d.push(g,_,y),d.push(_,M,y)}this.setIndex(d),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new so(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Ui(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(Zo(r))r.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Zo(r[0])){const a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Xt(i){const e={};for(let t=0;t<i.length;t++){const n=Ui(i[t]);for(const r in n)e[r]=n[r]}return e}function Zo(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ou(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const ku={clone:Ui,merge:Xt};var zu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mi extends ir{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zu,this.fragmentShader=Gu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ui(e.uniforms),this.uniformsGroups=Ou(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new it().setHex(r.value);break;case"v2":this.uniforms[n].value=new He().fromArray(r.value);break;case"v3":this.uniforms[n].value=new K().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Mt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ve().fromArray(r.value);break;case"m4":this.uniforms[n].value=new wt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Hu extends mi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class qt extends ir{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Os,this.normalScale=new He(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wu extends ir{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Vu extends ir{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class _c extends kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class ju extends _c{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ga=new wt,Jo=new K,Qo=new K;class qu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new He(512,512),this.mapType=tn,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new He(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Jo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jo),Qo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ga,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,d=r?r.x/a.x:0,l=r?r.y/a.y:0;e.coordinateSystem===Ji||e.reversedDepth?t.set(.5*s,0,0,.5*s+d,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+d,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Ga)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ar=new K,Er=new xi,mn=new K;class Sc extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ar,Er,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ar,Er,mn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ar,Er,mn),mn.x===1&&mn.y===1&&mn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ar,Er,mn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const qn=new K,el=new He,tl=new He;class un extends Sc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(va*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qn.x,qn.y).multiplyScalar(-e/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-e/qn.z)}getViewSize(e,t){return this.getViewBounds(e,el,tl),t.subVectors(tl,el)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(va*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const d=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/d,t-=s.offsetY*n/l,r*=s.width/d,n*=s.height/l}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class yc extends Sc{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=n-e,s=n+e,o=r+t,d=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=u*this.view.offsetY,d=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Xu extends qu{constructor(){super(new yc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ha extends _c{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new Xu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ci=-90,Ri=1;class zs extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new un(Ci,Ri,e,t);r.layers=this.layers,this.add(r);const a=new un(Ci,Ri,e,t);a.layers=this.layers,this.add(a);const s=new un(Ci,Ri,e,t);s.layers=this.layers,this.add(s);const o=new un(Ci,Ri,e,t);o.layers=this.layers,this.add(o);const d=new un(Ci,Ri,e,t);d.layers=this.layers,this.add(d);const l=new un(Ci,Ri,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,o,d]=t;for(const l of t)this.remove(l);if(e===pn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===Ji)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,s,o,d,l,u]=this.children,c=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(c,h,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class Ku extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function nl(i,e,t,n){const r=Yu(n);switch(t){case ic:return i*e;case ac:return i*e/r.components*r.byteLength;case Zs:return i*e/r.components*r.byteLength;case fi:return i*e*2/r.components*r.byteLength;case Js:return i*e*2/r.components*r.byteLength;case rc:return i*e*3/r.components*r.byteLength;case An:return i*e*4/r.components*r.byteLength;case Qs:return i*e*4/r.components*r.byteLength;case Ir:case Br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ur:case Or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cs:case us:return Math.max(i,16)*Math.max(e,8)/4;case ls:case ds:return Math.max(i,8)*Math.max(e,8)/2;case hs:case ps:case ms:case gs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fs:case $r:case xs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vs:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _s:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ss:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ys:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ms:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ws:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case As:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Es:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ts:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Cs:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Rs:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ps:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fs:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ls:case Ns:case Ds:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Is:case Bs:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Zr:case Us:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yu(i){switch(i){case tn:case Ql:return{byteLength:1,components:1};case Zi:case ec:case Rn:return{byteLength:2,components:1};case Ys:case $s:return{byteLength:2,components:4};case Cn:case Ks:case wn:return{byteLength:4,components:1};case tc:case nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qs}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qs);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Mc(){let i=null,e=!1,t=null,n=null;function r(a,s){n=i.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function $u(i){const e=new WeakMap;function t(o,d){const l=o.array,u=o.usage,c=l.byteLength,h=i.createBuffer();i.bindBuffer(d,h),i.bufferData(d,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:c}}function n(o,d,l){const u=d.array,c=d.updateRanges;if(i.bindBuffer(l,o),c.length===0)i.bufferSubData(l,0,u);else{c.sort((p,x)=>p.start-x.start);let h=0;for(let p=1;p<c.length;p++){const x=c[h],b=c[p];b.start<=x.start+x.count+1?x.count=Math.max(x.count,b.start+b.count-x.start):(++h,c[h]=b)}c.length=h+1;for(let p=0,x=c.length;p<x;p++){const b=c[p];i.bufferSubData(l,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}d.clearUpdateRanges()}d.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const d=e.get(o);d&&(i.deleteBuffer(d.buffer),e.delete(o))}function s(o,d){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,d));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,d),l.version=o.version}}return{get:r,remove:a,update:s}}var Zu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ju=`#ifdef USE_ALPHAHASH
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
#endif`,Qu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,th=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ih=`#ifdef USE_AOMAP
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
#endif`,rh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ah=`#ifdef USE_BATCHING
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
#endif`,sh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,oh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ch=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dh=`#ifdef USE_IRIDESCENCE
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
#endif`,uh=`#ifdef USE_BUMPMAP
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
#endif`,hh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ph=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_h=`#define PI 3.141592653589793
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
} // validated`,Sh=`vec3 transformedNormal = objectNormal;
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
#endif`,yh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ah=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Th=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ch=`#ifdef USE_ENVMAP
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
#endif`,Rh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ph=`#ifdef USE_ENVMAP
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
#endif`,Fh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lh=`#ifdef USE_ENVMAP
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
#endif`,Nh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ih=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uh=`#ifdef USE_GRADIENTMAP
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
}`,Oh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gh=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hh=`#ifdef USE_ENVMAP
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
#endif`,Wh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xh=`PhysicalMaterial material;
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
#endif`,Kh=`uniform sampler2D dfgLUT;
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
}`,Yh=`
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
#endif`,$h=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zh=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jh=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qh=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ep=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ip=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sp=`#if defined( USE_POINTS_UV )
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
#endif`,op=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dp=`#if defined( USE_MORPHCOLORS )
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
#endif`,up=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hp=`#ifdef USE_MORPHTARGETS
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
#endif`,pp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vp=`#ifdef USE_NORMALMAP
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
#endif`,_p=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ap=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ip=`float getShadowMask() {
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
}`,Bp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Up=`#ifdef USE_SKINNING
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
#endif`,Op=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kp=`#ifdef USE_SKINNING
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
#endif`,zp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vp=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#ifdef USE_TRANSMISSION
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $p=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zp=`uniform sampler2D t2D;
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qp=`uniform float backgroundBlurriness;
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
}`,ef=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nf=`#include <common>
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
}`,rf=`#if DEPTH_PACKING == 3200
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
}`,af=`#define DISTANCE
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
}`,sf=`#define DISTANCE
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
}`,of=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cf=`uniform float scale;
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
}`,df=`uniform vec3 diffuse;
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
}`,uf=`#include <common>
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
}`,hf=`uniform vec3 diffuse;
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
}`,pf=`#define LAMBERT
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
}`,ff=`#define LAMBERT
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
}`,mf=`#define MATCAP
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
}`,gf=`#define MATCAP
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
}`,xf=`#define NORMAL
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
}`,bf=`#define NORMAL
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
}`,vf=`#define PHONG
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
}`,_f=`#define PHONG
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
}`,Sf=`#define STANDARD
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
}`,yf=`#define STANDARD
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
}`,Mf=`#define TOON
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
}`,wf=`#define TOON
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
}`,Af=`uniform float size;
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
}`,Ef=`uniform vec3 diffuse;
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
}`,Tf=`#include <common>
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
}`,Cf=`uniform vec3 color;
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
}`,Rf=`uniform float rotation;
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
}`,Pf=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Zu,alphahash_pars_fragment:Ju,alphamap_fragment:Qu,alphamap_pars_fragment:eh,alphatest_fragment:th,alphatest_pars_fragment:nh,aomap_fragment:ih,aomap_pars_fragment:rh,batching_pars_vertex:ah,batching_vertex:sh,begin_vertex:oh,beginnormal_vertex:lh,bsdfs:ch,iridescence_fragment:dh,bumpmap_pars_fragment:uh,clipping_planes_fragment:hh,clipping_planes_pars_fragment:ph,clipping_planes_pars_vertex:fh,clipping_planes_vertex:mh,color_fragment:gh,color_pars_fragment:xh,color_pars_vertex:bh,color_vertex:vh,common:_h,defaultnormal_vertex:Sh,displacementmap_pars_vertex:yh,displacementmap_vertex:Mh,emissivemap_fragment:wh,emissivemap_pars_fragment:Ah,colorspace_fragment:Eh,colorspace_pars_fragment:Th,envmap_fragment:Ch,envmap_common_pars_fragment:Rh,envmap_pars_fragment:Ph,envmap_pars_vertex:Fh,envmap_physical_pars_fragment:Hh,envmap_vertex:Lh,fog_vertex:Nh,fog_pars_vertex:Dh,fog_fragment:Ih,fog_pars_fragment:Bh,gradientmap_pars_fragment:Uh,lightmap_pars_fragment:Oh,lights_lambert_fragment:kh,lights_lambert_pars_fragment:zh,lights_pars_begin:Gh,lights_toon_fragment:Wh,lights_toon_pars_fragment:Vh,lights_phong_fragment:jh,lights_phong_pars_fragment:qh,lights_physical_fragment:Xh,lights_physical_pars_fragment:Kh,lights_fragment_begin:Yh,lights_fragment_maps:$h,lights_fragment_end:Zh,lightprobes_pars_fragment:Jh,logdepthbuf_fragment:Qh,logdepthbuf_pars_fragment:ep,logdepthbuf_pars_vertex:tp,logdepthbuf_vertex:np,map_fragment:ip,map_pars_fragment:rp,map_particle_fragment:ap,map_particle_pars_fragment:sp,metalnessmap_fragment:op,metalnessmap_pars_fragment:lp,morphinstance_vertex:cp,morphcolor_vertex:dp,morphnormal_vertex:up,morphtarget_pars_vertex:hp,morphtarget_vertex:pp,normal_fragment_begin:fp,normal_fragment_maps:mp,normal_pars_fragment:gp,normal_pars_vertex:xp,normal_vertex:bp,normalmap_pars_fragment:vp,clearcoat_normal_fragment_begin:_p,clearcoat_normal_fragment_maps:Sp,clearcoat_pars_fragment:yp,iridescence_pars_fragment:Mp,opaque_fragment:wp,packing:Ap,premultiplied_alpha_fragment:Ep,project_vertex:Tp,dithering_fragment:Cp,dithering_pars_fragment:Rp,roughnessmap_fragment:Pp,roughnessmap_pars_fragment:Fp,shadowmap_pars_fragment:Lp,shadowmap_pars_vertex:Np,shadowmap_vertex:Dp,shadowmask_pars_fragment:Ip,skinbase_vertex:Bp,skinning_pars_vertex:Up,skinning_vertex:Op,skinnormal_vertex:kp,specularmap_fragment:zp,specularmap_pars_fragment:Gp,tonemapping_fragment:Hp,tonemapping_pars_fragment:Wp,transmission_fragment:Vp,transmission_pars_fragment:jp,uv_pars_fragment:qp,uv_pars_vertex:Xp,uv_vertex:Kp,worldpos_vertex:Yp,background_vert:$p,background_frag:Zp,backgroundCube_vert:Jp,backgroundCube_frag:Qp,cube_vert:ef,cube_frag:tf,depth_vert:nf,depth_frag:rf,distance_vert:af,distance_frag:sf,equirect_vert:of,equirect_frag:lf,linedashed_vert:cf,linedashed_frag:df,meshbasic_vert:uf,meshbasic_frag:hf,meshlambert_vert:pf,meshlambert_frag:ff,meshmatcap_vert:mf,meshmatcap_frag:gf,meshnormal_vert:xf,meshnormal_frag:bf,meshphong_vert:vf,meshphong_frag:_f,meshphysical_vert:Sf,meshphysical_frag:yf,meshtoon_vert:Mf,meshtoon_frag:wf,points_vert:Af,points_frag:Ef,shadow_vert:Tf,shadow_frag:Cf,sprite_vert:Rf,sprite_frag:Pf},Ee={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new He(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new He(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},vn={basic:{uniforms:Xt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Xt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Xt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Xt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Xt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new it(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Xt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Xt([Ee.points,Ee.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Xt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Xt([Ee.common,Ee.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Xt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Xt([Ee.sprite,Ee.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:Xt([Ee.common,Ee.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:Xt([Ee.lights,Ee.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};vn.physical={uniforms:Xt([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new He(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new He},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new He},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const Tr={r:0,b:0,g:0},Ff=new wt,wc=new Ve;wc.set(-1,0,0,0,1,0,0,0,1);function Lf(i,e,t,n,r,a){const s=new it(0);let o=r===!0?0:1,d,l,u=null,c=0,h=null;function p(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){const y=_.backgroundBlurriness>0;M=e.get(M,y)}return M}function x(_){let M=!1;const y=p(_);y===null?m(s,o):y&&y.isColor&&(m(y,1),M=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(_,M){const y=p(M);y&&y.isCubeTexture?(l===void 0&&(l=new ze(new Bt(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:Ui(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,C,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ff.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wc),l.material.toneMapped=nt.getTransfer(y.colorSpace)!==ht,(u!==y||c!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,c=y.version,h=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(d===void 0&&(d=new ze(new sa(2,2),new mi({name:"BackgroundMaterial",uniforms:Ui(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(d)),d.material.uniforms.t2D.value=y,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.toneMapped=nt.getTransfer(y.colorSpace)!==ht,y.matrixAutoUpdate===!0&&y.updateMatrix(),d.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||c!==y.version||h!==i.toneMapping)&&(d.material.needsUpdate=!0,u=y,c=y.version,h=i.toneMapping),d.layers.enableAll(),_.unshift(d,d.geometry,d.material,0,0,null))}function m(_,M){_.getRGB(Tr,vc(i)),t.buffers.color.setClear(Tr.r,Tr.g,Tr.b,M,a)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return s},setClearColor:function(_,M=1){s.set(_),o=M,m(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(s,o)},render:x,addToRenderList:b,dispose:g}}function Nf(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let a=r,s=!1;function o(I,B,j,F,q){let $=!1;const k=c(I,F,j,B);a!==k&&(a=k,l(a.object)),$=p(I,F,j,q),$&&x(I,F,j,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),($||s)&&(s=!1,y(I,B,j,F),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function d(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function c(I,B,j,F){const q=F.wireframe===!0;let $=n[B.id];$===void 0&&($={},n[B.id]=$);const k=I.isInstancedMesh===!0?I.id:0;let G=$[k];G===void 0&&(G={},$[k]=G);let P=G[j.id];P===void 0&&(P={},G[j.id]=P);let z=P[q];return z===void 0&&(z=h(d()),P[q]=z),z}function h(I){const B=[],j=[],F=[];for(let q=0;q<t;q++)B[q]=0,j[q]=0,F[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:j,attributeDivisors:F,object:I,attributes:{},index:null}}function p(I,B,j,F){const q=a.attributes,$=B.attributes;let k=0;const G=j.getAttributes();for(const P in G)if(G[P].location>=0){const V=q[P];let re=$[P];if(re===void 0&&(P==="instanceMatrix"&&I.instanceMatrix&&(re=I.instanceMatrix),P==="instanceColor"&&I.instanceColor&&(re=I.instanceColor)),V===void 0||V.attribute!==re||re&&V.data!==re.data)return!0;k++}return a.attributesNum!==k||a.index!==F}function x(I,B,j,F){const q={},$=B.attributes;let k=0;const G=j.getAttributes();for(const P in G)if(G[P].location>=0){let V=$[P];V===void 0&&(P==="instanceMatrix"&&I.instanceMatrix&&(V=I.instanceMatrix),P==="instanceColor"&&I.instanceColor&&(V=I.instanceColor));const re={};re.attribute=V,V&&V.data&&(re.data=V.data),q[P]=re,k++}a.attributes=q,a.attributesNum=k,a.index=F}function b(){const I=a.newAttributes;for(let B=0,j=I.length;B<j;B++)I[B]=0}function m(I){g(I,0)}function g(I,B){const j=a.newAttributes,F=a.enabledAttributes,q=a.attributeDivisors;j[I]=1,F[I]===0&&(i.enableVertexAttribArray(I),F[I]=1),q[I]!==B&&(i.vertexAttribDivisor(I,B),q[I]=B)}function _(){const I=a.newAttributes,B=a.enabledAttributes;for(let j=0,F=B.length;j<F;j++)B[j]!==I[j]&&(i.disableVertexAttribArray(j),B[j]=0)}function M(I,B,j,F,q,$,k){k===!0?i.vertexAttribIPointer(I,B,j,q,$):i.vertexAttribPointer(I,B,j,F,q,$)}function y(I,B,j,F){b();const q=F.attributes,$=j.getAttributes(),k=B.defaultAttributeValues;for(const G in $){const P=$[G];if(P.location>=0){let z=q[G];if(z===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(z=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(z=I.instanceColor)),z!==void 0){const V=z.normalized,re=z.itemSize,se=e.get(z);if(se===void 0)continue;const H=se.buffer,ae=se.type,le=se.bytesPerElement,Re=ae===i.INT||ae===i.UNSIGNED_INT||z.gpuType===Ks;if(z.isInterleavedBufferAttribute){const de=z.data,Fe=de.isInterleavedBuffer===!0?de.stride:de.itemSize,$e=z.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Be=0;Be<P.locationSize;Be++)g(P.location+Be,de.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Be=0;Be<P.locationSize;Be++)m(P.location+Be);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Be=0;Be<P.locationSize;Be++)M(P.location+Be,re/P.locationSize,ae,V,Fe*le,($e+re/P.locationSize*Be)*le,Re)}else{if(z.isInstancedBufferAttribute){for(let de=0;de<P.locationSize;de++)g(P.location+de,z.meshPerAttribute);I.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let de=0;de<P.locationSize;de++)m(P.location+de);i.bindBuffer(i.ARRAY_BUFFER,H);for(let de=0;de<P.locationSize;de++)M(P.location+de,re/P.locationSize,ae,V,re*le,re/P.locationSize*de*le,Re)}}else if(k!==void 0){const V=k[G];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(P.location,V);break;case 3:i.vertexAttrib3fv(P.location,V);break;case 4:i.vertexAttrib4fv(P.location,V);break;default:i.vertexAttrib1fv(P.location,V)}}}}_()}function E(){N();for(const I in n){const B=n[I];for(const j in B){const F=B[j];for(const q in F){const $=F[q];for(const k in $)u($[k].object),delete $[k];delete F[q]}}delete n[I]}}function C(I){if(n[I.id]===void 0)return;const B=n[I.id];for(const j in B){const F=B[j];for(const q in F){const $=F[q];for(const k in $)u($[k].object),delete $[k];delete F[q]}}delete n[I.id]}function v(I){for(const B in n){const j=n[B];for(const F in j){const q=j[F];if(q[I.id]===void 0)continue;const $=q[I.id];for(const k in $)u($[k].object),delete $[k];delete q[I.id]}}}function A(I){for(const B in n){const j=n[B],F=I.isInstancedMesh===!0?I.id:0,q=j[F];if(q!==void 0){for(const $ in q){const k=q[$];for(const G in k)u(k[G].object),delete k[G];delete q[$]}delete j[F],Object.keys(j).length===0&&delete n[B]}}}function N(){L(),s=!0,a!==r&&(a=r,l(a.object))}function L(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:N,resetDefaultState:L,dispose:E,releaseStatesOfGeometry:C,releaseStatesOfObject:A,releaseStatesOfProgram:v,initAttributes:b,enableAttribute:m,disableUnusedAttributes:_}}function Df(i,e,t){let n;function r(d){n=d}function a(d,l){i.drawArrays(n,d,l),t.update(l,n,1)}function s(d,l,u){u!==0&&(i.drawArraysInstanced(n,d,l,u),t.update(l,n,u))}function o(d,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,l,0,u);let h=0;for(let p=0;p<u;p++)h+=l[p];t.update(h,n,1)}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function If(i,e,t,n){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(v){return!(v!==An&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const A=v===Rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==tn&&v!==wn&&!A&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function d(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=d(l);u!==l&&(We("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&c===!1;t.reversedDepthBuffer===!0&&c===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&c===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),C=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:d,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:c,maxTextures:p,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:E,samples:C}}function Bf(i){const e=this;let t=null,n=0,r=!1,a=!1;const s=new Kn,o=new Ve,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(c,h){const p=c.length!==0||h||n!==0||r;return r=h,n=c.length,p},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(c,h){t=u(c,h,0)},this.setState=function(c,h,p){const x=c.clippingPlanes,b=c.clipIntersection,m=c.clipShadows,g=i.get(c);if(!r||x===null||x.length===0||a&&!m)a?u(null):l();else{const _=a?0:n,M=_*4;let y=g.clippingState||null;d.value=y,y=u(x,h,M,p);for(let E=0;E!==M;++E)y[E]=t[E];g.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=_}};function l(){d.value!==t&&(d.value=t,d.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(c,h,p,x){const b=c!==null?c.length:0;let m=null;if(b!==0){if(m=d.value,x!==!0||m===null){const g=p+b*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=p;M!==b;++M,y+=4)s.copy(c[M]).applyMatrix4(_,o),s.normal.toArray(m,y),m[y+3]=s.constant}d.value=m,d.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}class oo extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new gc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Bt(5,5,5),a=new mi({name:"CubemapFromEquirect",uniforms:Ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:Li});a.uniforms.tEquirect.value=t;const s=new ze(r,a),o=t.minFilter;return t.minFilter===$n&&(t.minFilter=$t),new zs(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}}const il=256,Uf=3,Of=20,Ac=256,Ec=16,kf=3,zf=new K,Gf=new it;class na{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new zs(1,10,null),this._boxMesh=new ze(new Bt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){const{size:s=256,position:o=zf}=a,d=this._renderer;this._setSize(s);const l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const c=d.autoClear,h=d.autoClearColor,p=d.autoClearDepth,x=d.autoClearStencil,b=e.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,b===null&&(e.background=d.getClearColor(Gf));const m=new zs(n,r,u);return m.position.copy(o),m.update(d,e),d.autoClear=c,d.autoClearColor=h,d.autoClearDepth=p,d.autoClearStencil=x,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=al(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(il,uu(e))}_fromTexture(e,t){e.mapping===Di||e.mapping===$i?this._setSize(e.image.length===0?il:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=rl(e,!1,!1),n=Math.log2(e)-Uf;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=e,a.activeMipmapLevel=t;const s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Di||e.mapping===$i?(this._cubemapMaterial===null&&(this._cubemapMaterial=sl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=al()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Hf(),this._integrationMaterial=Wf());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Ec);for(let s=0;s<=n;s++){const o=na.lodToRoughness(s,n);if(s>n-kf)a.roughness.value=o,this._renderCube(e,s,this._integrationMaterial);else{const d=o>0?Math.log2(t)+.5*Math.log2(6/(Ac*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=d,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Vf());const n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(a,0,n)}}function rl(i,e,t){return new oo(i,{minFilter:$n,generateMipmaps:e,type:Rn,colorSpace:Jr,depthBuffer:t})}function rr(i,e,t){return new mi({name:i,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:Zt,blending:Li,depthTest:!1,depthWrite:!1})}function Hf(){return rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ac}u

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
	`)}function Wf(){return rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ec}},`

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
	`)}function Vf(){return rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Of}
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
	`)}function al(){return rr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sl(){return rr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function jf(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,p=!1){return h==null?null:p?s(h):a(h)}function a(h){if(h&&h.isTexture){const p=h.mapping;if(p===ma||p===ga)if(e.has(h)){const x=e.get(h).texture;return o(x,h.mapping)}else{const x=h.image;if(x&&x.height>0){const b=new oo(x.height);return b.fromEquirectangularTexture(i,h),e.set(h,b),h.addEventListener("dispose",l),o(b.texture,h.mapping)}else return null}}return h}function s(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const p=h.mapping,x=p===ma||p===ga,b=p===Di||p===$i;if(x||b){let m=t.get(h);const g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new na(i)),m=x?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{const _=h.image;return x&&_&&_.height>0||b&&_&&d(_)?(n===null&&(n=new na(i)),m=x?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,p){return p===ma?h.mapping=Di:p===ga&&(h.mapping=$i),h}function d(h){let p=0;const x=6;for(let b=0;b<x;b++)h[b]!==void 0&&p++;return p===x}function l(h){const p=h.target;p.removeEventListener("dispose",l);const x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function u(h){const p=h.target;p.removeEventListener("dispose",u);const x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function c(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:c}}function qf(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&kr("WebGLRenderer: "+n+" extension not supported."),r}}}function Xf(i,e,t,n){const r={},a=new WeakMap,s=new FinalizationRegistry(x=>delete r[x]);function o(x){d(x.target)}function d(x){x.index!==null&&e.remove(x.index);for(const m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete r[x.id],s.unregister(x);const b=a.get(x);b&&(e.remove(b),a.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,b){return r[b.id]!==void 0||(b.addEventListener("dispose",o),r[b.id]=new WeakRef(b),s.register(b,b.id,b),t.memory.geometries++),b}function u(x){const b=x.attributes;for(const m in b)e.update(b[m],i.ARRAY_BUFFER)}function c(x){const b=x.index,m=x.attributes.position;let g=0;if(m===void 0)return;const _=b!==null?b.array.length:m.array.length/3-1,M=m.count>=65535?fc:pc,y=new M(Math.ceil(_/3)*6,1),E=y.array;if(b!==null){const v=b.array;g=b.version;for(let A=0,N=0;A<_;A+=3){const L=v[A+0],I=v[A+1],B=v[A+2];E[N++]=L,E[N++]=I,E[N++]=I,E[N++]=B,E[N++]=B,E[N++]=L}}else{g=m.version;for(let v=0,A=0;v<_;v+=3){const N=v+0,L=v+1,I=v+2;E[A++]=N,E[A++]=L,E[A++]=L,E[A++]=I,E[A++]=I,E[A++]=N}}y.version=g;const C=a.get(x);C&&e.remove(C),a.set(x,y)}function h(x){const b=a.get(x);if(b){const m=x.index;m!==null&&b.version<m.version&&c(x)}else c(x);return a.get(x)}function p(){for(const x in r){const b=r[x].deref();b!==void 0&&d(b)}}return{get:l,update:u,getWireframeAttribute:h,dispose:p}}function Kf(i,e,t){let n;function r(c){n=c}let a,s;function o(c){a=c.type,s=c.bytesPerElement}function d(c,h){i.drawElements(n,h,a,c*s),t.update(h,n,1)}function l(c,h,p){p!==0&&(i.drawElementsInstanced(n,h,a,c*s,p),t.update(h,n,p))}function u(c,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,a,c,0,p);let b=0;for(let m=0;m<p;m++)b+=h[m];t.update(b,n,1)}this.setMode=r,this.setIndex=o,this.render=d,this.renderInstances=l,this.renderMultiDraw=u}function Yf(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,s,o){switch(t.calls++,s){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:ot("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function $f(i,e,t){const n=new WeakMap,r=new Mt;function a(s,o,d){const l=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==c){let N=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",N)};h!==void 0&&h.texture.dispose();const p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let M=0;p===!0&&(M=1),x===!0&&(M=2),b===!0&&(M=3);let y=o.attributes.position.count*M,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const C=new Float32Array(y*E*4*c),v=new dc(C,y,E,c);v.type=wn,v.needsUpdate=!0;const A=M*4;for(let L=0;L<c;L++){const I=m[L],B=g[L],j=_[L],F=y*E*4*L;for(let q=0;q<I.count;q++){const $=q*A;p===!0&&(r.fromBufferAttribute(I,q),C[F+$+0]=r.x,C[F+$+1]=r.y,C[F+$+2]=r.z,C[F+$+3]=0),x===!0&&(r.fromBufferAttribute(B,q),C[F+$+4]=r.x,C[F+$+5]=r.y,C[F+$+6]=r.z,C[F+$+7]=0),b===!0&&(r.fromBufferAttribute(j,q),C[F+$+8]=r.x,C[F+$+9]=r.y,C[F+$+10]=r.z,C[F+$+11]=j.itemSize===4?r.w:1)}}h={count:c,texture:v,size:new He(y,E)},n.set(o,h),o.addEventListener("dispose",N)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)d.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let p=0;for(let b=0;b<l.length;b++)p+=l[b];const x=o.morphTargetsRelative?1:1-p;d.getUniforms().setValue(i,"morphTargetBaseInfluence",x),d.getUniforms().setValue(i,"morphTargetInfluences",l)}d.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:a}}function Zf(i,e,t,n,r){let a=new WeakMap;function s(l){const u=r.render.frame,c=l.geometry,h=e.get(l,c);if(a.get(h)!==u&&(e.update(h),a.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",d)===!1&&l.addEventListener("dispose",d),a.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),a.set(l,u))),l.isSkinnedMesh){const p=l.skeleton;a.get(p)!==u&&(p.update(),a.set(p,u))}return h}function o(){a=new WeakMap}function d(l){const u=l.target;u.removeEventListener("dispose",d),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:s,dispose:o}}const Jf={[ql]:"LINEAR_TONE_MAPPING",[Xl]:"REINHARD_TONE_MAPPING",[Kl]:"CINEON_TONE_MAPPING",[Xs]:"ACES_FILMIC_TONE_MAPPING",[$l]:"AGX_TONE_MAPPING",[Zl]:"NEUTRAL_TONE_MAPPING",[Yl]:"CUSTOM_TONE_MAPPING"};function Qf(i,e,t,n,r,a){const s=new En(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,d=null,l=null;const u=new Jt;u.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new lt([0,2,0,0,2,0],2));const c=new Hu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ze(u,c),p=new yc(-1,1,1,-1,0,1);let x=null,b=null,m=!1,g,_=null,M=[],y=!1;this.setSize=function(E,C){s.setSize(E,C),o!==null&&o.setSize(E,C),d!==null&&d.setSize(E,C);for(let v=0;v<M.length;v++){const A=M[v];A.setSize&&A.setSize(E,C)}},this.setEffects=function(E){M=E,y=M.length>0&&M[0].isRenderPass===!0;const C=s.width,v=s.height;M.length>0&&o===null&&(o=new En(C,v,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),d=new En(C,v,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));const A=r===!0&&M.some(N=>N.needsDepthTexture===!0);A!==(s.depthTexture!==null)&&(A===!0&&l===null&&(l=new Bi(C,v),a===!0&&(l.format=Zn,l.type=Ii)),s.dispose(),s.depthTexture=A?l:null,s.resolveDepthBuffer=A,s.storeMultisampledDepthBuffer=A);for(let N=0;N<M.length;N++){const L=M[N];L.setSize&&L.setSize(C,v),A&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(E,C){if(m||E.toneMapping===Un&&M.length===0)return!1;if(_=C,C!==null){const v=C.width,A=C.height;(s.width!==v||s.height!==A)&&this.setSize(v,A)}return y===!1&&E.setRenderTarget(s),g=E.toneMapping,E.toneMapping=Un,!0},this.hasRenderPass=function(){return y},this.end=function(E,C){E.toneMapping=g,m=!0;let v=s,A=o;for(let N=0;N<M.length;N++){const L=M[N];L.enabled!==!1&&(L.render(E,A,v,C),L.needsSwap!==!1&&(v=A,A=A===o?d:o))}if(x!==E.outputColorSpace||b!==E.toneMapping){x=E.outputColorSpace,b=E.toneMapping,c.defines={},nt.getTransfer(x)===ht&&(c.defines.SRGB_TRANSFER="");const N=Jf[b];N&&(c.defines[N]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(_),E.render(h,p),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),d!==null&&d.dispose(),u.dispose(),c.dispose()}}const Tc=new Kt,Cc=new Bi(1,1),Rc=new xc(1),Pc=new dc,Fc=new vu,Lc=new gc,ol=[],ll=[],cl=new Float32Array(16),dl=new Float32Array(9),ul=new Float32Array(4);function Oi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let a=ol[r];if(a===void 0&&(a=new Float32Array(r),ol[r]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(a,o)}return a}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function oa(i,e){let t=ll[e];t===void 0&&(t=new Int32Array(e),ll[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function em(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function tm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function nm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function im(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function rm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Ft(t,n))return;ul.set(n),i.uniformMatrix2fv(this.addr,!1,ul),Lt(t,n)}}function am(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Ft(t,n))return;dl.set(n),i.uniformMatrix3fv(this.addr,!1,dl),Lt(t,n)}}function sm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Ft(t,n))return;cl.set(n),i.uniformMatrix4fv(this.addr,!1,cl),Lt(t,n)}}function om(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function lm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function cm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function dm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function um(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function pm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function fm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function la(i){return i.version===0&&(i.compareFunction=lc,i.needsUpdate=!0),i}function mm(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_2D_SHADOW?a=la(Cc):a=Tc,t.setTexture2D(e||a,r)}function gm(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Fc,r)}function xm(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=la(Rc):a=Lc,t.setTextureCube(e||a,r)}function bm(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Pc,r)}function vm(i){switch(i){case 5126:return em;case 35664:return tm;case 35665:return nm;case 35666:return im;case 35674:return rm;case 35675:return am;case 35676:return sm;case 5124:case 35670:return om;case 35667:case 35671:return lm;case 35668:case 35672:return cm;case 35669:case 35673:return dm;case 5125:return um;case 36294:return hm;case 36295:return pm;case 36296:return fm;case 35678:case 36198:case 36298:case 36306:case 35682:return mm;case 35679:case 36299:case 36307:return gm;case 35680:case 36300:case 36308:case 36293:return xm;case 36289:case 36303:case 36311:case 36292:return bm}}function _m(i,e){i.uniform1fv(this.addr,e)}function Sm(i,e){const t=Oi(e,this.size,2);i.uniform2fv(this.addr,t)}function ym(i,e){const t=Oi(e,this.size,3);i.uniform3fv(this.addr,t)}function Mm(i,e){const t=Oi(e,this.size,4);i.uniform4fv(this.addr,t)}function wm(i,e){const t=Oi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Am(i,e){const t=Oi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Em(i,e){const t=Oi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Tm(i,e){i.uniform1iv(this.addr,e)}function Cm(i,e){i.uniform2iv(this.addr,e)}function Rm(i,e){i.uniform3iv(this.addr,e)}function Pm(i,e){i.uniform4iv(this.addr,e)}function Fm(i,e){i.uniform1uiv(this.addr,e)}function Lm(i,e){i.uniform2uiv(this.addr,e)}function Nm(i,e){i.uniform3uiv(this.addr,e)}function Dm(i,e){i.uniform4uiv(this.addr,e)}function Im(i,e,t){const n=this.cache,r=e.length,a=oa(t,r);Ft(n,a)||(i.uniform1iv(this.addr,a),Lt(n,a));let s;this.type===i.SAMPLER_2D_SHADOW?s=la(Cc):s=Tc;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function Bm(i,e,t){const n=this.cache,r=e.length,a=oa(t,r);Ft(n,a)||(i.uniform1iv(this.addr,a),Lt(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Fc,a[s])}function Um(i,e,t){const n=this.cache,r=e.length,a=oa(t,r);Ft(n,a)||(i.uniform1iv(this.addr,a),Lt(n,a));let s;this.type===i.SAMPLER_CUBE_SHADOW?s=la(Rc):s=Lc;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||s,a[o])}function Om(i,e,t){const n=this.cache,r=e.length,a=oa(t,r);Ft(n,a)||(i.uniform1iv(this.addr,a),Lt(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Pc,a[s])}function km(i){switch(i){case 5126:return _m;case 35664:return Sm;case 35665:return ym;case 35666:return Mm;case 35674:return wm;case 35675:return Am;case 35676:return Em;case 5124:case 35670:return Tm;case 35667:case 35671:return Cm;case 35668:case 35672:return Rm;case 35669:case 35673:return Pm;case 5125:return Fm;case 36294:return Lm;case 36295:return Nm;case 36296:return Dm;case 35678:case 36198:case 36298:case 36306:case 35682:return Im;case 35679:case 36299:case 36307:return Bm;case 35680:case 36300:case 36308:case 36293:return Um;case 36289:case 36303:case 36311:case 36292:return Om}}class zm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vm(t.type)}}class Gm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=km(t.type)}}class Hm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let a=0,s=r.length;a!==s;++a){const o=r[a];o.setValue(e,t[o.id],n)}}}const Wa=/(\w+)(\])?(\[|\.)?/g;function hl(i,e){i.seq.push(e),i.map[e.id]=e}function Wm(i,e,t){const n=i.name,r=n.length;for(Wa.lastIndex=0;;){const a=Wa.exec(n),s=Wa.lastIndex;let o=a[1];const d=a[2]==="]",l=a[3];if(d&&(o=o|0),l===void 0||l==="["&&s+2===r){hl(t,l===void 0?new zm(o,i,e):new Gm(o,i,e));break}else{let c=t.map[o];c===void 0&&(c=new Hm(o),hl(t,c)),t=c}}}class zr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=e.getActiveUniform(t,s),d=e.getUniformLocation(t,o.name);Wm(o,d,this)}const r=[],a=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){const a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){const o=t[a],d=n[o.id];d.needsUpdate!==!1&&o.setValue(e,d.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,a=e.length;r!==a;++r){const s=e[r];s.id in t&&n.push(s)}return n}}function pl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Vm=37297;let jm=0;function qm(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){const o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}const fl=new Ve;function Xm(i){nt._getMatrix(fl,nt.workingColorSpace,i);const e=`mat3( ${fl.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case Qr:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ml(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+qm(i.getShaderSource(e),o)}else return a}function Km(i,e){const t=Xm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Ym={[ql]:"Linear",[Xl]:"Reinhard",[Kl]:"Cineon",[Xs]:"ACESFilmic",[$l]:"AgX",[Zl]:"Neutral",[Yl]:"Custom"};function $m(i,e){const t=Ym[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Cr=new K;function Zm(){nt.getLuminanceCoefficients(Cr);const i=Cr.x.toFixed(4),e=Cr.y.toFixed(4),t=Cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xi).join(`
`)}function Qm(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function eg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const a=i.getActiveAttrib(e,r),s=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function Xi(i){return i!==""}function gl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function xl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const tg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gs(i){return i.replace(tg,ng)}function ng(i,e){const t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gs(t)}const ig=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bl(i){return i.replace(ig,rg)}function rg(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function vl(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const ag={[Dr]:"SHADOWMAP_TYPE_PCF",[qi]:"SHADOWMAP_TYPE_VSM"};function sg(i){return ag[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const og={[$i]:"ENVMAP_MODE_REFRACTION"};function lg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":og[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const cg={[jl]:"ENVMAP_BLENDING_MULTIPLY",[Kd]:"ENVMAP_BLENDING_MIX",[Yd]:"ENVMAP_BLENDING_ADD"};function dg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":cg[i.combine]||"ENVMAP_BLENDING_NONE"}function ug(i,e,t,n){const r=i.getContext(),a=t.defines;let s=t.vertexShader,o=t.fragmentShader;const d=sg(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=lg(t),c=dg(t),h=Jm(t),p=Qm(a),x=r.createProgram();let b,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Xi).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Xi).join(`
`),m.length>0&&(m+=`
`)):(b=[vl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xi).join(`
`),m=[vl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Un?$m("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,Km("linearToOutputTexel",t.outputColorSpace),Zm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xi).join(`
`)),s=Gs(s),s=gl(s,t),s=xl(s,t),o=Gs(o),o=gl(o,t),o=xl(o,t),s=bl(s),o=bl(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===No?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===No?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=g+b+s,M=g+m+o,y=pl(r,r.VERTEX_SHADER,_),E=pl(r,r.FRAGMENT_SHADER,M);r.attachShader(x,y),r.attachShader(x,E),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function C(L){if(i.debug.checkShaderErrors){const I=r.getProgramInfoLog(x)||"",B=r.getShaderInfoLog(y)||"",j=r.getShaderInfoLog(E)||"",F=I.trim(),q=B.trim(),$=j.trim();let k=!0,G=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,y,E);else{const P=ml(r,y,"vertex"),z=ml(r,E,"fragment");ot("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+F+`
`+P+`
`+z)}else F!==""?We("WebGLProgram: Program Info Log:",F):(q===""||$==="")&&(G=!1);G&&(L.diagnostics={runnable:k,programLog:F,vertexShader:{log:q,prefix:b},fragmentShader:{log:$,prefix:m}})}r.deleteShader(y),r.deleteShader(E),v=new zr(r,x),A=eg(r,x)}let v;this.getUniforms=function(){return v===void 0&&C(this),v};let A;this.getAttributes=function(){return A===void 0&&C(this),A};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(x,Vm)),N},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jm++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=E,this}let hg=0;class pg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new fg(e),t.set(e,n)),n}}class fg{constructor(e){this.id=hg++,this.code=e,this.usedTimes=0}}function mg(i){return i===fi||i===$r||i===Zr}function gg(i,e,t,n,r,a){const s=new uc,o=new pg,d=new Set,l=[],u=new Map,c=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return d.add(v),v===0?"uv":`uv${v}`}function x(v,A,N,L,I,B){const j=L.fog,F=I.geometry,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=e.get(v.envMap||q,$),G=h[v.type];let P=n.precision;v.precision!==null&&(P=n.getMaxPrecision(v.precision),P!==v.precision&&We("WebGLProgram.getParameters:",v.precision,"not supported, using",P,"instead."));const z=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,V=z!==void 0?z.length:0;let re=0;F.morphAttributes.position!==void 0&&(re=1),F.morphAttributes.normal!==void 0&&(re=2),F.morphAttributes.color!==void 0&&(re=3);let se,H,ae,le;if(G){const Ae=vn[G];se=Ae.vertexShader,H=Ae.fragmentShader}else{se=v.vertexShader,H=v.fragmentShader;const Ae=o.getVertexShaderStage(v),ut=o.getFragmentShaderStage(v);o.update(v,Ae,ut),ae=Ae.id,le=ut.id}const Re=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),Fe=I.isInstancedMesh===!0,$e=I.isBatchedMesh===!0,Be=!!v.map,Je=!!v.matcap,rt=!!k,J=rt&&k.isPMREMTexture===!0,_e=!!v.aoMap,Ce=!!v.lightMap,Le=!!v.bumpMap&&v.wireframe===!1,fe=!!v.normalMap,Pe=!!v.displacementMap,qe=!!v.emissiveMap,mt=!!v.metalnessMap,ct=!!v.roughnessMap,pt=v.anisotropy>0,O=v.clearcoat>0,Ct=v.diffuseRoughness>0,dt=v.dispersion>0,gt=v.retroreflectivity>0,Me=v.iridescence>0,At=v.sheen>0,R=v.transmission>0,oe=pt&&!!v.anisotropyMap,T=O&&!!v.clearcoatMap,S=O&&!!v.clearcoatNormalMap,W=O&&!!v.clearcoatRoughnessMap,ce=Ct&&!!v.diffuseRoughnessMap,te=Me&&!!v.iridescenceMap,he=Me&&!!v.iridescenceThicknessMap,me=At&&!!v.sheenColorMap,ee=At&&!!v.sheenRoughnessMap,ne=!!v.specularMap,be=!!v.specularColorMap,D=!!v.specularIntensityMap,ie=R&&!!v.transmissionMap,Q=R&&!!v.thicknessMap,ve=!!v.gradientMap,pe=!!v.alphaMap,ge=v.alphaTest>0,ke=!!v.alphaHash,Ke=!!v.extensions;let ue=Un;v.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(ue=i.toneMapping);const Ge=J?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Xe={shaderID:G,shaderType:v.type,shaderName:v.name,vertexShader:se,fragmentShader:H,defines:v.defines,customVertexShaderID:ae,customFragmentShaderID:le,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:P,batching:$e,batchingColor:$e&&I._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&I.instanceColor!==null,instancingMorph:Fe&&I.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Be,matcap:Je,envMap:rt,envMapMode:rt&&k.mapping,envMapPMREM:J,envMapMaxLod:J?Ge.length-1:null,envMapSize:J?Ge[0].width:null,aoMap:_e,lightMap:Ce,bumpMap:Le,normalMap:fe,displacementMap:Pe,emissiveMap:qe,normalMapObjectSpace:fe&&v.normalMapType===Jd,normalMapTangentSpace:fe&&v.normalMapType===Os,packedNormalMap:fe&&v.normalMapType===Os&&mg(v.normalMap.format),metalnessMap:mt,roughnessMap:ct,anisotropy:pt,anisotropyMap:oe,clearcoat:O,clearcoatMap:T,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:Ct,diffuseRoughnessMap:ce,dispersion:dt,retroreflection:gt,iridescence:Me,iridescenceMap:te,iridescenceThicknessMap:he,sheen:At,sheenColorMap:me,sheenRoughnessMap:ee,specularMap:ne,specularColorMap:be,specularIntensityMap:D,transmission:R,transmissionMap:ie,thicknessMap:Q,gradientMap:ve,opaque:v.transparent===!1&&v.blending===Ki&&v.alphaToCoverage===!1,alphaMap:pe,alphaTest:ge,alphaHash:ke,combine:v.combine,mapUv:Be&&p(v.map.channel),aoMapUv:_e&&p(v.aoMap.channel),lightMapUv:Ce&&p(v.lightMap.channel),bumpMapUv:Le&&p(v.bumpMap.channel),normalMapUv:fe&&p(v.normalMap.channel),displacementMapUv:Pe&&p(v.displacementMap.channel),emissiveMapUv:qe&&p(v.emissiveMap.channel),metalnessMapUv:mt&&p(v.metalnessMap.channel),roughnessMapUv:ct&&p(v.roughnessMap.channel),anisotropyMapUv:oe&&p(v.anisotropyMap.channel),clearcoatMapUv:T&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:te&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:he&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:me&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:ee&&p(v.sheenRoughnessMap.channel),specularMapUv:ne&&p(v.specularMap.channel),specularColorMapUv:be&&p(v.specularColorMap.channel),specularIntensityMapUv:D&&p(v.specularIntensityMap.channel),transmissionMapUv:ie&&p(v.transmissionMap.channel),thicknessMapUv:Q&&p(v.thicknessMap.channel),alphaMapUv:pe&&p(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(fe||pt),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(Be||pe),fog:!!j,useFog:v.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&fe===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:de,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:re,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:B.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:Be&&v.map.isVideoTexture===!0&&nt.getTransfer(v.map.colorSpace)===ht,decodeVideoTextureEmissive:qe&&v.emissiveMap.isVideoTexture===!0&&nt.getTransfer(v.emissiveMap.colorSpace)===ht,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Sn,flipSided:v.side===Zt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ke&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&v.extensions.multiDraw===!0||$e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Xe.vertexUv1s=d.has(1),Xe.vertexUv2s=d.has(2),Xe.vertexUv3s=d.has(3),d.clear(),Xe}function b(v){const A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(const N in v.defines)A.push(N),A.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(m(A,v),g(A,v),A.push(i.outputColorSpace)),A.push(v.customProgramCacheKey),A.join()}function m(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapPMREM),v.push(A.envMapMaxLod),v.push(A.envMapSize),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.diffuseRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbes),v.push(A.numLightProbeGrids),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function g(v,A){s.disableAll(),A.instancing&&s.enable(0),A.instancingColor&&s.enable(1),A.instancingMorph&&s.enable(2),A.matcap&&s.enable(3),A.envMap&&s.enable(4),A.normalMapObjectSpace&&s.enable(5),A.normalMapTangentSpace&&s.enable(6),A.clearcoat&&s.enable(7),A.iridescence&&s.enable(8),A.alphaTest&&s.enable(9),A.vertexColors&&s.enable(10),A.vertexAlphas&&s.enable(11),A.vertexUv1s&&s.enable(12),A.vertexUv2s&&s.enable(13),A.vertexUv3s&&s.enable(14),A.vertexTangents&&s.enable(15),A.anisotropy&&s.enable(16),A.alphaHash&&s.enable(17),A.batching&&s.enable(18),A.dispersion&&s.enable(19),A.retroreflection&&s.enable(24),A.diffuseRoughness&&s.enable(25),A.batchingColor&&s.enable(20),A.gradientMap&&s.enable(21),A.packedNormalMap&&s.enable(22),A.vertexNormals&&s.enable(23),v.push(s.mask),s.disableAll(),A.fog&&s.enable(0),A.useFog&&s.enable(1),A.flatShading&&s.enable(2),A.logarithmicDepthBuffer&&s.enable(3),A.reversedDepthBuffer&&s.enable(4),A.skinning&&s.enable(5),A.morphTargets&&s.enable(6),A.morphNormals&&s.enable(7),A.morphColors&&s.enable(8),A.premultipliedAlpha&&s.enable(9),A.shadowMapEnabled&&s.enable(10),A.doubleSided&&s.enable(11),A.flipSided&&s.enable(12),A.useDepthPacking&&s.enable(13),A.dithering&&s.enable(14),A.transmission&&s.enable(15),A.sheen&&s.enable(16),A.opaque&&s.enable(17),A.pointsUvs&&s.enable(18),A.decodeVideoTexture&&s.enable(19),A.decodeVideoTextureEmissive&&s.enable(20),A.alphaToCoverage&&s.enable(21),A.numLightProbeGrids>0&&s.enable(22),A.hasPositionAttribute&&s.enable(23),v.push(s.mask)}function _(v){const A=h[v.type];let N;if(A){const L=vn[A];N=ku.clone(L.uniforms)}else N=v.uniforms;return N}function M(v,A){let N=u.get(A);return N!==void 0?++N.usedTimes:(N=new ug(i,A,v,r),l.push(N),u.set(A,N)),N}function y(v){if(--v.usedTimes===0){const A=l.indexOf(v);l[A]=l[l.length-1],l.pop(),u.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function C(){o.dispose()}return{getParameters:x,getProgramCacheKey:b,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:E,programs:l,dispose:C}}function xg(){let i=new WeakMap;function e(s){return i.has(s)}function t(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function r(s,o,d){i.get(s)[o]=d}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:a}}function bg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function _l(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sl(){const i=[];let e=0;const t=[],n=[],r=[];function a(){e=0,t.length=0,n.length=0,r.length=0}function s(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,x,b,m,g){let _=i[e];return _===void 0?(_={id:h.id,object:h,geometry:p,material:x,materialVariant:s(h),groupOrder:b,renderOrder:h.renderOrder,z:m,group:g},i[e]=_):(_.id=h.id,_.object=h,_.geometry=p,_.material=x,_.materialVariant=s(h),_.groupOrder=b,_.renderOrder=h.renderOrder,_.z=m,_.group=g),e++,_}function d(h,p,x,b,m,g,_){_.reversedDepth===!0&&(m=-m);const M=o(h,p,x,b,m,g);x.transmission>0?n.push(M):x.transparent===!0?r.push(M):t.push(M)}function l(h,p,x,b,m,g){const _=o(h,p,x,b,m,g);x.transmission>0?n.unshift(_):x.transparent===!0?r.unshift(_):t.unshift(_)}function u(h,p){t.length>1&&t.sort(h||bg),n.length>1&&n.sort(p||_l),r.length>1&&r.sort(p||_l)}function c(){for(let h=e,p=i.length;h<p;h++){const x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:r,init:a,push:d,unshift:l,finish:c,sort:u}}function vg(){let i=new WeakMap;function e(n,r){const a=i.get(n);let s;return a===void 0?(s=new Sl,i.set(n,[s])):r>=a.length?(s=new Sl,a.push(s)):s=a[r],s}function t(){i=new WeakMap}return{get:e,dispose:t}}function _g(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new K,color:new it};break;case"SpotLight":t={position:new K,direction:new K,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new K,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new K,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new K,halfWidth:new K,halfHeight:new K};break}return i[e.id]=t,t}}}function Sg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new He,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let yg=0;function Mg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function wg(i){const e=new _g,t=Sg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new K);const r=new K,a=new wt,s=new wt;function o(l){let u=0,c=0,h=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let p=0,x=0,b=0,m=0,g=0,_=0,M=0,y=0,E=0,C=0,v=0,A=0,N=0,L=0;l.sort(Mg);for(let B=0,j=l.length;B<j;B++){const F=l[B],q=F.color,$=F.intensity,k=F.distance;let G=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===fi?G=F.shadow.map.texture:G=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)u+=q.r*$,c+=q.g*$,h+=q.b*$;else if(F.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(F.sh.coefficients[P],$);L++}else if(F.isSunLight){const P=e.get(F);if(P.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const z=F.shadow,V=t.get(F);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[x]=V,n.sunShadowMap[x]=G;const re=z.getViewportCount();for(let se=0;se<re;se++)n.sunShadowMatrix[b+se]=z.getMatrix(se),n.sunShadowCascade[b+se]=z._cascadeData[se];b+=re,x++}n.sun[p]=P,p++}else if(F.isDirectionalLight){const P=e.get(F);if(P.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const z=F.shadow,V=t.get(F);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=F.shadow.matrix,E++}n.directional[m]=P,m++}else if(F.isSpotLight){const P=e.get(F);P.position.setFromMatrixPosition(F.matrixWorld),P.color.copy(q).multiplyScalar($),P.distance=k,P.coneCos=Math.cos(F.angle),P.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),P.decay=F.decay,n.spot[_]=P;const z=F.shadow;if(F.map&&(n.spotLightMap[A]=F.map,A++,z.updateMatrices(F),F.castShadow&&N++),n.spotLightMatrix[_]=z.matrix,F.castShadow){const V=t.get(F);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=G,v++}_++}else if(F.isRectAreaLight){const P=e.get(F);P.color.copy(q).multiplyScalar($),P.halfWidth.set(F.width*.5,0,0),P.halfHeight.set(0,F.height*.5,0),n.rectArea[M]=P,M++}else if(F.isPointLight){const P=e.get(F);if(P.color.copy(F.color).multiplyScalar(F.intensity),P.distance=F.distance,P.decay=F.decay,F.castShadow){const z=F.shadow,V=t.get(F);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,V.shadowCameraNear=z.camera.near,V.shadowCameraFar=z.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=F.shadow.matrix,C++}n.point[g]=P,g++}else if(F.isHemisphereLight){const P=e.get(F);P.skyColor.copy(F.color).multiplyScalar($),P.groundColor.copy(F.groundColor).multiplyScalar($),n.hemi[y]=P,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=c,n.ambient[2]=h;const I=n.hash;(I.sunLength!==p||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==M||I.hemiLength!==y||I.numSunShadows!==x||I.numDirectionalShadows!==E||I.numPointShadows!==C||I.numSpotShadows!==v||I.numSpotMaps!==A||I.numLightProbes!==L)&&(n.sun.length=p,n.directional.length=m,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=C,n.pointShadowMap.length=C,n.pointShadowMatrix.length=C,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+A-N,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=L,I.sunLength=p,I.directionalLength=m,I.pointLength=g,I.spotLength=_,I.rectAreaLength=M,I.hemiLength=y,I.numSunShadows=x,I.numDirectionalShadows=E,I.numPointShadows=C,I.numSpotShadows=v,I.numSpotMaps=A,I.numLightProbes=L,n.version=yg++)}function d(l,u){let c=0,h=0,p=0,x=0,b=0,m=0;const g=u.matrixWorldInverse;for(let _=0,M=l.length;_<M;_++){const y=l[_];if(y.isSunLight){const E=n.sun[c];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),c++}else if(y.isDirectionalLight){const E=n.directional[h];E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),h++}else if(y.isSpotLight){const E=n.spot[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),x++}else if(y.isRectAreaLight){const E=n.rectArea[b];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),s.identity(),a.copy(y.matrixWorld),a.premultiply(g),s.extractRotation(a),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(s),E.halfHeight.applyMatrix4(s),b++}else if(y.isPointLight){const E=n.point[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),p++}else if(y.isHemisphereLight){const E=n.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:d,state:n}}function yl(i){const e=new wg(i),t=[],n=[],r=[];function a(c){u.camera=c,t.length=0,n.length=0,r.length=0}function s(c){c.isLightProbeGrid?r.push(c):t.push(c)}function o(c){n.push(c)}function d(){e.setup(t),r.sort((c,h)=>c.priority-h.priority||c.id-h.id)}function l(c){e.setupView(t,c)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:d,setupLightsView:l,pushLight:s,pushShadow:o}}function Ag(i){let e=new WeakMap;function t(r,a=0){const s=e.get(r);let o;return s===void 0?(o=new yl(i),e.set(r,[o])):a>=s.length?(o=new yl(i),s.push(o)):o=s[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Eg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tg=`uniform sampler2D shadow_pass;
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
}`,Cg=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],Rg=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Ml=new wt,Vi=new K,Va=new K;function Pg(i,e,t){let n=new Qi;const r=new He,a=new He,s=new Mt,o=new Wu,d=new Vu,l={},u=t.maxTextureSize,c={[pi]:Zt,[Zt]:pi,[Sn]:Sn},h=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new He},radius:{value:4}},vertexShader:Eg,fragmentShader:Tg}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const x=new Jt;x.setAttribute("position",new ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new ze(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dr;let g=this.type;this.render=function(C,v,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;this.type===Hl&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dr);const N=i.getRenderTarget(),L=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Li),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const j=g!==this.type;j&&v.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(q=>q.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,q=C.length;F<q;F++){const $=C[F],k=$.shadow;if(k===void 0){We("WebGLShadowMap:",$,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const G=k.getFrameExtents();r.multiply(G),a.copy(k.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/G.x),r.x=a.x*G.x,k.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/G.y),r.y=a.y*G.y,k.mapSize.y=a.y));const P=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=P,k.map===null||j===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===qi){if($.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new En(r.x,r.y,{format:fi,type:Rn,minFilter:$t,magFilter:$t,generateMipmaps:!1}),k.map.texture.name=$.name+".shadowMap",k.map.depthTexture=new Bi(r.x,r.y,wn),k.map.depthTexture.name=$.name+".shadowMapDepth",k.map.depthTexture.format=Qn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ot,k.map.depthTexture.magFilter=Ot}else $.isPointLight?(k.map=new oo(r.x),k.map.depthTexture=new xc(r.x,Cn)):(k.map=new En(r.x,r.y),k.map.depthTexture=new Bi(r.x,r.y,Cn)),k.map.depthTexture.name=$.name+".shadowMap",k.map.depthTexture.format=Qn,this.type===Dr?(k.map.depthTexture.compareFunction=P?oc:sc,k.map.depthTexture.minFilter=$t,k.map.depthTexture.magFilter=$t):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ot,k.map.depthTexture.magFilter=Ot);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);const z=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();$.isPointLight!==!0&&k.updateMatrices($,A);const V=k.camera.layers.mask&4294967294?k.camera.layers:A.layers;for(let re=0;re<z;re++){const se=k.getCamera(re);if($.isPointLight){const H=k.camera,ae=k.matrix,le=$.distance||H.far;le!==H.far&&(H.far=le,H.updateProjectionMatrix()),Vi.setFromMatrixPosition($.matrixWorld),H.position.copy(Vi),Va.copy(H.position),Va.add(Cg[re]),H.up.copy(Rg[re]),H.lookAt(Va),H.updateMatrixWorld(),ae.makeTranslation(-Vi.x,-Vi.y,-Vi.z),Ml.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Ml,H.coordinateSystem,H.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,re),i.clear();else{re===0&&(i.setRenderTarget(k.map),i.clear());const H=k.getViewport(re);s.set(a.x*H.x,a.y*H.y,a.x*H.z,a.y*H.w),B.viewport(s)}n=k.getFrustum(re),y(v,A,se,$,V,this.type)}k.isPointLightShadow!==!0&&this.type===qi&&_(k,A),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(N,L,I)};function _(C,v){const A=e.update(b);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null?C.mapPass=new En(r.x,r.y,{format:fi,type:Rn}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),h.uniforms.shadow_pass.value=C.map.depthTexture,h.uniforms.resolution.value.set(C.map.width,C.map.height),h.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(v,null,A,h,b,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value.set(C.map.width,C.map.height),p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(v,null,A,p,b,null)}function M(C,v,A,N){let L=null;const I=A.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(I!==void 0)L=I;else if(L=A.isPointLight===!0?d:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const B=L.uuid,j=v.uuid;let F=l[B];F===void 0&&(F={},l[B]=F);let q=F[j];q===void 0&&(q=L.clone(),F[j]=q,v.addEventListener("dispose",E)),L=q}if(L.visible=v.visible,L.wireframe=v.wireframe,N===qi?L.side=v.shadowSide!==null?v.shadowSide:v.side:L.side=v.shadowSide!==null?v.shadowSide:c[v.side],L.alphaMap=v.alphaMap,L.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,L.map=v.map,L.clipShadows=v.clipShadows,L.clippingPlanes=v.clippingPlanes,L.clipIntersection=v.clipIntersection,L.displacementMap=v.displacementMap,L.displacementScale=v.displacementScale,L.displacementBias=v.displacementBias,L.wireframeLinewidth=v.wireframeLinewidth,L.linewidth=v.linewidth,A.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const B=i.properties.get(L);B.light=A}return L}function y(C,v,A,N,L,I){if(C.visible===!1)return;if(C.layers.test(L)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&I===qi)&&(!C.frustumCulled||C.intersectsFrustum(n))){C.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,C.matrixWorld);const F=e.update(C),q=C.material;if(Array.isArray(q)){const $=F.groups;for(let k=0,G=$.length;k<G;k++){const P=$[k],z=q[P.materialIndex];if(z&&z.visible){const V=M(C,z,N,I);C.onBeforeShadow(i,C,v,A,F,V,P),i.renderBufferDirect(A,null,F,V,C,P),C.onAfterShadow(i,C,v,A,F,V,P)}}}else if(q.visible){const $=M(C,q,N,I);C.onBeforeShadow(i,C,v,A,F,$,null),i.renderBufferDirect(A,null,F,$,C,null),C.onAfterShadow(i,C,v,A,F,$,null)}}const j=C.children;for(let F=0,q=j.length;F<q;F++)y(j[F],v,A,N,L,I)}function E(C){C.target.removeEventListener("dispose",E);for(const A in l){const N=l[A],L=C.target.uuid;L in N&&(N[L].dispose(),delete N[L])}}}function Fg(i,e){function t(){let D=!1;const ie=new Mt;let Q=null;const ve=new Mt(0,0,0,0);return{setMask:function(pe){Q!==pe&&!D&&(i.colorMask(pe,pe,pe,pe),Q=pe)},setLocked:function(pe){D=pe},setClear:function(pe,ge,ke,Ke,ue){ue===!0&&(pe*=Ke,ge*=Ke,ke*=Ke),ie.set(pe,ge,ke,Ke),ve.equals(ie)===!1&&(i.clearColor(pe,ge,ke,Ke),ve.copy(ie))},reset:function(){D=!1,Q=null,ve.set(-1,0,0,0)}}}function n(){let D=!1,ie=!1,Q=null,ve=null,pe=null;return{setReversed:function(ge){if(ie!==ge){const ke=e.get("EXT_clip_control");ge?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),ie=ge;const Ke=pe;pe=null,this.setClear(Ke)}},getReversed:function(){return ie},setTest:function(ge){ge?de(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(ge){Q!==ge&&!D&&(i.depthMask(ge),Q=ge)},setFunc:function(ge){if(ie&&(ge=cu[ge]),ve!==ge){switch(ge){case Qa:i.depthFunc(i.NEVER);break;case es:i.depthFunc(i.ALWAYS);break;case ts:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case ns:i.depthFunc(i.EQUAL);break;case is:i.depthFunc(i.GEQUAL);break;case rs:i.depthFunc(i.GREATER);break;case as:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=ge}},setLocked:function(ge){D=ge},setClear:function(ge){pe!==ge&&(pe=ge,ie&&(ge=1-ge),i.clearDepth(ge))},reset:function(){D=!1,Q=null,ve=null,pe=null,ie=!1}}}function r(){let D=!1,ie=null,Q=null,ve=null,pe=null,ge=null,ke=null,Ke=null,ue=null;return{setTest:function(Ge){D||(Ge?de(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(Ge){ie!==Ge&&!D&&(i.stencilMask(Ge),ie=Ge)},setFunc:function(Ge,Xe,Ae){(Q!==Ge||ve!==Xe||pe!==Ae)&&(i.stencilFunc(Ge,Xe,Ae),Q=Ge,ve=Xe,pe=Ae)},setOp:function(Ge,Xe,Ae){(ge!==Ge||ke!==Xe||Ke!==Ae)&&(i.stencilOp(Ge,Xe,Ae),ge=Ge,ke=Xe,Ke=Ae)},setLocked:function(Ge){D=Ge},setClear:function(Ge){ue!==Ge&&(i.clearStencil(Ge),ue=Ge)},reset:function(){D=!1,ie=null,Q=null,ve=null,pe=null,ge=null,ke=null,Ke=null,ue=null}}}const a=new t,s=new n,o=new r;let d={};const l=new WeakMap;let u={},c={},h={},p=new WeakMap,x=[],b=null,m=!1,g=null,_=null,M=null,y=null,E=null,C=null,v=null,A=new it(0,0,0),N=0,L=!1,I=null,B=null,j=null,F=null,q=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,G=0;const P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(P)[1]),k=G>=1):P.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),k=G>=2);let z=null,V={};const re=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),H=new Mt().fromArray(re),ae=new Mt().fromArray(se);function le(D,ie,Q,ve){const pe=new Uint8Array(4),ge=i.createTexture();i.bindTexture(D,ge),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<Q;ke++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(ie+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return ge}const Re={};Re[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),de(i.DEPTH_TEST),s.setFunc(Yi),Le(!1),fe(Ro),de(i.CULL_FACE),_e(Li);function de(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function Fe(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function $e(D,ie){return h[D]!==ie?(i.bindFramebuffer(D,ie),h[D]=ie,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ie),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ie),!0):!1}function Be(D,ie){let Q=x,ve=!1;if(D){Q=p.get(ie),Q===void 0&&(Q=[],p.set(ie,Q));const pe=D.textures;if(Q.length!==pe.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,ke=pe.length;ge<ke;ge++)Q[ge]=i.COLOR_ATTACHMENT0+ge;Q.length=pe.length,ve=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,ve=!0);ve&&i.drawBuffers(Q)}function Je(D){return b!==D?(i.useProgram(D),b=D,!0):!1}const rt={[Pi]:i.FUNC_ADD,[Fd]:i.FUNC_SUBTRACT,[Ld]:i.FUNC_REVERSE_SUBTRACT};rt[Nd]=i.MIN,rt[Dd]=i.MAX;const J={[Id]:i.ZERO,[Bd]:i.ONE,[Ud]:i.SRC_COLOR,[Wl]:i.SRC_ALPHA,[Wd]:i.SRC_ALPHA_SATURATE,[Gd]:i.DST_COLOR,[kd]:i.DST_ALPHA,[Od]:i.ONE_MINUS_SRC_COLOR,[Vl]:i.ONE_MINUS_SRC_ALPHA,[Hd]:i.ONE_MINUS_DST_COLOR,[zd]:i.ONE_MINUS_DST_ALPHA,[Vd]:i.CONSTANT_COLOR,[jd]:i.ONE_MINUS_CONSTANT_COLOR,[qd]:i.CONSTANT_ALPHA,[Xd]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(D,ie,Q,ve,pe,ge,ke,Ke,ue,Ge){if(D===Li){m===!0&&(Fe(i.BLEND),m=!1);return}if(m===!1&&(de(i.BLEND),m=!0),D!==Pd){if(D!==g||Ge!==L){if((_!==Pi||E!==Pi)&&(i.blendEquation(i.FUNC_ADD),_=Pi,E=Pi),Ge)switch(D){case Ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Po:i.blendFunc(i.ONE,i.ONE);break;case Fo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",D);break}else switch(D){case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Po:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fo:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lo:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",D);break}M=null,y=null,C=null,v=null,A.set(0,0,0),N=0,g=D,L=Ge}return}pe=pe||ie,ge=ge||Q,ke=ke||ve,(ie!==_||pe!==E)&&(i.blendEquationSeparate(rt[ie],rt[pe]),_=ie,E=pe),(Q!==M||ve!==y||ge!==C||ke!==v)&&(i.blendFuncSeparate(J[Q],J[ve],J[ge],J[ke]),M=Q,y=ve,C=ge,v=ke),(Ke.equals(A)===!1||ue!==N)&&(i.blendColor(Ke.r,Ke.g,Ke.b,ue),A.copy(Ke),N=ue),g=D,L=!1}function Ce(D,ie){D.side===Sn?Fe(i.CULL_FACE):de(i.CULL_FACE);let Q=D.side===Zt;ie&&(Q=!Q),Le(Q),D.blending===Ki&&D.transparent===!1?_e(Li):_e(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),a.setMask(D.colorWrite);const ve=D.stencilWrite;o.setTest(ve),ve&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),qe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(D){I!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),I=D)}function fe(D){D!==Cd?(de(i.CULL_FACE),D!==B&&(D===Ro?i.cullFace(i.BACK):D===Rd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),B=D}function Pe(D){D!==j&&(k&&i.lineWidth(D),j=D)}function qe(D,ie,Q){D?(de(i.POLYGON_OFFSET_FILL),(F!==ie||q!==Q)&&(F=ie,q=Q,s.getReversed()&&(ie=-ie,Q=-Q),i.polygonOffset(ie,Q))):Fe(i.POLYGON_OFFSET_FILL)}function mt(D){D?de(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function ct(D){D===void 0&&(D=i.TEXTURE0+$-1),z!==D&&(i.activeTexture(D),z=D)}function pt(D,ie,Q){Q===void 0&&(z===null?Q=i.TEXTURE0+$-1:Q=z);let ve=V[Q];ve===void 0&&(ve={type:void 0,texture:void 0},V[Q]=ve),(ve.type!==D||ve.texture!==ie)&&(z!==Q&&(i.activeTexture(Q),z=Q),i.bindTexture(D,ie||Re[D]),ve.type=D,ve.texture=ie)}function O(){const D=V[z];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ct(){try{i.compressedTexImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function dt(){try{i.compressedTexImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function gt(){try{i.texSubImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function Me(){try{i.texSubImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function At(){try{i.compressedTexSubImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function R(){try{i.compressedTexSubImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function oe(){try{i.texStorage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function T(){try{i.texStorage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function S(){try{i.texImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function W(){try{i.texImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function ce(D){return c[D]!==void 0?c[D]:i.getParameter(D)}function te(D,ie){c[D]!==ie&&(i.pixelStorei(D,ie),c[D]=ie)}function he(D){H.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),H.copy(D))}function me(D){ae.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ae.copy(D))}function ee(D,ie){let Q=l.get(ie);Q===void 0&&(Q=new WeakMap,l.set(ie,Q));let ve=Q.get(D);ve===void 0&&(ve=i.getUniformBlockIndex(ie,D.name),i.uniformBlockBinding(ie,ve,ve),Q.set(D,ve))}function ne(D,ie,Q){const pe=l.get(ie).get(D);d[pe]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,pe,Q),d[pe]=Q)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},c={},z=null,V={},h={},d={},p=new WeakMap,x=[],b=null,m=!1,g=null,_=null,M=null,y=null,E=null,C=null,v=null,A=new it(0,0,0),N=0,L=!1,I=null,B=null,j=null,F=null,q=null,H.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:de,disable:Fe,bindFramebuffer:$e,drawBuffers:Be,useProgram:Je,setBlending:_e,setMaterial:Ce,setFlipSided:Le,setCullFace:fe,setLineWidth:Pe,setPolygonOffset:qe,setScissorTest:mt,activeTexture:ct,bindTexture:pt,unbindTexture:O,compressedTexImage2D:Ct,compressedTexImage3D:dt,texImage2D:S,texImage3D:W,pixelStorei:te,getParameter:ce,updateUBOMapping:ee,uniformBlockBinding:ne,texStorage2D:oe,texStorage3D:T,texSubImage2D:gt,texSubImage3D:Me,compressedTexSubImage2D:At,compressedTexSubImage3D:R,scissor:he,viewport:me,reset:be}}function Lg(i,e,t,n,r,a,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new He,u=new WeakMap,c=new Set;let h;const p=new WeakMap,x=new Set,b=new FinalizationRegistry(T=>x.delete(T));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,S){return m?new OffscreenCanvas(T,S):ea("canvas")}function _(T,S,W){let ce=1;const te=oe(T);if((te.width>W||te.height>W)&&(ce=W/Math.max(te.width,te.height)),ce<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const he=Math.floor(ce*te.width),me=Math.floor(ce*te.height);h===void 0&&(h=g(he,me));const ee=S?g(he,me):h;return ee.width=he,ee.height=me,ee.getContext("2d").drawImage(T,0,0,he,me),We("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+he+"x"+me+")."),ee}else return"data"in T&&We("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),T;return T}function M(T){return T.generateMipmaps}function y(T){i.generateMipmap(T)}function E(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(T,S,W,ce,te,he=!1){if(T!==null){if(i[T]!==void 0)return i[T];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let me;ce&&(me=e.get("EXT_texture_norm16"),me||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=S;if(S===i.RED&&(W===i.FLOAT&&(ee=i.R32F),W===i.HALF_FLOAT&&(ee=i.R16F),W===i.UNSIGNED_BYTE&&(ee=i.R8),W===i.UNSIGNED_SHORT&&me&&(ee=me.R16_EXT),W===i.SHORT&&me&&(ee=me.R16_SNORM_EXT)),S===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.R8UI),W===i.UNSIGNED_SHORT&&(ee=i.R16UI),W===i.UNSIGNED_INT&&(ee=i.R32UI),W===i.BYTE&&(ee=i.R8I),W===i.SHORT&&(ee=i.R16I),W===i.INT&&(ee=i.R32I)),S===i.RG&&(W===i.FLOAT&&(ee=i.RG32F),W===i.HALF_FLOAT&&(ee=i.RG16F),W===i.UNSIGNED_BYTE&&(ee=i.RG8),W===i.UNSIGNED_SHORT&&me&&(ee=me.RG16_EXT),W===i.SHORT&&me&&(ee=me.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RG8UI),W===i.UNSIGNED_SHORT&&(ee=i.RG16UI),W===i.UNSIGNED_INT&&(ee=i.RG32UI),W===i.BYTE&&(ee=i.RG8I),W===i.SHORT&&(ee=i.RG16I),W===i.INT&&(ee=i.RG32I)),S===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),W===i.UNSIGNED_INT&&(ee=i.RGB32UI),W===i.BYTE&&(ee=i.RGB8I),W===i.SHORT&&(ee=i.RGB16I),W===i.INT&&(ee=i.RGB32I)),S===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),W===i.UNSIGNED_INT&&(ee=i.RGBA32UI),W===i.BYTE&&(ee=i.RGBA8I),W===i.SHORT&&(ee=i.RGBA16I),W===i.INT&&(ee=i.RGBA32I)),S===i.RGB&&(W===i.UNSIGNED_SHORT&&me&&(ee=me.RGB16_EXT),W===i.SHORT&&me&&(ee=me.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),S===i.RGBA){const ne=he?Qr:nt.getTransfer(te);W===i.FLOAT&&(ee=i.RGBA32F),W===i.HALF_FLOAT&&(ee=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ee=ne===ht?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&me&&(ee=me.RGBA16_EXT),W===i.SHORT&&me&&(ee=me.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(T,S){let W;return T?S===null||S===Cn||S===Ii?W=i.DEPTH24_STENCIL8:S===wn?W=i.DEPTH32F_STENCIL8:S===Zi&&(W=i.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Cn||S===Ii?W=i.DEPTH_COMPONENT24:S===wn?W=i.DEPTH_COMPONENT32F:S===Zi&&(W=i.DEPTH_COMPONENT16),W}function A(T,S){return M(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ot&&T.minFilter!==$t?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function N(T){const S=new WeakRef(T);n.get(T).__ref=S,x.add(S),b.register(T,S,S)}function L(T){const S=n.get(T).__ref;S!==void 0&&(x.delete(S),b.unregister(S))}function I(T){j(T.target)}function B(T){F(T.target)}function j(T){T.removeEventListener("dispose",I),L(T),$(T),T.isVideoTexture&&u.delete(T),T.isHTMLTexture&&c.delete(T)}function F(T){T.removeEventListener("dispose",B),L(T),G(T)}function q(){for(const T of x){const S=T.deref();S!==void 0&&(S.isRenderTarget===!0?F(S):j(S))}x.clear(),c.clear()}function $(T){const S=n.get(T);if(S.__webglInit===void 0)return;const W=T.source,ce=p.get(W);if(ce){const te=ce[S.__cacheKey];te.usedTimes--,te.usedTimes===0&&k(T),Object.keys(ce).length===0&&p.delete(W)}n.remove(T)}function k(T){const S=n.get(T);i.deleteTexture(S.__webglTexture);const W=T.source,ce=p.get(W);delete ce[S.__cacheKey],s.memory.textures--}function G(T){const S=n.get(T);S.__depthDisposeCallback&&S.__depthDisposeCallback();const W=T.depthTexture;if(W&&W.renderTarget===T&&j(W),T.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(S.__webglFramebuffer[te]))for(let he=0;he<S.__webglFramebuffer[te].length;he++)i.deleteFramebuffer(S.__webglFramebuffer[te][he]);else i.deleteFramebuffer(S.__webglFramebuffer[te]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[te])}else{if(Array.isArray(S.__webglFramebuffer))for(let te=0;te<S.__webglFramebuffer.length;te++)i.deleteFramebuffer(S.__webglFramebuffer[te]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let te=0;te<S.__webglColorRenderbuffer.length;te++)S.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[te]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const ce=T.textures;for(let te=0,he=ce.length;te<he;te++){const me=n.get(ce[te]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),s.memory.textures--),n.remove(ce[te])}n.remove(T)}let P=0;function z(){P=0}function V(){return P}function re(T){P=T}function se(){const T=P;return T>=r.maxTextures&&We("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+r.maxTextures),P+=1,T}function H(T){const S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.mipmapsAutoUpdate),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function ae(T,S){const W=n.get(T);if(T.isVideoTexture&&At(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&W.__version!==T.version){const ce=T.image;if(ce===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(W,T,S);return}}else T.isExternalTexture&&(W.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+S)}function le(T,S){const W=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version){Ce(W,T,S);return}else T.isExternalTexture&&(W.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+S)}function Re(T,S){const W=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version){Ce(W,T,S);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+S)}function de(T,S){const W=n.get(T);if(T.version>0&&W.__version!==T.version){Le(W,T,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+S)}const Fe={[ss]:i.REPEAT,[Bn]:i.CLAMP_TO_EDGE,[os]:i.MIRRORED_REPEAT},$e={[Ot]:i.NEAREST,[$d]:i.NEAREST_MIPMAP_NEAREST,[or]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[xa]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},Be={[eu]:i.NEVER,[lc]:i.ALWAYS,[tu]:i.LESS,[sc]:i.LEQUAL,[nu]:i.EQUAL,[oc]:i.GEQUAL,[iu]:i.GREATER,[ru]:i.NOTEQUAL};function Je(T,S){if(S.type===wn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===$t||S.magFilter===xa||S.magFilter===or||S.magFilter===$n||S.minFilter===$t||S.minFilter===xa||S.minFilter===or||S.minFilter===$n)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Fe[S.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Fe[S.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Fe[S.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,$e[S.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,$e[S.minFilter]),S.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Be[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ot||S.minFilter!==or&&S.minFilter!==$n||S.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function rt(T,S){let W=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",I),N(S));const ce=S.source;let te=p.get(ce);te===void 0&&(te={},p.set(ce,te));const he=H(S);if(he!==T.__cacheKey){te[he]===void 0&&(te[he]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,W=!0),te[he].usedTimes++;const me=te[T.__cacheKey];me!==void 0&&(te[T.__cacheKey].usedTimes--,me.usedTimes===0&&k(S)),T.__cacheKey=he,T.__webglTexture=te[he].texture}return W}function J(T,S,W){return Math.floor(Math.floor(T/W)/S)}function _e(T,S,W,ce){const he=T.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,W,ce,S.data);else{he.sort((D,ie)=>D.start-ie.start);let me=0;for(let D=1;D<he.length;D++){const ie=he[me],Q=he[D],ve=ie.start+ie.count,pe=J(Q.start,S.width,4),ge=J(ie.start,S.width,4);Q.start<=ve+1&&pe===ge&&J(Q.start+Q.count-1,S.width,4)===pe?ie.count=Math.max(ie.count,Q.start+Q.count-ie.start):(++me,he[me]=Q)}he.length=me+1;const ee=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let D=0,ie=he.length;D<ie;D++){const Q=he[D],ve=Math.floor(Q.start/4),pe=Math.ceil(Q.count/4),ge=ve%S.width,ke=Math.floor(ve/S.width),Ke=pe,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(i.TEXTURE_2D,0,ge,ke,Ke,ue,W,ce,S.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function Ce(T,S,W){let ce=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ce=i.TEXTURE_3D);const te=rt(T,S),he=S.source;t.bindTexture(ce,T.__webglTexture,i.TEXTURE0+W);const me=n.get(he);if(he.version!==me.__version||te===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const ue=nt.getPrimaries(nt.workingColorSpace),Ge=S.colorSpace===Yn?null:nt.getPrimaries(S.colorSpace),Xe=S.colorSpace===Yn||ue===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ne=_(S.image,!1,r.maxTextureSize);ne=R(S,ne);const be=a.convert(S.format,S.colorSpace),D=a.convert(S.type);let ie=C(S.internalFormat,be,D,S.normalized,S.colorSpace,S.isVideoTexture);Je(ce,S);let Q;const ve=S.mipmaps,pe=S.isVideoTexture!==!0,ge=me.__version===void 0||te===!0,ke=he.dataReady,Ke=A(S,ne);if(S.isDepthTexture)ie=v(S.format===Zn,S.type),ge&&(pe?t.texStorage2D(i.TEXTURE_2D,1,ie,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,ie,ne.width,ne.height,0,be,D,null));else if(S.isDataTexture)if(ve.length>0){pe&&ge&&t.texStorage2D(i.TEXTURE_2D,Ke,ie,ve[0].width,ve[0].height);for(let ue=0,Ge=ve.length;ue<Ge;ue++)Q=ve[ue],pe?ke&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Q.width,Q.height,be,D,Q.data):t.texImage2D(i.TEXTURE_2D,ue,ie,Q.width,Q.height,0,be,D,Q.data);S.generateMipmaps=!1}else pe?(ge&&t.texStorage2D(i.TEXTURE_2D,Ke,ie,ne.width,ne.height),ke&&_e(S,ne,be,D)):t.texImage2D(i.TEXTURE_2D,0,ie,ne.width,ne.height,0,be,D,ne.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){pe&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,ie,ve[0].width,ve[0].height,ne.depth);for(let ue=0,Ge=ve.length;ue<Ge;ue++)if(Q=ve[ue],S.format!==An)if(be!==null)if(pe){if(ke)if(S.layerUpdates.size>0){const Xe=nl(Q.width,Q.height,S.format,S.type);for(const Ae of S.layerUpdates){const ut=Q.data.subarray(Ae*Xe/Q.data.BYTES_PER_ELEMENT,(Ae+1)*Xe/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Ae,Q.width,Q.height,1,be,ut)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Q.width,Q.height,ne.depth,be,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,ie,Q.width,Q.height,ne.depth,0,Q.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Q.width,Q.height,ne.depth,be,D,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,ie,Q.width,Q.height,ne.depth,0,be,D,Q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{pe&&ge&&t.texStorage2D(i.TEXTURE_2D,Ke,ie,ve[0].width,ve[0].height);for(let ue=0,Ge=ve.length;ue<Ge;ue++)Q=ve[ue],S.format!==An?be!==null?pe?ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,Q.width,Q.height,be,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,ie,Q.width,Q.height,0,Q.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?ke&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Q.width,Q.height,be,D,Q.data):t.texImage2D(i.TEXTURE_2D,ue,ie,Q.width,Q.height,0,be,D,Q.data)}else if(S.isDataArrayTexture)if(pe){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ke,ie,ne.width,ne.height,ne.depth),ke)if(S.layerUpdates.size>0){const ue=nl(ne.width,ne.height,S.format,S.type);for(const Ge of S.layerUpdates){const Xe=ne.data.subarray(Ge*ue/ne.data.BYTES_PER_ELEMENT,(Ge+1)*ue/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ge,ne.width,ne.height,1,be,D,Xe)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,be,D,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,ne.width,ne.height,ne.depth,0,be,D,ne.data);else if(S.isData3DTexture)pe?(ge&&t.texStorage3D(i.TEXTURE_3D,Ke,ie,ne.width,ne.height,ne.depth),ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,be,D,ne.data)):t.texImage3D(i.TEXTURE_3D,0,ie,ne.width,ne.height,ne.depth,0,be,D,ne.data);else if(S.isFramebufferTexture){if(ge)if(pe)t.texStorage2D(i.TEXTURE_2D,Ke,ie,ne.width,ne.height);else{let ue=ne.width,Ge=ne.height;for(let Xe=0;Xe<Ke;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,ie,ue,Ge,0,be,D,null),ue>>=1,Ge>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){const ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),ne.parentNode!==ue){ue.appendChild(ne),c.add(S),ue.onpaint=Ge=>{const Xe=Ge.changedElements;for(const Ae of c)Xe.includes(Ae.image)&&(Ae.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ne);else{const Xe=i.RGBA,Ae=i.RGBA,ut=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Xe,Ae,ut,ne)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ve.length>0){if(pe&&ge){const ue=oe(ve[0]);t.texStorage2D(i.TEXTURE_2D,Ke,ie,ue.width,ue.height)}for(let ue=0,Ge=ve.length;ue<Ge;ue++)Q=ve[ue],pe?ke&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,be,D,Q):t.texImage2D(i.TEXTURE_2D,ue,ie,be,D,Q);S.generateMipmaps=!1}else if(pe){if(ge){const ue=oe(ne);t.texStorage2D(i.TEXTURE_2D,Ke,ie,ue.width,ue.height)}ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,D,ne)}else t.texImage2D(i.TEXTURE_2D,0,ie,be,D,ne);M(S)&&S.mipmapsAutoUpdate===!0&&y(ce),me.__version=he.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function Le(T,S,W){if(S.image.length!==6)return;const ce=rt(T,S),te=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+W);const he=n.get(te);if(te.version!==he.__version||ce===!0){t.activeTexture(i.TEXTURE0+W);const me=nt.getPrimaries(nt.workingColorSpace),ee=S.colorSpace===Yn?null:nt.getPrimaries(S.colorSpace),ne=S.colorSpace===Yn||me===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);const be=S.isCompressedTexture||S.image[0].isCompressedTexture,D=S.image[0]&&S.image[0].isDataTexture,ie=[];for(let Ae=0;Ae<6;Ae++)!be&&!D?ie[Ae]=_(S.image[Ae],!0,r.maxCubemapSize):ie[Ae]=D?S.image[Ae].image:S.image[Ae],ie[Ae]=R(S,ie[Ae]);const Q=ie[0],ve=a.convert(S.format,S.colorSpace),pe=a.convert(S.type);let ge=C(S.internalFormat,ve,pe,S.normalized,S.colorSpace);const ke=S.isVideoTexture!==!0,Ke=he.__version===void 0||ce===!0,ue=te.dataReady;let Ge=A(S,Q);Je(i.TEXTURE_CUBE_MAP,S);let Xe;if(S.isDepthTexture){if(ge=v(S.format===Zn,S.type),Ke)if(ke)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,Q.width,Q.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ge,Q.width,Q.height,0,ve,pe,null)}else if(be){ke&&Ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,ge,Q.width,Q.height);for(let Ae=0;Ae<6;Ae++){Xe=ie[Ae].mipmaps;for(let ut=0;ut<Xe.length;ut++){const Nt=Xe[ut];S.format!==An?ve!==null?ke?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut,0,0,Nt.width,Nt.height,ve,Nt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut,ge,Nt.width,Nt.height,0,Nt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut,0,0,Nt.width,Nt.height,ve,pe,Nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut,ge,Nt.width,Nt.height,0,ve,pe,Nt.data)}}}else{if(Xe=S.mipmaps,ke&&Ke){Xe.length>0&&Ge++;const Ae=oe(ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,ge,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(D){ke?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ie[Ae].width,ie[Ae].height,ve,pe,ie[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ge,ie[Ae].width,ie[Ae].height,0,ve,pe,ie[Ae].data);for(let ut=0;ut<Xe.length;ut++){const zn=Xe[ut].image[Ae].image;ke?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut+1,0,0,zn.width,zn.height,ve,pe,zn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut+1,ge,zn.width,zn.height,0,ve,pe,zn.data)}}else{ke?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ve,pe,ie[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ge,ve,pe,ie[Ae]);for(let ut=0;ut<Xe.length;ut++){const Nt=Xe[ut];ke?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut+1,0,0,ve,pe,Nt.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ut+1,ge,ve,pe,Nt.image[Ae])}}}M(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),he.__version=te.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function fe(T,S,W,ce,te,he){const me=a.convert(W.format,W.colorSpace),ee=a.convert(W.type),ne=C(W.internalFormat,me,ee,W.normalized,W.colorSpace),be=n.get(S),D=n.get(W);if(D.__renderTarget=S,!be.__hasExternalTextures){const ie=Math.max(1,S.width>>he),Q=Math.max(1,S.height>>he);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,he,ne,ie,Q,S.depth,0,me,ee,null):t.texImage2D(te,he,ne,ie,Q,0,me,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Me(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,te,D.__webglTexture,0,gt(S)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,te,D.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(T,S,W){if(i.bindRenderbuffer(i.RENDERBUFFER,T),S.depthBuffer){const ce=S.depthTexture,te=ce&&ce.isDepthTexture?ce.type:null,he=v(S.stencilBuffer,te),me=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(S),he,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(S),he,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,he,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,T)}else{const ce=S.textures;for(let te=0;te<ce.length;te++){const he=ce[te],me=a.convert(he.format,he.colorSpace),ee=a.convert(he.type),ne=C(he.internalFormat,me,ee,he.normalized,he.colorSpace);Me(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(S),ne,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(S),ne,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ne,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qe(T,S,W){const ce=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const te=n.get(S.depthTexture);te.__renderTarget=S;const he=ce?S.depthTexture.image[0]:S.depthTexture.image;(!te.__webglTexture||he.width!==S.width||he.height!==S.height)&&(he.width=S.width,he.height=S.height,S.depthTexture.needsUpdate=!0),ce?de(S.depthTexture,0):ae(S.depthTexture,0);const me=te.__webglTexture,ee=gt(S),ne=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,be=S.depthTexture.format===Zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Qn)Me(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ne,me,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,be,ne,me,0);else if(S.depthTexture.format===Zn)Me(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ne,me,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,be,ne,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(T){const S=n.get(T),W=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){const ce=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ce){const te=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ce.removeEventListener("dispose",te)};ce.addEventListener("dispose",te),S.__depthDisposeCallback=te}S.__boundDepthTexture=ce}if(T.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let ce=0;ce<6;ce++)qe(S.__webglFramebuffer[ce],T,ce);else T.texture.mipmaps.length>0?qe(S.__webglFramebuffer[0],T,0):qe(S.__webglFramebuffer,T,0);else if(W){S.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ce]),S.__webglDepthbuffer[ce]===void 0)S.__webglDepthbuffer[ce]=i.createRenderbuffer(),Pe(S.__webglDepthbuffer[ce],T,!1);else{const te=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=S.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,he)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Pe(S.__webglDepthbuffer,T,!1);else{const te=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(T,S,W){const ce=n.get(T);S!==void 0&&fe(ce.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&mt(T)}function pt(T){const S=T.texture,W=n.get(T),ce=n.get(S);T.addEventListener("dispose",B),N(T);const te=T.textures,he=T.isWebGLCubeRenderTarget===!0,me=te.length>1;if(me||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=S.version,s.memory.textures++),he){W.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(S.mipmaps.length>0){W.__webglFramebuffer[ee]=[];for(let ne=0;ne<S.mipmaps.length;ne++)W.__webglFramebuffer[ee][ne]=i.createFramebuffer()}else W.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let ee=0;ee<S.mipmaps.length;ee++)W.__webglFramebuffer[ee]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(me)for(let ee=0,ne=te.length;ee<ne;ee++){const be=n.get(te[ee]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),s.memory.textures++)}if(T.samples>0&&Me(T)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ee=0;ee<te.length;ee++){const ne=te[ee];W.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ee]);const be=a.convert(ne.format,ne.colorSpace),D=a.convert(ne.type),ie=C(ne.internalFormat,be,D,ne.normalized,ne.colorSpace,T.isXRRenderTarget===!0),Q=gt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,ie,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,W.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Pe(W.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),Je(i.TEXTURE_CUBE_MAP,S);for(let ee=0;ee<6;ee++)if(S.mipmaps.length>0)for(let ne=0;ne<S.mipmaps.length;ne++)fe(W.__webglFramebuffer[ee][ne],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ne);else fe(W.__webglFramebuffer[ee],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);M(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(me){for(let ee=0,ne=te.length;ee<ne;ee++){const be=te[ee],D=n.get(be);let ie=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ie=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,D.__webglTexture),Je(ie,be),fe(W.__webglFramebuffer,T,be,i.COLOR_ATTACHMENT0+ee,ie,0),M(be)&&y(ie)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ee=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,ce.__webglTexture),Je(ee,S),S.mipmaps.length>0)for(let ne=0;ne<S.mipmaps.length;ne++)fe(W.__webglFramebuffer[ne],T,S,i.COLOR_ATTACHMENT0,ee,ne);else fe(W.__webglFramebuffer,T,S,i.COLOR_ATTACHMENT0,ee,0);M(S)?y(ee):S.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&mt(T)}function O(T){const S=T.textures;for(let W=0,ce=S.length;W<ce;W++){const te=S[W];if(M(te)&&te.mipmapsAutoUpdate===!0){const he=E(T),me=n.get(te).__webglTexture;t.bindTexture(he,me),y(he),t.unbindTexture()}}}const Ct=[];function dt(T){if(T.samples>0){if(Me(T)===!1){const S=T.textures,W=T.width,ce=T.height;let te=i.COLOR_BUFFER_BIT;const he=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(T),ee=S.length>1;if(ee)for(let be=0;be<S.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let be=0;be<S.length;be++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[be]);const D=n.get(S[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,W,ce,0,0,W,ce,te,i.NEAREST),d===!0&&(Ct.length=0,Ct.push(i.COLOR_ATTACHMENT0+be),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Ct.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ct))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let be=0;be<S.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,me.__webglColorRenderbuffer[be]);const D=n.get(S[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,D,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&d){const S=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function gt(T){return Math.min(r.maxSamples,T.samples)}function Me(T){const S=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function At(T){const S=s.render.frame;u.get(T)!==S&&(u.set(T,S),T.update())}function R(T,S){const W=T.colorSpace,ce=T.format,te=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||W!==Jr&&W!==Yn&&(nt.getTransfer(W)===ht?(ce!==An||te!==tn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",W)),S}function oe(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=se,this.resetTextureUnits=z,this.getTextureUnits=V,this.setTextureUnits=re,this.setTexture2D=ae,this.setTexture2DArray=le,this.setTexture3D=Re,this.setTextureCube=de,this.rebindTextures=ct,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Me,this.dispose=q}function Ng(i,e){function t(n,r=Yn){let a;const s=nt.getTransfer(r);if(n===tn)return i.UNSIGNED_BYTE;if(n===Ys)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$s)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ql)return i.BYTE;if(n===ec)return i.SHORT;if(n===Zi)return i.UNSIGNED_SHORT;if(n===Ks)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===ic)return i.ALPHA;if(n===rc)return i.RGB;if(n===An)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===Zn)return i.DEPTH_STENCIL;if(n===ac)return i.RED;if(n===Zs)return i.RED_INTEGER;if(n===fi)return i.RG;if(n===Js)return i.RG_INTEGER;if(n===Qs)return i.RGBA_INTEGER;if(n===Ir||n===Br||n===Ur||n===Or)if(s===ht)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Ir)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Br)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Or)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Ir)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Br)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Or)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ls||n===cs||n===ds||n===us)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===ls)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cs)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ds)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===us)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hs||n===ps||n===fs||n===ms||n===gs||n===$r||n===xs)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===hs||n===ps)return s===ht?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===fs)return s===ht?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===ms)return a.COMPRESSED_R11_EAC;if(n===gs)return a.COMPRESSED_SIGNED_R11_EAC;if(n===$r)return a.COMPRESSED_RG11_EAC;if(n===xs)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bs||n===vs||n===_s||n===Ss||n===ys||n===Ms||n===ws||n===As||n===Es||n===Ts||n===Cs||n===Rs||n===Ps||n===Fs)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===bs)return s===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vs)return s===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_s)return s===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ss)return s===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ys)return s===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ms)return s===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ws)return s===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===As)return s===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Es)return s===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ts)return s===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cs)return s===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rs)return s===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ps)return s===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fs)return s===ht?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ls||n===Ns||n===Ds)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Ls)return s===ht?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ns)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ds)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Is||n===Bs||n===Zr||n===Us)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Is)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Bs)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Us)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ii?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Dg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ig=`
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

}`;class Bg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new bc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new mi({vertexShader:Dg,fragmentShader:Ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new sa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ug extends gi{constructor(e,t){super();const n=this;let r=null,a=1,s=null,o="local-floor",d=1,l=null,u=null,c=null,h=null,p=null,x=null;const b=typeof XRWebGLBinding<"u",m=new Bg,g={},_=t.getContextAttributes();let M=null,y=null;const E=[],C=[],v=new He;let A=null,N=null;const L=new un;L.viewport=new Mt;const I=new un;I.viewport=new Mt;const B=[L,I],j=new Ku;let F=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ae=E[H];return ae===void 0&&(ae=new Ea,E[H]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(H){let ae=E[H];return ae===void 0&&(ae=new Ea,E[H]=ae),ae.getGripSpace()},this.getHand=function(H){let ae=E[H];return ae===void 0&&(ae=new Ea,E[H]=ae),ae.getHandSpace()};function $(H){const ae=C.indexOf(H.inputSource);if(ae===-1)return;const le=E[ae];le!==void 0&&(le.update(H.inputSource,H.frame,l||s),le.dispatchEvent({type:H.type,data:H.inputSource}))}function k(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",G);for(let H=0;H<E.length;H++){const ae=C[H];ae!==null&&(C[H]=null,E[H].disconnect(ae))}F=null,q=null,m.reset();for(const H in g)delete g[H];if(e.setRenderTarget(M),p=null,h=null,c=null,r=null,y=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(v.width,v.height,!1),N!==null){const H=N.camera;H.fov=N.fov,H.zoom=N.zoom,H.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){a=H,n.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return c===null&&b&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",k),r.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(v),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,Re=null,de=null;_.depth&&(de=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=_.stencil?Zn:Qn,Re=_.stencil?Ii:Cn);const Fe={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:a};c=this.getBinding(),h=c.createProjectionLayer(Fe),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new En(h.textureWidth,h.textureHeight,{format:An,type:tn,depthTexture:new Bi(h.textureWidth,h.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const le={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,le),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new En(p.framebufferWidth,p.framebufferHeight,{format:An,type:tn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(d),l=null,s=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(H){for(let ae=0;ae<H.removed.length;ae++){const le=H.removed[ae],Re=C.indexOf(le);Re>=0&&(C[Re]=null,E[Re].disconnect(le))}for(let ae=0;ae<H.added.length;ae++){const le=H.added[ae];let Re=C.indexOf(le);if(Re===-1){for(let Fe=0;Fe<E.length;Fe++)if(Fe>=C.length){C.push(le),Re=Fe;break}else if(C[Fe]===null){C[Fe]=le,Re=Fe;break}if(Re===-1)break}const de=E[Re];de&&de.connect(le)}}function P(H,ae){ae===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ae.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let ae=H.near,le=H.far;m.texture!==null&&(m.depthNear>0&&(ae=m.depthNear),m.depthFar>0&&(le=m.depthFar)),j.near=I.near=L.near=ae,j.far=I.far=L.far=le,(F!==j.near||q!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),F=j.near,q=j.far),j.layers.mask=H.layers.mask|6,L.layers.mask=j.layers.mask&-5,I.layers.mask=j.layers.mask&-3;const Re=H.parent,de=j.cameras;P(j,Re);for(let Fe=0;Fe<de.length;Fe++)P(de[Fe],Re);j.projectionMatrix.copy(L.projectionMatrix),j.projectionMatrixInverse.copy(L.projectionMatrixInverse),N===null&&H.isPerspectiveCamera&&(N={camera:H,fov:H.fov,zoom:H.zoom}),z(H,j,Re)};function z(H,ae,le){le===null?H.matrix.copy(ae.matrixWorld):(H.matrix.copy(le.matrixWorld),H.matrix.invert(),H.matrix.multiply(ae.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ae.projectionMatrix),H.projectionMatrixInverse.copy(ae.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=ks*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(h===null&&p===null))return d},this.setFoveation=function(H){d=H,h!==null&&(h.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(j)},this.getCameraTexture=function(H){return g[H]};let V=null;function re(H,ae){if(u=ae.getViewerPose(l||s),x=ae,u!==null){const le=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Re=!1;le.length!==j.cameras.length&&(j.cameras.length=0,Re=!0);for(let Be=0;Be<le.length;Be++){const Je=le[Be];let rt=null;if(p!==null)rt=p.getViewport(Je);else{const _e=c.getViewSubImage(h,Je);rt=_e.viewport,Be===0&&(e.setRenderTargetTextures(y,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(y))}let J=B[Be];J===void 0&&(J=new un,J.layers.enable(Be),J.viewport=new Mt,B[Be]=J),J.matrix.fromArray(Je.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Je.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(rt.x,rt.y,rt.width,rt.height),Be===0&&(j.matrix.copy(J.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),Re===!0&&j.cameras.push(J)}const de=r.enabledFeatures;if(de&&de.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){c=n.getBinding();const Be=c.getDepthInformation(le[0]);Be&&Be.isValid&&Be.texture&&m.init(Be,r.renderState)}if(de&&de.includes("camera-access")&&b){e.state.unbindTexture(),c=n.getBinding();for(let Be=0;Be<le.length;Be++){const Je=le[Be].camera;if(Je){let rt=g[Je];rt||(rt=new bc,g[Je]=rt);const J=c.getCameraImage(Je);rt.sourceTexture=J}}}}for(let le=0;le<E.length;le++){const Re=C[le],de=E[le];Re!==null&&de!==void 0&&de.update(Re,ae,l||s)}V&&V(H,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),x=null}const se=new Mc;se.setAnimationLoop(re),this.setAnimationLoop=function(H){V=H},this.dispose=function(){}}}const Og=new wt,Nc=new Ve;Nc.set(-1,0,0,0,1,0,0,0,1);function kg(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,vc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,_,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(m,g):g.isMeshLambertMaterial?(a(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(m,g),c(m,g)):g.isMeshPhongMaterial?(a(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(m,g),h(m,g),g.isMeshPhysicalMaterial&&p(m,g,y)):g.isMeshMatcapMaterial?(a(m,g),x(m,g)):g.isMeshDepthMaterial?a(m,g):g.isMeshDistanceMaterial?(a(m,g),b(m,g)):g.isMeshNormalMaterial?a(m,g):g.isLineBasicMaterial?(s(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?d(m,g,_,M):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Zt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Zt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const _=e.get(g),M=_.envMap,y=_.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Og.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Nc),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function s(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function d(m,g,_,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function c(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Zt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function b(m,g){const _=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function zg(i,e,t,n){let r={},a={};function s(_,M){const y=M.program;n.uniformBlockBinding(_,y,r[_.id])}function o(_,M){let y=r[_.id];y===void 0&&(x(_),y=d(_),r[_.id]=y,_.addEventListener("dispose",m));const E=M.program;n.updateUBOMapping(_,E);const C=e.render.frame;a[_.id]!==C&&(l(_),a[_.id]=C)}function d(_){const M=i.createBuffer(),y=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(_){const M=r[_.id],y=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let C=0,v=y.length;C<v;C++){const A=y[C];if(Array.isArray(A))for(let N=0,L=A.length;N<L;N++)u(A[N],C,N,E);else u(A,C,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,M,y,E){if(h(_,M,y,E)===!0){const C=_.__offset,v=_.value;if(Array.isArray(v)){let A=0;for(let N=0;N<v.length;N++){const L=v[N],I=b(L,!0);c(L,_.__data,A),A+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else c(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,C,_.__data)}}function c(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function h(_,M,y,E){const C=_.value,v=M+"_"+y;if(Array.isArray(C)){E[v]===void 0&&(E[v]=[]);const A=E[v];let N=!1;for(let L=0;L<C.length;L++)p(C[L],A,L)===!0&&(N=!0);return N}return p(C,E,v)}function p(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{const E=M[y];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function x(_){const M=_.uniforms;let y=0;const E=16;for(let v=0,A=M.length;v<A;v++){const N=Array.isArray(M[v])?M[v]:[M[v]];for(let L=0,I=N.length;L<I;L++){const B=N[L],j=Array.isArray(B.value)?B.value:[B.value],F=Array.isArray(M[v])||Array.isArray(B.value);let q=y;for(let k=0,G=j.length;k<G;k++){const P=j[k],z=b(P,F),V=y%E,re=V%z.boundary,se=V+re;y+=re,se!==0&&E-se<z.storage&&(y+=E-se),k===0&&(q=y),y+=z.storage}const $=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new $((y-q)/Float32Array.BYTES_PER_ELEMENT),B.__offset=q}}const C=y%E;return C>0&&(y+=E-C),_.__size=y,_.__cache={},this}function b(_,M){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):We("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){const M=_.target;M.removeEventListener("dispose",m),i.deleteBuffer(r[M.id]),delete r[M.id],delete a[M.id]}function g(){for(const _ in r)i.deleteBuffer(r[_]);r={},a={}}return{bind:s,update:o,dispose:g}}const Gg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let gn=null;function Hg(){return gn===null&&(gn=new Bu(Gg,16,16,fi,Rn),gn.name="DFG_LUT",gn.minFilter=$t,gn.magFilter=$t,gn.wrapS=Bn,gn.wrapT=Bn,gn.generateMipmaps=!1,gn.needsUpdate=!0),gn}class Wg{constructor(e={}){const{canvas:t=ou(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:h=!1,outputBufferType:p=tn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=s;const b=p,m=new Set([Qs,Js,Zs]),g=new Set([tn,Cn,Zi,Ii,Ys,$s]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let E=null,C=null;const v=[],A=[];let N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let I=!1,B=null,j=null,F=null,q=null;this._outputColorSpace=sn;let $=0,k=0,G=null,P=-1,z=null;const V=new Mt,re=new Mt;let se=null;const H=new it(0);let ae=0,le=t.width,Re=t.height,de=1,Fe=null,$e=null;const Be=new Mt(0,0,le,Re),Je=new Mt(0,0,le,Re);let rt=!1;const J=new Qi,_e=new io;let Ce=!1,Le=!1;const fe=new wt,Pe=new K,qe=new Mt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function pt(){return G===null?de:1}let O=n;function Ct(w,U){return t.getContext(w,U)}let dt,gt,Me,At,R,oe,T,S,W,ce,te,he,me,ee,ne,be,D,ie,Q,ve,pe,ge,ke;try{const w={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:d,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${qs}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),O===null){const U="webgl2";if(O=Ct(U,w),O===null)throw Ct(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ke()}catch(w){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),ot("WebGLRenderer: "+w.message),w}function Ke(){dt=new qf(O),dt.init(),pe=new Ng(O,dt),gt=new If(O,dt,e,pe),Me=new Fg(O,dt),gt.reversedDepthBuffer&&h&&Me.buffers.depth.setReversed(!0),j=O.createFramebuffer(),F=O.createFramebuffer(),q=O.createFramebuffer(),At=new Yf(O),R=new xg,oe=new Lg(O,dt,Me,R,gt,pe,At),T=new jf(L),S=new $u(O),ge=new Nf(O,S),W=new Xf(O,S,At,ge),ce=new Zf(O,W,S,ge,At),ie=new $f(O,gt,oe),ne=new Bf(R),te=new gg(L,T,dt,gt,ge,ne),he=new kg(L,R),me=new vg,ee=new Ag(dt),D=new Lf(L,T,Me,ce,x,d),be=new Pg(L,ce,gt),ke=new zg(O,At,gt,Me),Q=new Df(O,dt,At),ve=new Kf(O,dt,At),At.programs=te.programs,L.capabilities=gt,L.extensions=dt,L.properties=R,L.renderLists=me,L.shadowMap=be,L.state=Me,L.info=At}b!==tn&&(N=new Qf(b,t.width,t.height,o,r,a));const ue=new Ug(L,O);this.xr=ue,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const w=dt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=dt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(w){w!==void 0&&(de=w,this.setSize(le,Re,!1))},this.getSize=function(w){return w.set(le,Re)},this.setSize=function(w,U,Z=!0){if(ue.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}le=w,Re=U,t.width=Math.floor(w*de),t.height=Math.floor(U*de),Z===!0&&(t.style.width=w+"px",t.style.height=U+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(le*de,Re*de).floor()},this.setDrawingBufferSize=function(w,U,Z){le=w,Re=U,de=Z,t.width=Math.floor(w*Z),t.height=Math.floor(U*Z),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(b===tn){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(V)},this.getViewport=function(w){return w.copy(Be)},this.setViewport=function(w,U,Z,X){w.isVector4?Be.set(w.x,w.y,w.z,w.w):Be.set(w,U,Z,X),Me.viewport(V.copy(Be).multiplyScalar(pt()).round())},this.getScissor=function(w){return w.copy(Je)},this.setScissor=function(w,U,Z,X){w.isVector4?Je.set(w.x,w.y,w.z,w.w):Je.set(w,U,Z,X),Me.scissor(re.copy(Je).multiplyScalar(pt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(w){Me.setScissorTest(rt=w)},this.setOpaqueSort=function(w){Fe=w},this.setTransparentSort=function(w){$e=w},this.getClearColor=function(w){return w.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,Z=!0){let X=0;if(w){let Y=!1;if(G!==null){const ye=G.texture.format;Y=m.has(ye)}if(Y){const ye=G.texture.type,Ne=g.has(ye),Se=D.getClearColor(),Te=D.getClearAlpha(),Oe=Se.r,je=Se.g,Qe=Se.b;Ne?(_[0]=Oe,_[1]=je,_[2]=Qe,_[3]=Te,O.clearBufferuiv(O.COLOR,0,_)):(M[0]=Oe,M[1]=je,M[2]=Qe,M[3]=Te,O.clearBufferiv(O.COLOR,0,M))}else X|=O.COLOR_BUFFER_BIT}U&&(X|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&O.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),B=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),D.dispose(),me.dispose(),ee.dispose(),oe.dispose(),R.dispose(),T.dispose(),ce.dispose(),W.dispose(),ge.dispose(),ke.dispose(),te.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",mo),ue.removeEventListener("sessionend",go),ti.stop()};function Ge(w){w.preventDefault(),Io("WebGLRenderer: Context Lost."),I=!0}function Xe(){Io("WebGLRenderer: Context Restored."),I=!1;const w=At.autoReset,U=be.enabled,Z=be.autoUpdate,X=be.needsUpdate,Y=be.type;Ke(),At.autoReset=w,be.enabled=U,be.autoUpdate=Z,be.needsUpdate=X,be.type=Y}function Ae(w){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ut(w){const U=w.target;U.removeEventListener("dispose",ut),Nt(U)}function Nt(w){zn(w),R.remove(w)}function zn(w){const U=R.get(w).programs;U!==void 0&&(U.forEach(function(Z){te.releaseProgram(Z)}),w.isShaderMaterial&&te.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,Z,X,Y,ye){U===null&&(U=mt);const Ne=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Se=nd(w,U,Z,X,Y);Me.setMaterial(X,Ne);let Te=Z.index,Oe=1;if(X.wireframe===!0){if(Te=W.getWireframeAttribute(Z),Te===void 0)return;Oe=2}const je=Z.drawRange,Qe=Z.attributes.position;let De=je.start*Oe,et=(je.start+je.count)*Oe;ye!==null&&(De=Math.max(De,ye.start*Oe),et=Math.min(et,(ye.start+ye.count)*Oe)),Te!==null?(De=Math.max(De,0),et=Math.min(et,Te.count)):Qe!=null&&(De=Math.max(De,0),et=Math.min(et,Qe.count));const Rt=et-De;if(Rt<0||Rt===1/0)return;ge.setup(Y,X,Se,Z,Te);let xt,ft=Q;if(Te!==null&&(xt=S.get(Te),ft=ve,ft.setIndex(xt)),Y.isMesh)X.wireframe===!0?(Me.setLineWidth(X.wireframeLinewidth*pt()),ft.setMode(O.LINES)):ft.setMode(O.TRIANGLES);else if(Y.isLine){let zt=X.linewidth;zt===void 0&&(zt=1),Me.setLineWidth(zt*pt()),Y.isLineSegments?ft.setMode(O.LINES):Y.isLineLoop?ft.setMode(O.LINE_LOOP):ft.setMode(O.LINE_STRIP)}else Y.isPoints?ft.setMode(O.POINTS):Y.isSprite&&ft.setMode(O.TRIANGLES);if(Y.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))ft.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const zt=Y._multiDrawStarts,Ie=Y._multiDrawCounts,jt=Y._multiDrawCount,st=Te?S.get(Te).bytesPerElement:1,ni=R.get(X).currentProgram.getUniforms();for(let Gt=0;Gt<jt;Gt++)ni.setValue(O,"_gl_DrawID",Gt),ft.render(zt[Gt]/st,Ie[Gt])}else if(Y.isInstancedMesh)ft.renderInstances(De,Rt,Y.count);else if(Z.isInstancedBufferGeometry){const zt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ie=Math.min(Z.instanceCount,zt);ft.renderInstances(De,Rt,Ie)}else ft.render(De,Rt)};function fo(w,U,Z,X){B!==null&&w.isNodeMaterial&&B.setObject(X,w),Ce===!0&&ne.setState(w,Z,!1),w.transparent===!0&&w.side===Sn&&w.forceSinglePass===!1?(w.side=Zt,w.needsUpdate=!0,ki(w,U,X),w.side=pi,w.needsUpdate=!0,ki(w,U,X),w.side=Sn):ki(w,U,X)}this.compile=function(w,U,Z=null){Z===null&&(Z=w),B!==null&&B.renderStart(w,U,Z),C=ee.get(Z),C.init(U),A.push(C),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(C.pushLight(Y),Y.castShadow&&C.pushShadow(Y))}),w!==Z&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(C.pushLight(Y),Y.castShadow&&C.pushShadow(Y))}),C.setupLights(),B!==null&&B.updateLights(C.state.lightsArray),Le=this.localClippingEnabled,Ce=ne.init(this.clippingPlanes,Le),Ce===!0&&ne.setGlobalState(this.clippingPlanes,U),B!==null&&be.render(C.state.shadowsArray,Z,U);const X=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const ye=Y.material;if(ye)if(Array.isArray(ye))for(let Ne=0;Ne<ye.length;Ne++){const Se=ye[Ne];fo(Se,Z,U,Y),X.add(Se)}else fo(ye,Z,U,Y),X.add(ye)}),C=A.pop(),B!==null&&B.renderEnd(),X},this.compileAsync=function(w,U,Z=null){const X=this.compile(w,U,Z);return new Promise(Y=>{function ye(){if(X.forEach(function(Ne){const Te=R.get(Ne).currentProgram;(Te===void 0||Te.isReady())&&X.delete(Ne)}),X.size===0){Y(w);return}setTimeout(ye,10)}dt.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let pa=null;function ed(w){pa&&pa(w)}function mo(){ti.stop()}function go(){ti.start()}const ti=new Mc;ti.setAnimationLoop(ed),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(w){pa=w,ue.setAnimationLoop(w),w===null?ti.stop():ti.start()},ue.addEventListener("sessionstart",mo),ue.addEventListener("sessionend",go),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;B!==null&&B.renderStart(w,U);const Z=ue.enabled===!0&&ue.isPresenting===!0,X=N!==null&&(G===null||Z)&&N.begin(L,G);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(U),U=ue.getCamera()),w.isScene===!0&&w.onBeforeRender(L,w,U,G),C=ee.get(w,A.length),C.init(U),C.state.textureUnits=oe.getTextureUnits(),A.push(C),fe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?_e.setFromArrayCamera(U):J.setFromProjectionMatrix(fe,pn,U.reversedDepth),Le=this.localClippingEnabled,Ce=ne.init(this.clippingPlanes,Le),E=me.get(w,v.length),E.init(),v.push(E),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){const Ne=L.xr.getDepthSensingMesh();Ne!==null&&fa(Ne,U,-1/0,L.sortObjects)}fa(w,U,0,L.sortObjects),E.finish(),B!==null&&B.updateLights(C.state.lightsArray),L.sortObjects===!0&&E.sort(Fe,$e),ct=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,ct&&D.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&ne.beginShadows();const Y=C.state.shadowsArray;if(be.render(Y,w,U),Ce===!0&&ne.endShadows(),(X&&N.hasRenderPass())===!1){const Ne=E.opaque,Se=E.transmissive;if(C.setupLights(),U.isArrayCamera){const Te=U.cameras;if(Se.length>0)for(let Oe=0,je=Te.length;Oe<je;Oe++){const Qe=Te[Oe];bo(Ne,Se,w,Qe)}ct&&D.render(w);for(let Oe=0,je=Te.length;Oe<je;Oe++){const Qe=Te[Oe];xo(E,w,Qe,Qe.viewport)}}else Se.length>0&&bo(Ne,Se,w,U),ct&&D.render(w),xo(E,w,U)}G!==null&&k===0&&(oe.updateMultisampleRenderTarget(G),oe.updateRenderTargetMipmap(G)),X&&N.end(L),w.isScene===!0&&w.onAfterRender(L,w,U),ge.resetDefaultState(),P=-1,z=null,A.pop(),A.length>0?(C=A[A.length-1],oe.setTextureUnits(C.state.textureUnits),Ce===!0&&ne.setGlobalState(L.clippingPlanes,C.state.camera)):C=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,B!==null&&B.renderEnd()};function fa(w,U,Z,X){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)C.pushLight(w),w.castShadow&&C.pushShadow(w);else if(w.isSprite){const Ne=U.isArrayCamera?_e:J;if(!w.frustumCulled||w.intersectsFrustum(Ne)){X&&qe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(fe);const Se=ce.update(w),Te=w.material;Te.visible&&E.push(w,Se,Te,Z,qe.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){const Ne=U.isArrayCamera?_e:J;if(!w.frustumCulled||w.intersectsFrustum(Ne)){const Se=ce.update(w),Te=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),qe.copy(w.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),qe.copy(Se.boundingSphere.center)),qe.applyMatrix4(w.matrixWorld).applyMatrix4(fe)),Array.isArray(Te)){const Oe=Se.groups;for(let je=0,Qe=Oe.length;je<Qe;je++){const De=Oe[je],et=Te[De.materialIndex];et&&et.visible&&E.push(w,Se,et,Z,qe.z,De,U)}}else Te.visible&&E.push(w,Se,Te,Z,qe.z,null,U)}}}const ye=w.children;for(let Ne=0,Se=ye.length;Ne<Se;Ne++)fa(ye[Ne],U,Z,X)}function xo(w,U,Z,X){const{opaque:Y,transmissive:ye,transparent:Ne}=w;C.setupLightsView(Z),Ce===!0&&ne.setGlobalState(L.clippingPlanes,Z),X&&Me.viewport(V.copy(X)),Y.length>0&&ar(Y,U,Z),ye.length>0&&ar(ye,U,Z),Ne.length>0&&ar(Ne,U,Z),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function bo(w,U,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[X.id]===void 0){const De=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[X.id]=new En(1,1,{generateMipmaps:!0,type:De?Rn:tn,minFilter:$n,samples:Math.max(4,gt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}const ye=C.state.transmissionRenderTarget[X.id],Ne=X.viewport||V;ye.setSize(Ne.z*L.transmissionResolutionScale,Ne.w*L.transmissionResolutionScale);const Se=L.getRenderTarget(),Te=L.getActiveCubeFace(),Oe=L.getActiveMipmapLevel();L.setRenderTarget(ye),L.getClearColor(H),ae=L.getClearAlpha(),ae<1&&L.setClearColor(16777215,.5),L.clear(),ct&&D.render(Z);const je=L.toneMapping;L.toneMapping=Un;const Qe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),C.setupLightsView(X),Ce===!0&&ne.setGlobalState(L.clippingPlanes,X),ar(w,Z,X),oe.updateMultisampleRenderTarget(ye),oe.updateRenderTargetMipmap(ye),dt.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let et=0,Rt=U.length;et<Rt;et++){const xt=U[et],{object:ft,geometry:zt,material:Ie,group:jt}=xt;if(Ie.side===Sn&&ft.layers.test(X.layers)){const st=Ie.side;Ie.side=Zt,Ie.needsUpdate=!0,vo(ft,Z,X,zt,Ie,jt),Ie.side=st,Ie.needsUpdate=!0,De=!0}}De===!0&&(oe.updateMultisampleRenderTarget(ye),oe.updateRenderTargetMipmap(ye))}L.setRenderTarget(Se,Te,Oe),L.setClearColor(H,ae),Qe!==void 0&&(X.viewport=Qe),L.toneMapping=je}function ar(w,U,Z){const X=U.isScene===!0?U.overrideMaterial:null;for(let Y=0,ye=w.length;Y<ye;Y++){const Ne=w[Y],{object:Se,geometry:Te,group:Oe}=Ne;let je=Ne.material;je.allowOverride===!0&&X!==null&&(je=X),Se.layers.test(Z.layers)&&vo(Se,U,Z,Te,je,Oe)}}function vo(w,U,Z,X,Y,ye){B!==null&&Y.isNodeMaterial&&B.setObject(w,Y),w.onBeforeRender(L,U,Z,X,Y,ye),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(L,U,Z,X,w,ye),Y.transparent===!0&&Y.side===Sn&&Y.forceSinglePass===!1?(Y.side=Zt,Y.needsUpdate=!0,L.renderBufferDirect(Z,U,X,Y,w,ye),Y.side=pi,Y.needsUpdate=!0,L.renderBufferDirect(Z,U,X,Y,w,ye),Y.side=Sn):L.renderBufferDirect(Z,U,X,Y,w,ye),w.onAfterRender(L,U,Z,X,Y,ye)}function _o(w){let U=0;for(const Z of w)Z.texture!==null&&U++;return U}function ki(w,U,Z){U.isScene!==!0&&(U=mt);const X=R.get(w),Y=C.state.lights,ye=C.state.shadowsArray,Ne=Y.state.version,Se=te.getParameters(w,Y.state,ye,U,Z,C.state.lightProbeGridArray),Te=te.getProgramCacheKey(Se);let Oe=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,X.fog=U.fog;const je=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;X.envMap=T.get(w.envMap||X.environment,je),X.envMapRotation=X.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Oe===void 0&&(w.addEventListener("dispose",ut),Oe=new Map,X.programs=Oe,X.programVariants=new Map);let Qe=Oe.get(Te);if(Qe!==void 0){if(X.currentProgram===Qe&&X.lightsStateVersion===Ne)return yo(w,Se),Qe}else Se.uniforms=te.getUniforms(w),B!==null&&w.isNodeMaterial&&B.build(w,Z,Se),w.onBeforeCompile(Se,L),Qe=te.acquireProgram(Se,Te),Oe.set(Te,Qe),X.uniforms=Se.uniforms;const De=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(De.clippingPlanes=ne.uniform),yo(w,Se),X.needsLights=rd(w),X.lightsStateVersion=Ne,X.needsLights&&(De.ambientLightColor.value=Y.state.ambient,De.lightProbe.value=Y.state.probe,De.sunLights.value=Y.state.sun,De.sunLightShadows.value=Y.state.sunShadow,De.directionalLights.value=Y.state.directional,De.directionalLightShadows.value=Y.state.directionalShadow,De.spotLights.value=Y.state.spot,De.spotLightShadows.value=Y.state.spotShadow,De.rectAreaLights.value=Y.state.rectArea,De.ltc_1.value=Y.state.rectAreaLTC1,De.ltc_2.value=Y.state.rectAreaLTC2,De.pointLights.value=Y.state.point,De.pointLightShadows.value=Y.state.pointShadow,De.hemisphereLights.value=Y.state.hemi,De.sunShadowMatrix.value=Y.state.sunShadowMatrix,De.sunShadowCascade.value=Y.state.sunShadowCascade,De.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,De.spotLightMatrix.value=Y.state.spotLightMatrix,De.spotLightMap.value=Y.state.spotLightMap,De.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=_o(C.state.lightProbeGridArray),X.currentProgram=Qe,X.uniformsList=null,Qe}function td(w,U,Z,X,Y){const ye=R.get(w),Ne=ye.currentProgram.id+","+X+","+Y;let Se=ye.programVariants.get(Ne);return Se===void 0?(Se=ki(w,U,Z),ye.programVariants.set(Ne,Se)):(ye.currentProgram=Se,ye.uniformsList=null,ye.outputColorSpace=X,ye.toneMapping=Y),Se}function So(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=zr.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function yo(w,U){const Z=R.get(w);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function nd(w,U,Z,X,Y){U.isScene!==!0&&(U=mt),oe.resetTextureUnits();const ye=U.fog,Ne=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?U.environment:null,Se=G===null?L.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:nt.workingColorSpace,Te=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Oe=T.get(X.envMap||Ne,Te),je=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Qe=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),De=!!Z.morphAttributes.position,et=!!Z.morphAttributes.normal,Rt=!!Z.morphAttributes.color;let xt=Un;X.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(xt=L.toneMapping);const ft=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,zt=ft!==void 0?ft.length:0,Ie=R.get(X),jt=C.state.lights;if(Ce===!0&&(Le===!0||w!==z)){const _t=w===z&&X.id===P;ne.setState(X,w,_t)}let st=!1,ni=!1;X.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==jt.state.version||Y.isBatchedMesh&&Ie.batching===!1||!Y.isBatchedMesh&&Ie.batching===!0||Y.isBatchedMesh&&Ie.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ie.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ie.instancing===!1||!Y.isInstancedMesh&&Ie.instancing===!0||Y.isSkinnedMesh&&Ie.skinning===!1||!Y.isSkinnedMesh&&Ie.skinning===!0||Y.isInstancedMesh&&Ie.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ie.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ie.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ie.instancingMorph===!1&&Y.morphTexture!==null||Ie.envMap!==Oe||X.fog===!0&&Ie.fog!==ye||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ne.numPlanes||Ie.numIntersection!==ne.numIntersection)||Ie.vertexAlphas!==je||Ie.vertexTangents!==Qe||Ie.morphTargets!==De||Ie.morphNormals!==et||Ie.morphColors!==Rt||Ie.morphTargetsCount!==zt||Ie.numLightProbeGrids!==_o(C.state.lightProbeGridArray)?st=!0:(Ie.outputColorSpace!==Se||Ie.toneMapping!==xt)&&(ni=!0):(st=!0,Ie.__version=X.version);let Gt=Ie.currentProgram;(st===!0||ni===!0)&&(Gt=ni===!0?td(X,U,Y,Se,xt):ki(X,U,Y),B&&X.isNodeMaterial&&B.onUpdateProgram(X,Gt,Ie));let sr=!1,Gn=!1,ii=!1;const at=Gt.getUniforms(),Ut=Ie.uniforms;if(Me.useProgram(Gt.program)&&(sr=!0,Gn=!0,ii=!0),X.id!==P&&(P=X.id,Gn=!0),sr||z!==w){Me.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),at.setValue(O,"projectionMatrix",w.projectionMatrix),at.setValue(O,"viewMatrix",w.matrixWorldInverse);const Dt=at.map.cameraPosition;Dt!==void 0&&Dt.setValue(O,Pe.setFromMatrixPosition(w.matrixWorld)),gt.logarithmicDepthBuffer&&at.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&at.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),z!==w&&(z=w,Gn=!0,ii=!0)}if(Ie.needsLights&&(jt.state.sunShadowMap.length>0&&at.setValue(O,"sunShadowMap",jt.state.sunShadowMap,oe),jt.state.directionalShadowMap.length>0&&at.setValue(O,"directionalShadowMap",jt.state.directionalShadowMap,oe),jt.state.spotShadowMap.length>0&&at.setValue(O,"spotShadowMap",jt.state.spotShadowMap,oe),jt.state.pointShadowMap.length>0&&at.setValue(O,"pointShadowMap",jt.state.pointShadowMap,oe)),Y.isSkinnedMesh){at.setOptional(O,Y,"bindMatrix"),at.setOptional(O,Y,"bindMatrixInverse");const _t=Y.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),at.setValue(O,"boneTexture",_t.boneTexture,oe))}Y.isBatchedMesh&&(at.setOptional(O,Y,"batchingTexture"),at.setValue(O,"batchingTexture",Y._matricesTexture,oe),at.setOptional(O,Y,"batchingIdTexture"),at.setValue(O,"batchingIdTexture",Y._indirectTexture,oe),at.setOptional(O,Y,"batchingColorTexture"),Y._colorsTexture!==null&&at.setValue(O,"batchingColorTexture",Y._colorsTexture,oe));const on=Z.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&ie.update(Y,Z,Gt),(Gn||Ie.receiveShadow!==Y.receiveShadow)&&(Ie.receiveShadow=Y.receiveShadow,at.setValue(O,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&U.environment!==null&&(Ut.envMapIntensity.value=U.environmentIntensity),Ut.dfgLUT!==void 0&&(Ut.dfgLUT.value=Hg()),Gn){if(at.setValue(O,"toneMappingExposure",L.toneMappingExposure),Ie.needsLights&&id(Ut,ii),ye&&X.fog===!0&&he.refreshFogUniforms(Ut,ye),he.refreshMaterialUniforms(Ut,X,de,Re,C.state.transmissionRenderTarget[w.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){const _t=y;let Dt=0;for(const Pn of C.state.lightProbeGridArray)Pn.texture!==null&&(_t.textures[Dt]=Pn.texture,_t.min[Dt]=Pn.boundingBox.min,_t.max[Dt]=Pn.boundingBox.max,_t.resolution[Dt]=Pn.resolution,Dt++);for(const Pn in _t)_t[Pn].length=Dt;Ut.probesSH.value=_t.textures,Ut.probesMin.value=_t.min,Ut.probesMax.value=_t.max,Ut.probesResolution.value=_t.resolution}zr.upload(O,So(Ie),Ut,oe)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(zr.upload(O,So(Ie),Ut,oe),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&at.setValue(O,"center",Y.center),at.setValue(O,"modelViewMatrix",Y.modelViewMatrix),at.setValue(O,"normalMatrix",Y.normalMatrix),at.setValue(O,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){const _t=X.uniformsGroups;for(let Dt=0,Pn=_t.length;Dt<Pn;Dt++){const wo=_t[Dt];ke.update(wo,Gt),ke.bind(wo,Gt)}}return Gt}function id(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function rd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(w,U,Z){const X=R.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),R.get(w.texture).__webglTexture=U,R.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){const Z=R.get(w);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,Z=0){G=w,$=U,k=Z;let X=null,Y=!1,ye=!1;if(w){const Se=R.get(w);if(Se.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(O.FRAMEBUFFER,Se.__webglFramebuffer),V.copy(w.viewport),re.copy(w.scissor),se=w.scissorTest,Me.viewport(V),Me.scissor(re),Me.setScissorTest(se),P=-1;return}else if(Se.__webglFramebuffer===void 0)oe.setupRenderTarget(w);else if(Se.__hasExternalTextures)oe.rebindTextures(w,R.get(w.texture).__webglTexture,R.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const je=w.depthTexture;if(Se.__boundDepthTexture!==je){if(je!==null&&R.has(je)&&(w.width!==je.image.width||w.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(w)}}const Te=w.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ye=!0);const Oe=R.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Oe[U])?X=Oe[U][Z]:X=Oe[U],Y=!0):w.samples>0&&oe.useMultisampledRTT(w)===!1?X=R.get(w).__webglMultisampledFramebuffer:Array.isArray(Oe)?X=Oe[Z]:X=Oe,V.copy(w.viewport),re.copy(w.scissor),se=w.scissorTest}else V.copy(Be).multiplyScalar(de).floor(),re.copy(Je).multiplyScalar(de).floor(),se=rt;if(Z!==0&&(X=j),Me.bindFramebuffer(O.FRAMEBUFFER,X)&&Me.drawBuffers(w,X),Me.viewport(V),Me.scissor(re),Me.setScissorTest(se),Y){const Se=R.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,Se.__webglTexture,Z)}else if(ye){const Se=U;for(let Te=0;Te<w.textures.length;Te++){const Oe=R.get(w.textures[Te]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Te,Oe.__webglTexture,Z,Se)}}else if(w!==null&&Z!==0){const Se=R.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Se.__webglTexture,Z)}P=-1};function Mo(w){const U=R.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=gt.textureFormatReadable(w.format),U.__typeReadable=gt.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,Z,X,Y,ye,Ne,Se=0){if(!(w&&w.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=R.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ne!==void 0&&(Te=Te[Ne],Array.isArray(Te)&&(Te=Te[0])),Te){Me.bindFramebuffer(O.FRAMEBUFFER,Te);try{const Oe=w.textures[Se],je=Oe.format,Qe=Oe.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Se);const De=Mo(Oe);if(De.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-X&&Z>=0&&Z<=w.height-Y&&O.readPixels(U,Z,X,Y,pe.convert(je),pe.convert(Qe),ye)}finally{const Oe=G!==null?R.get(G).__webglFramebuffer:null;Me.bindFramebuffer(O.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(w,U,Z,X,Y,ye,Ne,Se=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=R.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ne!==void 0&&(Te=Te[Ne],Array.isArray(Te)&&(Te=Te[0])),Te)if(U>=0&&U<=w.width-X&&Z>=0&&Z<=w.height-Y){Me.bindFramebuffer(O.FRAMEBUFFER,Te);const Oe=w.textures[Se],je=Oe.format,Qe=Oe.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Se);const De=Mo(Oe);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,et),O.bufferData(O.PIXEL_PACK_BUFFER,ye.byteLength,O.STREAM_READ),O.readPixels(U,Z,X,Y,pe.convert(je),pe.convert(Qe),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const Rt=G!==null?R.get(G).__webglFramebuffer:null;Me.bindFramebuffer(O.FRAMEBUFFER,Rt);const xt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await lu(O,xt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,et),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ye),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(et),O.deleteSync(xt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,Z=0){const X=Math.pow(2,-Z),Y=Math.floor(w.image.width*X),ye=Math.floor(w.image.height*X),Ne=U!==null?U.x:0,Se=U!==null?U.y:0;oe.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,Ne,Se,Y,ye),Me.unbindTexture()},this.copyTextureToTexture=function(w,U,Z=null,X=null,Y=0,ye=0){let Ne,Se,Te,Oe,je,Qe,De,et,Rt;const xt=w.isCompressedTexture?w.mipmaps[ye]:w.image;if(Z!==null)Ne=Z.max.x-Z.min.x,Se=Z.max.y-Z.min.y,Te=Z.isBox3?Z.max.z-Z.min.z:1,Oe=Z.min.x,je=Z.min.y,Qe=Z.isBox3?Z.min.z:0;else{const at=Math.pow(2,-Y);Ne=Math.floor(xt.width*at),Se=Math.floor(xt.height*at),w.isDataArrayTexture?Te=xt.depth:w.isData3DTexture?Te=Math.floor(xt.depth*at):Te=1,Oe=0,je=0,Qe=0}X!==null?(De=X.x,et=X.y,Rt=X.z):(De=0,et=0,Rt=0);const ft=pe.convert(U.format),zt=pe.convert(U.type);let Ie;U.isData3DTexture?(oe.setTexture3D(U,0),Ie=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(oe.setTexture2DArray(U,0),Ie=O.TEXTURE_2D_ARRAY):(oe.setTexture2D(U,0),Ie=O.TEXTURE_2D),Me.activeTexture(O.TEXTURE0),Me.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),Me.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),Me.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);const jt=Me.getParameter(O.UNPACK_ROW_LENGTH),st=Me.getParameter(O.UNPACK_IMAGE_HEIGHT),ni=Me.getParameter(O.UNPACK_SKIP_PIXELS),Gt=Me.getParameter(O.UNPACK_SKIP_ROWS),sr=Me.getParameter(O.UNPACK_SKIP_IMAGES);Me.pixelStorei(O.UNPACK_ROW_LENGTH,xt.width),Me.pixelStorei(O.UNPACK_IMAGE_HEIGHT,xt.height),Me.pixelStorei(O.UNPACK_SKIP_PIXELS,Oe),Me.pixelStorei(O.UNPACK_SKIP_ROWS,je),Me.pixelStorei(O.UNPACK_SKIP_IMAGES,Qe);const Gn=w.isDataArrayTexture||w.isData3DTexture,ii=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){const at=R.get(w),Ut=R.get(U),on=R.get(at.__renderTarget),_t=R.get(Ut.__renderTarget);Me.bindFramebuffer(O.READ_FRAMEBUFFER,on.__webglFramebuffer),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Dt=0;Dt<Te;Dt++)Gn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,R.get(w).__webglTexture,Y,Qe+Dt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,R.get(U).__webglTexture,ye,Rt+Dt)),O.blitFramebuffer(Oe,je,Oe+Ne,je+Se,De,et,De+Ne,et+Se,O.DEPTH_BUFFER_BIT,O.NEAREST);Me.bindFramebuffer(O.READ_FRAMEBUFFER,null),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||R.has(w)){const at=R.get(w),Ut=R.get(U);Me.bindFramebuffer(O.READ_FRAMEBUFFER,F),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,q);for(let on=0;on<Te;on++)Gn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,at.__webglTexture,Y,Qe+on):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,at.__webglTexture,Y),ii?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ut.__webglTexture,ye,Rt+on):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ut.__webglTexture,ye),Y!==0?O.blitFramebuffer(Oe,je,Oe+Ne,je+Se,De,et,De+Ne,et+Se,O.COLOR_BUFFER_BIT,O.NEAREST):ii?O.copyTexSubImage3D(Ie,ye,De,et,Rt+on,Oe,je,Ne,Se):O.copyTexSubImage2D(Ie,ye,De,et,Oe,je,Ne,Se);Me.bindFramebuffer(O.READ_FRAMEBUFFER,null),Me.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ii?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Ie,ye,De,et,Rt,Ne,Se,Te,ft,zt,xt.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Ie,ye,De,et,Rt,Ne,Se,Te,ft,xt.data):O.texSubImage3D(Ie,ye,De,et,Rt,Ne,Se,Te,ft,zt,xt):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ye,De,et,Ne,Se,ft,zt,xt.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ye,De,et,xt.width,xt.height,ft,xt.data):O.texSubImage2D(O.TEXTURE_2D,ye,De,et,Ne,Se,ft,zt,xt);Me.pixelStorei(O.UNPACK_ROW_LENGTH,jt),Me.pixelStorei(O.UNPACK_IMAGE_HEIGHT,st),Me.pixelStorei(O.UNPACK_SKIP_PIXELS,ni),Me.pixelStorei(O.UNPACK_SKIP_ROWS,Gt),Me.pixelStorei(O.UNPACK_SKIP_IMAGES,sr),ye===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Ie),Me.unbindTexture()},this.initRenderTarget=function(w){R.get(w).__webglFramebuffer===void 0&&oe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?oe.setTextureCube(w,0):w.isData3DTexture?oe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?oe.setTexture2DArray(w,0):oe.setTexture2D(w,0),Me.unbindTexture()},this.resetState=function(){$=0,k=0,G=null,Me.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}var Vg={trailer:59};function Dc(i=256){let e=0,t=new Uint8Array(i);return{get buffer(){return t.buffer},reset(){e=0},bytesView(){return t.subarray(0,e)},bytes(){return t.slice(0,e)},writeByte(r){n(e+1),t[e]=r,e++},writeBytes(r,a=0,s=r.length){n(e+s);for(let o=0;o<s;o++)t[e++]=r[o+a]},writeBytesView(r,a=0,s=r.byteLength){n(e+s),t.set(r.subarray(a,a+s),e),e+=s}};function n(r){var a=t.length;if(a>=r)return;var s=1024*1024;r=Math.max(r,a*(a<s?2:1.125)>>>0),a!=0&&(r=Math.max(r,256));let o=t;t=new Uint8Array(r),e>0&&t.set(o.subarray(0,e),0)}}var ja=12,wl=5003,jg=[0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535];function qg(i,e,t,n,r=Dc(512),a=new Uint8Array(256),s=new Int32Array(wl),o=new Int32Array(wl)){let d=s.length,l=Math.max(2,n);a.fill(0),o.fill(0),s.fill(-1);let u=0,c=0,h=l+1,p=h,x=!1,b=p,m=(1<<b)-1,g=1<<h-1,_=g+1,M=g+2,y=0,E=t[0],C=0;for(let N=d;N<65536;N*=2)++C;C=8-C,r.writeByte(l),A(g);let v=t.length;for(let N=1;N<v;N++)e:{let L=t[N],I=(L<<ja)+E,B=L<<C^E;if(s[B]===I){E=o[B];break e}let j=B===0?1:d-B;for(;s[B]>=0;)if(B-=j,B<0&&(B+=d),s[B]===I){E=o[B];break e}A(E),E=L,M<1<<ja?(o[B]=M++,s[B]=I):(s.fill(-1),M=g+2,x=!0,A(g))}return A(E),A(_),r.writeByte(0),r.bytesView();function A(N){for(u&=jg[c],c>0?u|=N<<c:u=N,c+=b;c>=8;)a[y++]=u&255,y>=254&&(r.writeByte(y),r.writeBytesView(a,0,y),y=0),u>>=8,c-=8;if((M>m||x)&&(x?(b=p,m=(1<<b)-1,x=!1):(++b,m=b===ja?1<<b:(1<<b)-1)),N==_){for(;c>0;)a[y++]=u&255,y>=254&&(r.writeByte(y),r.writeBytesView(a,0,y),y=0),u>>=8,c-=8;y>0&&(r.writeByte(y),r.writeBytesView(a,0,y),y=0)}}}var Xg=qg;function Ic(i,e,t){return i<<8&63488|e<<2&992|t>>3}function Bc(i,e,t,n){return i>>4|e&240|(t&240)<<4|(n&240)<<8}function Uc(i,e,t){return i>>4<<8|e&240|t>>4}function Rr(i,e,t){return i<e?e:i>t?t:i}function Gr(i){return i*i}function Al(i,e,t){var n=0,r=1e100;let a=i[e],s=a.cnt;a.ac;let o=a.rc,d=a.gc,l=a.bc;for(var u=a.fw;u!=0;u=i[u].fw){let h=i[u],p=h.cnt,x=s*p/(s+p);if(!(x>=r)){var c=0;c+=x*Gr(h.rc-o),!(c>=r)&&(c+=x*Gr(h.gc-d),!(c>=r)&&(c+=x*Gr(h.bc-l),!(c>=r)&&(r=c,n=u)))}}a.err=r,a.nn=n}function qa(){return{ac:0,rc:0,gc:0,bc:0,cnt:0,nn:0,fw:0,bk:0,tm:0,mtm:0,err:0}}function Kg(i,e){let t=e==="rgb444"?4096:65536,n=new Array(t),r=i.length;if(e==="rgba4444")for(let a=0;a<r;++a){let s=i[a],o=s>>24&255,d=s>>16&255,l=s>>8&255,u=s&255,c=Bc(u,l,d,o),h=c in n?n[c]:n[c]=qa();h.rc+=u,h.gc+=l,h.bc+=d,h.ac+=o,h.cnt++}else if(e==="rgb444")for(let a=0;a<r;++a){let s=i[a],o=s>>16&255,d=s>>8&255,l=s&255,u=Uc(l,d,o),c=u in n?n[u]:n[u]=qa();c.rc+=l,c.gc+=d,c.bc+=o,c.cnt++}else for(let a=0;a<r;++a){let s=i[a],o=s>>16&255,d=s>>8&255,l=s&255,u=Ic(l,d,o),c=u in n?n[u]:n[u]=qa();c.rc+=l,c.gc+=d,c.bc+=o,c.cnt++}return n}function Oc(i,e,t={}){let{format:n="rgb565",clearAlpha:r=!0,clearAlphaColor:a=0,clearAlphaThreshold:s=0,oneBitAlpha:o=!1}=t;if(!i||!i.buffer)throw new Error("quantize() expected RGBA Uint8Array data");if(!(i instanceof Uint8Array)&&!(i instanceof Uint8ClampedArray))throw new Error("quantize() expected RGBA Uint8Array data");let d=new Uint32Array(i.buffer),l=t.useSqrt!==!1,u=n==="rgba4444",c=Kg(d,n),h=c.length,p=h-1,x=new Uint32Array(h+1);for(var b=0,m=0;m<h;++m){let F=c[m];if(F!=null){var g=1/F.cnt;u&&(F.ac*=g),F.rc*=g,F.gc*=g,F.bc*=g,c[b++]=F}}Gr(e)/b<.022&&(l=!1);for(var m=0;m<b-1;++m)c[m].fw=m+1,c[m+1].bk=m,l&&(c[m].cnt=Math.sqrt(c[m].cnt));l&&(c[m].cnt=Math.sqrt(c[m].cnt));var _,M,y;for(m=0;m<b;++m){Al(c,m);var E=c[m].err;for(M=++x[0];M>1&&(y=M>>1,!(c[_=x[y]].err<=E));M=y)x[M]=_;x[M]=m}var C=b-e;for(m=0;m<C;){for(var v;;){var A=x[1];if(v=c[A],v.tm>=v.mtm&&c[v.nn].mtm<=v.tm)break;v.mtm==p?A=x[1]=x[x[0]--]:(Al(c,A),v.tm=m);var E=c[A].err;for(M=1;(y=M+M)<=x[0]&&(y<x[0]&&c[x[y]].err>c[x[y+1]].err&&y++,!(E<=c[_=x[y]].err));M=y)x[M]=_;x[M]=A}var N=c[v.nn],L=v.cnt,I=N.cnt,g=1/(L+I);u&&(v.ac=g*(L*v.ac+I*N.ac)),v.rc=g*(L*v.rc+I*N.rc),v.gc=g*(L*v.gc+I*N.gc),v.bc=g*(L*v.bc+I*N.bc),v.cnt+=N.cnt,v.mtm=++m,c[N.bk].fw=N.fw,c[N.fw].bk=N.bk,N.mtm=p}let B=[];var j=0;for(m=0;;++j){let F=Rr(Math.round(c[m].rc),0,255),q=Rr(Math.round(c[m].gc),0,255),$=Rr(Math.round(c[m].bc),0,255),k=255;u&&(k=Rr(Math.round(c[m].ac),0,255),o&&(k=k<=(typeof o=="number"?o:127)?0:255),r&&k<=s&&(F=q=$=a,k=0));let G=u?[F,q,$,k]:[F,q,$];if(Yg(B,G)||B.push(G),(m=c[m].fw)==0)break}return B}function Yg(i,e){for(let t=0;t<i.length;t++){let n=i[t],r=n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2],a=n.length>=4&&e.length>=4?n[3]===e[3]:!0;if(r&&a)return!0}return!1}function kc(i,e,t="rgb565"){if(!i||!i.buffer)throw new Error("quantize() expected RGBA Uint8Array data");if(!(i instanceof Uint8Array)&&!(i instanceof Uint8ClampedArray))throw new Error("quantize() expected RGBA Uint8Array data");if(e.length>256)throw new Error("applyPalette() only works with 256 colors or less");let n=new Uint32Array(i.buffer),r=n.length,a=t==="rgb444"?4096:65536,s=new Uint8Array(r),o=new Array(a);if(t==="rgba4444")for(let d=0;d<r;d++){let l=n[d],u=l>>24&255,c=l>>16&255,h=l>>8&255,p=l&255,x=Bc(p,h,c,u),b=x in o?o[x]:o[x]=$g(p,h,c,u,e);s[d]=b}else{let d=t==="rgb444"?Uc:Ic;for(let l=0;l<r;l++){let u=n[l],c=u>>16&255,h=u>>8&255,p=u&255,x=d(p,h,c),b=x in o?o[x]:o[x]=Zg(p,h,c,e);s[l]=b}}return s}function $g(i,e,t,n,r){let a=0,s=1e100;for(let o=0;o<r.length;o++){let d=r[o],l=d[3],u=di(l-n);if(u>s)continue;let c=d[0];if(u+=di(c-i),u>s)continue;let h=d[1];if(u+=di(h-e),u>s)continue;let p=d[2];u+=di(p-t),!(u>s)&&(s=u,a=o)}return a}function Zg(i,e,t,n){let r=0,a=1e100;for(let s=0;s<n.length;s++){let o=n[s],d=o[0],l=di(d-i);if(l>a)continue;let u=o[1];if(l+=di(u-e),l>a)continue;let c=o[2];l+=di(c-t),!(l>a)&&(a=l,r=s)}return r}function di(i){return i*i}function zc(i={}){let{initialCapacity:e=4096,auto:t=!0}=i,n=Dc(e),r=5003,a=new Uint8Array(256),s=new Int32Array(r),o=new Int32Array(r),d=!1;return{reset(){n.reset(),d=!1},finish(){n.writeByte(Vg.trailer)},bytes(){return n.bytes()},bytesView(){return n.bytesView()},get buffer(){return n.buffer},get stream(){return n},writeHeader:l,writeFrame(u,c,h,p={}){let{transparent:x=!1,transparentIndex:b=0,delay:m=0,palette:g=null,repeat:_=0,colorDepth:M=8,dispose:y=-1}=p,E=!1;if(t?d||(E=!0,l(),d=!0):E=!!p.first,c=Math.max(0,Math.floor(c)),h=Math.max(0,Math.floor(h)),E){if(!g)throw new Error("First frame must include a { palette } option");Qg(n,c,h,g,M),El(n,g),_>=0&&e0(n,_)}let C=Math.round(m/10);Jg(n,y,C,x,b);let v=!!g&&!E;t0(n,c,h,v?g:null),v&&El(n,g),n0(n,u,c,h,M,a,s,o)}};function l(){Gc(n,"GIF89a")}}function Jg(i,e,t,n,r){i.writeByte(33),i.writeByte(249),i.writeByte(4),r<0&&(r=0,n=!1);var a,s;n?(a=1,s=2):(a=0,s=0),e>=0&&(s=e&7),s<<=2,i.writeByte(0|s|0|a),Jn(i,t),i.writeByte(r||0),i.writeByte(0)}function Qg(i,e,t,n,r=8){let a=1,s=0,o=lo(n.length)-1,d=a<<7|r-1<<4|s<<3|o;Jn(i,e),Jn(i,t),i.writeBytes([d,0,0])}function e0(i,e){i.writeByte(33),i.writeByte(255),i.writeByte(11),Gc(i,"NETSCAPE2.0"),i.writeByte(3),i.writeByte(1),Jn(i,e),i.writeByte(0)}function El(i,e){let t=1<<lo(e.length);for(let n=0;n<t;n++){let r=[0,0,0];n<e.length&&(r=e[n]),i.writeByte(r[0]),i.writeByte(r[1]),i.writeByte(r[2])}}function t0(i,e,t,n){if(i.writeByte(44),Jn(i,0),Jn(i,0),Jn(i,e),Jn(i,t),n){let r=0,a=0,s=lo(n.length)-1;i.writeByte(128|r|a|0|s)}else i.writeByte(0)}function n0(i,e,t,n,r=8,a,s,o){Xg(t,n,e,r,i,a,s,o)}function Jn(i,e){i.writeByte(e&255),i.writeByte(e>>8&255)}function Gc(i,e){for(var t=0;t<e.length;t++)i.writeByte(e.charCodeAt(t))}function lo(i){return Math.max(Math.ceil(Math.log2(i)),1)}const xn=200,bt=Math.PI/180;function Et(i,e,t){return i+(e-i)*t}function i0(i,e,t){return{pelvisOffsetY:Et(i.pelvisOffsetY,e.pelvisOffsetY,t),pelvisOffsetZ:Et(i.pelvisOffsetZ??0,e.pelvisOffsetZ??0,t),pelvisPitch:Et(i.pelvisPitch??0,e.pelvisPitch??0,t),pelvisRoll:Et(i.pelvisRoll??0,e.pelvisRoll??0,t),torsoPitch:Et(i.torsoPitch,e.torsoPitch,t),torsoTwist:Et(i.torsoTwist,e.torsoTwist,t),torsoRoll:Et(i.torsoRoll,e.torsoRoll,t),headPitch:Et(i.headPitch,e.headPitch,t),leftArmLift:Et(i.leftArmLift,e.leftArmLift,t),rightArmLift:Et(i.rightArmLift,e.rightArmLift,t),leftArmOut:Et(i.leftArmOut,e.leftArmOut,t),rightArmOut:Et(i.rightArmOut,e.rightArmOut,t),leftArmRot:Et(i.leftArmRot??0,e.leftArmRot??0,t),rightArmRot:Et(i.rightArmRot??0,e.rightArmRot??0,t),leftElbowFlex:Et(i.leftElbowFlex,e.leftElbowFlex,t),rightElbowFlex:Et(i.rightElbowFlex,e.rightElbowFlex,t),leftHipFlex:Et(i.leftHipFlex,e.leftHipFlex,t),rightHipFlex:Et(i.rightHipFlex,e.rightHipFlex,t),leftHipOut:Et(i.leftHipOut,e.leftHipOut,t),rightHipOut:Et(i.rightHipOut,e.rightHipOut,t),leftKneeFlex:Et(i.leftKneeFlex,e.leftKneeFlex,t),rightKneeFlex:Et(i.rightKneeFlex,e.rightKneeFlex,t)}}function Xn(i,e,t,n=20){const r=t/2,a=[],s=6;for(let d=0;d<=s;d++){const l=d/s*(Math.PI/2);a.push(new He(Math.sin(l)*e,-r-Math.cos(l)*e))}a.push(new He((e+i)*.52,0));for(let d=0;d<=s;d++){const l=d/s*(Math.PI/2);a.push(new He(Math.cos(l)*i,r+Math.sin(l)*i))}const o=new aa(a,n);return o.computeVertexNormals(),o}class yn{constructor(e,t=320){this.canvas=e,this.outCanvas=document.createElement("canvas"),this.outCanvas.width=xn,this.outCanvas.height=xn;const n=this.outCanvas.getContext("2d",{willReadFrequently:!0});if(!n)throw new Error("No se pudo inicializar el lienzo 2D para exportar GIF.");this.outCtx=n,this.renderer=new Wg({canvas:this.canvas,antialias:!0,preserveDrawingBuffer:!0,alpha:!1}),this.renderer.setSize(t,t,!1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Hl,this.renderer.toneMapping=Xs,this.renderer.toneMappingExposure=1.12,this.scene=new Tu,this.scene.background=new it(1054759),this.camera=new un(34,1,.1,100);const r=new ju(14742270,1976635,1.05);this.scene.add(r);const a=new Ha(16774635,1.85);a.position.set(2.4,4.2,3.4),a.castShadow=!0,a.shadow.mapSize.set(512,512),a.shadow.camera.near=.5,a.shadow.camera.far=14,a.shadow.camera.left=-2.6,a.shadow.camera.right=2.6,a.shadow.camera.top=3.2,a.shadow.camera.bottom=-1.5,a.shadow.bias=-.001,this.scene.add(a);const s=new Ha(9684477,.85);s.position.set(-3,2.2,1.8),this.scene.add(s);const o=new Ha(16708551,.95);o.position.set(0,2.8,-3.2),this.scene.add(o);const d=new ze(new ro(2.2,48),new qt({color:1515571,roughness:.92,metalness:.04}));d.rotation.x=-Math.PI/2,d.receiveShadow=!0,this.scene.add(d);const l=new ze(new ao(1.45,1.49,48),new mc({color:3359061,side:Sn}));l.rotation.x=-Math.PI/2,l.position.y=.002,this.scene.add(l);const u=new qt({color:9741240,roughness:.46,metalness:.12}),c=new qt({color:15680580,roughness:.42,metalness:.04}),h=new qt({color:12131356,roughness:.5,metalness:.05}),p=new qt({color:14870768,roughness:.48,metalness:.06}),x=new qt({color:988970,roughness:.75,metalness:.05}),b=new qt({color:13358561,roughness:.25,metalness:.85}),m=new qt({color:4674921,roughness:.45,metalness:.65}),g=new qt({color:1976635,roughness:.55,metalness:.25}),_=new qt({color:988970,roughness:.65,metalness:.08}),M=new qt({color:16347926,roughness:.45,metalness:.1}),y=new qt({color:3718648,roughness:.3,metalness:.7}),E=new qt({color:1976635,roughness:.85,metalness:.05}),C=new qt({color:14427686,roughness:.35,metalness:.08}),v=()=>{const _e=new vt,Ce=new ze(new Vt(.015,.015,.2,12),b);Ce.rotation.z=Math.PI/2,_e.add(Ce);for(const Le of[-.075,.075]){const fe=new ze(new Vt(.055,.055,.036,16),g);fe.rotation.z=Math.PI/2,fe.position.x=Le,fe.castShadow=!0,_e.add(fe)}return _e},A=()=>{const Ce=new vt,Le=new ze(new Vt(.016,.016,1.22,14),b);Le.rotation.z=Math.PI/2,Le.castShadow=!0,Ce.add(Le);for(const fe of[-1,1]){const Pe=new ze(new Vt(.145,.145,.042,22),g);Pe.rotation.z=Math.PI/2,Pe.position.x=fe*(1.22*.42),Pe.castShadow=!0,Ce.add(Pe);const qe=new ze(new Vt(.148,.148,.012,22),M);qe.rotation.z=Math.PI/2,qe.position.x=fe*(1.22*.42),Ce.add(qe)}return Ce},N=()=>{const _e=new vt,Ce=new ze(new bn(.088,18,14),g);Ce.scale.set(1,.92,1),Ce.position.y=-.09,Ce.castShadow=!0,_e.add(Ce);const Le=new ze(new so(.052,.014,10,20,Math.PI),b);return Le.position.y=-.01,_e.add(Le),_e},L=()=>{const _e=new vt,Ce=new ze(new Bt(.34,.07,1.16),_);Ce.position.set(0,.39,0),Ce.castShadow=!0,Ce.receiveShadow=!0,_e.add(Ce);const Le=new ze(new Bt(.06,.045,1.04),m);Le.position.set(0,.33,0),_e.add(Le);for(const fe of[-.44,.44]){const Pe=new ze(new Bt(.055,.34,.055),m);Pe.position.set(0,.17,fe),Pe.castShadow=!0,_e.add(Pe);const qe=new ze(new Bt(.38,.03,.07),g);qe.position.set(0,.015,fe),_e.add(qe)}return _e},I=()=>{const _e=new vt,Ce=2.18,Le=.62;for(const Pe of[-1,1]){const qe=new ze(new Vt(.028,.032,Ce,14),m);qe.position.set(Pe*Le,Ce/2,0),qe.castShadow=!0,_e.add(qe);const mt=new ze(new Bt(.12,.03,.65),g);mt.position.set(Pe*Le,.015,0),_e.add(mt)}const fe=new ze(new Vt(.02,.02,Le*2+.08,16),b);return fe.rotation.z=Math.PI/2,fe.position.set(0,Ce,0),fe.castShadow=!0,_e.add(fe),_e},B=()=>{const _e=new vt,Ce=new ze(new Vt(.014,.014,.32,12),b);Ce.rotation.z=Math.PI/2,_e.add(Ce);const Le=new ze(new Vt(.095,.095,.042,24),g);Le.rotation.z=Math.PI/2,Le.castShadow=!0,_e.add(Le);const fe=new ze(new Vt(.058,.058,.046,20),M);return fe.rotation.z=Math.PI/2,_e.add(fe),_e},j=new vt,F=new vt;F.position.set(0,.92,0),j.add(F);const q=new ze(Xn(.145,.148,.14,24),c);q.scale.set(1.16,1,.78),q.position.y=.01,q.castShadow=!0,F.add(q);const $=new ze(new Vt(.144,.148,.042,24),h);$.scale.set(1.16,1,.78),$.position.y=.095,$.castShadow=!0,F.add($);const k=new vt;k.position.set(0,.1,0),F.add(k);const G=new ze(Xn(.145,.132,.16,24),u);G.scale.set(1.12,1,.72),G.position.y=.08,G.castShadow=!0,k.add(G);const P=new vt;P.position.set(0,.14,0),k.add(P);const z=[new He(.001,0),new He(.132,.01),new He(.15,.08),new He(.172,.175),new He(.165,.22),new He(.125,.252),new He(.058,.282),new He(.001,.285)],V=new aa(z,26);V.computeVertexNormals();const re=new ze(V,u);re.scale.set(1.2,1,.74),re.castShadow=!0,P.add(re);const se=new vt;se.position.set(0,.275,.008),P.add(se);const H=new ze(Xn(.047,.055,.062,18),u);H.position.y=.038,H.castShadow=!0,se.add(H);const ae=new vt;ae.position.set(0,.078,.008),se.add(ae);const le=new ze(new bn(.1,24,20),u);le.scale.set(.86,1.08,.96),le.position.y=.1,le.castShadow=!0,ae.add(le);const Re=new ze(new bn(.066,18,14),u);Re.scale.set(.82,.85,.92),Re.position.set(0,.046,.022),Re.castShadow=!0,ae.add(Re);const de=_e=>{const Ce=new vt;Ce.position.set(_e*.205,.215,0),P.add(Ce);const Le=new ze(new bn(.058,16,14),u);Le.scale.set(.95,1.08,.92),Le.castShadow=!0,Ce.add(Le);const fe=new ze(Xn(.052,.041,.22,18),u);fe.position.y=-.135,fe.castShadow=!0,Ce.add(fe);const Pe=new vt;Pe.position.set(0,-.275,0),Ce.add(Pe);const qe=new ze(new bn(.041,14,12),u);qe.castShadow=!0,Pe.add(qe);const mt=new ze(Xn(.042,.029,.2,18),u);mt.position.y=-.12,mt.castShadow=!0,Pe.add(mt);const ct=new vt;ct.position.set(0,-.245,0),Pe.add(ct);const pt=new ze(new ta(.026,.055,6,12),u);pt.scale.set(.68,1,1.15),pt.position.y=-.042,pt.castShadow=!0,ct.add(pt);const O=new ze(new bn(.054,16,14),C);O.scale.set(.95,1.18,1.02),O.position.y=-.045,O.visible=!1,O.castShadow=!0,ct.add(O);const Ct=v();return Ct.position.set(0,-.055,.015),Ct.rotation.y=Math.PI/2,Ct.visible=!1,ct.add(Ct),{shoulder:Ce,elbow:Pe,wrist:ct,hand:pt,glove:O,dumbbell:Ct}},Fe=_e=>{const Ce=new vt;Ce.position.set(_e*.102,-.03,0),F.add(Ce);const Le=new ze(Xn(.088,.084,.14,20),c);Le.position.y=-.08,Le.castShadow=!0,Ce.add(Le);const fe=new ze(Xn(.074,.054,.23,20),u);fe.position.y=-.275,fe.castShadow=!0,Ce.add(fe);const Pe=new vt;Pe.position.set(0,-.43,0),Ce.add(Pe);const qe=new ze(new bn(.054,16,14),u);qe.castShadow=!0,Pe.add(qe);const mt=new ze(Xn(.058,.036,.31,20),u);mt.position.y=-.195,mt.castShadow=!0,Pe.add(mt);const ct=new vt;ct.position.set(0,-.39,0),Pe.add(ct);const pt=new ze(new ta(.04,.105,8,12),p);pt.rotation.x=Math.PI/2,pt.position.set(0,-.025,.042),pt.scale.set(1.02,1,.85),pt.castShadow=!0,ct.add(pt);const O=new ze(new Bt(.084,.02,.185),x);return O.position.set(0,-.048,.042),O.castShadow=!0,ct.add(O),{hip:Ce,knee:Pe,ankle:ct,sole:O}};this.athlete={root:j,pelvis:F,spine:k,chest:P,neck:se,head:ae,leftArm:de(1),rightArm:de(-1),leftLeg:Fe(1),rightLeg:Fe(-1)},this.scene.add(this.athlete.root),this.propMat=new ze(new Bt(.9,.024,1.95),E),this.propMat.position.set(0,.012,0),this.propMat.receiveShadow=!0,this.scene.add(this.propMat),this.propBarbell=A(),this.scene.add(this.propBarbell),this.propKettlebell=N(),this.scene.add(this.propKettlebell),this.propBox=new ze(new Bt(.68,.38,.56),new qt({color:3359061,roughness:.72,metalness:.1})),this.propBox.position.set(0,.19,-.18),this.propBox.castShadow=!0,this.propBox.receiveShadow=!0,this.scene.add(this.propBox),this.propBench=L(),this.scene.add(this.propBench),this.propPullupBar=I(),this.scene.add(this.propPullupBar),this.propAbWheel=B(),this.scene.add(this.propAbWheel),this.propCableTower=new vt;const $e=new ze(new Bt(.46,.04,.52),g);$e.position.set(0,.02,0),this.propCableTower.add($e);const Be=new ze(new Bt(.11,2.22,.11),m);Be.position.set(0,1.11,0),Be.castShadow=!0,this.propCableTower.add(Be);const Je=new ze(new Bt(.28,.75,.14),g);Je.position.set(0,.48,-.02),this.propCableTower.add(Je),this.cableBoom=new ze(new Bt(.09,.07,.52),m),this.cableBoom.position.set(0,2.18,-.2),this.propCableTower.add(this.cableBoom),this.cableFootPlate=new ze(new Bt(.42,.18,.05),g),this.cableFootPlate.position.set(0,.11,-.22),this.cableFootPlate.rotation.x=-.22,this.propCableTower.add(this.cableFootPlate),this.cablePulleyWheel=new ze(new Vt(.065,.065,.035,18),M),this.cablePulleyWheel.rotation.z=Math.PI/2,this.propCableTower.add(this.cablePulleyWheel),this.scene.add(this.propCableTower),this.cableLineMesh=new ze(new Vt(.008,.008,1,8),y),this.scene.add(this.cableLineMesh),this.cableHandleGroup=new vt;const rt=new ze(new Vt(.015,.015,.42,12),b);rt.rotation.z=Math.PI/2,this.cableHandleGroup.add(rt);const J=new ze(new bn(.026,12,10),M);this.cableHandleGroup.add(J),this.scene.add(this.cableHandleGroup)}getPostureBase(e){switch(e){case"supine":return{y:.12,z:-.18,pitchRad:-1.52,rollRad:0,rootYawRad:Math.PI/2};case"prone":return{y:.11,z:0,pitchRad:1.54,rollRad:0,rootYawRad:Math.PI/2};case"plank":return{y:.56,z:-.1,pitchRad:1.38,rollRad:0,rootYawRad:Math.PI/2};case"side_plank":return{y:.36,z:0,pitchRad:0,rollRad:-78*bt,rootYawRad:0};case"quadruped":return{y:.48,z:-.16,pitchRad:1.5,rollRad:0,rootYawRad:Math.PI/2};case"kneeling":return{y:.5,z:-.22,pitchRad:0,rollRad:0,rootYawRad:Math.PI/2};case"seated_row":case"seated":return{y:.16,z:-.34,pitchRad:0,rollRad:0,rootYawRad:0};case"seated_bench":return{y:.48,z:-.1,pitchRad:0,rollRad:0,rootYawRad:0};case"hanging":return{y:1.24,z:0,pitchRad:0,rollRad:0,rootYawRad:0};case"standing":default:return{y:.92,z:0,pitchRad:0,rollRad:0,rootYawRad:0}}}static isFloorPosture(e){return e==="supine"||e==="prone"||e==="plank"||e==="side_plank"||e==="quadruped"||e==="kneeling"||e==="seated_row"||e==="seated"}static getCameraTargetY(e){return e==="hanging"?1.18:e==="seated_bench"?.78:yn.isFloorPosture(e)?.38:.95}static getPresetOrbit(e,t){const n=yn.isFloorPosture(t),a=t==="hanging"?3.65:n?2.75:3.25;switch(e){case"front":return{yaw:0,pitch:n?.24:.12,distance:a};case"side":return{yaw:n?.12:Math.PI/2-.05,pitch:n?.2:.1,distance:a};case"low_side":return{yaw:.72,pitch:.2,distance:n?2.85:3.1};case"overhead":return{yaw:.24,pitch:1.05,distance:3.15};case"three_quarter":default:return{yaw:.56,pitch:n?.26:.15,distance:a}}}applyCamera(e){const t=yn.getCameraTargetY(e.posture),n=yn.getPresetOrbit(e.camera,e.posture),r=e.orbitYaw??n.yaw,a=Math.max(-.05,Math.min(1.38,e.orbitPitch??n.pitch)),s=Math.max(1.6,Math.min(5.2,e.orbitDistance??n.distance)),o=Math.cos(a),d=s*o*Math.sin(r),l=t+s*Math.sin(a),u=s*o*Math.cos(r);this.camera.position.set(d,Math.max(.18,l),u),this.camera.lookAt(0,t,0)}applyProps(e,t){const n=this.athlete,r=e==="cable_low"||e==="cable_mid"||e==="cable_high",a=e==="bench"||t==="seated_bench";this.propMat.visible=!a&&(e==="mat"||e==="ab_wheel"||t==="supine"||t==="prone"||t==="plank"||t==="side_plank"||t==="quadruped"||t==="kneeling"||t==="seated_row"||t==="seated"),t==="side_plank"?this.propMat.rotation.y=Math.PI/2:t==="standing"||t==="seated_row"||t==="seated"||t==="seated_bench"?this.propMat.rotation.y=0:this.propMat.rotation.y=Math.PI/2,this.propBarbell.visible=e==="barbell",this.propKettlebell.visible=e==="kettlebell",this.propBox.visible=e==="box",this.propBench.visible=a,this.propPullupBar.visible=e==="pullup_bar"||t==="hanging",this.propAbWheel.visible=e==="ab_wheel",a&&(t==="supine"?(this.propBench.rotation.y=Math.PI/2,this.propBench.position.set(-.22,0,0)):t==="standing"?(this.propBench.rotation.y=Math.PI/2,this.propBench.position.set(0,0,-.58)):(this.propBench.rotation.y=0,this.propBench.position.set(0,0,-.18))),this.propCableTower.visible=r,this.cableLineMesh.visible=r,this.cableHandleGroup.visible=r,r&&(this.propCableTower.rotation.y=0,e==="cable_low"?(this.propCableTower.position.set(0,0,.86),this.cablePulleyWheel.position.set(0,.24,-.09),this.cableBoom.visible=!1,this.cableFootPlate.visible=t==="seated_row"||t==="seated"):e==="cable_mid"?(this.propCableTower.position.set(0,0,.94),this.cablePulleyWheel.position.set(0,1.12,-.09),this.cableBoom.visible=!1,this.cableFootPlate.visible=!1):(this.propCableTower.position.set(0,0,.62),this.cablePulleyWheel.position.set(0,2.12,-.38),this.cableBoom.visible=!0,this.cableFootPlate.visible=!1));for(const s of[n.leftArm,n.rightArm])s.hand.visible=e!=="gloves",s.glove.visible=e==="gloves",s.dumbbell.visible=e==="dumbbells"}applyAutoGround(e){if(e.autoGround===!1||e.posture==="hanging"||e.prop==="pullup_bar")return;const t=this.athlete;t.root.updateMatrixWorld(!0);const n=[{obj:t.leftLeg.sole,radius:.012},{obj:t.rightLeg.sole,radius:.012},{obj:t.leftLeg.knee,radius:.052},{obj:t.rightLeg.knee,radius:.052},{obj:t.leftArm.elbow,radius:.042},{obj:t.rightArm.elbow,radius:.042},{obj:t.leftArm.hand,radius:.032},{obj:t.rightArm.hand,radius:.032},{obj:t.pelvis,radius:.11}],r=new K;let a=1/0;for(const o of n){o.obj.getWorldPosition(r);const d=r.y-o.radius;d<a&&(a=d)}if(!Number.isFinite(a))return;const s=this.propMat.visible?.024:.002;a<s?t.root.position.y+=s-a:yn.isFloorPosture(e.posture)&&a>s+.01&&a<s+.35&&(t.root.position.y-=a-s)}updateDynamicCableAndProps(e,t){const n=this.athlete;n.root.updateMatrixWorld(!0);const r=new K,a=new K;n.leftArm.hand.getWorldPosition(r),n.rightArm.hand.getWorldPosition(a);const s=r.clone().add(a).multiplyScalar(.5);if((e.prop==="barbell"||e.prop==="bench"&&e.posture==="supine")&&(this.propBarbell.visible=e.prop==="barbell"||e.prop==="bench"&&e.posture==="supine"&&r.y>.45,this.propBarbell.visible&&(this.propBarbell.position.copy(s),this.propBarbell.position.y+=.01,this.propBarbell.rotation.y=t)),e.prop==="kettlebell"&&(this.propKettlebell.position.copy(s),this.propKettlebell.position.y-=.02),e.prop==="ab_wheel"&&(this.propAbWheel.position.copy(s),this.propAbWheel.position.y=Math.max(.11,s.y-.02),this.propAbWheel.rotation.y=t),e.prop==="cable_low"||e.prop==="cable_mid"||e.prop==="cable_high"){this.propCableTower.updateMatrixWorld(!0);const o=new K;this.cablePulleyWheel.getWorldPosition(o);const d=r.distanceTo(a),l=d>.55?r.z<a.z?r.clone():a.clone():s.clone();this.cableHandleGroup.position.copy(l);const u=Math.max(.18,Math.min(.58,d+.06));this.cableHandleGroup.scale.set(u/.42,1,1);const c=l.clone().sub(o),h=Math.max(.05,c.length()),p=o.clone().add(l).multiplyScalar(.5);this.cableLineMesh.position.copy(p),this.cableLineMesh.scale.set(1,h,1);const x=new K(0,1,0),b=new xi().setFromUnitVectors(x,c.normalize());this.cableLineMesh.quaternion.copy(b)}}applySpecAtProgress(e,t){const n=.5-.5*Math.cos(t*Math.PI*2),r=i0(e.poseA,e.poseB,n);this.applyPose(e,r)}applyStaticPose(e,t){this.applyPose(e,t==="A"?e.poseA:e.poseB)}applyPose(e,t){const n=this.athlete,r=this.getPostureBase(e.posture);n.root.position.set(0,0,0),n.root.rotation.set(0,r.rootYawRad,0),n.pelvis.position.set(0,r.y+t.pelvisOffsetY,r.z+(t.pelvisOffsetZ??0)),n.pelvis.rotation.order="YXZ",n.pelvis.rotation.set(r.pitchRad+(t.pelvisPitch??0)*bt,0,r.rollRad+(t.pelvisRoll??0)*bt),n.spine.rotation.order="YXZ",n.spine.rotation.set(t.torsoPitch*bt*.55,t.torsoTwist*bt*.55,t.torsoRoll*bt*.55),n.chest.rotation.order="YXZ",n.chest.rotation.set(t.torsoPitch*bt*.45,t.torsoTwist*bt*.45,t.torsoRoll*bt*.45),n.neck.rotation.set(0,0,0),n.head.rotation.set(t.headPitch*bt,0,0),n.leftArm.shoulder.rotation.order="XZY",n.leftArm.shoulder.rotation.set(-t.leftArmLift*bt,(t.leftArmRot??0)*bt,t.leftArmOut*bt),n.leftArm.elbow.rotation.order="XYZ",n.leftArm.elbow.rotation.set(-t.leftElbowFlex*bt,0,0),n.leftArm.wrist.rotation.set(0,0,0),n.rightArm.shoulder.rotation.order="XZY",n.rightArm.shoulder.rotation.set(-t.rightArmLift*bt,-(t.rightArmRot??0)*bt,-t.rightArmOut*bt),n.rightArm.elbow.rotation.order="XYZ",n.rightArm.elbow.rotation.set(-t.rightElbowFlex*bt,0,0),n.rightArm.wrist.rotation.set(0,0,0),n.leftLeg.hip.rotation.order="XZY",n.leftLeg.hip.rotation.set(-t.leftHipFlex*bt,0,t.leftHipOut*bt),n.leftLeg.knee.rotation.set(t.leftKneeFlex*bt,0,0),n.leftLeg.ankle.rotation.set(0,0,0),n.rightLeg.hip.rotation.order="XZY",n.rightLeg.hip.rotation.set(-t.rightHipFlex*bt,0,-t.rightHipOut*bt),n.rightLeg.knee.rotation.set(t.rightKneeFlex*bt,0,0),n.rightLeg.ankle.rotation.set(0,0,0),this.applyProps(e.prop,e.posture),this.applyAutoGround(e),this.updateDynamicCableAndProps(e,r.rootYawRad),this.applyCamera(e),this.renderer.render(this.scene,this.camera)}async exportGifDataUri(e){const n=Math.max(55,Math.min(140,e.frameDelayMs||80)),r=zc();for(let h=0;h<18;h++){this.applySpecAtProgress(e,h/18),this.outCtx.clearRect(0,0,xn,xn),this.outCtx.drawImage(this.canvas,0,0,xn,xn);const x=this.outCtx.getImageData(0,0,xn,xn).data,b=Oc(x,76),m=kc(x,b);r.writeFrame(m,xn,xn,{palette:b,delay:n})}r.finish();const a=r.bytes(),s=32768,o=[];for(let h=0;h<a.length;h+=s)o.push(String.fromCharCode(...a.subarray(h,h+s)));const l=`data:image/gif;base64,${btoa(o.join(""))}`,u=Math.max(1,Math.round(a.length/1024)),c=new Blob([new Uint8Array(a)],{type:"image/gif"});return{mediaData:l,sizeKb:u,blob:c}}dispose(){this.renderer.dispose()}}const r0=`${ad}://import?data=`;function Hc(i){if(!i||typeof i!="object")return!1;const e=i;if(e.format!=="wkt"||e.version!==1||!Array.isArray(e.routines)||e.routines.length===0)return!1;for(const t of e.routines)if(typeof t!="object"||!t||typeof t.name!="string"||!Array.isArray(t.exercises))return!1;return!0}function a0(i){if(!i)return;const e=i.trim().toLowerCase();if(e)return _n.find(t=>t.label.toLowerCase()===e||t.key.toLowerCase()===e.replace(/\s+/g,"_"))}function Hs(i){const e=(i.category||"Fitness").trim()||"Fitness",t=(i.sport||e).trim()||e;return{...i,category:e,sport:t,routines:i.routines.map(n=>{const r=(n.category||e).trim()||e,a=(n.sport||t).trim()||r;return{...n,category:r,sport:a,restBetweenRoutinesSeconds:Math.max(0,n.restBetweenRoutinesSeconds??0),exercises:n.exercises.map(s=>typeof s.mediaRef=="string"&&s.mediaRef.startsWith("pose3d:")?{...s}:yd(s))}})}}function s0(i){return{...i,routines:i.routines.map(e=>({...e,exercises:e.exercises.map(t=>{var l;const n=typeof t.mediaData=="string"&&t.mediaData.startsWith("data:image/"),r=t.mediaRef||t.mediaId,a=ra(r)||a0(t.name),{mediaData:s,mediaId:o,...d}=t;return a?d.mediaRef=a.mediaRef:typeof r=="string"&&r.startsWith("pose3d:")?d.mediaRef=r:n&&((l=t.name)!=null&&l.trim())?d.mediaRef=`pose3d:${t.name.trim()}`:delete d.mediaRef,d})}))}}async function o0(i){if(!i.routines.some(t=>t.exercises.some(n=>!n.mediaData&&typeof n.mediaRef=="string"&&n.mediaRef.startsWith("pose3d:")))||typeof document>"u")return i;try{const t=document.createElement("canvas");t.width=240,t.height=240;const n=new yn(t,240),r=new Map,a=[];for(const s of i.routines){const o=[];for(const d of s.exercises)if(!d.mediaData&&typeof d.mediaRef=="string"&&d.mediaRef.startsWith("pose3d:")){const l=d.mediaRef.slice(7).trim()||d.name.trim()||"Sentadillas";let u=r.get(l);if(!u){const p=ji(l).spec;u=(await n.exportGifDataUri(p)).mediaData,r.set(l,u)}const{mediaRef:c,...h}=d;o.push({...h,mediaData:u})}else o.push(d);a.push({...s,exercises:o})}return n.dispose(),{...i,routines:a}}catch{return i}}function Wc(i){const e=s0(i),t=JSON.stringify(e);return md(t)}function l0(i){try{const e=gd(i);if(!e)return null;const t=JSON.parse(e);return Hc(t)?Hs(t):null}catch(e){return console.error("Failed to decode workout from URL:",e),null}}function Vc(i,e=window.location.origin+window.location.pathname,t=!0){const n=Wc(i),r=new URL(e);return r.searchParams.set("wkt",n),t&&r.searchParams.set("dl","1"),r.toString()}function jc(i){const e=Wc(i);return`${r0}${e}`}function ca(i){const e=Math.max(1,i.roundCount||1),t=Math.max(0,i.workDurationSeconds||0)*e,n=Math.max(0,i.restBetweenRoundsSeconds||0)*(e-1),r=Math.max(0,i.restAfterExerciseSeconds||0),a=n+r;return{totalSeconds:t+a,workSeconds:t,restSeconds:a}}function er(i){const e=Math.max(1,i.routineCycles||1),t=Math.max(0,i.prepareDurationSeconds||0),n=Math.max(0,i.restBetweenRoutinesSeconds||0)*Math.max(0,e-1);let r=0,a=0,s=0;for(const l of i.exercises){const u=ca(l);r+=u.workSeconds,a+=u.restSeconds,s+=Math.max(1,l.roundCount||1)}const o=r*e,d=a*e+t+n;return{totalSeconds:o+d,tutSeconds:o,restSeconds:d,totalRounds:s*e,exerciseCount:i.exercises.length}}function yt(i){const e=Math.max(0,Math.floor(i)),t=Math.floor(e/3600),n=Math.floor(e%3600/60),r=e%60,a=n.toString().padStart(2,"0"),s=r.toString().padStart(2,"0");return t>0?`${t.toString().padStart(2,"0")}:${a}:${s}`:`${a}:${s}`}function c0(i){const e=Math.max(0,Math.floor(i)),t=Math.floor(e/3600),n=Math.floor(e%3600/60),r=e%60;return t>0&&n>0&&r>0?`${t}h ${n}m ${r}s`:t>0&&n>0?`${t}h ${n}m`:t>0&&r>0?`${t}h ${r}s`:t>0?`${t}h`:n>0&&r>0?`${n}m ${r}s`:n>0?`${n}m`:`${r}s`}const Tl=6,Pr=1080;function d0(i){return i?new Promise(e=>{const t=new Image;t.crossOrigin="anonymous";const n=setTimeout(()=>e(null),2e3);t.onload=()=>{clearTimeout(n),e(t)},t.onerror=()=>{clearTimeout(n),e(null)},t.src=i}):Promise.resolve(null)}function an(i,e,t,n,r,a){i.beginPath(),i.moveTo(e+a,t),i.arcTo(e+n,t,e+n,t+r,a),i.arcTo(e+n,t+r,e,t+r,a),i.arcTo(e,t+r,e,t,a),i.arcTo(e,t,e+n,t,a),i.closePath()}function Xa(i,e,t){if(i.measureText(e).width<=t)return e;let n=e;for(;n.length>0&&i.measureText(`${n}...`).width>t;)n=n.slice(0,-1);return`${n}...`}function Fr(i,e,t,n,r,a,s){i.font="bold 22px system-ui, -apple-system, sans-serif";const d=i.measureText(e).width+32;return an(i,t,n,d,44,22),i.fillStyle=r,i.fill(),i.lineWidth=2,i.strokeStyle=a,i.stroke(),i.fillStyle=s,i.textAlign="left",i.fillText(e,t+16,n+30),t+d}function Lr(i,e,t,n,r,a,s){i.font="bold 19px ui-monospace, SFMono-Regular, monospace";const d=i.measureText(e).width+22;return an(i,t,n,d,36,8),i.fillStyle=r,i.fill(),i.lineWidth=1.5,i.strokeStyle=a,i.stroke(),i.fillStyle=s,i.textAlign="left",i.fillText(e,t+11,n+25),t+d}async function qc(i,e,t=0){const n=t>=0&&t<i.routines.length?t:0,r=i.routines[n];if(!r)return null;const a=r.exercises.slice(0,Tl),s=await Promise.all(a.map(k=>d0(Ws(k)))),o=Math.max(0,r.exercises.length-Tl),d=!!(r.author&&r.author.trim());let l=610;d&&(l+=42),l+=a.length*136,o>0&&(l+=84),l+=86;const u=document.createElement("canvas");u.width=Pr,u.height=Math.round(l);const c=u.getContext("2d");if(!c)return null;c.fillStyle="#020617",c.fillRect(0,0,u.width,u.height);const h=32,p=h,x=h,b=Pr-h*2,m=l-h*2,g=c.createLinearGradient(0,x,0,x+m);g.addColorStop(0,"#0f172a"),g.addColorStop(1,"#020617"),an(c,p,x,b,m,48),c.fillStyle=g,c.fill(),c.lineWidth=3,c.strokeStyle="rgba(16, 185, 129, 0.35)",c.stroke();const _=h+44,M=Pr-h-44;let y=h+48,E=_;E=Fr(c,e.previewBadge||"✨ Rutina Compartida",E,y,"rgba(16, 185, 129, 0.15)","rgba(16, 185, 129, 0.35)","#34d399")+14;const C=r.category||i.category,v=r.sport||i.sport;C&&(E=Fr(c,`🏷️ ${C}`,E,y,"#1e293b","#334155","#cbd5e1")+14),v&&(E=Fr(c,`🏅 ${v}`,E,y,"#1e293b","#334155","#67e8f9")+14),r.routineCycles>1&&Fr(c,`🔄 ${r.routineCycles}x ${e.cycles||e.cyclesLabel||"Ciclos"}`,E,y,"rgba(6, 182, 212, 0.2)","rgba(6, 182, 212, 0.35)","#67e8f9"),y+=86,c.font="900 54px system-ui, -apple-system, sans-serif",c.fillStyle="#ffffff",c.textAlign="left";const A=Xa(c,r.name||"Rutina",M-_);if(c.fillText(A,_,y),d){y+=42,c.font="600 26px system-ui, -apple-system, sans-serif",c.fillStyle="#94a3b8";const k=`👤 ${e.sharedBy||"Compartida por"}: ${r.author}`;c.fillText(Xa(c,k,M-_),_,y)}y+=40;const N=er(r),L=18,I=(M-_-L*3)/4,B=130;[{label:(e.totalTime||"TIEMPO TOTAL").toUpperCase(),value:yt(N.totalSeconds),bg:"rgba(2, 6, 23, 0.9)",border:"#1e293b",labelColor:"#94a3b8",valColor:"#ffffff"},{label:(e.tut||"TRABAJO (TUT)").toUpperCase(),value:yt(N.tutSeconds),bg:"rgba(15, 77, 42, 0.45)",border:"rgba(16, 185, 129, 0.4)",labelColor:"#6ee7b7",valColor:"#34d399"},{label:(e.rest||"DESCANSO").toUpperCase(),value:yt(N.restSeconds),bg:"rgba(122, 13, 30, 0.45)",border:"rgba(244, 63, 94, 0.4)",labelColor:"#fda4af",valColor:"#fb7185"},{label:(e.totalRounds||"RONDAS TOTALES").toUpperCase(),value:`${N.totalRounds} (${N.exerciseCount})`,bg:"rgba(2, 6, 23, 0.9)",border:"#1e293b",labelColor:"#94a3b8",valColor:"#22d3ee"}].forEach((k,G)=>{const P=_+(I+L)*G;an(c,P,y,I,B,28),c.fillStyle=k.bg,c.fill(),c.lineWidth=2.5,c.strokeStyle=k.border,c.stroke(),c.font="bold 18px system-ui, -apple-system, sans-serif",c.fillStyle=k.labelColor,c.textAlign="center",c.fillText(k.label,P+I/2,y+44),c.font="900 36px ui-monospace, SFMono-Regular, monospace",c.fillStyle=k.valColor,c.fillText(k.value,P+I/2,y+96)}),y+=B+36;const F=N.totalSeconds>0?Math.round(N.tutSeconds/N.totalSeconds*100):50,q=Math.max(0,100-F);c.font="bold 23px system-ui, -apple-system, sans-serif",c.fillStyle="#94a3b8",c.textAlign="left",c.fillText(e.workVsRestRatio||"Distribución Trabajo vs Descanso",_,y),c.fillStyle="#34d399",c.textAlign="right",c.fillText(`${F}% / ${q}%`,M,y),y+=16;const $=18;if(an(c,_,y,M-_,$,9),c.fillStyle="#f43f5e",c.fill(),F>0){const k=Math.max(18,(M-_)*(F/100));an(c,_,y,k,$,9),c.fillStyle="#10b981",c.fill()}if(y+=$+44,c.font="800 25px system-ui, -apple-system, sans-serif",c.fillStyle="#cbd5e1",c.textAlign="left",c.fillText(`${(e.exercisesList||"LISTA DE EJERCICIOS").toUpperCase()} (${r.exercises.length})`,_,y),r.prepareDurationSeconds>0){const k=`⏱️ ${e.prepareBadge||"Preparación"}: ${yt(r.prepareDurationSeconds)}`;c.font="bold 22px ui-monospace, SFMono-Regular, monospace";const G=c.measureText(k).width+28,P=M-G;an(c,P,y-30,G,40,12),c.fillStyle="rgba(94, 58, 0, 0.55)",c.fill(),c.lineWidth=2,c.strokeStyle="rgba(245, 158, 11, 0.45)",c.stroke(),c.fillStyle="#fcd34d",c.textAlign="left",c.fillText(k,P+14,y-3)}if(y+=26,a.forEach((k,G)=>{an(c,_,y,M-_,120,26),c.fillStyle="rgba(2, 6, 23, 0.82)",c.fill(),c.lineWidth=2,c.strokeStyle="#1e293b",c.stroke();const z=_+22,V=y+34;an(c,z,V,52,52,14),c.fillStyle="rgba(16, 185, 129, 0.15)",c.fill(),c.lineWidth=2,c.strokeStyle="rgba(16, 185, 129, 0.35)",c.stroke(),c.font="900 24px system-ui, -apple-system, sans-serif",c.fillStyle="#34d399",c.textAlign="center",c.fillText(String(G+1),z+26,V+35);const re=s[G];let se=_+94;if(re){const de=_+88,Fe=y+20,$e=80;c.save(),an(c,de,Fe,$e,$e,18),c.fillStyle="#101827",c.fill(),c.clip(),c.drawImage(re,de,Fe,$e,$e),c.restore(),an(c,de,Fe,$e,$e,18),c.lineWidth=2,c.strokeStyle="#334155",c.stroke(),se=_+186}c.font="bold 28px system-ui, -apple-system, sans-serif",c.fillStyle="#f1f5f9",c.textAlign="left";const H=M-se-195;c.fillText(Xa(c,k.name||`Ejercicio ${G+1}`,H),se,y+48);let ae=se;const le=y+64;ae=Lr(c,`🔄 ${k.roundCount} ${e.rounds||"Rondas"}`,ae,le,"#1e293b","#334155","#67e8f9")+10,ae=Lr(c,`⚡ ${yt(k.workDurationSeconds)}`,ae,le,"rgba(15, 77, 42, 0.65)","rgba(16, 185, 129, 0.45)","#6ee7b7")+10,k.restBetweenRoundsSeconds>0&&(ae=Lr(c,`💨 ${yt(k.restBetweenRoundsSeconds)}`,ae,le,"rgba(122, 13, 30, 0.65)","rgba(244, 63, 94, 0.45)","#fda4af")+10),k.restAfterExerciseSeconds>0&&Lr(c,`🛑 ${yt(k.restAfterExerciseSeconds)}`,ae,le,"rgba(94, 58, 0, 0.65)","rgba(245, 158, 11, 0.45)","#fcd34d");const Re=ca(k);c.font="bold 16px system-ui, -apple-system, sans-serif",c.fillStyle="#64748b",c.textAlign="right",c.fillText((e.subtotal||"SUBTOTAL").replace(":","").toUpperCase(),M-24,y+48),c.font="bold 26px ui-monospace, SFMono-Regular, monospace",c.fillStyle="#e2e8f0",c.fillText(yt(Re.totalSeconds),M-24,y+84),y+=136}),o>0){an(c,_,y,M-_,68,20),c.fillStyle="#1e293b",c.fill(),c.lineWidth=2,c.strokeStyle="#334155",c.stroke(),c.font="bold 24px system-ui, -apple-system, sans-serif",c.fillStyle="#34d399",c.textAlign="center";const k=o===1?e.cardMoreOne||"+1 ejercicio más en la rutina completa...":(e.cardMoreMany||"+{n} ejercicios más en la rutina completa...").replace("{n}",String(o));c.fillText(k,(_+M)/2,y+42),y+=84}return c.font="21px system-ui, -apple-system, sans-serif",c.fillStyle="#64748b",c.textAlign="center",c.fillText(e.cardFooter||`${Ze} • Abre el archivo .wkt adjunto en la App o en ${ci}`,Pr/2,y+26),new Promise(k=>{u.toBlob(G=>k(G),"image/png",1)})}const Ka=[{tag:"SYSTEM",displayName:"Idioma del Sistema",flagEmoji:"🌐",localeName:"Default System Language"},{tag:"es-ES",displayName:"Español (España)",flagEmoji:"🇪🇸",localeName:"Castellano"},{tag:"es-MX",displayName:"Español (Latinoamérica)",flagEmoji:"🇲🇽",localeName:"Español Latino"},{tag:"en-US",displayName:"English (United States)",flagEmoji:"🇺🇸",localeName:"English"},{tag:"pt-BR",displayName:"Português (Brasil)",flagEmoji:"🇧🇷",localeName:"Português"},{tag:"fr-FR",displayName:"Français (France)",flagEmoji:"🇫🇷",localeName:"Français"},{tag:"de-DE",displayName:"Deutsch (Deutschland)",flagEmoji:"🇩🇪",localeName:"Deutsch"},{tag:"it-IT",displayName:"Italiano (Italia)",flagEmoji:"🇮🇹",localeName:"Italiano"}],Tn={es:{appTitle:Ze,subtitle:"Archivos .wkt",currentFile:"Archivo actual",openLocal:"📂 Abrir (.wkt)",save:"💾 Guardar",saveAs:"📑 Guardar como...",shareWhatsApp:"Compartir WhatsApp",openInApp:"📲 Abrir en App",validationAlertTitle:"⚠️ La rutina contiene observaciones que debes corregir:",routineName:"Nombre de la Rutina",author:"Autor / Entrenador",category:"Categoría",sport:"Deporte",cycles:"Ciclos Globales",prepare:"Preparación (seg / max 24h)",prepareShort:"Preparación (seg)",totalTime:"Tiempo Total",tut:"Trabajo (TUT)",rest:"Descanso",totalRounds:"Rondas Totales",exercisesRoundsLabel:"Ejercicios / Rondas",exercisesList:"Lista de Ejercicios",exercisesHeading:"Ejercicios",addExercise:"+ Agregar Ejercicio",addAnotherExercise:"+ Agregar otro ejercicio",rounds:"Rondas",work:"Trabajo (seg)",restBetween:"Pausa Rondas (seg)",restAfter:"Pausa Final (seg)",subtotal:"Subtotal ejercicio:",estimatedDuration:"Duración estimada del ejercicio:",savedIn:"Guardado en",savedAs:"Guardado como",systemLanguage:"Idioma del Sistema",systemLanguageDesc:"Predeterminado del sistema",languageLabel:"Idioma",shareMessageIntro:"🔥 ¡Mira mi rutina en el temporizador!",clipboardNotice:"📋 Archivo .wkt descargado. Redirigiendo a WhatsApp...",openingApp:"🚀 Enviando rutina a la App móvil...",errNameEmpty:"El nombre del ejercicio no puede estar vacío.",errNameDuplicate:"El nombre está repetido en la rutina.",errWorkMin:"El tiempo de trabajo debe ser mayor a 0 seg.",errMaxTime:"El tiempo no puede superar 1440 min (24 horas).",errRoutineEmpty:"La rutina debe tener al menos un ejercicio.",errRoutineNameEmpty:"El nombre de la rutina no puede estar vacío.",previewBadge:"✨ Rutina Compartida",previewModeBtn:"👁️ Vista Previa",editRoutineBtn:"✏️ Editar / Personalizar en Web",downloadWktBtn:"📥 Descargar (.wkt)",sharedBy:"Compartida por",workVsRestRatio:"Distribución Trabajo vs Descanso",prepareBadge:"Preparación inicial",noRest:"Sin pausa",downloadApkBtn:"Descargar App Android (.apk)",welcomeDesc:"Diseña, personaliza y comparte tus rutinas de entrenamiento cronometradas (.wkt)",newRoutineBtn:"+ Nueva Rutina",openWktBtn:"Abrir archivo .wkt",examplesTitle:"⚡ O explora una rutina de ejemplo:",exercisesWord:"ejercicios",homeBtn:"🏠 Inicio",sharedBanner:"✨ Rutina cargada desde enlace compartido.",invalidWktErr:"El archivo seleccionado no tiene un formato .wkt válido.",readWktErr:"No se pudo leer el archivo .wkt seleccionado.",openFileBtn:"Abrir Archivo",saveLocalBtn:"Guardar Local",exerciseDefaultName:"Ejercicio",minOneExerciseAlert:"La rutina debe tener al menos un ejercicio.",changeGifTitle:"Cambiar GIF o imagen del ejercicio",addGifTitle:"Agregar GIF o imagen",removeGifTitle:"Quitar GIF / imagen",moveUpTitle:"Mover arriba",moveDownTitle:"Mover abajo",duplicateTitle:"Duplicar",deleteTitle:"Eliminar",exerciseNamePlaceholder:"Nombre del ejercicio",mediaModalTitle:"Animación o imagen del ejercicio",mediaModalDesc:"Elige del catálogo, sube un archivo o crea un GIF 3D a medida",tabCatalog:"Catálogo",tabUploadShort:"Subir",tabCreator3d:"🎨 Crear GIF 3D (cualquier ejercicio)",uploadOwnGifBtn:"📤 Subir GIF o imagen propia (se comprime auto.)",optimizingGifBtn:"⏳ Optimizando GIF / imagen (220×220)...",integratedCatalog:"Catálogo integrado",clearCurrent:"Quitar actual",searchExercisePlaceholder:"Buscar ejercicio (ej. burpees, boxeo, plancha)...",noPresetFound:"No hay ningún preset llamado",inPresetsWord:"en los",presetsWord:"predefinidos.",createIn3dBtn:"Crear en el Creador 3D",describeExerciseLabel:"✨ Describe cualquier ejercicio",describePlaceholder:"Ej. Bicho muerto alternado, puente a una pierna...",generatePoseBtn:"Generar pose",animPreview:"▶ Anim",poseABtn:"Pose A",poseBBtn:"Pose B",basePostureLabel:"Postura base",propLabel:"Equipo / Accesorio",cameraLabel:"Cámara",speedLabel:"Velocidad",editingPoseLabel:"Editando Pose",startWord:"(Inicio)",endWord:"(Fin)",copyAToB:"Copiar A → B",torsoHeightTab:"Torso y Altura",armsTab:"Brazos",legsTab:"Piernas",symmetricArmsLabel:"Mover ambos brazos iguales (simétrico)",symmetricLegsLabel:"Mover ambas piernas iguales (simétrico)",createApplyGifBtn:"🎨 Crear y aplicar GIF al ejercicio",creatingGifBtn:"⏳ Generando GIF...",downloadGifBtn:"💾 Descargar .gif",saveGifBtn:"💾 Guardar GIF",saveGifShortBtn:"💾 Guardar",saveGifTitle:"Guardar archivo .gif en tu dispositivo",gifSavedNotice:"💾 GIF guardado",gifGalleryBtn:"🖼️ Galería de GIF",gifEditorBtn:"🎨 Editor de GIF 3D",saveToGalleryBtn:"⭐ Guardar en mi galería",myCatalogTitle:"Mi Catálogo Personal",deleteFromCatalogTitle:"Eliminar de Mi Catálogo",allDisciplinesLabel:"Todos",disc_fuerza:"Fuerza",disc_calistenia:"Calistenia",disc_cardio:"Cardio",disc_hiit:"HIIT",disc_combate:"Combate",disc_movilidad:"Movilidad",muscle_pecho:"Pecho",muscle_espalda:"Espalda",muscle_hombros:"Hombros",muscle_brazos:"Brazos",muscle_piernas:"Piernas",muscle_gluteos:"Glúteos",muscle_core:"Core",muscle_cuerpo_completo:"Cuerpo Completo",equip_sin_equipo:"Sin equipo",equip_mancuernas:"Mancuernas",equip_barra:"Barra",equip_kettlebell:"Kettlebell",equip_soga:"Soga",equip_saco:"Saco",equip_cajon:"Cajón",equip_banda:"Banda",restBetweenCycles:"Pausa entre Ciclos (seg)",restBetweenCyclesBadge:"Pausa entre ciclos",routinesInFile:"Rutinas en archivo",addRoutineTab:"+ Nueva rutina en archivo",manualBtn:"Manual",waCardSubtitle:"Tarjeta visual + archivo .wkt + mensaje con iconos",waStep1:"1. Tarjeta visual de la rutina",waCopiedBadge:"✓ Copiada al portapapeles (Ctrl + V en WhatsApp)",waCopyBtn:"📋 Copiar imagen al portapapeles",waSavePngBtn:"🖼️ Guardar tarjeta (.png)...",waStep2:"2. Archivo de rutina (.wkt) para adjuntar",waSaveWktBtn:"Elegir dónde guardar",waStep3:"3. Mensaje para WhatsApp (con iconos)",waOpenBtn:"Abrir WhatsApp con este mensaje",waShareLine:"📎 Toca la tarjeta o este enlace para abrir la rutina y descargar el archivo .wkt:",cardMoreOne:"+1 ejercicio más en la rutina completa...",cardMoreMany:"+{n} ejercicios más en la rutina completa...",cardFooter:`${Ze} • Abre el archivo .wkt adjunto en la App o en ${ci}`},en:{appTitle:Ze,subtitle:".wkt files",currentFile:"Current file",openLocal:"📂 Open (.wkt)",save:"💾 Save",saveAs:"📑 Save as...",shareWhatsApp:"Share via WhatsApp",openInApp:"📲 Open in App",validationAlertTitle:"⚠️ Routine contains issues that must be fixed:",routineName:"Routine Name",author:"Author / Coach",category:"Category",sport:"Sport",cycles:"Global Cycles",prepare:"Preparation (sec / max 24h)",prepareShort:"Preparation (sec)",totalTime:"Total Time",tut:"Work (TUT)",rest:"Rest",totalRounds:"Total Rounds",exercisesRoundsLabel:"Exercises / Rounds",exercisesList:"Exercises List",exercisesHeading:"Exercises",addExercise:"+ Add Exercise",addAnotherExercise:"+ Add another exercise",rounds:"Rounds",work:"Work (sec)",restBetween:"Round Rest (sec)",restAfter:"Final Rest (sec)",subtotal:"Exercise subtotal:",estimatedDuration:"Estimated exercise duration:",savedIn:"Saved to",savedAs:"Saved as",systemLanguage:"System Language",systemLanguageDesc:"Default system language",languageLabel:"Language",shareMessageIntro:"🔥 Check out my workout routine on the timer!",clipboardNotice:"📋 .wkt file downloaded. Redirecting to WhatsApp...",openingApp:"🚀 Sending routine to mobile app...",errNameEmpty:"Exercise name cannot be empty.",errNameDuplicate:"Exercise name is duplicated in the routine.",errWorkMin:"Work duration must be greater than 0 sec.",errMaxTime:"Time cannot exceed 1440 min (24 hours).",errRoutineEmpty:"Routine must contain at least one exercise.",errRoutineNameEmpty:"Routine name cannot be empty.",previewBadge:"✨ Shared Routine",previewModeBtn:"👁️ Preview",editRoutineBtn:"✏️ Edit / Customize on Web",downloadWktBtn:"📥 Download (.wkt)",sharedBy:"Shared by",workVsRestRatio:"Work vs Rest Distribution",prepareBadge:"Initial preparation",noRest:"No rest",downloadApkBtn:"Download Android App (.apk)",welcomeDesc:"Design, customize, and share your timed workout routines (.wkt)",newRoutineBtn:"+ New Routine",openWktBtn:"Open .wkt file",examplesTitle:"⚡ Or explore a sample routine:",exercisesWord:"exercises",homeBtn:"🏠 Home",sharedBanner:"✨ Routine loaded from shared link.",invalidWktErr:"The selected file is not a valid .wkt format.",readWktErr:"Could not read the selected .wkt file.",openFileBtn:"Open File",saveLocalBtn:"Save Local",exerciseDefaultName:"Exercise",minOneExerciseAlert:"Routine must contain at least one exercise.",changeGifTitle:"Change exercise GIF or image",addGifTitle:"Add GIF or image",removeGifTitle:"Remove GIF / image",moveUpTitle:"Move up",moveDownTitle:"Move down",duplicateTitle:"Duplicate",deleteTitle:"Delete",exerciseNamePlaceholder:"Exercise name",mediaModalTitle:"Exercise animation or image",mediaModalDesc:"Pick from catalog, upload a file, or create a custom 3D GIF",tabCatalog:"Catalog",tabUploadShort:"Upload",tabCreator3d:"🎨 Create 3D GIF (any exercise)",uploadOwnGifBtn:"📤 Upload own GIF or image (auto-compressed)",optimizingGifBtn:"⏳ Optimizing GIF / image (220×220)...",integratedCatalog:"Built-in catalog",clearCurrent:"Remove current",searchExercisePlaceholder:"Search exercise (e.g. burpees, boxing, plank)...",noPresetFound:"No preset found for",inPresetsWord:"among the",presetsWord:"presets.",createIn3dBtn:"Create in 3D Creator",describeExerciseLabel:"✨ Describe any exercise",describePlaceholder:"E.g. Alternating dead bug, single-leg glute bridge...",generatePoseBtn:"Generate pose",animPreview:"▶ Anim",poseABtn:"Pose A",poseBBtn:"Pose B",basePostureLabel:"Base posture",propLabel:"Equipment / Prop",cameraLabel:"Camera",speedLabel:"Speed",editingPoseLabel:"Editing Pose",startWord:"(Start)",endWord:"(End)",copyAToB:"Copy A → B",torsoHeightTab:"Torso & Height",armsTab:"Arms",legsTab:"Legs",symmetricArmsLabel:"Move both arms symmetrically",symmetricLegsLabel:"Move both legs symmetrically",createApplyGifBtn:"🎨 Create & apply GIF to exercise",creatingGifBtn:"⏳ Generating GIF...",downloadGifBtn:"💾 Download .gif",saveGifBtn:"💾 Save GIF",saveGifShortBtn:"💾 Save",saveGifTitle:"Save .gif file to your device",gifSavedNotice:"💾 GIF saved",gifGalleryBtn:"🖼️ GIF Gallery",gifEditorBtn:"🎨 3D GIF Editor",saveToGalleryBtn:"⭐ Save to my gallery",myCatalogTitle:"My Personal Catalog",deleteFromCatalogTitle:"Remove from My Catalog",allDisciplinesLabel:"All",disc_fuerza:"Strength",disc_calistenia:"Calisthenics",disc_cardio:"Cardio",disc_hiit:"HIIT",disc_combate:"Combat",disc_movilidad:"Mobility",muscle_pecho:"Chest",muscle_espalda:"Back",muscle_hombros:"Shoulders",muscle_brazos:"Arms",muscle_piernas:"Legs",muscle_gluteos:"Glutes",muscle_core:"Core",muscle_cuerpo_completo:"Full Body",equip_sin_equipo:"Bodyweight",equip_mancuernas:"Dumbbells",equip_barra:"Barbell",equip_kettlebell:"Kettlebell",equip_soga:"Jump Rope",equip_saco:"Heavy Bag",equip_cajon:"Box",equip_banda:"Band",restBetweenCycles:"Cycle Rest (sec)",restBetweenCyclesBadge:"Cycle rest",routinesInFile:"Routines in file",addRoutineTab:"+ New routine in file",manualBtn:"Manual",waCardSubtitle:"Visual card + .wkt file + message with icons",waStep1:"1. Routine visual card",waCopiedBadge:"✓ Copied to clipboard (Ctrl + V in WhatsApp)",waCopyBtn:"📋 Copy image to clipboard",waSavePngBtn:"🖼️ Save card (.png)...",waStep2:"2. Routine file (.wkt) to attach",waSaveWktBtn:"Choose where to save",waStep3:"3. WhatsApp message (with icons)",waOpenBtn:"Open WhatsApp with this message",waShareLine:"📎 Tap the card or this link to open the routine and download the .wkt file:",cardMoreOne:"+1 more exercise in full routine...",cardMoreMany:"+{n} more exercises in full routine...",cardFooter:`${Ze} • Open the attached .wkt file in the App or at ${ci}`},pt:{appTitle:Ze,subtitle:"Arquivos .wkt",currentFile:"Arquivo atual",openLocal:"📂 Abrir (.wkt)",save:"💾 Salvar",saveAs:"📑 Salvar como...",shareWhatsApp:"Compartilhar WhatsApp",openInApp:"📲 Abrir no App",validationAlertTitle:"⚠️ A rotina contém itens que precisam ser corrigidos:",routineName:"Nome da Rotina",author:"Autor / Treinador",category:"Categoria",sport:"Esporte",cycles:"Ciclos Globais",prepare:"Preparação (seg / máx 24h)",prepareShort:"Preparação (seg)",totalTime:"Tempo Total",tut:"Trabalho (TUT)",rest:"Descanso",totalRounds:"Total de Séries",exercisesRoundsLabel:"Exercícios / Séries",exercisesList:"Lista de Exercícios",exercisesHeading:"Exercícios",addExercise:"+ Adicionar Exercício",addAnotherExercise:"+ Adicionar outro exercício",rounds:"Séries",work:"Trabalho (seg)",restBetween:"Pausa Séries (seg)",restAfter:"Pausa Final (seg)",subtotal:"Subtotal do exercício:",estimatedDuration:"Duração estimada do exercício:",savedIn:"Salvo em",savedAs:"Salvo como",systemLanguage:"Idioma do Sistema",systemLanguageDesc:"Padrão do sistema",languageLabel:"Idioma",shareMessageIntro:"🔥 Veja meu treino no cronômetro!",clipboardNotice:"📋 Arquivo .wkt baixado. Redirecionando para o WhatsApp...",openingApp:"🚀 Enviando rotina para o App móvel...",errNameEmpty:"O nome do exercício não pode ficar vazio.",errNameDuplicate:"O nome do exercício está duplicado na rotina.",errWorkMin:"O tempo de trabalho deve ser maior que 0 seg.",errMaxTime:"O tempo não pode ultrapassar 1440 min (24 horas).",errRoutineEmpty:"A rotina deve conter pelo menos um exercício.",errRoutineNameEmpty:"O nome da rotina não pode ficar vazio.",previewBadge:"✨ Rotina Compartilhada",previewModeBtn:"👁️ Pré-visualizar",editRoutineBtn:"✏️ Editar / Personalizar na Web",downloadWktBtn:"📥 Baixar (.wkt)",sharedBy:"Compartilhada por",workVsRestRatio:"Distribuição Trabalho vs Descanso",prepareBadge:"Preparação inicial",noRest:"Sem pausa",downloadApkBtn:"Baixar App Android (.apk)",welcomeDesc:"Crie, personalize e compartilhe seus treinos cronometrados (.wkt)",newRoutineBtn:"+ Nova Rotina",openWktBtn:"Abrir arquivo .wkt",examplesTitle:"⚡ Ou explore uma rotina de exemplo:",exercisesWord:"exercícios",homeBtn:"🏠 Início",sharedBanner:"✨ Rotina carregada de link compartilhado.",invalidWktErr:"O arquivo selecionado não tem um formato .wkt válido.",readWktErr:"Não foi possível ler o arquivo .wkt selecionado.",openFileBtn:"Abrir Arquivo",saveLocalBtn:"Salvar Local",exerciseDefaultName:"Exercício",minOneExerciseAlert:"A rotina deve conter pelo menos um exercício.",changeGifTitle:"Alterar GIF ou imagem do exercício",addGifTitle:"Adicionar GIF ou imagem",removeGifTitle:"Remover GIF / imagem",moveUpTitle:"Mover para cima",moveDownTitle:"Mover para baixo",duplicateTitle:"Duplicar",deleteTitle:"Excluir",exerciseNamePlaceholder:"Nome do exercício",mediaModalTitle:"Animação ou imagem do exercício",mediaModalDesc:"Escolha do catálogo, envie um arquivo ou crie um GIF 3D",tabCatalog:"Catálogo",tabUploadShort:"Enviar",tabCreator3d:"🎨 Criar GIF 3D (qualquer exercício)",uploadOwnGifBtn:"📤 Enviar GIF ou imagem própria (compactação auto.)",optimizingGifBtn:"⏳ Otimizando GIF / imagem (220×220)...",integratedCatalog:"Catálogo integrado",clearCurrent:"Remover atual",searchExercisePlaceholder:"Buscar exercício (ex. burpees, boxe, prancha)...",noPresetFound:"Nenhum preset encontrado para",inPresetsWord:"nos",presetsWord:"predefinidos.",createIn3dBtn:"Criar no Criador 3D",describeExerciseLabel:"✨ Descreva qualquer exercício",describePlaceholder:"Ex. Dead bug alternado, elevação pélvica unilateral...",generatePoseBtn:"Gerar pose",animPreview:"▶ Anim",poseABtn:"Pose A",poseBBtn:"Pose B",basePostureLabel:"Postura base",propLabel:"Equipamento",cameraLabel:"Câmera",speedLabel:"Velocidade",editingPoseLabel:"Editando Pose",startWord:"(Início)",endWord:"(Fim)",copyAToB:"Copiar A → B",torsoHeightTab:"Tronco e Altura",armsTab:"Braços",legsTab:"Pernas",symmetricArmsLabel:"Mover ambos os braços iguais (simétrico)",symmetricLegsLabel:"Mover ambas as pernas iguais (simétrico)",createApplyGifBtn:"🎨 Criar e aplicar GIF ao exercício",creatingGifBtn:"⏳ Gerando GIF...",downloadGifBtn:"💾 Baixar .gif",saveGifBtn:"💾 Salvar GIF",saveGifShortBtn:"💾 Salvar",saveGifTitle:"Salvar arquivo .gif no seu dispositivo",gifSavedNotice:"💾 GIF salvo",gifGalleryBtn:"🖼️ Galeria de GIF",gifEditorBtn:"🎨 Editor de GIF 3D",saveToGalleryBtn:"⭐ Salvar na minha galeria",myCatalogTitle:"Meu Catálogo Pessoal",deleteFromCatalogTitle:"Remover do Meu Catálogo",allDisciplinesLabel:"Todos",disc_fuerza:"Força",disc_calistenia:"Calistenia",disc_cardio:"Cardio",disc_hiit:"HIIT",disc_combate:"Combate",disc_movilidad:"Mobilidade",muscle_pecho:"Peito",muscle_espalda:"Costas",muscle_hombros:"Ombros",muscle_brazos:"Braços",muscle_piernas:"Pernas",muscle_gluteos:"Glúteos",muscle_core:"Core",muscle_cuerpo_completo:"Corpo Inteiro",equip_sin_equipo:"Sem equipamento",equip_mancuernas:"Halteres",equip_barra:"Barra",equip_kettlebell:"Kettlebell",equip_soga:"Corda",equip_saco:"Saco",equip_cajon:"Caixa",equip_banda:"Elástico",restBetweenCycles:"Pausa entre Ciclos (seg)",restBetweenCyclesBadge:"Pausa entre ciclos",routinesInFile:"Rotinas no arquivo",addRoutineTab:"+ Nova rotina no arquivo",manualBtn:"Manual",waCardSubtitle:"Cartão visual + arquivo .wkt + mensagem com ícones",waStep1:"1. Cartão visual da rotina",waCopiedBadge:"✓ Copiado para a área de transferência (Ctrl + V no WhatsApp)",waCopyBtn:"📋 Copiar imagem",waSavePngBtn:"🖼️ Salvar cartão (.png)...",waStep2:"2. Arquivo da rotina (.wkt) para anexar",waSaveWktBtn:"Escolher onde salvar",waStep3:"3. Mensagem para WhatsApp (com ícones)",waOpenBtn:"Abrir WhatsApp com esta mensagem",waShareLine:"📎 Toque no cartão ou neste link para abrir a rotina e baixar o arquivo .wkt:",cardMoreOne:"+1 exercício na rotina completa...",cardMoreMany:"+{n} exercícios na rotina completa...",cardFooter:`${Ze} • Abra o arquivo .wkt anexado no App ou em ${ci}`},fr:{appTitle:Ze,subtitle:"Fichiers .wkt",currentFile:"Fichier actuel",openLocal:"📂 Ouvrir (.wkt)",save:"💾 Enregistrer",saveAs:"📑 Enregistrer sous...",shareWhatsApp:"Partager WhatsApp",openInApp:"📲 Ouvrir dans l'App",validationAlertTitle:"⚠️ La routine contient des points à corriger :",routineName:"Nom de la Routine",author:"Auteur / Coach",category:"Catégorie",sport:"Sport",cycles:"Cycles Globaux",prepare:"Préparation (sec / max 24h)",prepareShort:"Préparation (sec)",totalTime:"Temps Total",tut:"Travail (TUT)",rest:"Repos",totalRounds:"Rounds Totaux",exercisesRoundsLabel:"Exercices / Rounds",exercisesList:"Liste des Exercices",exercisesHeading:"Exercices",addExercise:"+ Ajouter un Exercice",addAnotherExercise:"+ Ajouter un autre exercice",rounds:"Rounds",work:"Travail (sec)",restBetween:"Pause Rounds (sec)",restAfter:"Pause Finale (sec)",subtotal:"Sous-total exercice :",estimatedDuration:"Durée estimée de l'exercice :",savedIn:"Enregistré dans",savedAs:"Enregistré sous",systemLanguage:"Langue du système",systemLanguageDesc:"Langue par défaut",languageLabel:"Langue",shareMessageIntro:"🔥 Regarde ma séance sur le minuteur !",clipboardNotice:"📋 Fichier .wkt téléchargé. Redirection vers WhatsApp...",openingApp:"🚀 Envoi de la routine à l'application mobile...",errNameEmpty:"Le nom de l'exercice ne peut pas être vide.",errNameDuplicate:"Le nom de l'exercice est dupliqué dans la routine.",errWorkMin:"Le temps de travail doit être supérieur à 0 sec.",errMaxTime:"Le temps ne peut pas dépasser 1440 min (24 heures).",errRoutineEmpty:"La routine doit contenir au moins un exercice.",errRoutineNameEmpty:"Le nom de la routine ne peut pas être vide.",previewBadge:"✨ Routine Partagée",previewModeBtn:"👁️ Aperçu",editRoutineBtn:"✏️ Modifier / Personnaliser sur le Web",downloadWktBtn:"📥 Télécharger (.wkt)",sharedBy:"Partagée par",workVsRestRatio:"Répartition Travail vs Repos",prepareBadge:"Préparation initiale",noRest:"Sans pause",downloadApkBtn:"Télécharger l'App Android (.apk)",welcomeDesc:"Créez, personnalisez et partagez vos routines chronométrées (.wkt)",newRoutineBtn:"+ Nouvelle Routine",openWktBtn:"Ouvrir fichier .wkt",examplesTitle:"⚡ Ou explorez un exemple de routine :",exercisesWord:"exercices",homeBtn:"🏠 Accueil",sharedBanner:"✨ Routine chargée depuis un lien partagé.",invalidWktErr:"Le fichier sélectionné n'a pas un format .wkt valide.",readWktErr:"Impossible de lire le fichier .wkt sélectionné.",openFileBtn:"Ouvrir Fichier",saveLocalBtn:"Enregistrer",exerciseDefaultName:"Exercice",minOneExerciseAlert:"La routine doit contenir au moins un exercice.",changeGifTitle:"Changer le GIF ou l'image",addGifTitle:"Ajouter un GIF ou une image",removeGifTitle:"Retirer GIF / image",moveUpTitle:"Monter",moveDownTitle:"Descendre",duplicateTitle:"Dupliquer",deleteTitle:"Supprimer",exerciseNamePlaceholder:"Nom de l'exercice",mediaModalTitle:"Animation ou image de l'exercice",mediaModalDesc:"Choisissez du catalogue, importez ou créez un GIF 3D",tabCatalog:"Catalogue",tabUploadShort:"Importer",tabCreator3d:"🎨 Créer GIF 3D (tout exercice)",uploadOwnGifBtn:"📤 Importer votre GIF/image (compressé auto.)",optimizingGifBtn:"⏳ Optimisation GIF / image (220×220)...",integratedCatalog:"Catalogue intégré",clearCurrent:"Retirer actuel",searchExercisePlaceholder:"Rechercher (ex. burpees, boxe, planche)...",noPresetFound:"Aucun préréglage trouvé pour",inPresetsWord:"parmi les",presetsWord:"prédéfinis.",createIn3dBtn:"Créer dans l'Éditeur 3D",describeExerciseLabel:"✨ Décrivez n'importe quel exercice",describePlaceholder:"Ex. Dead bug alterné, pont fessier à une jambe...",generatePoseBtn:"Générer pose",animPreview:"▶ Anim",poseABtn:"Pose A",poseBBtn:"Pose B",basePostureLabel:"Posture de base",propLabel:"Équipement",cameraLabel:"Caméra",speedLabel:"Vitesse",editingPoseLabel:"Édition Pose",startWord:"(Début)",endWord:"(Fin)",copyAToB:"Copier A → B",torsoHeightTab:"Torse & Hauteur",armsTab:"Bras",legsTab:"Jambes",symmetricArmsLabel:"Bouger les deux bras ensemble",symmetricLegsLabel:"Bouger les deux jambes ensemble",createApplyGifBtn:"🎨 Créer et appliquer le GIF",creatingGifBtn:"⏳ Génération du GIF...",downloadGifBtn:"💾 Télécharger .gif",saveGifBtn:"💾 Enregistrer GIF",saveGifShortBtn:"💾 Enreg.",saveGifTitle:"Enregistrer le fichier .gif sur votre appareil",gifSavedNotice:"💾 GIF enregistré",gifGalleryBtn:"🖼️ Galerie de GIF",gifEditorBtn:"🎨 Éditeur GIF 3D",saveToGalleryBtn:"⭐ Enregistrer dans ma galerie",myCatalogTitle:"Mon Catalogue Personnel",deleteFromCatalogTitle:"Supprimer de Mon Catalogue",allDisciplinesLabel:"Tous",disc_fuerza:"Force",disc_calistenia:"Callisthénie",disc_cardio:"Cardio",disc_hiit:"HIIT",disc_combate:"Combat",disc_movilidad:"Mobilité",muscle_pecho:"Poitrine",muscle_espalda:"Dos",muscle_hombros:"Épaules",muscle_brazos:"Bras",muscle_piernas:"Jambes",muscle_gluteos:"Fessiers",muscle_core:"Core",muscle_cuerpo_completo:"Corps Entier",equip_sin_equipo:"Sans matériel",equip_mancuernas:"Haltères",equip_barra:"Barre",equip_kettlebell:"Kettlebell",equip_soga:"Corde",equip_saco:"Sac",equip_cajon:"Box",equip_banda:"Élastique",restBetweenCycles:"Pause entre Cycles (sec)",restBetweenCyclesBadge:"Pause cycles",routinesInFile:"Routines dans le fichier",addRoutineTab:"+ Nouvelle routine",manualBtn:"Manuel",waCardSubtitle:"Carte visuelle + fichier .wkt + message avec icônes",waStep1:"1. Carte visuelle de la routine",waCopiedBadge:"✓ Copiée dans le presse-papiers (Ctrl + V dans WhatsApp)",waCopyBtn:"📋 Copier l'image",waSavePngBtn:"🖼️ Enregistrer la carte (.png)...",waStep2:"2. Fichier routine (.wkt) à joindre",waSaveWktBtn:"Choisir où enregistrer",waStep3:"3. Message pour WhatsApp (avec icônes)",waOpenBtn:"Ouvrir WhatsApp avec ce message",waShareLine:"📎 Appuyez sur la carte ou ce lien pour ouvrir la routine et télécharger le fichier .wkt :",cardMoreOne:"+1 autre exercice dans la routine complète...",cardMoreMany:"+{n} autres exercices dans la routine complète...",cardFooter:`${Ze} • Ouvrez le fichier .wkt joint dans l'App ou sur ${ci}`},de:{appTitle:Ze,subtitle:".wkt-Dateien",currentFile:"Aktuelle Datei",openLocal:"📂 Öffnen (.wkt)",save:"💾 Speichern",saveAs:"📑 Speichern unter...",shareWhatsApp:"Über WhatsApp teilen",openInApp:"📲 In App öffnen",validationAlertTitle:"⚠️ Die Routine enthält Fehler, die behoben werden müssen:",routineName:"Name der Routine",author:"Autor / Trainer",category:"Kategorie",sport:"Sportart",cycles:"Globale Zyklen",prepare:"Vorbereitung (Sek / max 24h)",prepareShort:"Vorbereitung (Sek)",totalTime:"Gesamtzeit",tut:"Arbeit (TUT)",rest:"Pause",totalRounds:"Gesamtrunden",exercisesRoundsLabel:"Übungen / Runden",exercisesList:"Übungsliste",exercisesHeading:"Übungen",addExercise:"+ Übung hinzufügen",addAnotherExercise:"+ Weitere Übung hinzufügen",rounds:"Runden",work:"Arbeit (Sek)",restBetween:"Rundenpause (Sek)",restAfter:"Abschlusspause (Sek)",subtotal:"Zwischensumme Übung:",estimatedDuration:"Geschätzte Übungsdauer:",savedIn:"Gespeichert in",savedAs:"Gespeichert als",systemLanguage:"Systemsprache",systemLanguageDesc:"Standardsprache des Systems",languageLabel:"Sprache",shareMessageIntro:"🔥 Schau dir meine Trainingsroutine auf dem Timer an!",clipboardNotice:"📋 .wkt-Datei heruntergeladen. Weiterleitung zu WhatsApp...",openingApp:"🚀 Routine an mobile App senden...",errNameEmpty:"Übungsname darf nicht leer sein.",errNameDuplicate:"Übungsname ist in der Routine doppelt vorhanden.",errWorkMin:"Die Arbeitszeit muss größer als 0 Sek sein.",errMaxTime:"Die Zeit darf 1440 Min (24 Stunden) nicht überschreiten.",errRoutineEmpty:"Die Routine muss mindestens eine Übung enthalten.",errRoutineNameEmpty:"Der Name der Routine darf nicht leer sein.",previewBadge:"✨ Geteilte Routine",previewModeBtn:"👁️ Vorschau",editRoutineBtn:"✏️ Im Web bearbeiten / anpassen",downloadWktBtn:"📥 Herunterladen (.wkt)",sharedBy:"Geteilt von",workVsRestRatio:"Verteilung Arbeit vs Pause",prepareBadge:"Vorbereitung",noRest:"Keine Pause",downloadApkBtn:"Android-App herunterladen (.apk)",welcomeDesc:"Erstelle, passe an und teile deine Timer-Trainingsroutinen (.wkt)",newRoutineBtn:"+ Neue Routine",openWktBtn:".wkt-Datei öffnen",examplesTitle:"⚡ Oder probiere eine Beispiel-Routine:",exercisesWord:"Übungen",homeBtn:"🏠 Start",sharedBanner:"✨ Routine über geteilten Link geladen.",invalidWktErr:"Die ausgewählte Datei hat kein gültiges .wkt-Format.",readWktErr:"Die ausgewählte .wkt-Datei konnte nicht gelesen werden.",openFileBtn:"Datei öffnen",saveLocalBtn:"Lokal speichern",exerciseDefaultName:"Übung",minOneExerciseAlert:"Die Routine muss mindestens eine Übung enthalten.",changeGifTitle:"GIF oder Bild ändern",addGifTitle:"GIF oder Bild hinzufügen",removeGifTitle:"GIF / Bild entfernen",moveUpTitle:"Nach oben",moveDownTitle:"Nach unten",duplicateTitle:"Duplizieren",deleteTitle:"Löschen",exerciseNamePlaceholder:"Name der Übung",mediaModalTitle:"Übungsanimation oder Bild",mediaModalDesc:"Aus Katalog wählen, Datei hochladen oder 3D-GIF erstellen",tabCatalog:"Katalog",tabUploadShort:"Hochladen",tabCreator3d:"🎨 3D-GIF erstellen (jede Übung)",uploadOwnGifBtn:"📤 Eigenes GIF/Bild hochladen (auto-komprimiert)",optimizingGifBtn:"⏳ GIF / Bild wird optimiert (220×220)...",integratedCatalog:"Integrierter Katalog",clearCurrent:"Aktuelles entfernen",searchExercisePlaceholder:"Übung suchen (z. B. Burpees, Boxen, Plank)...",noPresetFound:"Kein Preset gefunden für",inPresetsWord:"unter den",presetsWord:"Vorlagen.",createIn3dBtn:"Im 3D-Editor erstellen",describeExerciseLabel:"✨ Beschreibe eine beliebige Übung",describePlaceholder:"Z. B. Dead Bug, einbeinige Hüftbrücke...",generatePoseBtn:"Pose erzeugen",animPreview:"▶ Anim",poseABtn:"Pose A",poseBBtn:"Pose B",basePostureLabel:"Grundhaltung",propLabel:"Ausrüstung",cameraLabel:"Kamera",speedLabel:"Tempo",editingPoseLabel:"Bearbeite Pose",startWord:"(Start)",endWord:"(Ende)",copyAToB:"A → B kopieren",torsoHeightTab:"Oberkörper & Höhe",armsTab:"Arme",legsTab:"Beine",symmetricArmsLabel:"Beide Arme symmetrisch bewegen",symmetricLegsLabel:"Beide Beine symmetrisch bewegen",createApplyGifBtn:"🎨 GIF erstellen & anwenden",creatingGifBtn:"⏳ GIF wird erstellt...",downloadGifBtn:"💾 .gif herunterladen",saveGifBtn:"💾 GIF speichern",saveGifShortBtn:"💾 Speichern",saveGifTitle:".gif-Datei auf deinem Gerät speichern",gifSavedNotice:"💾 GIF gespeichert",gifGalleryBtn:"🖼️ GIF-Galerie",gifEditorBtn:"🎨 3D-GIF-Editor",saveToGalleryBtn:"⭐ In meiner Galerie speichern",myCatalogTitle:"Mein Persönlicher Katalog",deleteFromCatalogTitle:"Aus Meinem Katalog entfernen",allDisciplinesLabel:"Alle",disc_fuerza:"Kraft",disc_calistenia:"Calisthenics",disc_cardio:"Cardio",disc_hiit:"HIIT",disc_combate:"Kampfsport",disc_movilidad:"Mobilität",muscle_pecho:"Brust",muscle_espalda:"Rücken",muscle_hombros:"Schultern",muscle_brazos:"Arme",muscle_piernas:"Beine",muscle_gluteos:"Gesäß",muscle_core:"Core",muscle_cuerpo_completo:"Ganzkörper",equip_sin_equipo:"Ohne Geräte",equip_mancuernas:"Kurzhanteln",equip_barra:"Langhantel",equip_kettlebell:"Kettlebell",equip_soga:"Springseil",equip_saco:"Boxsack",equip_cajon:"Box",equip_banda:"Band",restBetweenCycles:"Zykluspause (Sek)",restBetweenCyclesBadge:"Zykluspause",routinesInFile:"Routinen in Datei",addRoutineTab:"+ Neue Routine",manualBtn:"Anleitung",waCardSubtitle:"Visuelle Karte + .wkt-Datei + Nachricht mit Icons",waStep1:"1. Visuelle Routinenkarte",waCopiedBadge:"✓ In Zwischenablage kopiert (Strg + V in WhatsApp)",waCopyBtn:"📋 Bild kopieren",waSavePngBtn:"🖼️ Karte speichern (.png)...",waStep2:"2. Routinendatei (.wkt) zum Anhängen",waSaveWktBtn:"Speicherort wählen",waStep3:"3. WhatsApp-Nachricht (mit Icons)",waOpenBtn:"WhatsApp mit dieser Nachricht öffnen",waShareLine:"📎 Tippe auf die Karte oder diesen Link, um die Routine zu öffnen und die .wkt-Datei herunterzuladen:",cardMoreOne:"+1 weitere Übung in der vollständigen Routine...",cardMoreMany:"+{n} weitere Übungen in der vollständigen Routine...",cardFooter:`${Ze} • Öffne die angehängte .wkt-Datei in der App oder auf ${ci}`},it:{appTitle:Ze,subtitle:"File .wkt",currentFile:"File corrente",openLocal:"📂 Apri (.wkt)",save:"💾 Salva",saveAs:"📑 Salva come...",shareWhatsApp:"Condividi WhatsApp",openInApp:"📲 Apri nell'App",validationAlertTitle:"⚠️ La routine contiene errori da correggere:",routineName:"Nome della Routine",author:"Autore / Allenatore",category:"Categoria",sport:"Sport",cycles:"Cicli Globali",prepare:"Preparazione (sec / max 24h)",prepareShort:"Preparazione (sec)",totalTime:"Tempo Totale",tut:"Lavoro (TUT)",rest:"Riposo",totalRounds:"Round Totali",exercisesRoundsLabel:"Esercizi / Round",exercisesList:"Elenco Esercizi",exercisesHeading:"Esercizi",addExercise:"+ Aggiungi Esercizio",addAnotherExercise:"+ Aggiungi un altro esercizio",rounds:"Round",work:"Lavoro (sec)",restBetween:"Pausa Round (sec)",restAfter:"Pausa Finale (sec)",subtotal:"Subtotale esercizio:",estimatedDuration:"Durata stimata dell'esercizio:",savedIn:"Salvato in",savedAs:"Salvato come",systemLanguage:"Lingua di sistema",systemLanguageDesc:"Lingua predefinita",languageLabel:"Lingua",shareMessageIntro:"🔥 Guarda il mio allenamento sul timer!",clipboardNotice:"📋 File .wkt scaricato. Reindirizzamento a WhatsApp...",openingApp:"🚀 Invio della routine all'App mobile...",errNameEmpty:"Il nome dell'esercizio non può essere vuoto.",errNameDuplicate:"Il nome dell'esercizio è duplicato nella routine.",errWorkMin:"Il tempo di lavoro deve essere maggiore di 0 sec.",errMaxTime:"Il tempo non può superare 1440 min (24 ore).",errRoutineEmpty:"La routine deve contenere almeno un esercizio.",errRoutineNameEmpty:"Il nome della routine non può essere vuoto.",previewBadge:"✨ Routine Condivisa",previewModeBtn:"👁️ Anteprima",editRoutineBtn:"✏️ Modifica / Personalizza sul Web",downloadWktBtn:"📥 Scarica (.wkt)",sharedBy:"Condivisa da",workVsRestRatio:"Distribuzione Lavoro vs Riposo",prepareBadge:"Preparazione iniziale",noRest:"Nessuna pausa",downloadApkBtn:"Scarica App Android (.apk)",welcomeDesc:"Progetta, personalizza e condividi i tuoi allenamenti a intervalli (.wkt)",newRoutineBtn:"+ Nuova Routine",openWktBtn:"Apri file .wkt",examplesTitle:"⚡ Oppure esplora una routine di esempio:",exercisesWord:"esercizi",homeBtn:"🏠 Home",sharedBanner:"✨ Routine caricata da link condiviso.",invalidWktErr:"Il file selezionato non ha un formato .wkt valido.",readWktErr:"Impossibile leggere il file .wkt selezionato.",openFileBtn:"Apri File",saveLocalBtn:"Salva Locale",exerciseDefaultName:"Esercizio",minOneExerciseAlert:"La routine deve contenere almeno un esercizio.",changeGifTitle:"Cambia GIF o immagine",addGifTitle:"Aggiungi GIF o immagine",removeGifTitle:"Rimuovi GIF / immagine",moveUpTitle:"Sposta su",moveDownTitle:"Sposta giù",duplicateTitle:"Duplica",deleteTitle:"Elimina",exerciseNamePlaceholder:"Nome dell'esercizio",mediaModalTitle:"Animazione o immagine dell'esercizio",mediaModalDesc:"Scegli dal catalogo, carica un file o crea una GIF 3D",tabCatalog:"Catalogo",tabUploadShort:"Carica",tabCreator3d:"🎨 Crea GIF 3D (qualsiasi esercizio)",uploadOwnGifBtn:"📤 Carica GIF o immagine propria (compressa auto.)",optimizingGifBtn:"⏳ Ottimizzazione GIF / immagine (220×220)...",integratedCatalog:"Catalogo integrato",clearCurrent:"Rimuovi attuale",searchExercisePlaceholder:"Cerca esercizio (es. burpees, boxe, plank)...",noPresetFound:"Nessun preset trovato per",inPresetsWord:"tra i",presetsWord:"predefiniti.",createIn3dBtn:"Crea nel Creatore 3D",describeExerciseLabel:"✨ Descrivi qualsiasi esercizio",describePlaceholder:"Es. Dead bug alternato, ponte glutei su una gamba...",generatePoseBtn:"Genera posa",animPreview:"▶ Anim",poseABtn:"Posa A",poseBBtn:"Posa B",basePostureLabel:"Postura base",propLabel:"Attrezzo",cameraLabel:"Camera",speedLabel:"Velocità",editingPoseLabel:"Modifica Posa",startWord:"(Inizio)",endWord:"(Fine)",copyAToB:"Copia A → B",torsoHeightTab:"Busto e Altezza",armsTab:"Braccia",legsTab:"Gambe",symmetricArmsLabel:"Muovi entrambe le braccia insieme",symmetricLegsLabel:"Muovi entrambe le gambe insieme",createApplyGifBtn:"🎨 Crea e applica GIF",creatingGifBtn:"⏳ Generazione GIF...",downloadGifBtn:"💾 Scarica .gif",saveGifBtn:"💾 Salva GIF",saveGifShortBtn:"💾 Salva",saveGifTitle:"Salva file .gif sul tuo dispositivo",gifSavedNotice:"💾 GIF salvato",gifGalleryBtn:"🖼️ Galleria GIF",gifEditorBtn:"🎨 Editor GIF 3D",saveToGalleryBtn:"⭐ Salva nella mia galleria",myCatalogTitle:"Il Mio Catalogo Personale",deleteFromCatalogTitle:"Rimuovi dal Mio Catalogo",allDisciplinesLabel:"Tutti",disc_fuerza:"Forza",disc_calistenia:"Calisthenics",disc_cardio:"Cardio",disc_hiit:"HIIT",disc_combate:"Combattimento",disc_movilidad:"Mobilità",muscle_pecho:"Petto",muscle_espalda:"Schiena",muscle_hombros:"Spalle",muscle_brazos:"Braccia",muscle_piernas:"Gambe",muscle_gluteos:"Glutei",muscle_core:"Core",muscle_cuerpo_completo:"Corpo Intero",equip_sin_equipo:"Corpo libero",equip_mancuernas:"Manubri",equip_barra:"Bilanciere",equip_kettlebell:"Kettlebell",equip_soga:"Corda",equip_saco:"Sacco",equip_cajon:"Box",equip_banda:"Elastico",restBetweenCycles:"Pausa tra Cicli (sec)",restBetweenCyclesBadge:"Pausa cicli",routinesInFile:"Routine nel file",addRoutineTab:"+ Nuova routine",manualBtn:"Manuale",waCardSubtitle:"Scheda visiva + file .wkt + messaggio con icone",waStep1:"1. Scheda visiva della routine",waCopiedBadge:"✓ Copiata negli appunti (Ctrl + V su WhatsApp)",waCopyBtn:"📋 Copia immagine",waSavePngBtn:"🖼️ Salva scheda (.png)...",waStep2:"2. File routine (.wkt) da allegare",waSaveWktBtn:"Scegli dove salvare",waStep3:"3. Messaggio per WhatsApp (con icone)",waOpenBtn:"Apri WhatsApp con questo messaggio",waShareLine:"📎 Tocca la scheda o questo link per aprire la routine e scaricare il file .wkt:",cardMoreOne:"+1 altro esercizio nella routine completa...",cardMoreMany:"+{n} altri esercizi nella routine completa...",cardFooter:`${Ze} • Apri il file .wkt allegato nell'App o su ${ci}`}},u0=["Europe/Madrid","Atlantic/Canary","America/Montevideo","America/Buenos_Aires","America/Argentina","America/Cordoba","America/Mendoza","America/Santiago","America/La_Paz","America/Asuncion","America/Lima","America/Bogota","America/Guayaquil","America/Caracas","America/Panama","America/Costa_Rica","America/Managua","America/Tegucigalpa","America/El_Salvador","America/Guatemala","America/Mexico_City","America/Merida","America/Monterrey","America/Cancun","America/Chihuahua","America/Tijuana","America/Mazatlan","America/Hermosillo","America/Havana","America/Santo_Domingo","America/Puerto_Rico"];function h0(){try{const i=Intl.DateTimeFormat().resolvedOptions().timeZone||"";if(!i)return null;if(u0.some(e=>i.startsWith(e)))return"es";if(i.startsWith("America/Sao_Paulo")||i.startsWith("America/Manaus")||i.startsWith("America/Recife")||i.startsWith("America/Fortaleza")||i.startsWith("America/Belem")||i.startsWith("Europe/Lisbon"))return"pt";if(i.startsWith("Europe/Paris"))return"fr";if(i.startsWith("Europe/Berlin")||i.startsWith("Europe/Vienna")||i.startsWith("Europe/Zurich"))return"de";if(i.startsWith("Europe/Rome"))return"it"}catch{}return null}function p0(i){if(i==="SYSTEM"||!i){const t=[];try{const s=Intl.DateTimeFormat().resolvedOptions().locale;s&&t.push(s)}catch{}typeof navigator<"u"&&(Array.isArray(navigator.languages)&&t.push(...navigator.languages),navigator.language&&t.push(navigator.language));const n=t.map(s=>(s||"").split("-")[0].toLowerCase()).filter(s=>!!(s&&Tn[s])),r=n.find(s=>s!=="en");if(r)return r;const a=h0();return a&&Tn[a]?a:n[0]||"es"}const e=i.split("-")[0].toLowerCase();return Tn[e]?e:"es"}const Hr=1440,Ya=Hr*60,Nr=99;function f0(i){const e=[];(!i.name||!i.name.trim())&&e.push({field:"routine.name",message:"La rutina debe tener un nombre."}),(isNaN(i.routineCycles)||i.routineCycles<1||i.routineCycles>Nr)&&e.push({field:"routine.routineCycles",message:`Los ciclos globales deben estar entre 1 y ${Nr}.`});const t=i.restBetweenRoutinesSeconds??0;return(isNaN(t)||t<0||t>Ya)&&e.push({field:"routine.restBetweenRoutinesSeconds",message:`El descanso entre ciclos debe estar entre 0s y ${Hr} minutos.`}),isNaN(i.prepareDurationSeconds)||i.prepareDurationSeconds<0?e.push({field:"routine.prepareDurationSeconds",message:"El tiempo de preparación debe ser un número válido mayor o igual a 0."}):i.prepareDurationSeconds>Ya&&e.push({field:"routine.prepareDurationSeconds",message:`El tiempo de preparación no puede exceder ${Hr} minutos (24 horas).`}),!i.exercises||i.exercises.length===0?(e.push({field:"routine.exercises",message:"La rutina debe incluir al menos un ejercicio."}),{isValid:!1,errors:e}):(i.exercises.forEach((n,r)=>{const a=n.name?n.name.trim():"";a||e.push({field:"name",exerciseIndex:r,message:`El ejercicio #${r+1} debe tener un nombre.`}),(isNaN(n.roundCount)||n.roundCount<1||n.roundCount>Nr)&&e.push({field:"roundCount",exerciseIndex:r,message:`El ejercicio "${a||"#"+(r+1)}" debe tener entre 1 y ${Nr} rondas.`});const s=[{key:"workDurationSeconds",label:"Tiempo de trabajo",min:1},{key:"restBetweenRoundsSeconds",label:"Pausa entre rondas",min:0},{key:"restAfterExerciseSeconds",label:"Pausa final",min:0}];for(const o of s){const d=n[o.key];isNaN(d)||d<o.min?e.push({field:o.key,exerciseIndex:r,message:`El campo "${o.label}" del ejercicio "${a||"#"+(r+1)}" debe ser un número válido (mínimo ${o.min}s).`}):d>Ya&&e.push({field:o.key,exerciseIndex:r,message:`El campo "${o.label}" del ejercicio "${a||"#"+(r+1)}" no puede superar ${Hr} minutos (24 horas).`})}}),{isValid:e.length===0,errors:e})}const m0=({metrics:i,t:e=Tn.es})=>f.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 my-4",children:[f.jsxs("div",{className:"bg-slate-800/80 border border-slate-700/60 rounded-xl p-3 flex items-center space-x-3",children:[f.jsx("div",{className:"p-2.5 rounded-lg bg-slate-700/50 text-white",children:f.jsx(Ao,{size:22})}),f.jsxs("div",{children:[f.jsx("p",{className:"text-xs text-slate-400 font-medium",children:e.totalTime}),f.jsx("p",{className:"text-xl font-bold text-white",children:yt(i.totalSeconds)})]})]}),f.jsxs("div",{className:"bg-[#0F4D2A]/40 border border-emerald-500/40 rounded-xl p-3 flex items-center space-x-3",children:[f.jsx("div",{className:"p-2.5 rounded-lg bg-emerald-500/20 text-emerald-400",children:f.jsx(sd,{size:22})}),f.jsxs("div",{children:[f.jsx("p",{className:"text-xs text-emerald-300 font-medium",children:e.tut}),f.jsx("p",{className:"text-xl font-bold text-emerald-400",children:yt(i.tutSeconds)})]})]}),f.jsxs("div",{className:"bg-[#7A0D1E]/40 border border-rose-500/40 rounded-xl p-3 flex items-center space-x-3",children:[f.jsx("div",{className:"p-2.5 rounded-lg bg-rose-500/20 text-rose-400",children:f.jsx(Ao,{size:22})}),f.jsxs("div",{children:[f.jsx("p",{className:"text-xs text-rose-300 font-medium",children:e.rest}),f.jsx("p",{className:"text-xl font-bold text-rose-400",children:yt(i.restSeconds)})]})]}),f.jsxs("div",{className:"bg-slate-800/80 border border-slate-700/60 rounded-xl p-3 flex items-center space-x-3",children:[f.jsx("div",{className:"p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400",children:f.jsx("span",{className:"font-bold text-base",children:"#"})}),f.jsxs("div",{children:[f.jsx("p",{className:"text-xs text-slate-400 font-medium",children:e.exercisesRoundsLabel||"Ejercicios / Rondas"}),f.jsxs("p",{className:"text-xl font-bold text-cyan-400",children:[i.exerciseCount," ",f.jsxs("span",{className:"text-xs text-slate-400",children:["(",i.totalRounds," r)"]})]})]})]})]});var hi={},Xc={},kn={};Object.defineProperty(kn,"__esModule",{value:!0});kn.loop=kn.conditional=kn.parse=void 0;var g0=function i(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:n;if(Array.isArray(t))t.forEach(function(s){return i(e,s,n,r)});else if(typeof t=="function")t(e,n,r,i);else{var a=Object.keys(t)[0];Array.isArray(t[a])?(r[a]={},i(e,t[a],n,r[a])):r[a]=t[a](e,n,r,i)}return n};kn.parse=g0;var x0=function(e,t){return function(n,r,a,s){t(n,r,a)&&s(n,e,r,a)}};kn.conditional=x0;var b0=function(e,t){return function(n,r,a,s){for(var o=[],d=n.pos;t(n,r,a);){var l={};if(s(n,e,r,l),n.pos===d)break;d=n.pos,o.push(l)}return o}};kn.loop=b0;var Tt={};Object.defineProperty(Tt,"__esModule",{value:!0});Tt.readBits=Tt.readArray=Tt.readUnsigned=Tt.readString=Tt.peekBytes=Tt.readBytes=Tt.peekByte=Tt.readByte=Tt.buildStream=void 0;var v0=function(e){return{data:e,pos:0}};Tt.buildStream=v0;var Kc=function(){return function(e){return e.data[e.pos++]}};Tt.readByte=Kc;var _0=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return function(t){return t.data[t.pos+e]}};Tt.peekByte=_0;var da=function(e){return function(t){return t.data.subarray(t.pos,t.pos+=e)}};Tt.readBytes=da;var S0=function(e){return function(t){return t.data.subarray(t.pos,t.pos+e)}};Tt.peekBytes=S0;var y0=function(e){return function(t){return Array.from(da(e)(t)).map(function(n){return String.fromCharCode(n)}).join("")}};Tt.readString=y0;var M0=function(e){return function(t){var n=da(2)(t);return e?(n[1]<<8)+n[0]:(n[0]<<8)+n[1]}};Tt.readUnsigned=M0;var w0=function(e,t){return function(n,r,a){for(var s=typeof t=="function"?t(n,r,a):t,o=da(e),d=new Array(s),l=0;l<s;l++)d[l]=o(n);return d}};Tt.readArray=w0;var A0=function(e,t,n){for(var r=0,a=0;a<n;a++)r+=e[t+a]&&Math.pow(2,n-a-1);return r},E0=function(e){return function(t){for(var n=Kc()(t),r=new Array(8),a=0;a<8;a++)r[7-a]=!!(n&1<<a);return Object.keys(e).reduce(function(s,o){var d=e[o];return d.length?s[o]=A0(r,d.index,d.length):s[o]=r[d.index],s},{})}};Tt.readBits=E0;(function(i){Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var e=kn,t=Tt,n={blocks:function(h){for(var p=0,x=[],b=h.data.length,m=0,g=(0,t.readByte)()(h);g!==p&&g;g=(0,t.readByte)()(h)){if(h.pos+g>=b){var _=b-h.pos;x.push((0,t.readBytes)(_)(h)),m+=_;break}x.push((0,t.readBytes)(g)(h)),m+=g}for(var M=new Uint8Array(m),y=0,E=0;E<x.length;E++)M.set(x[E],y),y+=x[E].length;return M}},r=(0,e.conditional)({gce:[{codes:(0,t.readBytes)(2)},{byteSize:(0,t.readByte)()},{extras:(0,t.readBits)({future:{index:0,length:3},disposal:{index:3,length:3},userInput:{index:6},transparentColorGiven:{index:7}})},{delay:(0,t.readUnsigned)(!0)},{transparentColorIndex:(0,t.readByte)()},{terminator:(0,t.readByte)()}]},function(c){var h=(0,t.peekBytes)(2)(c);return h[0]===33&&h[1]===249}),a=(0,e.conditional)({image:[{code:(0,t.readByte)()},{descriptor:[{left:(0,t.readUnsigned)(!0)},{top:(0,t.readUnsigned)(!0)},{width:(0,t.readUnsigned)(!0)},{height:(0,t.readUnsigned)(!0)},{lct:(0,t.readBits)({exists:{index:0},interlaced:{index:1},sort:{index:2},future:{index:3,length:2},size:{index:5,length:3}})}]},(0,e.conditional)({lct:(0,t.readArray)(3,function(c,h,p){return Math.pow(2,p.descriptor.lct.size+1)})},function(c,h,p){return p.descriptor.lct.exists}),{data:[{minCodeSize:(0,t.readByte)()},n]}]},function(c){return(0,t.peekByte)()(c)===44}),s=(0,e.conditional)({text:[{codes:(0,t.readBytes)(2)},{blockSize:(0,t.readByte)()},{preData:function(h,p,x){return(0,t.readBytes)(x.text.blockSize)(h)}},n]},function(c){var h=(0,t.peekBytes)(2)(c);return h[0]===33&&h[1]===1}),o=(0,e.conditional)({application:[{codes:(0,t.readBytes)(2)},{blockSize:(0,t.readByte)()},{id:function(h,p,x){return(0,t.readString)(x.blockSize)(h)}},n]},function(c){var h=(0,t.peekBytes)(2)(c);return h[0]===33&&h[1]===255}),d=(0,e.conditional)({comment:[{codes:(0,t.readBytes)(2)},n]},function(c){var h=(0,t.peekBytes)(2)(c);return h[0]===33&&h[1]===254}),l=[{header:[{signature:(0,t.readString)(3)},{version:(0,t.readString)(3)}]},{lsd:[{width:(0,t.readUnsigned)(!0)},{height:(0,t.readUnsigned)(!0)},{gct:(0,t.readBits)({exists:{index:0},resolution:{index:1,length:3},sort:{index:4},size:{index:5,length:3}})},{backgroundColorIndex:(0,t.readByte)()},{pixelAspectRatio:(0,t.readByte)()}]},(0,e.conditional)({gct:(0,t.readArray)(3,function(c,h){return Math.pow(2,h.lsd.gct.size+1)})},function(c,h){return h.lsd.gct.exists}),{frames:(0,e.loop)([r,o,d,a,s],function(c){var h=(0,t.peekByte)()(c);return h===33||h===44})}],u=l;i.default=u})(Xc);var ua={};Object.defineProperty(ua,"__esModule",{value:!0});ua.deinterlace=void 0;var T0=function(e,t){for(var n=new Array(e.length),r=e.length/t,a=function(h,p){var x=e.slice(p*t,(p+1)*t);n.splice.apply(n,[h*t,t].concat(x))},s=[0,4,2,1],o=[8,8,4,2],d=0,l=0;l<4;l++)for(var u=s[l];u<r;u+=o[l])a(u,d),d++;return n};ua.deinterlace=T0;var ha={};Object.defineProperty(ha,"__esModule",{value:!0});ha.lzw=void 0;var C0=function(e,t,n){var r=4096,a=-1,s=n,o,d,l,u,c,h,p,C,x,b,E,m,v,A,L,N,g=new Array(n),_=new Array(r),M=new Array(r),y=new Array(r+1);for(m=e,d=1<<m,c=d+1,o=d+2,p=a,u=m+1,l=(1<<u)-1,x=0;x<d;x++)_[x]=0,M[x]=x;var E,C,v,A,N,L;for(E=C=v=A=N=L=0,b=0;b<s;){if(A===0){if(C<u){E+=t[L]<<C,C+=8,L++;continue}if(x=E&l,E>>=u,C-=u,x>o||x==c)break;if(x==d){u=m+1,l=(1<<u)-1,o=d+2,p=a;continue}if(p==a){y[A++]=M[x],p=x,v=x;continue}for(h=x,x==o&&(y[A++]=v,x=p);x>d;)y[A++]=M[x],x=_[x];v=M[x]&255,y[A++]=v,o<r&&(_[o]=p,M[o]=v,o++,!(o&l)&&o<r&&(u++,l+=o)),p=h}A--,g[N++]=y[A],b++}for(b=N;b<s;b++)g[b]=0;return g};ha.lzw=C0;Object.defineProperty(hi,"__esModule",{value:!0});var Yc=hi.decompressFrames=hi.decompressFrame=$c=hi.parseGIF=void 0,R0=D0(Xc),P0=kn,F0=Tt,L0=ua,N0=ha;function D0(i){return i&&i.__esModule?i:{default:i}}var I0=function(e){var t=new Uint8Array(e);return(0,P0.parse)((0,F0.buildStream)(t),R0.default)},$c=hi.parseGIF=I0,B0=function(e){for(var t=e.pixels.length,n=new Uint8ClampedArray(t*4),r=0;r<t;r++){var a=r*4,s=e.pixels[r],o=e.colorTable[s]||[0,0,0];n[a]=o[0],n[a+1]=o[1],n[a+2]=o[2],n[a+3]=s!==e.transparentIndex?255:0}return n},Zc=function(e,t,n){if(!e.image){console.warn("gif frame does not have associated image.");return}var r=e.image,a=r.descriptor.width*r.descriptor.height,s=(0,N0.lzw)(r.data.minCodeSize,r.data.blocks,a);r.descriptor.lct.interlaced&&(s=(0,L0.deinterlace)(s,r.descriptor.width));var o={pixels:s,dims:{top:e.image.descriptor.top,left:e.image.descriptor.left,width:e.image.descriptor.width,height:e.image.descriptor.height}};return r.descriptor.lct&&r.descriptor.lct.exists?o.colorTable=r.lct:o.colorTable=t,e.gce&&(o.delay=(e.gce.delay||10)*10,o.disposalType=e.gce.extras.disposal,e.gce.extras.transparentColorGiven&&(o.transparentIndex=e.gce.transparentColorIndex)),n&&(o.patch=B0(o)),o};hi.decompressFrame=Zc;var U0=function(e,t){return e.frames.filter(function(n){return n.image}).map(function(n){return Zc(n,e.gct,t)})};Yc=hi.decompressFrames=U0;const O0=240,k0=220,Cl=180,Rl=85,z0=240*1024,G0=280*1024,$a=60;function H0(i){if(i.length<6)return!1;const e=String.fromCharCode(i[0],i[1],i[2],i[3],i[4],i[5]);return e==="GIF87a"||e==="GIF89a"}function W0(i){const t=[];for(let n=0;n<i.length;n+=32768){const r=i.subarray(n,n+32768);t.push(String.fromCharCode(...r))}return btoa(t.join(""))}function Jc(i,e,t){if(i<=0||e<=0)return{width:t,height:t};if(i<=t&&e<=t)return{width:i,height:e};const n=Math.min(t/i,t/e);return{width:Math.max(1,Math.round(i*n)),height:Math.max(1,Math.round(e*n))}}function V0(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e;const r=n.getContext("2d",{willReadFrequently:!0});if(!r)return[];const a=document.createElement("canvas"),s=a.getContext("2d");if(!s)return[];const o=[];let d=0;for(let h=0;h<t.length;h++){const p=t[h].delay&&t[h].delay>0?t[h].delay:100,x=Math.max(p,20);h===0?(o.push({frameIdx:0,delayMs:x}),d=0):(d+=x,(d>=Rl||h===t.length-1)&&(o.push({frameIdx:h,delayMs:d}),d=0))}let l;if(o.length>$a){l=new Map;const h=o.length/$a;for(let p=0;p<$a;p++){const x=Math.floor(p*h),b=Math.min(o.length,Math.floor((p+1)*h));let m=0;for(let g=x;g<b;g++)m+=o[g].delayMs;l.set(o[x].frameIdx,Math.max(Rl,m))}}else l=new Map(o.map(h=>[h.frameIdx,h.delayMs]));const u=[];let c=null;for(let h=0;h<t.length;h++){const p=t[h],{width:x,height:b,left:m,top:g}=p.dims;if(p.disposalType===3&&(c=r.getImageData(0,0,i,e)),x>0&&b>0&&p.patch&&p.patch.length===x*b*4){a.width=x,a.height=b;const M=new ImageData(new Uint8ClampedArray(p.patch),x,b);s.putImageData(M,0,0),r.drawImage(a,m,g)}const _=l.get(h);if(_!==void 0){const M=document.createElement("canvas");M.width=i,M.height=e;const y=M.getContext("2d");y&&(y.fillStyle="#0F172A",y.fillRect(0,0,i,e),y.drawImage(n,0,0),u.push({canvas:M,delayMs:_}))}p.disposalType===2?r.clearRect(m,g,x,b):p.disposalType===3&&c&&(r.putImageData(c,0,0),c=null)}return u}function Za(i,e,t,n,r,a){const{width:s,height:o}=Jc(e,t,n),d=document.createElement("canvas");d.width=s,d.height=o;const l=d.getContext("2d",{willReadFrequently:!0});if(!l)return null;const u=zc();let c=0;for(let h=0;h<i.length;h+=a){const p=i[h];let x=p.delayMs;if(a>1)for(let _=h+1;_<Math.min(h+a,i.length);_++)x+=i[_].delayMs;l.fillStyle="#0F172A",l.fillRect(0,0,s,o),l.drawImage(p.canvas,0,0,s,o);const b=l.getImageData(0,0,s,o).data,m=Oc(b,r,{format:"rgb565"}),g=kc(b,m,"rgb565");u.writeFrame(g,s,o,{palette:m,delay:x,repeat:c===0?0:void 0}),c++}return c===0?null:(u.finish(),u.bytes())}async function j0(i){const e=URL.createObjectURL(i);try{const t=await new Promise((u,c)=>{const h=new Image;h.onload=()=>u(h),h.onerror=()=>c(new Error("No se pudo decodificar la imagen.")),h.src=e}),{width:n,height:r}=Jc(t.naturalWidth||t.width,t.naturalHeight||t.height,O0),a=document.createElement("canvas");a.width=n,a.height=r;const s=a.getContext("2d");if(!s)throw new Error("Canvas no disponible.");s.fillStyle="#0F172A",s.fillRect(0,0,n,r),s.drawImage(t,0,0,n,r);let o=a.toDataURL("image/webp",.8);o.startsWith("data:image/webp")||(o=a.toDataURL("image/jpeg",.82));const d=o.slice(o.indexOf("base64,")+7).length,l=Math.max(1,Math.round(d*3/4/1024));return{mediaData:o,sizeKb:l,isAnimated:!1}}finally{URL.revokeObjectURL(e)}}async function q0(i){const e=await i.arrayBuffer(),t=new Uint8Array(e);if(H0(t)||i.type==="image/gif")try{const r=$c(e),a=Yc(r,!0);if(a.length>1){const s=r.lsd.width||a[0].dims.width,o=r.lsd.height||a[0].dims.height,d=V0(s,o,a);if(d.length>1){let l=Za(d,s,o,k0,64,1);if(l&&l.length>z0&&(l=Za(d,s,o,Cl,32,1)),l&&l.length>G0&&(l=Za(d,s,o,Cl,32,2)),l&&l.length>0){const u=`data:image/gif;base64,${W0(l)}`,c=Math.max(1,Math.round(l.length/1024));return{mediaData:u,sizeKb:c,isAnimated:!0}}}}}catch(r){console.warn("Fallo al re-codificar GIF en navegador, usando modo estático:",r)}return j0(i)}const X0=[{id:"standing",label:"De pie"},{id:"plank",label:"Plancha"},{id:"side_plank",label:"Plancha lateral"},{id:"seated_row",label:"Sentado remo"},{id:"seated_bench",label:"Sentado banco"},{id:"kneeling",label:"De rodillas"},{id:"supine",label:"Boca arriba"},{id:"prone",label:"Boca abajo"},{id:"quadruped",label:"4 apoyos"},{id:"hanging",label:"Colgado"}],K0=[{id:"none",label:"Sin equipo"},{id:"mat",label:"Colchoneta"},{id:"cable_low",label:"Polea baja"},{id:"cable_mid",label:"Polea media"},{id:"cable_high",label:"Polea alta"},{id:"bench",label:"Banco"},{id:"dumbbells",label:"Mancuernas"},{id:"barbell",label:"Barra"},{id:"kettlebell",label:"Kettlebell"},{id:"pullup_bar",label:"Barra dominadas"},{id:"ab_wheel",label:"Rueda abd."},{id:"box",label:"Cajón"},{id:"gloves",label:"Guantes"}],Y0=[{id:"three_quarter",label:"3/4"},{id:"front",label:"Frontal"},{id:"side",label:"Lateral"},{id:"low_side",label:"Suelo"},{id:"overhead",label:"Arriba"}],$0=[{label:"Estirados al frente",patch:{leftArmLift:80,rightArmLift:80,leftArmOut:8,rightArmOut:8,leftArmRot:20,rightArmRot:20,leftElbowFlex:10,rightElbowFlex:10}},{label:"Tirón de remo",patch:{leftArmLift:-18,rightArmLift:-18,leftArmOut:12,rightArmOut:12,leftArmRot:26,rightArmRot:26,leftElbowFlex:104,rightElbowFlex:104}},{label:"Arriba (Techo)",patch:{leftArmLift:170,rightArmLift:170,leftArmOut:18,rightArmOut:18,leftArmRot:0,rightArmRot:0,leftElbowFlex:10,rightElbowFlex:10}},{label:"Jalón al pecho",patch:{leftArmLift:58,rightArmLift:58,leftArmOut:62,rightArmOut:62,leftArmRot:-15,rightArmRot:-15,leftElbowFlex:118,rightElbowFlex:118}},{label:"Apoyo antebrazo izq.",patch:{leftArmLift:0,leftArmOut:80,leftArmRot:0,leftElbowFlex:90,rightArmLift:0,rightArmOut:90,rightArmRot:0,rightElbowFlex:8}},{label:"Manos en cadera",patch:{leftArmLift:8,rightArmLift:8,leftArmOut:42,rightArmOut:42,leftArmRot:48,rightArmRot:48,leftElbowFlex:105,rightElbowFlex:105}},{label:"Guardia boxeo",patch:{leftArmLift:72,rightArmLift:65,leftArmOut:12,rightArmOut:14,leftArmRot:25,rightArmRot:25,leftElbowFlex:110,rightElbowFlex:115}},{label:"Relajados",patch:{leftArmLift:8,rightArmLift:8,leftArmOut:8,rightArmOut:8,leftArmRot:0,rightArmRot:0,leftElbowFlex:12,rightElbowFlex:12}}],Z0=[{label:"Rectas / Neutras",patch:{leftHipFlex:0,rightHipFlex:0,leftHipOut:4,rightHipOut:4,leftKneeFlex:4,rightKneeFlex:4}},{label:"Sentadilla 90°",patch:{pelvisOffsetY:-.32,leftHipFlex:82,rightHipFlex:82,leftHipOut:12,rightHipOut:12,leftKneeFlex:95,rightKneeFlex:95}},{label:"Sentado remo",patch:{leftHipFlex:88,rightHipFlex:88,leftHipOut:6,rightHipOut:6,leftKneeFlex:18,rightKneeFlex:18}},{label:"Sentado banco 90°",patch:{leftHipFlex:88,rightHipFlex:88,leftHipOut:12,rightHipOut:12,leftKneeFlex:90,rightKneeFlex:90}},{label:"Abiertas (Sumo)",patch:{leftHipFlex:10,rightHipFlex:10,leftHipOut:32,rightHipOut:32,leftKneeFlex:12,rightKneeFlex:12}},{label:"Abducción der. (Estrella)",patch:{leftHipFlex:0,rightHipFlex:0,leftHipOut:2,rightHipOut:46,leftKneeFlex:4,rightKneeFlex:4}}],St=({label:i,value:e,min:t,max:n,step:r=1,unit:a="°",onChange:s})=>f.jsxs("div",{className:"flex items-center gap-2 text-[11px]",children:[f.jsx("span",{className:"w-32 text-slate-300 font-medium truncate",title:i,children:i}),f.jsx("input",{type:"range",min:t,max:n,step:r,value:e,onChange:o=>s(Number(o.target.value)),className:"flex-1 accent-emerald-500 cursor-pointer h-1.5"}),f.jsxs("span",{className:"w-12 text-right font-mono text-emerald-300 font-bold",children:[r<1?e.toFixed(2):Math.round(e),a]})]}),J0=35,Qc=({initialExerciseName:i,initialSaveAsName:e,editingSourceLabel:t,standalone:n=!1,t:r=Tn.es,onApplyGif:a})=>{const s=we.useRef(null),o=we.useRef(null),[d,l]=we.useState(i.trim()||""),[u,c]=we.useState((e??i).trim()||""),[h,p]=we.useState(()=>i.trim()?ji(i).spec:wd("standing")),[x,b]=we.useState([]),[m,g]=we.useState([]),[_,M]=we.useState(()=>i.trim()?ji(i).matchedNotes:["Elige una plantilla rápida, describe el ejercicio o ajusta las poses"]),[y,E]=we.useState("play"),[C,v]=we.useState(.5),[A,N]=we.useState("B"),[L,I]=we.useState(!1),[B,j]=we.useState(!1),[F,q]=we.useState(!1),[$,k]=we.useState("arms"),[G,P]=we.useState(!1),[z,V]=we.useState(null),[re,se]=we.useState(null),H=we.useRef({active:!1,lastX:0,lastY:0}),ae=we.useRef(h);ae.current=h;const le=we.useRef(y);le.current=y;const Re=we.useRef(C);Re.current=C;const de=we.useMemo(()=>{const R=new Map;for(const oe of Td){const T=R.get(oe.family)||[];T.push(oe),R.set(oe.family,T)}return Array.from(R.entries())},[]),Fe=we.useCallback(R=>{p(oe=>{const T=typeof R=="function"?R(oe):R;return b(S=>[...S.slice(-34),oe]),g([]),T})},[]),$e=we.useCallback(()=>{b(R=>{if(R.length===0)return R;const oe=R[R.length-1];return g(T=>[ae.current,...T.slice(0,J0-1)]),p(oe),R.slice(0,-1)})},[]),Be=we.useCallback(()=>{g(R=>{if(R.length===0)return R;const[oe,...T]=R;return b(S=>[...S.slice(-34),ae.current]),p(oe),T})},[]);we.useEffect(()=>{const R=i.trim();if(!R)return;l(R),c((e??R).trim());const oe=ji(R);p(oe.spec),b([]),g([]),M(oe.matchedNotes)},[i,e]),we.useEffect(()=>{const R=s.current;if(!R)return;let oe=0;const T=performance.now();try{const S=new yn(R,340);o.current=S;const W=ce=>{const te=ae.current,he=le.current;if(he==="A"||he==="B")S.applyStaticPose(te,he);else if(he==="scrub")S.applySpecAtProgress(te,Re.current*.5);else{const me=Math.max(900,(te.frameDelayMs||80)*18),ee=(ce-T)%me/me;S.applySpecAtProgress(te,ee)}oe=requestAnimationFrame(W)};return oe=requestAnimationFrame(W),()=>{cancelAnimationFrame(oe),S.dispose(),o.current=null}}catch(S){se(S instanceof Error?S.message:"No se pudo iniciar WebGL 3D en este navegador.")}},[]);const Je=R=>{R.stopPropagation(),R.currentTarget.setPointerCapture(R.pointerId),H.current={active:!0,lastX:R.clientX,lastY:R.clientY}},rt=R=>{if(!H.current.active)return;R.stopPropagation();const oe=R.clientX-H.current.lastX,T=R.clientY-H.current.lastY;H.current.lastX=R.clientX,H.current.lastY=R.clientY,p(S=>{const W=yn.getPresetOrbit(S.camera,S.posture),ce=(S.orbitYaw??W.yaw)-oe*.012,te=Math.max(-.02,Math.min(1.35,(S.orbitPitch??W.pitch)+T*.01));return{...S,orbitYaw:ce,orbitPitch:te,orbitDistance:S.orbitDistance??W.distance}})},J=R=>{if(H.current.active){H.current.active=!1;try{R.currentTarget.releasePointerCapture(R.pointerId)}catch{}}},_e=R=>{R.preventDefault(),R.stopPropagation();const oe=R.deltaY>0?.18:-.18;p(T=>{const S=yn.getPresetOrbit(T.camera,T.posture),W=Math.max(1.7,Math.min(5,(T.orbitDistance??S.distance)+oe));return{...T,orbitYaw:T.orbitYaw??S.yaw,orbitPitch:T.orbitPitch??S.pitch,orbitDistance:W}})},Ce=()=>{Fe(R=>{const{orbitYaw:oe,orbitPitch:T,orbitDistance:S,...W}=R;return W})},Le=R=>{const oe=(R??d).trim();if(!oe)return;R!==void 0?(l(R),c(R)):u.trim()||c(oe);const T=ji(oe);Fe(T.spec),M(T.matchedNotes),E("play"),V(null)},fe=A==="A"?h.poseA:h.poseB,Pe=R=>{Fe(oe=>{const S={...A==="A"?oe.poseA:oe.poseB,...R};return A==="A"?{...oe,poseA:S}:{...oe,poseB:S}})},qe=R=>{const oe=Ue(R);Fe(T=>({...T,posture:R,prop:Vs(R),camera:js(R),orbitYaw:void 0,orbitPitch:void 0,orbitDistance:void 0,poseA:L?{...T.poseA,pelvisOffsetY:0,pelvisOffsetZ:0,pelvisPitch:0,pelvisRoll:0}:{...oe},poseB:L?{...T.poseB,pelvisOffsetY:0,pelvisOffsetZ:0,pelvisPitch:0,pelvisRoll:0}:{...oe}}))},mt=()=>{Fe(R=>({...R,poseB:{...R.poseA}})),N("B"),E("B")},ct=()=>{Fe(R=>({...R,poseA:{...R.poseB},poseB:{...R.poseA}}))};function pt(R){return R&&R.replace(/\bderecha\b/g,"__TEMP_LEFT_LOWER__").replace(/\bDerecha\b/g,"__TEMP_LEFT_CAP__").replace(/\bDERECHA\b/g,"__TEMP_LEFT_UPPER__").replace(/\bizquierda\b/g,"derecha").replace(/\bIzquierda\b/g,"Derecha").replace(/\bIZQUIERDA\b/g,"DERECHA").replace(/__TEMP_LEFT_LOWER__/g,"izquierda").replace(/__TEMP_LEFT_CAP__/g,"Izquierda").replace(/__TEMP_LEFT_UPPER__/g,"IZQUIERDA").replace(/\bderecho\b/g,"__TEMP_MALE_LOWER__").replace(/\bDerecho\b/g,"__TEMP_MALE_CAP__").replace(/\bDERECHO\b/g,"__TEMP_MALE_UPPER__").replace(/\bizquierdo\b/g,"derecho").replace(/\bIzquierdo\b/g,"Derecho").replace(/\bIZQUIERDO\b/g,"DERECHO").replace(/__TEMP_MALE_LOWER__/g,"izquierdo").replace(/__TEMP_MALE_CAP__/g,"Izquierdo").replace(/__TEMP_MALE_UPPER__/g,"IZQUIERDO").replace(/\bder\b/g,"__TEMP_SHORT_LOWER__").replace(/\bDer\b/g,"__TEMP_SHORT_CAP__").replace(/\bDER\b/g,"__TEMP_SHORT_UPPER__").replace(/\bizq\b/g,"der").replace(/\bIzq\b/g,"Der").replace(/\bIZQ\b/g,"DER").replace(/__TEMP_SHORT_LOWER__/g,"izq").replace(/__TEMP_SHORT_CAP__/g,"Izq").replace(/__TEMP_SHORT_UPPER__/g,"IZQ")}const O=()=>{Fe(R=>A==="A"?{...R,poseA:Fi(R.poseA)}:{...R,poseB:Fi(R.poseB)})},Ct=()=>{Fe(R=>({...R,orbitYaw:typeof R.orbitYaw=="number"?-R.orbitYaw:R.orbitYaw,poseA:Fi(R.poseA),poseB:Fi(R.poseB)})),c(R=>pt(R)),l(R=>pt(R))},dt=()=>u.trim()||d.trim()||i.trim()||"Ejercicio 3D",gt=async()=>{const R=o.current;if(!R)return;const oe=dt();P(!0),V("Renderizando 18 cuadros 3D...");try{const T=await R.exportGifDataUri(h);Ja({label:oe,category:"Mi Catálogo",mediaData:T.mediaData,sourceQuery:d.trim()||oe}),V(`✅ GIF guardado como "${oe}" (${T.sizeKb} KB)`),a(T.mediaData,oe,d.trim()||oe)}catch(T){V(T instanceof Error?`⚠️ ${T.message}`:"⚠️ Error al generar GIF")}finally{P(!1)}},Me=async()=>{const R=o.current;if(!R)return;const oe=dt();P(!0),V(r.creatingGifBtn||"⏳ Generando GIF...");try{const T=await R.exportGifDataUri(h);Ja({label:oe,category:"Mi Catálogo",mediaData:T.mediaData,sourceQuery:d.trim()||oe});const S=await zl(T.blob,oe);V(S?`${r.gifSavedNotice||"💾 GIF guardado"}: "${S}" (${T.sizeKb} KB)`:"Guardado cancelado.")}catch(T){V(T instanceof Error?`⚠️ ${T.message}`:"⚠️ Error al exportar GIF")}finally{P(!1)}},At=h.orbitYaw!==void 0||h.orbitPitch!==void 0||h.orbitDistance!==void 0;return f.jsxs("div",{className:"space-y-3.5",onMouseDown:R=>R.stopPropagation(),onClick:R=>R.stopPropagation(),children:[t&&f.jsxs("div",{className:"bg-amber-500/15 border border-amber-500/40 rounded-xl px-3.5 py-2 flex items-center justify-between gap-2 text-xs text-amber-200",children:[f.jsxs("span",{children:["✏️ ",f.jsx("strong",{children:"Editando GIF del catálogo:"})," ",t]}),f.jsx("span",{className:"text-[11px] text-amber-300/90",children:"Modifica la pose y guárdalo con otro nombre"})]}),f.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-xl p-3 space-y-2.5",children:[f.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-2.5",children:[f.jsxs("div",{children:[f.jsx("label",{className:"block text-[11px] font-extrabold uppercase tracking-wider text-amber-400 mb-1",children:"⚡ Plantillas listas por familia"}),f.jsxs("select",{value:"",onChange:R=>{R.target.value&&Le(R.target.value)},className:"w-full bg-slate-900 border border-amber-500/40 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 font-semibold focus:outline-none focus:border-amber-400 cursor-pointer",children:[f.jsx("option",{value:"",children:"Elegir plantilla base (Planchas, Poleas, Banco)..."}),de.map(([R,oe])=>f.jsx("optgroup",{label:R,children:oe.map(T=>f.jsx("option",{value:T.query,children:T.label},T.id))},R))]})]}),f.jsxs("div",{children:[f.jsx("label",{className:"block text-[11px] font-extrabold uppercase tracking-wider text-emerald-400 mb-1",children:r.describeExerciseLabel||"✨ Describe cualquier ejercicio"}),f.jsxs("div",{className:"flex gap-1.5",children:[f.jsx("input",{type:"text",value:d,onChange:R=>l(R.target.value),onMouseDown:R=>R.stopPropagation(),onClick:R=>R.stopPropagation(),onKeyDown:R=>{R.key==="Enter"&&(R.preventDefault(),Le())},placeholder:r.describePlaceholder||"Ej. Plancha lateral, remo bajo con polea...",className:"flex-1 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"}),f.jsx("button",{type:"button",onClick:()=>Le(),className:"px-2.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition shrink-0 cursor-pointer",children:r.generatePoseBtn||"Generar"})]})]}),f.jsxs("div",{children:[f.jsx("label",{className:"block text-[11px] font-extrabold uppercase tracking-wider text-cyan-400 mb-1",children:"🏷️ Guardar GIF con el nombre:"}),f.jsx("input",{type:"text",value:u,onChange:R=>c(R.target.value),onMouseDown:R=>R.stopPropagation(),onClick:R=>R.stopPropagation(),placeholder:"Ej. Remo Bajo Gironda (Personalizado)",className:"w-full bg-slate-900 border border-cyan-500/40 rounded-lg px-2.5 py-1.5 text-xs text-cyan-100 font-semibold placeholder-slate-500 focus:outline-none focus:border-cyan-400"})]})]}),f.jsx("div",{className:"flex flex-wrap gap-1.5",children:Ed.map(R=>f.jsx("button",{type:"button",onClick:()=>Le(R),className:"px-2 py-0.5 rounded-md bg-slate-800 hover:bg-slate-700 text-[10px] font-semibold text-slate-300 transition cursor-pointer",children:R},R))}),_.length>0&&f.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400",children:[f.jsxs("span",{children:["🎯 ",_.join(" · ")]}),f.jsxs("div",{className:"flex items-center gap-1.5",children:[f.jsx("button",{type:"button",disabled:x.length===0,onClick:$e,title:"Deshacer último cambio",className:"px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-35 text-[10px] font-bold text-slate-200 cursor-pointer",children:"↶ Deshacer"}),f.jsx("button",{type:"button",disabled:m.length===0,onClick:Be,title:"Rehacer cambio",className:"px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-35 text-[10px] font-bold text-slate-200 cursor-pointer",children:"↷ Rehacer"})]})]})]}),f.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-[268px_1fr] gap-3.5 items-start",children:[f.jsxs("div",{className:"flex flex-col items-center gap-2",children:[f.jsxs("div",{className:"w-[260px] h-[260px] rounded-2xl overflow-hidden border border-slate-700 bg-[#101827] relative shadow-inner group",children:[f.jsx("canvas",{ref:s,width:340,height:340,onPointerDown:Je,onPointerMove:rt,onPointerUp:J,onPointerCancel:J,onWheel:_e,title:"Arrastra para girar la cámara 3D · Usa la rueda para acercar/alejar",className:"w-full h-full block cursor-grab active:cursor-grabbing touch-none"}),f.jsx("span",{className:"pointer-events-none absolute top-2 left-2 px-2 py-0.5 rounded-md bg-slate-950/75 text-[9px] font-bold text-slate-300 border border-slate-800",children:"🖱️ Arrastra para rotar · Rueda = Zoom"}),At&&f.jsx("button",{type:"button",onClick:Ce,className:"absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-slate-900/90 hover:bg-slate-800 text-[10px] font-bold text-cyan-300 border border-cyan-500/40 cursor-pointer",children:"🎯 Centrar cámara"}),re&&f.jsx("div",{className:"absolute inset-0 bg-slate-950/90 p-3 flex items-center justify-center text-center text-xs text-rose-400",children:re})]}),f.jsx("div",{className:"grid grid-cols-3 gap-1 w-[260px]",children:[["play",r.animPreview||"▶ Animación"],["A",r.poseABtn||"Pose A (0%)"],["B",r.poseBBtn||"Pose B (100%)"]].map(([R,oe])=>f.jsx("button",{type:"button",onClick:()=>{E(R),(R==="A"||R==="B")&&N(R)},className:`py-1 rounded-lg text-[10px] font-bold border transition cursor-pointer ${y===R?"bg-emerald-500/20 border-emerald-400 text-emerald-300":"bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200"}`,children:oe},R))}),f.jsxs("div",{className:"w-[260px] flex items-center gap-2 px-1",children:[f.jsx("span",{className:"text-[10px] font-bold text-slate-400",children:"Cuadro:"}),f.jsx("input",{type:"range",min:0,max:1,step:.02,value:y==="A"?0:y==="B"?1:C,onChange:R=>{v(Number(R.target.value)),E("scrub")},className:"flex-1 accent-cyan-400 cursor-pointer h-1.5"}),f.jsxs("span",{className:"text-[10px] font-mono text-cyan-300 w-8 text-right",children:[Math.round((y==="A"?0:y==="B"?1:C)*100),"%"]})]})]}),f.jsxs("div",{className:"space-y-2.5",children:[f.jsxs("div",{children:[f.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 mb-1",children:[f.jsx("span",{className:"text-[10px] font-bold uppercase text-slate-400",children:r.basePostureLabel||"Postura base (10 anatómicas)"}),f.jsxs("label",{className:"flex items-center gap-1.5 text-[10px] text-slate-300 cursor-pointer",children:[f.jsx("input",{type:"checkbox",checked:L,onChange:R=>I(R.target.checked),className:"accent-emerald-500"}),f.jsx("span",{children:"Conservar ángulos al cambiar postura"})]})]}),f.jsx("div",{className:"flex flex-wrap gap-1",children:X0.map(R=>f.jsx("button",{type:"button",onClick:()=>qe(R.id),className:`px-2 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${h.posture===R.id?"bg-emerald-500/20 border-emerald-400 text-emerald-300":"bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600"}`,children:R.label},R.id))})]}),f.jsxs("div",{children:[f.jsx("span",{className:"block text-[10px] font-bold uppercase text-slate-400 mb-1",children:r.propLabel||"Equipo / Poleas dinámicas / Banco"}),f.jsx("div",{className:"flex flex-wrap gap-1",children:K0.map(R=>f.jsx("button",{type:"button",onClick:()=>Fe(oe=>({...oe,prop:R.id})),className:`px-2 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${h.prop===R.id?"bg-cyan-500/20 border-cyan-400 text-cyan-300":"bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600"}`,children:R.label},R.id))})]}),f.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[f.jsxs("div",{children:[f.jsx("span",{className:"block text-[10px] font-bold uppercase text-slate-400 mb-1",children:r.cameraLabel||"Ángulo rápido de cámara"}),f.jsx("div",{className:"flex flex-wrap gap-1",children:Y0.map(R=>f.jsx("button",{type:"button",onClick:()=>Fe(oe=>({...oe,camera:R.id,orbitYaw:void 0,orbitPitch:void 0,orbitDistance:void 0})),className:`px-2 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${h.camera===R.id&&!At?"bg-indigo-500/20 border-indigo-400 text-indigo-300":"bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600"}`,children:R.label},R.id))})]}),f.jsxs("label",{className:"flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-semibold text-emerald-300 cursor-pointer",children:[f.jsx("input",{type:"checkbox",checked:h.autoGround!==!1,onChange:R=>Fe(oe=>({...oe,autoGround:R.target.checked})),className:"accent-emerald-500"}),f.jsx("span",{children:"🧲 Auto-apoyo en suelo"})]})]}),f.jsx(St,{label:r.speedLabel||"Velocidad ciclo",value:h.frameDelayMs,min:55,max:130,step:5,unit:"ms",onChange:R=>p(oe=>({...oe,frameDelayMs:R}))})]})]}),f.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-3 space-y-2.5",children:[f.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[f.jsx("div",{className:"flex items-center gap-1",children:["A","B"].map(R=>f.jsxs("button",{type:"button",onClick:()=>{N(R),E(R)},className:`px-2.5 py-1 rounded-lg text-xs font-extrabold border transition cursor-pointer ${A===R?"bg-emerald-500 text-slate-950 border-emerald-400":"bg-slate-900 text-slate-300 border-slate-700"}`,children:[r.editingPoseLabel||"Editando Pose"," ",R," ",R==="A"?r.startWord||"(Inicio)":r.endWord||"(Fin)"]},R))}),f.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[f.jsxs("button",{type:"button",onClick:O,title:`Invertir izquierda y derecha en Pose ${A}`,className:"px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-cyan-300 cursor-pointer",children:["⇄ Espejar Pose ",A]}),f.jsx("button",{type:"button",onClick:Ct,title:"Cambiar todo el ejercicio de lado izquierdo a derecho",className:"px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-amber-300 cursor-pointer",children:"⇄ Cambiar Lado (A+B)"}),f.jsx("button",{type:"button",onClick:mt,className:"px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-slate-300 cursor-pointer",children:r.copyAToB||"Copiar A → B"}),f.jsx("button",{type:"button",onClick:ct,className:"px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-slate-300 cursor-pointer",children:"A ↔ B"})]})]}),f.jsx("div",{className:"grid grid-cols-3 gap-1",children:[["torso",r.torsoHeightTab||"Cadera y Torso"],["arms",r.armsTab||"Brazos y Agarre"],["legs",r.legsTab||"Piernas"]].map(([R,oe])=>f.jsx("button",{type:"button",onClick:()=>k(R),className:`py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${$===R?"bg-slate-800 text-emerald-300 border border-emerald-500/40":"bg-slate-900/60 text-slate-400 hover:text-slate-200"}`,children:oe},R))}),$==="torso"&&f.jsxs("div",{className:"space-y-1.5",children:[f.jsx(St,{label:"Altura cadera (Y)",value:fe.pelvisOffsetY,min:-.55,max:.4,step:.02,unit:"m",onChange:R=>Pe({pelvisOffsetY:R})}),f.jsx(St,{label:"Desplazar (Z)",value:fe.pelvisOffsetZ??0,min:-.45,max:.45,step:.02,unit:"m",onChange:R=>Pe({pelvisOffsetZ:R})}),f.jsx(St,{label:"Inclinar pelvis",value:fe.pelvisPitch??0,min:-60,max:60,onChange:R=>Pe({pelvisPitch:R})}),f.jsx(St,{label:"Giro lateral pelvis",value:fe.pelvisRoll??0,min:-90,max:90,onChange:R=>Pe({pelvisRoll:R})}),f.jsx(St,{label:"Inclinar torso",value:fe.torsoPitch,min:-75,max:75,onChange:R=>Pe({torsoPitch:R})}),f.jsx(St,{label:"Giro torso",value:fe.torsoTwist,min:-70,max:70,onChange:R=>Pe({torsoTwist:R})}),f.jsx(St,{label:"Ladeo lateral torso",value:fe.torsoRoll,min:-50,max:50,onChange:R=>Pe({torsoRoll:R})}),f.jsx(St,{label:"Cabeza",value:fe.headPitch,min:-40,max:40,onChange:R=>Pe({headPitch:R})})]}),$==="arms"&&f.jsxs("div",{className:"space-y-2",children:[f.jsxs("div",{className:"flex flex-wrap items-center gap-1 pb-1 border-b border-slate-800/80",children:[f.jsx("span",{className:"text-[10px] font-bold text-slate-400 mr-1",children:"Poses rápidas:"}),$0.map(R=>f.jsx("button",{type:"button",onClick:()=>Pe(R.patch),className:"px-2 py-0.5 rounded-md bg-slate-900 hover:bg-emerald-500/20 border border-slate-700 hover:border-emerald-500/40 text-[10px] font-semibold text-slate-200 transition cursor-pointer",children:R.label},R.label))]}),f.jsxs("label",{className:"flex items-center gap-2 text-[11px] text-slate-300 cursor-pointer",children:[f.jsx("input",{type:"checkbox",checked:B,onChange:R=>j(R.target.checked),className:"accent-emerald-500"}),f.jsx("span",{children:r.symmetricArmsLabel||"Mover ambos brazos iguales (simétrico)"})]}),f.jsxs("div",{className:"space-y-1.5",children:[f.jsx(St,{label:B?"Brazos adelante":"Brazo Izq. adelante",value:fe.leftArmLift,min:-55,max:180,onChange:R=>Pe(B?{leftArmLift:R,rightArmLift:R}:{leftArmLift:R})}),!B&&f.jsx(St,{label:"Brazo Der. adelante",value:fe.rightArmLift,min:-55,max:180,onChange:R=>Pe({rightArmLift:R})}),f.jsx(St,{label:B?"Abrir brazos":"Abrir brazo Izq.",value:fe.leftArmOut,min:-30,max:165,onChange:R=>Pe(B?{leftArmOut:R,rightArmOut:R}:{leftArmOut:R})}),!B&&f.jsx(St,{label:"Abrir brazo Der.",value:fe.rightArmOut,min:-30,max:165,onChange:R=>Pe({rightArmOut:R})}),f.jsx(St,{label:B?"Rotación hombros":"Rotación hombro Izq.",value:fe.leftArmRot??0,min:-90,max:90,onChange:R=>Pe(B?{leftArmRot:R,rightArmRot:R}:{leftArmRot:R})}),!B&&f.jsx(St,{label:"Rotación hombro Der.",value:fe.rightArmRot??0,min:-90,max:90,onChange:R=>Pe({rightArmRot:R})}),f.jsx(St,{label:B?"Flexión codos":"Codo Izq.",value:fe.leftElbowFlex,min:0,max:145,onChange:R=>Pe(B?{leftElbowFlex:R,rightElbowFlex:R}:{leftElbowFlex:R})}),!B&&f.jsx(St,{label:"Codo Der.",value:fe.rightElbowFlex,min:0,max:145,onChange:R=>Pe({rightElbowFlex:R})})]})]}),$==="legs"&&f.jsxs("div",{className:"space-y-2",children:[f.jsxs("div",{className:"flex flex-wrap items-center gap-1 pb-1 border-b border-slate-800/80",children:[f.jsx("span",{className:"text-[10px] font-bold text-slate-400 mr-1",children:"Poses rápidas:"}),Z0.map(R=>f.jsx("button",{type:"button",onClick:()=>Pe(R.patch),className:"px-2 py-0.5 rounded-md bg-slate-900 hover:bg-emerald-500/20 border border-slate-700 hover:border-emerald-500/40 text-[10px] font-semibold text-slate-200 transition cursor-pointer",children:R.label},R.label))]}),f.jsxs("label",{className:"flex items-center gap-2 text-[11px] text-slate-300 cursor-pointer",children:[f.jsx("input",{type:"checkbox",checked:F,onChange:R=>q(R.target.checked),className:"accent-emerald-500"}),f.jsx("span",{children:r.symmetricLegsLabel||"Mover ambas piernas iguales (simétrico)"})]}),f.jsxs("div",{className:"space-y-1.5",children:[f.jsx(St,{label:F?"Subir piernas":"Pierna Izq.",value:fe.leftHipFlex,min:-55,max:135,onChange:R=>Pe(F?{leftHipFlex:R,rightHipFlex:R}:{leftHipFlex:R})}),!F&&f.jsx(St,{label:"Pierna Der.",value:fe.rightHipFlex,min:-55,max:135,onChange:R=>Pe({rightHipFlex:R})}),f.jsx(St,{label:F?"Abrir piernas":"Abrir Izq.",value:fe.leftHipOut,min:-30,max:70,onChange:R=>Pe(F?{leftHipOut:R,rightHipOut:R}:{leftHipOut:R})}),!F&&f.jsx(St,{label:"Abrir Der.",value:fe.rightHipOut,min:-30,max:70,onChange:R=>Pe({rightHipOut:R})}),f.jsx(St,{label:F?"Flexión rodillas":"Rodilla Izq.",value:fe.leftKneeFlex,min:0,max:145,onChange:R=>Pe(F?{leftKneeFlex:R,rightKneeFlex:R}:{leftKneeFlex:R})}),!F&&f.jsx(St,{label:"Rodilla Der.",value:fe.rightKneeFlex,min:0,max:145,onChange:R=>Pe({rightKneeFlex:R})})]})]})]}),f.jsxs("div",{className:"flex flex-wrap items-center gap-2 pt-1",children:[f.jsx("button",{type:"button",disabled:G||!!re,onClick:gt,className:"flex-1 py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-slate-950 font-black text-xs sm:text-sm transition cursor-pointer",children:G?r.creatingGifBtn||"⏳ Generando GIF...":n?`${r.saveToGalleryBtn||"⭐ Guardar en mi galería"} ("${dt()}")`:`🎨 Guardar como "${dt()}" y aplicar`}),f.jsx("button",{type:"button",disabled:G||!!re,onClick:Me,className:"py-2.5 px-3.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 disabled:opacity-60 text-cyan-200 font-bold text-xs border border-cyan-500/40 transition cursor-pointer",title:r.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:r.saveGifBtn||"💾 Guardar GIF"})]}),z&&f.jsx("p",{className:"text-xs text-emerald-300 font-semibold",children:z})]})};function li(i){const e=i.trim();return e?/^(Ejercicio|Exercise|Exercício|Exercice|Übung|Esercizio)\s+\d+$/i.test(e):!0}const Q0=({exercise:i,index:e,total:t,t:n=Tn.es,onChange:r,onDuplicate:a,onDelete:s,onMoveUp:o,onMoveDown:d})=>{const l=ca(i),[u,c]=we.useState(!1),[h,p]=we.useState("catalog"),[x,b]=we.useState(""),[m,g]=we.useState("all"),[_,M]=we.useState(!1),[y,E]=we.useState(null),[C,v]=we.useState(null),[A,N]=we.useState(()=>Mn()),[L,I]=we.useState(""),[B,j]=we.useState(""),[F,q]=we.useState(null),$=we.useRef(null),k=we.useRef(!1),G=Ws(i),P=ra(i.mediaRef||i.mediaId),z=Md(i.mediaData);we.useEffect(()=>{u&&N(Mn())},[u]);const V=J=>{v(J),setTimeout(()=>v(null),3500)},re=we.useMemo(()=>{const J=x.trim().toLowerCase();return _n.filter(_e=>m!=="all"&&_e.discipline!==m?!1:J?_e.label.toLowerCase().includes(J)||_e.category.toLowerCase().includes(J)||_e.key.toLowerCase().includes(J)||qr(_e.discipline,n).toLowerCase().includes(J)||Xr(_e.muscleGroup,n).toLowerCase().includes(J)||Kr(_e.equipment,n).toLowerCase().includes(J):!0)},[x,m,n]),se=we.useMemo(()=>{const J=x.trim().toLowerCase();return J?A.filter(_e=>_e.label.toLowerCase().includes(J)||_e.category.toLowerCase().includes(J)):A},[A,x]),H=(J,_e)=>{r({...i,[J]:typeof _e=="string"?_e:Math.max(0,Number(_e)||0)})},ae=J=>{const{mediaData:_e,mediaId:Ce,...Le}=i,fe=li(i.name)?J.label:i.name;r({...Le,name:fe,mediaRef:J.mediaRef}),E(null),c(!1)},le=J=>{const{mediaRef:_e,mediaId:Ce,...Le}=i;r({...Le,name:J.label,mediaData:J.mediaData}),E(null),c(!1)},Re=J=>{I(J.label),j(`${J.label} (Personalizado)`),q(J.label),p("creator3d"),c(!0)},de=J=>{I(J.sourceQuery||J.label),j(`${J.label} (Variante)`),q(J.label),p("creator3d"),c(!0)},Fe=()=>{if(P)I(P.label),j(i.name.trim()&&i.name.trim().toLowerCase()!==P.label.toLowerCase()?i.name.trim():`${P.label} (Personalizado)`),q(P.label);else{const J=i.name.trim()&&!li(i.name)?i.name.trim():"Sentadillas";I(J),j(G?`${J} (Modificado)`:J),q(G?J:null)}p("creator3d"),c(!0)},$e=async(J,_e)=>{const Ce=J||G;if(!Ce)return;const Le=_e||(li(i.name)?P==null?void 0:P.label:i.name.trim())||"ejercicio";try{const fe=await Gl(Ce,Le);fe&&V(`${n.gifSavedNotice||"💾 GIF guardado"}: ${fe}`)}catch{V("⚠️ No se pudo guardar el archivo GIF.")}},Be=()=>{const{mediaData:J,mediaRef:_e,mediaId:Ce,...Le}=i;r(Le),E(null),c(!1)},Je=(J,_e,Ce)=>{const{mediaRef:Le,mediaId:fe,...Pe}=i,qe=_e&&_e.trim()?_e.trim():i.name;r({...Pe,name:qe,mediaData:J}),N(Mn()),E(null),c(!1),V(`✅ GIF "${qe}" aplicado al ejercicio`)},rt=async J=>{var Ce;const _e=(Ce=J.target.files)==null?void 0:Ce[0];if(J.target.value="",!!_e){M(!0),E(null);try{const Le=await q0(_e),fe=_e.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," "),Pe=li(i.name)&&fe?fe:i.name;Ja({label:Pe||fe||"GIF Subido",category:"Subido de PC",mediaData:Le.mediaData,sourceQuery:Pe||fe}),N(Mn());const{mediaRef:qe,mediaId:mt,...ct}=i;r({...ct,name:Pe,mediaData:Le.mediaData}),c(!1)}catch(Le){E(Le instanceof Error?Le.message:"No se pudo procesar la imagen o GIF seleccionado.")}finally{M(!1)}}};return f.jsxs("div",{className:"bg-slate-800/90 border border-slate-700/80 rounded-2xl p-4 shadow-sm hover:border-slate-600 transition",children:[C&&f.jsx("div",{className:"mb-3 px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center justify-between",children:f.jsx("span",{children:C})}),f.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-start justify-between gap-3.5 mb-3.5",children:[f.jsxs("div",{className:"flex items-start gap-3.5 flex-1 min-w-0",children:[f.jsxs("div",{className:"relative shrink-0",children:[f.jsx("button",{type:"button",onClick:()=>{E(null),q(null),p("catalog"),c(!0)},title:G?n.changeGifTitle||"Cambiar o editar GIF del ejercicio":n.addGifTitle||"Elegir o crear GIF animado 3D",className:`w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-2 overflow-hidden flex flex-col items-center justify-center transition cursor-pointer shadow-md ${G?"border-emerald-500/70 bg-slate-950 hover:border-emerald-400":"border-dashed border-slate-600 bg-slate-900/80 hover:border-emerald-500/60 text-slate-400 hover:text-emerald-400"}`,children:G?f.jsxs(f.Fragment,{children:[f.jsx("img",{src:G,alt:i.name||n.exerciseDefaultName||"Ejercicio",className:"w-full h-full object-contain bg-[#101827]"}),P?f.jsx("span",{className:"absolute bottom-0 left-0 right-0 bg-slate-950/85 text-[9px] font-extrabold text-emerald-400 text-center leading-tight py-0.5 truncate px-1",children:P.label}):z!==null?f.jsxs("span",{className:"absolute bottom-0 left-0 right-0 bg-slate-950/85 text-[9px] font-mono font-bold text-cyan-300 text-center leading-tight py-0.5",children:["GIF 3D · ",z,"KB"]}):null]}):f.jsxs("div",{className:"flex flex-col items-center justify-center p-2 text-center",children:[f.jsx("span",{className:"text-xl mb-1",children:"🎬"}),f.jsx("span",{className:"text-[11px] font-extrabold tracking-tight leading-tight",children:"Elegir / Crear GIF"})]})}),G&&f.jsx("button",{type:"button",onClick:Be,title:n.removeGifTitle||"Quitar GIF / imagen",className:"absolute -top-2 -right-2 w-6 h-6 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs font-black flex items-center justify-center shadow-lg cursor-pointer",children:"×"})]}),f.jsxs("div",{className:"flex-1 min-w-0 space-y-2",children:[f.jsxs("div",{className:"flex items-center gap-2",children:[f.jsx("span",{className:"flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-xs shrink-0",children:e+1}),f.jsx("input",{type:"text",value:i.name,onChange:J=>H("name",J.target.value),placeholder:n.exerciseNamePlaceholder||"Nombre del ejercicio",className:"flex-1 bg-slate-900/70 border border-slate-700 rounded-xl px-3 py-2 text-sm sm:text-base font-bold text-slate-100 focus:outline-none focus:border-emerald-500"})]}),f.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[f.jsxs("button",{type:"button",onClick:()=>{E(null),q(null),p("catalog"),c(!0)},className:"px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] font-bold transition cursor-pointer",children:["📚 ",G?"Cambiar GIF":"Catálogo GIFs"]}),f.jsxs("button",{type:"button",onClick:Fe,className:"px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/40 text-[11px] font-bold transition cursor-pointer",title:"Modificar este GIF en el editor 3D y guardarlo con otro nombre",children:["✏️ ",G?"Editar GIF 3D / Renombrar":"Crear GIF 3D"]}),G&&f.jsx("button",{type:"button",onClick:()=>void $e(),className:"px-2.5 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/40 text-[11px] font-bold transition cursor-pointer",title:n.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:n.saveGifBtn||"💾 Guardar GIF"})]})]})]}),f.jsxs("div",{className:"flex items-center space-x-1 self-end sm:self-start shrink-0",children:[f.jsx("button",{type:"button",onClick:o,disabled:e===0,className:"p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-700/60 disabled:opacity-30 disabled:cursor-not-allowed",title:n.moveUpTitle||"Mover arriba",children:f.jsx(od,{size:16})}),f.jsx("button",{type:"button",onClick:d,disabled:e===t-1,className:"p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-700/60 disabled:opacity-30 disabled:cursor-not-allowed",title:n.moveDownTitle||"Mover abajo",children:f.jsx(ld,{size:16})}),f.jsx("button",{type:"button",onClick:a,className:"p-1.5 rounded-lg text-slate-400 hover:text-indigo-400 hover:bg-slate-700/60",title:n.duplicateTitle||"Duplicar",children:f.jsx(cd,{size:16})}),f.jsx("button",{type:"button",onClick:s,className:"p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-700/60",title:n.deleteTitle||"Eliminar",children:f.jsx(dd,{size:16})})]})]}),f.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2.5",children:[f.jsxs("div",{children:[f.jsx("label",{className:"block text-[11px] font-bold text-cyan-400 mb-1",children:n.rounds}),f.jsx("input",{type:"number",min:1,value:i.roundCount,onChange:J=>H("roundCount",parseInt(J.target.value)||1),className:"w-full bg-slate-900/80 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm text-cyan-300 font-mono font-bold focus:outline-none focus:border-cyan-400"})]}),f.jsxs("div",{children:[f.jsx("label",{className:"block text-[11px] font-bold text-emerald-400 mb-1",children:n.work}),f.jsx("input",{type:"number",min:1,value:i.workDurationSeconds,onChange:J=>H("workDurationSeconds",parseInt(J.target.value)||0),className:"w-full bg-[#0F4D2A]/40 border border-emerald-500/40 rounded-lg px-2.5 py-1.5 text-sm text-emerald-300 font-mono font-bold focus:outline-none focus:border-emerald-400"})]}),f.jsxs("div",{children:[f.jsx("label",{className:"block text-[11px] font-bold text-rose-400 mb-1",children:n.restBetween}),f.jsx("input",{type:"number",min:0,value:i.restBetweenRoundsSeconds,onChange:J=>H("restBetweenRoundsSeconds",parseInt(J.target.value)||0),className:"w-full bg-[#7A0D1E]/40 border border-rose-500/40 rounded-lg px-2.5 py-1.5 text-sm text-rose-300 font-mono font-bold focus:outline-none focus:border-rose-400"})]}),f.jsxs("div",{children:[f.jsx("label",{className:"block text-[11px] font-bold text-amber-400 mb-1",children:n.restAfter}),f.jsx("input",{type:"number",min:0,value:i.restAfterExerciseSeconds,onChange:J=>H("restAfterExerciseSeconds",parseInt(J.target.value)||0),className:"w-full bg-[#5E3A00]/40 border border-amber-500/40 rounded-lg px-2.5 py-1.5 text-sm text-amber-300 font-mono font-bold focus:outline-none focus:border-amber-400"})]})]}),f.jsxs("div",{className:"mt-2.5 pt-2 border-t border-slate-700/50 flex justify-between items-center text-xs text-slate-400",children:[f.jsx("span",{children:n.estimatedDuration||"Duración estimada del ejercicio:"}),f.jsx("span",{className:"font-semibold text-slate-300 font-mono",children:yt(l.totalSeconds)})]}),u&&f.jsx("div",{className:"fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4",onMouseDown:J=>{k.current=J.target===J.currentTarget},onClick:J=>{const _e=k.current&&J.target===J.currentTarget;k.current=!1,_e&&!_&&h!=="creator3d"&&c(!1)},children:f.jsxs("div",{className:`bg-slate-900 border border-slate-700 rounded-2xl w-full ${h==="creator3d"?"max-w-4xl":"max-w-2xl"} max-h-[92vh] flex flex-col shadow-2xl overflow-hidden transition-all`,onMouseDown:J=>J.stopPropagation(),onClick:J=>J.stopPropagation(),children:[f.jsxs("div",{className:"flex items-center justify-between px-5 py-3.5 border-b border-slate-800",children:[f.jsxs("div",{children:[f.jsx("h3",{className:"text-base font-black text-white",children:n.mediaModalTitle||"Animación GIF del ejercicio"}),f.jsx("p",{className:"text-xs text-slate-400",children:"Elige del catálogo, edita cualquier GIF para guardarlo con otro nombre o guárdalo en tu PC"})]}),f.jsx("button",{type:"button",onClick:()=>!_&&c(!1),className:"w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold flex items-center justify-center cursor-pointer",children:"×"})]}),f.jsxs("div",{className:"grid grid-cols-2 gap-1.5 px-4 pt-3 pb-2 bg-slate-950/60 border-b border-slate-800/80",children:[f.jsxs("button",{type:"button",onClick:()=>p("catalog"),className:`py-2 px-3 rounded-xl text-xs font-extrabold border transition cursor-pointer ${h==="catalog"?"bg-emerald-500/15 border-emerald-400 text-emerald-300":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:["📚 ",n.tabCatalog||"Catálogo"," (",_n.length+A.length,") /"," ",n.tabUploadShort||"Cargar de PC"]}),f.jsx("button",{type:"button",onClick:()=>{if(!L){const J=(P==null?void 0:P.label)||(li(i.name)?"":i.name.trim())||x.trim();I(J),j(P?`${P.label} (Personalizado)`:J)}p("creator3d")},className:`py-2 px-3 rounded-xl text-xs font-extrabold border transition cursor-pointer ${h==="creator3d"?"bg-emerald-500/15 border-emerald-400 text-emerald-300":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:"🎨 Crear / Editar GIF 3D (y guardar con otro nombre)"})]}),f.jsx("div",{className:"p-4 space-y-4 overflow-y-auto flex-1",children:h==="creator3d"?f.jsx(Qc,{initialExerciseName:L||(P==null?void 0:P.label)||(li(i.name)?"":i.name.trim())||x.trim(),initialSaveAsName:B||(P?`${P.label} (Personalizado)`:li(i.name)?"":i.name.trim()),editingSourceLabel:F,t:n,onApplyGif:Je}):f.jsxs(f.Fragment,{children:[f.jsxs("div",{children:[f.jsx("input",{ref:$,type:"file",accept:"image/gif,image/png,image/jpeg,image/webp",onChange:rt,className:"hidden"}),f.jsx("button",{type:"button",disabled:_,onClick:()=>{var J;return(J=$.current)==null?void 0:J.click()},className:"w-full py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-slate-950 font-extrabold text-sm transition flex items-center justify-center gap-2 cursor-pointer",children:_?f.jsx("span",{children:n.optimizingGifBtn||"⏳ Optimizando GIF / imagen (220×220)..."}):f.jsx("span",{children:"📂 Cargar GIF desde una carpeta de mi PC (se añade a tu catálogo)"})}),y&&f.jsxs("p",{className:"mt-2 text-xs text-rose-400 font-medium",children:["⚠️ ",y]})]}),f.jsx("input",{type:"text",value:x,onChange:J=>b(J.target.value),placeholder:n.searchExercisePlaceholder||"Buscar ejercicio (ej. burpees, boxeo, plancha)...",className:"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"}),f.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[f.jsxs("button",{type:"button",onClick:()=>g("all"),className:`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${m==="all"?"bg-emerald-500 text-slate-950":"bg-slate-800/90 text-slate-300 hover:bg-slate-700 border border-slate-700/70"}`,children:[n.allDisciplinesLabel||"Todos"," (",_n.length,")"]}),Ol.map(J=>{const _e=_n.filter(Le=>Le.discipline===J).length,Ce=m===J;return f.jsxs("button",{type:"button",onClick:()=>g(J),className:`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${Ce?"bg-emerald-500 text-slate-950":"bg-slate-800/90 text-slate-300 hover:bg-slate-700 border border-slate-700/70"}`,children:[qr(J,n)," (",_e,")"]},J)})]}),se.length>0&&f.jsxs("div",{className:"space-y-2",children:[f.jsxs("div",{className:"flex items-center justify-between",children:[f.jsxs("span",{className:"text-xs font-extrabold uppercase tracking-wider text-cyan-400",children:["⭐ Mi Catálogo Personal (",se.length,")"]}),f.jsx("span",{className:"text-[11px] text-slate-400",children:"GIFs creados o editados por ti"})]}),f.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-3",children:se.map(J=>f.jsxs("div",{className:"rounded-xl p-2.5 border border-cyan-500/40 bg-slate-950/90 flex flex-col items-center gap-2 relative",children:[f.jsx("button",{type:"button",onClick:()=>{N(kl(J.id))},title:"Eliminar de Mi Catálogo",className:"absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white text-xs font-bold flex items-center justify-center cursor-pointer",children:"×"}),f.jsxs("button",{type:"button",onClick:()=>le(J),className:"flex flex-col items-center gap-1.5 w-full cursor-pointer",children:[f.jsx("img",{src:J.mediaData,alt:J.label,className:"w-24 h-24 rounded-xl object-contain bg-[#101827] border border-slate-800"}),f.jsx("span",{className:"text-xs font-bold text-cyan-200 leading-tight line-clamp-2 text-center",children:J.label})]}),f.jsxs("div",{className:"grid grid-cols-2 gap-1 w-full",children:[f.jsx("button",{type:"button",onClick:()=>de(J),className:"py-1 px-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 text-[10px] font-bold transition cursor-pointer",children:"✏️ Editar"}),f.jsx("button",{type:"button",onClick:()=>void $e(J.mediaData,J.label),className:"py-1 px-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 text-[10px] font-bold transition cursor-pointer",title:n.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:n.saveGifShortBtn||"💾 Guardar"})]})]},J.id))})]}),f.jsxs("div",{children:[f.jsxs("div",{className:"flex items-center justify-between mb-2",children:[f.jsxs("span",{className:"text-xs font-extrabold uppercase tracking-wider text-slate-400",children:[n.integratedCatalog||"Catálogo integrado"," (",re.length,")"]}),G&&f.jsx("button",{type:"button",onClick:Be,className:"text-xs font-bold text-rose-400 hover:text-rose-300 cursor-pointer",children:n.clearCurrent||"Quitar actual"})]}),re.length===0?f.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 text-center space-y-2.5",children:[f.jsxs("p",{className:"text-xs text-slate-400",children:[n.noPresetFound||"No hay ningún preset llamado"," ",f.jsxs("span",{className:"text-slate-200 font-semibold",children:['"',x.trim(),'"']})," ",n.inPresetsWord||"en los"," ",_n.length," ",n.presetsWord||"predefinidos."]}),f.jsxs("button",{type:"button",onClick:()=>{I(x.trim()),j(x.trim()),q(null),p("creator3d")},className:"px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black transition cursor-pointer",children:["🎨 ",n.createIn3dBtn||"Crear en el Creador 3D"," (",x.trim(),")"]})]}):f.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-3",children:re.map(J=>{const _e=(P==null?void 0:P.key)===J.key;return f.jsxs("div",{className:`rounded-xl p-2.5 border text-center transition flex flex-col items-center justify-between gap-2 ${_e?"border-emerald-400 bg-emerald-500/15":"border-slate-800 bg-slate-950/80 hover:border-slate-600"}`,children:[f.jsxs("button",{type:"button",onClick:()=>ae(J),className:"flex flex-col items-center gap-1.5 w-full cursor-pointer",children:[f.jsx("img",{src:J.url,alt:J.label,className:"w-24 h-24 rounded-xl object-contain bg-[#101827] border border-slate-800/80"}),f.jsx("span",{className:"text-xs font-bold text-slate-100 leading-tight line-clamp-2",children:J.label}),f.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-1",children:[f.jsx("span",{className:"text-[9px] font-semibold px-1.5 py-0.5 rounded bg-slate-800 text-emerald-300",children:Xr(J.muscleGroup,n)}),f.jsx("span",{className:"text-[9px] font-medium px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800",children:Kr(J.equipment,n)})]})]}),f.jsxs("div",{className:"grid grid-cols-2 gap-1 w-full pt-1 border-t border-slate-800/80",children:[f.jsx("button",{type:"button",onClick:()=>Re(J),className:"py-1 px-1.5 rounded-lg bg-slate-800 hover:bg-emerald-500/20 text-emerald-300 text-[10px] font-bold transition cursor-pointer",title:`Modificar "${J.label}" en 3D y guardarlo con otro nombre`,children:"✏️ Editar 3D"}),f.jsx("button",{type:"button",onClick:()=>void $e(J.url,J.label),className:"py-1 px-1.5 rounded-lg bg-slate-800 hover:bg-cyan-500/20 text-cyan-300 text-[10px] font-bold transition cursor-pointer",title:n.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:n.saveGifShortBtn||"💾 Guardar"})]})]},J.key)})})]})]})})]})})]})},ex=({initialWorkout:i,activeRoutineIndex:e=0,onSelectRoutineIndex:t,t:n=Tn.es,onWorkoutChange:r,onSaveFile:a,onOpenFile:s,onPreviewRoutine:o,onShareWhatsApp:d})=>{const[l,u]=we.useState(i),[c,h]=we.useState(null),[p,x]=we.useState(null),b=ud.useRef(null);we.useEffect(()=>{u(G=>G===i?G:i),x(null)},[i]),we.useEffect(()=>{r==null||r(l)},[l,r]);const m=e>=0&&e<l.routines.length?e:0,g=l.routines[m],_=g.category??l.category??"Fitness",M=g.sport??l.sport??"Fitness",y=er(g),E=G=>{h(G),setTimeout(()=>h(null),3500)},C=()=>{var P,z;const G=f0(g);if(!G.isValid){const V=G.errors[0];if(V.field==="routine.name"){const re=n.errRoutineNameEmpty||"⚠️ Debes ingresar un nombre para la rutina antes de guardar (ej: HIIT / Tabata).";x(re),E(re),(P=b.current)==null||P.focus(),(z=b.current)==null||z.scrollIntoView({behavior:"smooth",block:"center"})}else E(`⚠️ ${V.message}`);return!1}return x(null),!0},v=(G,P)=>{u(z=>{const V=[...z.routines];return V[m]={...V[m],[G]:P},{...z,...m===0?{[G]:P}:{},routines:V}})},A=(G,P)=>{G==="name"&&typeof P=="string"&&P.trim()&&x(null),u(z=>{const V=[...z.routines];let re=P;if(typeof P!="string"){const se=Number(P);G==="routineCycles"?re=Math.min(99,Math.max(1,isNaN(se)?1:Math.floor(se))):re=Math.min(86400,Math.max(0,isNaN(se)?0:Math.floor(se)))}return V[m]={...V[m],[G]:re},{...z,routines:V}})},N=(G,P)=>{u(z=>{const V=[...z.routines],re=[...V[m].exercises];return re[G]=P,V[m]={...V[m],exercises:re},{...z,routines:V}})},L=()=>{u(G=>{const P=[...G.routines],z=P[m].exercises,V=n.exerciseDefaultName||"Ejercicio",re=new Set(z.map(le=>le.name.trim().toLowerCase()));let se=z.length+1,H=`${V} ${se}`;for(;re.has(H.toLowerCase());)se++,H=`${V} ${se}`;const ae={...Bl,id:"ex-"+Date.now(),name:H};return P[m]={...P[m],exercises:[...z,ae]},{...G,routines:P}})},I=G=>{u(P=>{const z=[...P.routines],re={...z[m].exercises[G],id:"ex-"+Date.now()+"-"+Math.random().toString(36).slice(2,5)},se=[...z[m].exercises];return se.splice(G+1,0,re),z[m]={...z[m],exercises:se},{...P,routines:z}})},B=G=>{if(g.exercises.length<=1){alert(n.minOneExerciseAlert||"La rutina debe tener al menos un ejercicio.");return}u(P=>{const z=[...P.routines],V=z[m].exercises.filter((re,se)=>se!==G);return z[m]={...z[m],exercises:V},{...P,routines:z}})},j=(G,P)=>{const z=P==="up"?G-1:G+1;z<0||z>=g.exercises.length||u(V=>{const re=[...V.routines],se=[...re[m].exercises],H=se[G];return se[G]=se[z],se[z]=H,re[m]={...re[m],exercises:se},{...V,routines:re}})},F=async()=>{if(!C())return;if(d){await d(l);return}const G=g.name.toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"rutina",P=JSON.stringify(l,null,2),z=new File([P],`${G}.wkt`,{type:"application/octet-stream"}),V=Vc(l,Dl,!0),re=`🔥 ¡${g.name}! • ⏱️ ${yt(y.totalSeconds)} • 💪 ${g.exercises.length} ${n.exercisesWord||"ejercicios"}
📎 Toca la tarjeta o este enlace para abrir la rutina y descargar el archivo .wkt:
${V}`,se=await qc(l,n);if(se){const H=new File([se],`${G}_card.png`,{type:"image/png"});if(typeof navigator.canShare=="function"&&navigator.canShare({files:[H,z]}))try{await navigator.share({title:g.name,text:re,files:[H,z]});return}catch(ae){if((ae==null?void 0:ae.name)==="AbortError")return}}window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(re)}`,"_blank")},q=()=>{if(!C())return;const G=jc(l);window.location.href=G,E(n.openingApp||"Abriendo aplicación en el móvil...")},$=()=>{C()&&(o==null||o())},k=async()=>{if(!C())return;if(a){await a(l)!==!1&&E(`💾 ${n.savedAs||"Guardado"}: ${g.name.trim()}.wkt`);return}const G=new Blob([JSON.stringify(l,null,2)],{type:"application/octet-stream"}),P=URL.createObjectURL(G),z=document.createElement("a");z.href=P,z.download=`${g.name.trim().toLowerCase().replace(/\s+/g,"_")}.wkt`,z.click(),URL.revokeObjectURL(P),E("Archivo .wkt descargado.")};return f.jsxs("div",{className:"max-w-4xl mx-auto px-4 py-8",children:[c&&f.jsx("div",{className:`fixed bottom-6 right-6 z-50 font-semibold px-4 py-3 rounded-xl shadow-lg border animate-bounce ${c.startsWith("⚠️")?"bg-rose-600 text-white border-rose-400":"bg-emerald-500 text-slate-950 border-emerald-400"}`,children:c}),f.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-800",children:[f.jsxs("div",{className:"flex items-center space-x-3",children:[f.jsx(Wr,{className:"w-10 h-10 shrink-0 shadow-md rounded-xl"}),f.jsxs("div",{children:[f.jsx("h1",{className:"text-2xl font-black text-slate-100 tracking-tight",children:n.appTitle}),f.jsx("p",{className:"text-xs text-slate-400",children:n.subtitle})]})]}),f.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[o&&f.jsx("button",{type:"button",onClick:$,className:"flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/30 rounded-lg text-xs font-bold transition cursor-pointer",children:f.jsx("span",{children:n.previewModeBtn||"👁️ Vista Previa"})}),s&&f.jsxs("button",{type:"button",onClick:s,className:"flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold transition cursor-pointer",title:n.openWktBtn||"Abrir archivo .wkt",children:[f.jsx(Ll,{size:16}),f.jsx("span",{children:n.openFileBtn||"Abrir Archivo"})]}),f.jsxs("button",{type:"button",onClick:k,className:"flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold transition cursor-pointer",title:n.saveAs||"Elegir dónde guardar el archivo .wkt",children:[f.jsx(Nl,{size:16}),f.jsx("span",{children:n.saveLocalBtn||"Guardar Local"})]}),f.jsxs("button",{type:"button",onClick:F,className:"flex items-center space-x-1.5 px-3.5 py-1.5 bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 rounded-lg text-xs font-bold transition shadow-sm cursor-pointer",children:[f.jsx(Vr,{className:"w-4 h-4 shrink-0"}),f.jsx("span",{children:n.shareWhatsApp})]}),f.jsxs("button",{type:"button",onClick:q,className:"flex items-center space-x-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition cursor-pointer",children:[f.jsx(hd,{size:16}),f.jsx("span",{children:n.openInApp})]})]})]}),l.routines.length>1&&f.jsxs("div",{className:"bg-slate-900/90 border border-slate-700/80 rounded-2xl p-3.5 mb-4",children:[f.jsx("div",{className:"flex items-center justify-between mb-2",children:f.jsxs("span",{className:"text-[11px] font-bold uppercase tracking-wider text-slate-400",children:["📚 ",n.routinesInFile||"Rutinas en archivo"," (",l.routines.length,")"]})}),f.jsx("div",{className:"flex flex-wrap gap-2",children:l.routines.map((G,P)=>{const z=P===m;return f.jsxs("button",{type:"button",onClick:()=>t==null?void 0:t(P),className:`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${z?"bg-emerald-500/20 border-emerald-500 text-emerald-300":"bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:[P+1,". ",G.name||`Rutina ${P+1}`]},P)})})]}),f.jsxs("div",{className:"bg-slate-800/60 border border-slate-700/70 rounded-2xl p-5 mb-4",children:[f.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 mb-4",children:[f.jsxs("div",{children:[f.jsxs("label",{className:"block text-xs font-semibold text-slate-300 mb-1",children:[n.routineName," ",f.jsx("span",{className:"text-rose-400",children:"*"})]}),f.jsx("input",{ref:b,type:"text",value:g.name,onChange:G=>A("name",G.target.value),placeholder:"Por ejemplo: HIIT / Tabata",className:`w-full bg-slate-900 border rounded-xl px-3 py-2 text-slate-100 font-semibold placeholder-slate-500 focus:outline-none transition ${p?"border-rose-500 ring-2 ring-rose-500/30 focus:border-rose-400":"border-slate-700 focus:border-emerald-500"}`}),p&&f.jsx("p",{className:"mt-1.5 text-xs font-bold text-rose-400",children:p})]}),f.jsxs("div",{children:[f.jsx("label",{className:"block text-xs font-semibold text-slate-300 mb-1",children:n.author}),f.jsx("input",{type:"text",value:g.author,onChange:G=>A("author",G.target.value),placeholder:"",className:"w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"})]})]}),f.jsxs("div",{className:`grid grid-cols-2 ${g.routineCycles>1?"sm:grid-cols-5":"sm:grid-cols-4"} gap-3`,children:[f.jsxs("div",{children:[f.jsx("label",{className:"block text-[11px] font-medium text-slate-400 mb-1",children:n.category}),f.jsx("input",{type:"text",value:_,onChange:G=>v("category",G.target.value),placeholder:"Fitness...",className:"w-full bg-slate-900/90 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm text-slate-200"})]}),f.jsxs("div",{children:[f.jsx("label",{className:"block text-[11px] font-medium text-slate-400 mb-1",children:n.sport}),f.jsx("input",{type:"text",value:M,onChange:G=>v("sport",G.target.value),placeholder:"HIIT...",className:"w-full bg-slate-900/90 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm text-slate-200"})]}),f.jsxs("div",{children:[f.jsx("label",{className:"block text-[11px] font-bold text-cyan-400 mb-1",children:n.cycles}),f.jsx("input",{type:"number",min:1,max:99,value:g.routineCycles,onChange:G=>A("routineCycles",G.target.value===""?1:parseInt(G.target.value,10)),className:"w-full bg-slate-900/90 border border-cyan-500/30 rounded-lg px-2.5 py-1.5 text-sm text-cyan-300 font-mono font-bold"})]}),g.routineCycles>1&&f.jsxs("div",{children:[f.jsx("label",{className:"block text-[11px] font-bold text-rose-400 mb-1",children:n.restBetweenCycles||"Pausa entre Ciclos (seg)"}),f.jsx("input",{type:"number",min:0,max:86400,value:g.restBetweenRoutinesSeconds??0,onChange:G=>A("restBetweenRoutinesSeconds",G.target.value===""?0:parseInt(G.target.value,10)),className:"w-full bg-[#7A0D1E]/35 border border-rose-500/40 rounded-lg px-2.5 py-1.5 text-sm text-rose-300 font-mono font-bold"})]}),f.jsxs("div",{children:[f.jsx("label",{className:"block text-[11px] font-bold text-amber-400 mb-1",children:n.prepareShort||"Preparación (seg)"}),f.jsx("input",{type:"number",min:0,max:86400,value:g.prepareDurationSeconds,onChange:G=>A("prepareDurationSeconds",G.target.value===""?0:parseInt(G.target.value,10)),className:"w-full bg-[#5E3A00]/35 border border-amber-500/40 rounded-lg px-2.5 py-1.5 text-sm text-amber-300 font-mono font-bold"})]})]})]}),f.jsx(m0,{metrics:y,t:n}),f.jsxs("div",{className:"my-6",children:[f.jsxs("div",{className:"flex items-center justify-between mb-3",children:[f.jsxs("h2",{className:"text-lg font-bold text-slate-200",children:[n.exercisesHeading||"Ejercicios"," (",g.exercises.length,")"]}),f.jsxs("button",{type:"button",onClick:L,className:"flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg text-xs transition cursor-pointer",children:[f.jsx(Eo,{size:16}),f.jsx("span",{children:n.addExercise})]})]}),f.jsx("div",{className:"space-y-3",children:g.exercises.map((G,P)=>f.jsx(Q0,{exercise:G,index:P,total:g.exercises.length,t:n,onChange:z=>N(P,z),onDuplicate:()=>I(P),onDelete:()=>B(P),onMoveUp:()=>j(P,"up"),onMoveDown:()=>j(P,"down")},G.id||P))}),f.jsxs("button",{type:"button",onClick:L,className:"mt-4 w-full py-3 border-2 border-dashed border-slate-700 hover:border-emerald-500/60 rounded-xl flex items-center justify-center space-x-2 text-slate-400 hover:text-emerald-400 transition cursor-pointer",children:[f.jsx(Eo,{size:18}),f.jsx("span",{className:"text-sm font-semibold",children:n.addAnotherExercise})]})]})]})},tx=({workout:i,t:e,activeRoutineIndex:t=0,onSelectRoutineIndex:n,onOpenInApp:r,onEditInWeb:a,onDownloadWkt:s,onShareWhatsApp:o,onGoHome:d})=>{const l=t>=0&&t<i.routines.length?t:0,u=i.routines[l],c=u.category||i.category,h=u.sport||i.sport,p=er(u),x=p.totalSeconds>0?Math.round(p.tutSeconds/p.totalSeconds*100):50,b=Math.max(0,100-x);return f.jsxs("div",{className:"max-w-2xl mx-auto px-4 py-6",children:[d&&f.jsx("div",{className:"mb-3 flex justify-between items-center",children:f.jsx("button",{type:"button",onClick:d,className:"px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer",children:f.jsx("span",{children:e.homeBtn||"🏠 Inicio"})})}),i.routines.length>1&&f.jsxs("div",{className:"mb-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-3",children:[f.jsxs("span",{className:"block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2",children:["📚 ",e.routinesInFile||"Rutinas en archivo"," (",i.routines.length,")"]}),f.jsx("div",{className:"flex flex-wrap gap-2",children:i.routines.map((m,g)=>{const _=g===l;return f.jsxs("button",{type:"button",onClick:()=>n==null?void 0:n(g),className:`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${_?"bg-emerald-500/20 border-emerald-500 text-emerald-300":"bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:[g+1,". ",m.name||`Rutina ${g+1}`]},g)})})]}),f.jsxs("div",{className:"bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border border-emerald-500/30 rounded-3xl p-6 shadow-2xl relative overflow-hidden",children:[f.jsx("div",{className:"absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"}),f.jsxs("div",{className:"flex flex-wrap items-center gap-2 mb-3",children:[f.jsx("span",{className:"px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",children:e.previewBadge||"✨ Rutina Compartida"}),c&&f.jsxs("span",{className:"px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700",children:["🏷️ ",c]}),h&&f.jsxs("span",{className:"px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-800 text-cyan-300 border border-slate-700",children:["🏅 ",h]}),u.routineCycles>1&&f.jsxs("span",{className:"px-2.5 py-1 rounded-full text-xs font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30",children:["🔄 ",u.routineCycles,"x ",e.cycles||e.cyclesLabel]}),u.routineCycles>1&&(u.restBetweenRoutinesSeconds??0)>0&&f.jsxs("span",{className:"px-2.5 py-1 rounded-full text-xs font-bold bg-rose-500/15 text-rose-300 border border-rose-500/30",children:["💨 ",e.restBetweenCyclesBadge||"Pausa entre ciclos",": ",yt(u.restBetweenRoutinesSeconds??0)]})]}),f.jsx("h1",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight",children:u.name}),u.author&&f.jsxs("p",{className:"text-xs sm:text-sm text-slate-400 mt-1.5 flex items-center gap-1.5",children:[f.jsxs("span",{children:["👤 ",e.sharedBy||"Compartida por",":"]}),f.jsx("strong",{className:"text-slate-200",children:u.author})]}),f.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-6",children:[f.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5 text-center",children:[f.jsx("span",{className:"block text-[10px] font-bold text-slate-400 uppercase tracking-wider",children:e.totalTime}),f.jsx("span",{className:"text-xl sm:text-2xl font-black text-white font-mono mt-1 block",children:yt(p.totalSeconds)})]}),f.jsxs("div",{className:"bg-[#0F4D2A]/40 border border-emerald-500/40 rounded-2xl p-3.5 text-center",children:[f.jsx("span",{className:"block text-[10px] font-bold text-emerald-300 uppercase tracking-wider",children:e.tut}),f.jsx("span",{className:"text-xl sm:text-2xl font-black text-emerald-400 font-mono mt-1 block",children:yt(p.tutSeconds)})]}),f.jsxs("div",{className:"bg-[#7A0D1E]/40 border border-rose-500/40 rounded-2xl p-3.5 text-center",children:[f.jsx("span",{className:"block text-[10px] font-bold text-rose-300 uppercase tracking-wider",children:e.rest}),f.jsx("span",{className:"text-xl sm:text-2xl font-black text-rose-400 font-mono mt-1 block",children:yt(p.restSeconds)})]}),f.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5 text-center",children:[f.jsx("span",{className:"block text-[10px] font-bold text-slate-400 uppercase tracking-wider",children:e.totalRounds}),f.jsxs("span",{className:"text-xl sm:text-2xl font-black text-cyan-400 font-mono mt-1 block",children:[p.totalRounds," ",f.jsxs("span",{className:"text-xs font-normal text-slate-500",children:["(",p.exerciseCount,")"]})]})]})]}),f.jsxs("div",{className:"mb-6",children:[f.jsxs("div",{className:"flex justify-between text-[11px] font-semibold text-slate-400 mb-1.5",children:[f.jsx("span",{children:e.workVsRestRatio||"Distribución Trabajo vs Descanso"}),f.jsxs("span",{children:[f.jsxs("strong",{className:"text-emerald-400",children:[x,"%"]})," /"," ",f.jsxs("strong",{className:"text-rose-400",children:[b,"%"]})]})]}),f.jsxs("div",{className:"w-full h-2.5 bg-slate-950 rounded-full overflow-hidden flex border border-slate-800",children:[f.jsx("div",{style:{width:`${x}%`},className:"bg-emerald-500 h-full transition-all"}),f.jsx("div",{style:{width:`${b}%`},className:"bg-rose-500 h-full transition-all"})]})]}),f.jsxs("div",{className:"space-y-2.5 mb-6",children:[f.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2.5",children:[f.jsx("button",{type:"button",onClick:r,className:"w-full py-3.5 px-5 bg-emerald-500 hover:bg-emerald-400 active:scale-[0.99] text-slate-950 font-black rounded-2xl text-base shadow-lg shadow-emerald-500/20 transition flex items-center justify-center gap-2 cursor-pointer",children:f.jsx("span",{children:e.openInApp})}),f.jsxs("a",{href:`./${jr}`,download:jr,className:"w-full py-3.5 px-5 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.99] text-white font-black rounded-2xl text-sm sm:text-base shadow-lg shadow-indigo-500/20 transition flex items-center justify-center gap-2 cursor-pointer text-center",children:[f.jsx(Wr,{className:"w-6 h-6 shrink-0"}),f.jsx("span",{children:e.downloadApkBtn||"Descargar App Android (.apk)"})]})]}),f.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-2",children:[f.jsx("button",{type:"button",onClick:a,className:"py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold rounded-xl text-xs border border-slate-700 transition cursor-pointer",children:e.editRoutineBtn||"✏️ Editar en Web"}),f.jsx("button",{type:"button",onClick:s,className:"py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold rounded-xl text-xs border border-slate-700 transition cursor-pointer",children:e.downloadWktBtn||"📥 Descargar (.wkt)"}),f.jsxs("button",{type:"button",onClick:o,className:"py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-emerald-300 font-bold rounded-xl text-xs border border-slate-700 transition cursor-pointer flex items-center justify-center gap-1.5",children:[f.jsx(Vr,{className:"w-4 h-4 text-[#25D366] shrink-0"}),f.jsx("span",{children:e.shareWhatsApp})]})]})]}),f.jsxs("div",{children:[f.jsxs("div",{className:"flex items-center justify-between mb-3",children:[f.jsxs("h2",{className:"text-sm font-extrabold text-slate-300 uppercase tracking-wider",children:[e.exercisesList," (",u.exercises.length,")"]}),u.prepareDurationSeconds>0&&f.jsxs("span",{className:"text-xs font-mono text-amber-300 bg-[#5E3A00]/50 border border-amber-500/40 px-2.5 py-0.5 rounded-lg font-bold",children:["⏱️ ",e.prepareBadge||"Preparación",": ",yt(u.prepareDurationSeconds)]})]}),f.jsx("div",{className:"space-y-2.5",children:u.exercises.map((m,g)=>{const _=ca(m),M=Ws(m);return f.jsxs("div",{className:"bg-slate-950/80 border border-slate-800/90 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",children:[f.jsxs("div",{className:"flex items-center gap-3",children:[f.jsx("span",{className:"w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-black text-xs flex items-center justify-center shrink-0",children:g+1}),M&&f.jsx("img",{src:M,alt:m.name,className:"w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-contain border border-slate-700 bg-[#101827] shrink-0"}),f.jsxs("div",{children:[f.jsx("h3",{className:"font-bold text-slate-100 text-sm sm:text-base",children:m.name}),f.jsxs("div",{className:"flex flex-wrap items-center gap-2 mt-1 text-[11px] font-mono",children:[f.jsxs("span",{className:"px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-cyan-300 font-semibold",children:["🔄 ",m.roundCount," ",e.rounds]}),f.jsxs("span",{className:"px-2 py-0.5 rounded bg-[#0F4D2A]/60 border border-emerald-500/40 text-emerald-300 font-bold",children:["⚡ ",yt(m.workDurationSeconds)]}),m.restBetweenRoundsSeconds>0&&f.jsxs("span",{className:"px-2 py-0.5 rounded bg-[#7A0D1E]/60 border border-rose-500/40 text-rose-300 font-bold",children:["💨 ",yt(m.restBetweenRoundsSeconds)]}),m.restAfterExerciseSeconds>0&&f.jsxs("span",{className:"px-2 py-0.5 rounded bg-[#5E3A00]/60 border border-amber-500/40 text-amber-300 font-bold",children:["🛑 ",yt(m.restAfterExerciseSeconds)]})]})]})]}),f.jsxs("div",{className:"text-right sm:border-l sm:border-slate-800 sm:pl-4 flex sm:flex-col justify-between items-center sm:items-end",children:[f.jsx("span",{className:"text-[10px] uppercase text-slate-500 font-semibold",children:e.subtotal}),f.jsx("span",{className:"text-sm font-mono font-bold text-slate-200",children:yt(_.totalSeconds)})]})]},m.id||g)})})]})]})]})},Pl=({tag:i,className:e="w-6 h-4"})=>{switch(i){case"es-ES":return f.jsxs("svg",{viewBox:"0 0 36 24",className:`${e} rounded-[3px] shadow-sm shrink-0 overflow-hidden border border-white/15`,"aria-hidden":"true",children:[f.jsx("rect",{width:"36",height:"24",fill:"#AA151B"}),f.jsx("rect",{y:"6",width:"36",height:"12",fill:"#F1BF00"}),f.jsxs("g",{transform:"translate(8, 8)",children:[f.jsx("rect",{x:"0",y:"1.5",width:"1",height:"5.5",fill:"#d4af37"}),f.jsx("rect",{x:"6",y:"1.5",width:"1",height:"5.5",fill:"#d4af37"}),f.jsx("rect",{x:"1.5",y:"1.5",width:"4",height:"5",rx:"1",fill:"#AA151B",stroke:"#d4af37",strokeWidth:"0.6"}),f.jsx("rect",{x:"3.5",y:"1.5",width:"2",height:"2.5",fill:"#F1BF00"}),f.jsx("circle",{cx:"3.5",cy:"0.8",r:"1.1",fill:"#AA151B"}),f.jsx("circle",{cx:"3.5",cy:"4",r:"0.8",fill:"#003399"})]})]});case"es-MX":return f.jsxs("svg",{viewBox:"0 0 36 24",className:`${e} rounded-[3px] shadow-sm shrink-0 overflow-hidden border border-white/15`,"aria-hidden":"true",children:[f.jsx("rect",{width:"12",height:"24",fill:"#006847"}),f.jsx("rect",{x:"12",width:"12",height:"24",fill:"#FFFFFF"}),f.jsx("rect",{x:"24",width:"12",height:"24",fill:"#CE1126"}),f.jsx("circle",{cx:"18",cy:"12",r:"2.7",fill:"#784421"}),f.jsx("path",{d:"M15.4 13.6 A 3.2 3.2 0 0 0 20.6 13.6",fill:"none",stroke:"#006847",strokeWidth:"1"}),f.jsx("circle",{cx:"18",cy:"11.6",r:"1.1",fill:"#d4af37"})]});case"en-US":return f.jsxs("svg",{viewBox:"0 0 36 24",className:`${e} rounded-[3px] shadow-sm shrink-0 overflow-hidden border border-white/15`,"aria-hidden":"true",children:[f.jsx("rect",{width:"36",height:"24",fill:"#FFFFFF"}),[0,2,4,6,8,10,12].map(t=>f.jsx("rect",{y:t*24/13,width:"36",height:24/13,fill:"#B22234"},t)),f.jsx("rect",{width:"15.5",height:24*7/13,fill:"#3C3B6E"}),[2.5,5.5,8.5,11.5,13.8].map(t=>[2.4,5.4,8.4,10.8].map(n=>f.jsx("circle",{cx:t,cy:n,r:"0.65",fill:"#FFFFFF"},`${t}-${n}`)))]});case"pt-BR":return f.jsxs("svg",{viewBox:"0 0 36 24",className:`${e} rounded-[3px] shadow-sm shrink-0 overflow-hidden border border-white/15`,"aria-hidden":"true",children:[f.jsx("rect",{width:"36",height:"24",fill:"#009739"}),f.jsx("polygon",{points:"18,2.5 33,12 18,21.5 3,12",fill:"#FEDD00"}),f.jsx("circle",{cx:"18",cy:"12",r:"5.5",fill:"#012169"}),f.jsx("path",{d:"M12.7 10.6 Q 18 8.8 23.3 13.1",fill:"none",stroke:"#FFFFFF",strokeWidth:"1.5"})]});case"fr-FR":return f.jsxs("svg",{viewBox:"0 0 36 24",className:`${e} rounded-[3px] shadow-sm shrink-0 overflow-hidden border border-white/15`,"aria-hidden":"true",children:[f.jsx("rect",{width:"12",height:"24",fill:"#002395"}),f.jsx("rect",{x:"12",width:"12",height:"24",fill:"#FFFFFF"}),f.jsx("rect",{x:"24",width:"12",height:"24",fill:"#ED2939"})]});case"de-DE":return f.jsxs("svg",{viewBox:"0 0 36 24",className:`${e} rounded-[3px] shadow-sm shrink-0 overflow-hidden border border-white/15`,"aria-hidden":"true",children:[f.jsx("rect",{width:"36",height:"8",fill:"#000000"}),f.jsx("rect",{y:"8",width:"36",height:"8",fill:"#DD0000"}),f.jsx("rect",{y:"16",width:"36",height:"8",fill:"#FFCE00"})]});case"it-IT":return f.jsxs("svg",{viewBox:"0 0 36 24",className:`${e} rounded-[3px] shadow-sm shrink-0 overflow-hidden border border-white/15`,"aria-hidden":"true",children:[f.jsx("rect",{width:"12",height:"24",fill:"#009246"}),f.jsx("rect",{x:"12",width:"12",height:"24",fill:"#FFFFFF"}),f.jsx("rect",{x:"24",width:"12",height:"24",fill:"#CE2B37"})]});case"SYSTEM":default:return f.jsxs("svg",{viewBox:"0 0 24 24",className:"w-5 h-5 shrink-0","aria-hidden":"true",children:[f.jsx("circle",{cx:"12",cy:"12",r:"10",fill:"#0284c7"}),f.jsx("path",{d:"M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z",fill:"none",stroke:"#7dd3fc",strokeWidth:"1.6"}),f.jsx("circle",{cx:"12",cy:"12",r:"10",fill:"none",stroke:"#38bdf8",strokeWidth:"1.5"})]})}};function nx(i,e){var t;if(i&&i!=="SYSTEM")return i;switch(e){case"es":{try{if((((t=Intl.DateTimeFormat().resolvedOptions().timeZone)==null?void 0:t.toLowerCase())||"").startsWith("america/"))return"es-MX";const r=(Intl.DateTimeFormat().resolvedOptions().locale||"").toLowerCase();if(r.includes("-es"))return"es-ES";if(r.startsWith("es-"))return"es-MX"}catch{}return"es-ES"}case"pt":return"pt-BR";case"fr":return"fr-FR";case"de":return"de-DE";case"it":return"it-IT";case"en":default:return"en-US"}}const ix=({langTag:i,resolvedLangKey:e,label:t="Idioma",systemLanguageName:n,systemLanguageDesc:r,onChangeLang:a})=>{const[s,o]=we.useState(!1),d=we.useRef(null);we.useEffect(()=>{if(!s)return;const h=x=>{d.current&&!d.current.contains(x.target)&&o(!1)},p=x=>{x.key==="Escape"&&o(!1)};return document.addEventListener("mousedown",h),document.addEventListener("keydown",p),()=>{document.removeEventListener("mousedown",h),document.removeEventListener("keydown",p)}},[s]);const l=Ka.find(h=>h.tag===i)||Ka[0],u=e.toUpperCase(),c=nx(l.tag,e);return f.jsxs("div",{ref:d,className:"relative",children:[f.jsxs("button",{type:"button",onClick:()=>o(h=>!h),title:t,"aria-label":t,"aria-expanded":s,className:"flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-emerald-500/50 text-slate-200 text-xs font-bold shadow-sm transition cursor-pointer",children:[f.jsx(To,{size:15,className:"text-emerald-400 shrink-0"}),f.jsx(Pl,{tag:c,className:"w-5 h-3.5"}),f.jsx("span",{className:"font-mono tracking-wide",children:u}),f.jsx("span",{className:"text-[10px] text-slate-400",children:"▾"})]}),s&&f.jsxs("div",{className:"absolute right-0 mt-2 w-72 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl py-2 z-50 overflow-hidden",children:[f.jsxs("div",{className:"px-4 py-2 border-b border-slate-800 text-[11px] font-extrabold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5",children:[f.jsx(To,{size:14,className:"text-emerald-400"}),f.jsx("span",{children:t})]}),f.jsx("div",{className:"max-h-80 overflow-y-auto p-1.5 space-y-1",children:Ka.map(h=>{const p=h.tag===l.tag,x=h.tag==="SYSTEM"&&n?n:h.displayName,b=h.tag==="SYSTEM"&&r?r:h.localeName;return f.jsx("button",{type:"button",onClick:()=>{a(h.tag),o(!1)},className:`w-full px-3 py-2.5 rounded-xl text-left flex items-center justify-between gap-2.5 transition cursor-pointer border ${p?"bg-emerald-500/15 border-emerald-500/60 text-white":"bg-slate-950/40 border-slate-800/80 text-slate-200 hover:bg-slate-800/80 hover:border-slate-700"}`,children:f.jsxs("span",{className:"flex items-center gap-3 min-w-0",children:[f.jsx("span",{className:`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${p?"border-emerald-400":"border-slate-500"}`,children:p&&f.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400"})}),f.jsx("span",{className:"w-7 flex items-center justify-center shrink-0",children:f.jsx(Pl,{tag:h.tag,className:"w-6 h-4"})}),f.jsxs("span",{className:"flex flex-col min-w-0",children:[f.jsx("span",{className:`text-xs truncate ${p?"font-bold text-emerald-300":"font-medium text-slate-100"}`,children:x}),f.jsx("span",{className:"text-[10px] text-slate-400 truncate",children:b})]})]})},h.tag)})})]})]})},Fl={es:{langCode:"es",title:"Manual de Instrucciones",subtitle:`Guía completa paso a paso de ${Ze} (Web) y App Android`,printBtn:"Imprimir / PDF",printBtnShort:"PDF",printTitle:"Imprimir o guardar el manual completo como PDF",webTab:"Manual App Web",androidTab:"Manual App Android",sectionsWord:"secciones",searchPlaceholder:"🔍 Buscar en el manual (ej. GIF 3D, guardar en PC, WhatsApp, voz, tiempos)...",noResults:i=>`No se encontraron secciones para "${i}".`,tipLabel:"Consejo:",footerText:`${Ze} & App Android • Compatible con archivos`,footerCompat:"y GIFs 3D",understoodBtn:"Entendido",printWebHeading:`Parte 1 · Manual de la Aplicación Web (${Ze})`,printAndroidHeading:"Parte 2 · Manual de la Aplicación Android",printFooterNote:`${Ze} — ${nn}`,webSections:[{id:"web-inicio",badge:"Paso 1",icon:"🚀",title:"Pantalla de Inicio y Primeros Pasos",summary:"Crea una rutina desde cero, abre un archivo .wkt de tu PC, explora ejemplos o descarga la App Android.",steps:["Pulsa «+ Nueva Rutina» para abrir el editor con una plantilla en blanco lista para configurar.","Pulsa «Abrir archivo .wkt» para cargar una rutina que hayas guardado previamente en cualquier carpeta de tu computadora o recibido por WhatsApp.","Pulsa «Descargar App Android (.apk)» si deseas instalar la aplicación nativa en tu teléfono o tablet Android.","En la parte inferior de la portada puedes pulsar sobre cualquiera de las rutinas de ejemplo (Tabata Clásico, Rondas de Boxeo o HIIT Full Body) para ver su vista previa o editarlas."],tip:"En la esquina superior derecha siempre tienes el selector de Idioma con las banderas de cada país y el botón «📖 Manual»."},{id:"web-rutina",badge:"Paso 2",icon:"📋",title:"Configurar Datos de la Rutina y Validación de Nombre",summary:"Define el nombre obligatorio, autor, categoría, deporte, ciclos globales y tiempo de preparación.",steps:["Nombre de la Rutina (* Obligatorio): Al crear una nueva rutina el campo comienza en blanco con la sugerencia «Por ejemplo: HIIT / Tabata».","Validación antes de guardar: Si intentas guardar, previsualizar o compartir sin haber escrito el nombre de la rutina, el campo se resaltará en rojo y hará foco automáticamente para recordarte completarlo.","Autor / Entrenador, Categoría y Deporte: Te permiten clasificar tus entrenamientos (ej. Fitness, HIIT, Boxeo, Fuerza) para filtrarlos luego en la App Android.","Ciclos Globales y Pausa entre Ciclos: Define cuántas veces completas se repetirá todo el circuito de ejercicios y, si eliges más de 1 ciclo, configura el descanso entre un ciclo y el siguiente.","Preparación (seg): Cuenta regresiva inicial en color ámbar antes de comenzar el primer ejercicio (por defecto 5 segundos, o 0 si deseas empezar sin espera).","Archivos con múltiples rutinas: Si abres un archivo .wkt exportado desde Android con varias rutinas, aparecerá un selector superior para alternar entre ellas conservándolas todas al guardar.","Barra de Métricas: Muestra en vivo el Tiempo Total, el Trabajo neto (TUT), el Descanso acumulado y las Rondas Totales."]},{id:"web-ejercicios",badge:"Paso 3",icon:"💪",title:"Lista de Ejercicios, Rondas y Tiempos",summary:"Configura cada ejercicio con su miniatura GIF grande, rondas, trabajo y pausas.",steps:["Cada tarjeta muestra a la izquierda una miniatura GIF grande (96×96 / 112×112 px) donde puedes apreciar claramente la animación 3D del ejercicio.","Rondas: Cantidad de series que harás de ese ejercicio antes de pasar al siguiente.","Trabajo (seg): Duración activa de cada serie (en verde).","Pausa Rondas (seg): Descanso entre una serie y la siguiente del mismo ejercicio (en rojo).","Pausa Final (seg): Descanso al terminar todas las rondas de este ejercicio antes de pasar al siguiente ejercicio (en ámbar).","Usa los botones de arriba a la derecha de cada tarjeta para mover el ejercicio arriba (↑) o abajo (↓), duplicarlo (📋) o eliminarlo (🗑️). Puedes repetir ejercicios con el mismo nombre."]},{id:"web-catalogo-3d",badge:"Paso 4",icon:"🎨",title:"Catálogo de 40 GIFs, Editor GIF 3D y Guardar con Otro Nombre",summary:"Elige entre 40 animaciones 3D, modifica cualquier GIF del catálogo guardándolo con otro nombre o crea cualquier ejercicio desde cero.",steps:["Elegir del Catálogo (40 ejercicios): Haz clic en la miniatura del ejercicio o en «📚 Catálogo GIFs». Busca por nombre o categoría y haz clic en cualquier tarjeta para asignarla.","Editar un GIF del Catálogo y guardarlo con otro nombre: Pulsa «✏️ Editar GIF 3D / Renombrar» en el ejercicio (o «✏️ Editar 3D» debajo de cualquier tarjeta del catálogo). Se abrirá el Editor 3D con la animación cargada.","En el campo «🏷️ Guardar GIF / Ejercicio con el nombre:» escribe el nuevo nombre que quieras darle (ej. «Sentadilla con Salto» o «Flexiones Diamante»).","Personaliza la Postura base (De pie, Boca arriba, Boca abajo, Plancha, 4 apoyos, Sentado), el Equipo (Mancuernas, Barra, Kettlebell, Cajón, Guantes, Colchoneta), el Ángulo de Cámara, la Velocidad y los ángulos del Torso, Brazos y Piernas en Pose A (Inicio) y Pose B (Fin).","Crear cualquier ejercicio nuevo por texto: Escribe cualquier ejercicio en «✨ Movimiento base / Descripción» (ej. «Bicho muerto alternado», «Puente a una pierna») y pulsa «Generar pose».","Al pulsar «🎨 Guardar como ... y aplicar», el GIF se aplica al ejercicio con su nuevo nombre y queda guardado en «⭐ Mi Catálogo Personal» dentro de la pestaña Catálogo."],tip:"Activa las casillas «Mover ambos brazos iguales (simétrico)» o «Mover ambas piernas iguales» para editar ejercicios bilaterales en la mitad de tiempo."},{id:"web-guardar-gif-pc",badge:"Paso 5",icon:"💾",title:"Guardar GIFs en tu PC para Armar tu Propio Catálogo",summary:"Elige en qué carpeta de tu computadora guardar cada archivo .gif y vuelve a cargarlos cuando quieras.",steps:["En cualquier ejercicio que tenga un GIF asignado, pulsa el botón «💾 Guardar GIF en PC...» (también disponible como «💾 En PC» en cada tarjeta del catálogo o «💾 Guardar .gif en PC (elegir carpeta)...» dentro del Editor 3D).","Se abrirá la ventana nativa de tu sistema operativo («Guardar como...») para que elijas libremente la carpeta de tu PC y el nombre del archivo .gif.","Así puedes organizar en tu disco duro tus propias carpetas de GIFs por grupo muscular o tipo de entrenamiento.","Para usar un GIF guardado en tu PC en cualquier rutina, abre el selector de GIF y pulsa el botón verde «📂 Cargar GIF desde una carpeta de mi PC»."]},{id:"web-guardar-whatsapp",badge:"Paso 6",icon:"📲",title:"Guardar Rutina (.wkt), Vista Previa y Compartir por WhatsApp",summary:"Guarda tus archivos .wkt en la carpeta que elijas y compártelos por WhatsApp con tarjeta visual e iconos.",steps:["Guardar Local (.wkt): Pulsa «Guardar Local» en la barra superior del editor (o «Descargar (.wkt)» en la Vista Previa). Se abrirá el cuadro «Guardar como...» para elegir la carpeta donde guardar el archivo .wkt.","Vista Previa (👁️): Muestra la tarjeta resumen con el gráfico de porcentaje Trabajo vs. Descanso y la lista completa de ejercicios con sus miniaturas GIF grandes.","Compartir por WhatsApp desde PC: Al pulsar el botón verde «Compartir WhatsApp», se genera automáticamente la Tarjeta Visual (.png) con las miniaturas 3D y se copia a tu portapapeles.","En la ventana de WhatsApp puedes: 1) Pegar la tarjeta visual en el chat con Ctrl + V (o guardarla como .png), 2) Guardar el archivo .wkt para adjuntarlo al chat, y 3) Pulsar «Abrir WhatsApp con el mensaje» para enviar el resumen con todos sus iconos y enlace interactivo."]}],androidSections:[{id:"and-lista",badge:"App Android · 1",icon:"📱",title:"Pantalla Principal de Rutinas y Filtros",summary:"Organiza, busca, marca favoritas e inicia tus rutinas con un solo toque.",steps:["Usa la barra de búsqueda superior para encontrar cualquier rutina por nombre, categoría, deporte o autor.","Toca los filtros horizontales (Todas, Favoritas ⭐, HIIT, Tabata, Boxeo, Fuerza) para ver solo las rutinas de esa categoría.","En cada tarjeta de rutina puedes tocar «▶ Comenzar» para iniciar el cronómetro, «⭐» para fijarla en favoritas, «✏️» para editarla, «📋» para duplicarla, «📤» para compartirla o «🗑️» para eliminarla.","Toca la insignia de racha («🔥 Xd») arriba a la derecha para ver tus estadísticas e historial de entrenamientos completados."]},{id:"and-menu",badge:"App Android · 2",icon:"⚙️",title:"Menú General (⋮ Esquina Superior Derecha)",summary:"Accede a Estadísticas, Importar/Exportar .wkt, Estudio Web, Apariencia, Idioma/Voz y este Manual.",steps:["🔥 Estadísticas y Racha: Revisa tus días consecutivos de entrenamiento y el historial de sesiones finalizadas.","📥 Importar rutina (.wkt): Carga en la App cualquier archivo .wkt creado en la Web o recibido por WhatsApp.","📤 Exportar rutina (.wkt): Permite seleccionar una o varias rutinas a la vez para exportarlas o hacer copia de seguridad.",`🌐 Abrir Estudio Web: Abre ${nn} directamente en el navegador.`,"🎨 Apariencia y Colores: Elige entre los temas Clásico, Cyberpunk, Fuego y Hielo o Alto Contraste, personaliza el color de cada fase y elige entre Modo Acentos (AMOLED) o Pantalla Completa Inmersiva.","🗣️ Idioma y Asistente de Voz: Cambia entre los 7 idiomas con sus banderas y pulsa «🔊 Probar» para escuchar la voz del entrenador.","📖 Manual de Instrucciones: Abre esta guía completa paso a paso dentro de la aplicación Android en tu idioma seleccionado."]},{id:"and-editor",badge:"App Android · 3",icon:"✏️",title:"Editor de Rutinas en el Celular y Rueda de Tiempo",summary:"Ajusta tiempos con el tambor circular, atajos rápidos y catálogo de GIFs 3D.",steps:["Toca el botón flotante «+» en la pantalla principal para crear una nueva rutina o el icono «✏️» en una existente.","Selector Circular de Tiempo (TimeWheelPicker): Desliza horas, minutos y segundos, o toca los chips rápidos inferiores (0s, 10s, 15s, 30s, 45s, 1m) para configurar en un instante.","Botón «Sin descanso»: Tócalo (o desliza horizontalmente la tarjeta de descanso) para dejar la pausa en 00:00.","Miniatura GIF del Ejercicio: Toca el recuadro de imagen a la izquierda del nombre del ejercicio para elegir cualquiera de los 40 GIFs 3D del catálogo o subir un GIF/imagen de la galería de tu teléfono."]},{id:"and-timer",badge:"App Android · 4",icon:"⏱️",title:"Temporizador Activo, Voz, Música y Segundo Plano",summary:"Entrena con alertas por voz, código de colores por fase, control de música y servicio continuo.",steps:["Código de colores automático (tema Clásico): Ámbar en Preparación, Verde en Trabajo activo («¡A ENTRENAR!») y Rojo en Descanso (personalizables en Apariencia).","Animación inteligente: Durante Trabajo activo el GIF 3D se anima dentro del anillo; durante Preparación, Descansos o Pausa queda congelado en la Posición A (postura inicial) para que te prepares con claridad.","Controles en vivo: Pausa/Reanuda (⏯), Salta al siguiente intervalo (⏭), Reinicia (🔄) o activa/silencia los pitidos (🔊) y el asistente de voz (🗣️) sin detener la rutina.","Control Multimedia y TV Cast: Controla tu música (anterior, play/pausa, siguiente y volumen deslizando verticalmente) o envía la pantalla a tu Smart TV con audio continuo sin cortes.","Funcionamiento con pantalla bloqueada: Gracias al Servicio en Segundo Plano, el temporizador y las indicaciones por voz nunca se detienen aunque apagues la pantalla o cambies de aplicación."]},{id:"and-compartir",badge:"App Android · 5",icon:"🔄",title:"Compartir e Importar entre Web, WhatsApp y Celular",summary:"Envía rutinas completas con tarjeta visual + archivo .wkt adjunto.",steps:["Desde la App Android a WhatsApp: Toca el icono de compartir en cualquier rutina y elige «Compartir tarjeta y .wkt (WhatsApp)». Se enviará en un solo paso la tarjeta visual PNG con las miniaturas 3D + el archivo .wkt + el texto resumen con iconos.","Recibir un archivo .wkt en el celular: Simplemente toca el archivo .wkt en WhatsApp o en tu carpeta de Descargas (o usa «⋮ → Importar rutina (.wkt)») y se importará con todos sus tiempos y animaciones GIF."]}]},en:{langCode:"en",title:"User Manual",subtitle:`Complete step-by-step guide for ${Ze} (Web) and Android App`,printBtn:"Print / PDF",printBtnShort:"PDF",printTitle:"Print or save the complete manual as PDF",webTab:"Web App Manual",androidTab:"Android App Manual",sectionsWord:"sections",searchPlaceholder:"🔍 Search manual (e.g. 3D GIF, save to PC, WhatsApp, voice, timers)...",noResults:i=>`No sections found for "${i}".`,tipLabel:"Tip:",footerText:`${Ze} & Android App • Compatible with`,footerCompat:"files and 3D GIFs",understoodBtn:"Got it",printWebHeading:`Part 1 · Web Application Manual (${Ze})`,printAndroidHeading:"Part 2 · Android Application Manual",printFooterNote:`${Ze} — ${nn}`,webSections:[{id:"web-inicio",badge:"Step 1",icon:"🚀",title:"Home Screen and Getting Started",summary:"Create a routine from scratch, open a .wkt file from your PC, explore examples, or download the Android App.",steps:["Click «+ New Routine» to open the editor with a blank template ready to configure.","Click «Open .wkt file» to load a routine previously saved anywhere on your computer or received via WhatsApp.","Click «Download Android App (.apk)» if you want to install the native app on your Android phone or tablet.","At the bottom of the home screen, click any sample routine (Classic Tabata, Boxing Rounds, or Full Body HIIT) to preview or edit it."],tip:"In the top-right corner you always have the Language selector with country flags and the «📖 Manual» button."},{id:"web-rutina",badge:"Step 2",icon:"📋",title:"Routine Settings and Name Validation",summary:"Configure the required name, author, category, sport, global cycles, and preparation countdown.",steps:["Routine Name (* Required): When creating a new routine, the field starts blank with the hint «e.g. HIIT / Tabata».","Validation before saving: If you try to save, preview, or share without a routine name, the field highlights in red and focuses automatically.","Author / Coach, Category, and Sport: Classify your workouts (e.g. Fitness, HIIT, Boxing, Strength) so you can filter them later in the Android App.","Global Cycles & Rest Between Cycles: Define how many times the entire circuit repeats and, when using more than 1 cycle, set the rest interval between cycles.","Preparation (sec): Initial amber countdown before starting the first exercise (5 seconds by default, or 0 to start immediately).","Multi-routine files: When opening a .wkt file exported from Android containing multiple routines, a top selector lets you switch between them while preserving all routines on save.","Live Metrics Bar: Displays Total Time, net Work Time (TUT), cumulative Rest, and Total Rounds in real time."]},{id:"web-ejercicios",badge:"Step 3",icon:"💪",title:"Exercise List, Rounds, and Intervals",summary:"Configure each exercise with its large GIF thumbnail, rounds, work duration, and rest periods.",steps:["Each card shows a large GIF thumbnail (96×96 / 112×112 px) on the left so you can clearly see the 3D exercise animation.","Rounds: Number of sets to perform for that exercise before moving to the next one.","Work (sec): Active work duration for each set (green).","Round Rest (sec): Rest between consecutive sets of the same exercise (red).","Final Rest (sec): Rest after completing all rounds of this exercise before starting the next exercise (amber).","Use the top-right buttons on each card to move up (↑), move down (↓), duplicate (📋), or delete (🗑️). Repeating exercise names is supported."]},{id:"web-catalogo-3d",badge:"Step 4",icon:"🎨",title:"40-GIF Catalog, 3D GIF Editor, and Save As New Name",summary:"Pick from 40 3D animations, customize any catalog GIF under a new name, or generate any exercise from scratch.",steps:["Pick from Catalog (40 exercises): Click the exercise thumbnail or «📚 GIF Catalog». Search by name or category and click any card to assign it.","Edit a Catalog GIF and save with a new name: Click «✏️ Edit 3D GIF / Rename» on the exercise (or «✏️ Edit 3D» under any catalog card) to open the 3D Editor preloaded with that animation.","In «🏷️ Save GIF / Exercise as:», enter the new name you want to assign (e.g. «Jump Squat» or «Diamond Push-ups»).","Customize Base Posture (Standing, Supine, Prone, Plank, Quadruped, Seated), Equipment (Dumbbells, Barbell, Kettlebell, Box, Gloves, Mat), Camera Angle, Speed, and Torso/Arms/Legs angles in Pose A (Start) and Pose B (End).","Generate any new exercise from text: Type any exercise in «✨ Base movement / Description» (e.g. «Alternating dead bug», «Single-leg glute bridge») and click «Generate pose».","Click «🎨 Save as ... and apply» to apply the GIF to the exercise and save it in «⭐ My Personal Catalog» inside the Catalog tab."],tip:"Enable «Move both arms identically (symmetric)» or «Move both legs identically» to edit bilateral movements in half the time."},{id:"web-guardar-gif-pc",badge:"Step 5",icon:"💾",title:"Save GIFs to Your PC to Build Your Own Catalog",summary:"Choose any folder on your computer to save each .gif file and reload them whenever you need.",steps:["On any exercise with an assigned GIF, click «💾 Save GIF to PC...» (also available as «💾 To PC» on catalog cards or inside the 3D Editor).","Your operating system's native «Save As...» dialog opens so you can freely choose the destination folder and .gif filename.","This lets you organize your own GIF folders on disk by muscle group or workout style.","To reuse a saved GIF from your PC in any routine, open the GIF selector and click the green «📂 Load GIF from a PC folder» button."]},{id:"web-guardar-whatsapp",badge:"Step 6",icon:"📲",title:"Save Routine (.wkt), Preview, and Share on WhatsApp",summary:"Save .wkt files to any folder and share them on WhatsApp with a visual card and icons.",steps:["Save Local (.wkt): Click «Save Local» in the editor top bar (or «Download (.wkt)» in Preview). The native «Save As...» dialog lets you pick the exact folder.","Preview (👁️): Shows the summary card with the Work vs. Rest ratio chart and the full exercise list with large GIF thumbnails.","Share via WhatsApp from PC: Clicking the green «Share WhatsApp» button automatically generates the Visual Card (.png) with 3D thumbnails and copies it to your clipboard.","In the WhatsApp modal you can: 1) Paste the visual card in chat with Ctrl + V (or save it as .png), 2) Save the .wkt file to attach to the chat, and 3) Click «Open WhatsApp with message» to send the summary with all icons and interactive link."]}],androidSections:[{id:"and-lista",badge:"Android App · 1",icon:"📱",title:"Main Routines Screen and Filters",summary:"Organize, search, favorite, and start your routines with a single tap.",steps:["Use the top search bar to find any routine by name, category, sport, or author.","Tap the horizontal filters (All, Favorites ⭐, HIIT, Tabata, Boxing, Strength) to narrow your routine list.","On each routine card, tap «▶ Start» to launch the timer, «⭐» to favorite, «✏️» to edit, «📋» to duplicate, «📤» to share, or «🗑️» to delete.","Tap the streak badge («🔥 Xd») in the top-right corner to view your workout stats and completed history."]},{id:"and-menu",badge:"Android App · 2",icon:"⚙️",title:"General Menu (⋮ Top-Right Corner)",summary:"Access Statistics, Import/Export .wkt, Web Studio, Appearance, Language/Voice, and this Manual.",steps:["🔥 Stats & Streak: Review your consecutive training days and history of completed sessions.","📥 Import routine (.wkt): Load any .wkt file created in the Web Studio or received on WhatsApp.","📤 Export routine (.wkt): Select one or multiple routines at once to export or back up.",`🌐 Open Web Studio: Launches ${nn} directly in your browser.`,"🎨 Appearance & Colors: Pick from Classic, Cyberpunk, Fire & Ice, or High Contrast themes, customize each phase color, and switch between Accent (AMOLED) or Full-Screen Immersive mode.","🗣️ Language & Voice Coach: Switch between all 7 languages with country flags and tap «🔊 Test» to preview the coach's voice.","📖 User Manual: Opens this complete step-by-step guide inside the Android app in your selected language."]},{id:"and-editor",badge:"Android App · 3",icon:"✏️",title:"Mobile Routine Editor and Time Wheel",summary:"Adjust intervals with the circular wheel picker, quick chips, and 3D GIF catalog.",steps:["Tap the floating «+» button on the main screen to create a new routine or «✏️» on an existing one.","Circular Time Picker (TimeWheelPicker): Scroll hours, minutes, and seconds, or tap the quick preset chips (0s, 10s, 15s, 30s, 45s, 1m) for instant setup.","«No rest» button: Tap it (or swipe the rest card horizontally) to set rest time to 00:00.","Exercise GIF Thumbnail: Tap the image box next to the exercise name to pick any of the 40 3D catalog GIFs or upload a GIF/image from your phone gallery."]},{id:"and-timer",badge:"Android App · 4",icon:"⏱️",title:"Active Timer, Voice, Music, and Background Mode",summary:"Train with voice cues, phase color coding, music controls, and uninterrupted background execution.",steps:["Automatic phase color coding (Classic theme): Amber for Prepare, Green for Active Work, and Red for Rest (fully customizable in Appearance).","Smart animation: During active Work the 3D GIF animates inside the timer ring; during Prepare, Rest, or Pause it freezes on Pose A (starting posture) so you can get ready clearly.","Live controls: Pause/Resume (⏯), Skip to next interval (⏭), Restart (🔄), or toggle beeps (🔊) and voice cues (🗣️) without stopping the workout.","Media Controls & TV Cast: Control your music player (previous, play/pause, next, and vertical volume slider) or cast your screen to a Smart TV with smooth, glitch-free audio.","Screen-off background service: Thanks to the Foreground Service, the timer and voice cues keep running accurately even if you lock the screen or switch apps."]},{id:"and-compartir",badge:"Android App · 5",icon:"🔄",title:"Share and Import Across Web, WhatsApp, and Phone",summary:"Send complete routines with a visual PNG card + attached .wkt file.",steps:["From Android App to WhatsApp: Tap Share on any routine card and select «Share card & .wkt (WhatsApp)». In one step it sends the visual PNG card with 3D thumbnails + the .wkt file + formatted text summary.","Receive a .wkt file on your phone: Tap the .wkt file in WhatsApp or your Downloads folder (or use «⋮ → Import routine (.wkt)») to import all intervals and GIF animations automatically."]}]},pt:{langCode:"pt",title:"Manual de Instruções",subtitle:`Guia completo passo a passo do ${Ze} (Web) e App Android`,printBtn:"Imprimir / PDF",printBtnShort:"PDF",printTitle:"Imprimir ou salvar o manual completo em PDF",webTab:"Manual App Web",androidTab:"Manual App Android",sectionsWord:"seções",searchPlaceholder:"🔍 Buscar no manual (ex. GIF 3D, salvar no PC, WhatsApp, voz, tempos)...",noResults:i=>`Nenhuma seção encontrada para "${i}".`,tipLabel:"Dica:",footerText:`${Ze} & App Android • Compatível com arquivos`,footerCompat:"e GIFs 3D",understoodBtn:"Entendido",printWebHeading:`Parte 1 · Manual do Aplicativo Web (${Ze})`,printAndroidHeading:"Parte 2 · Manual do Aplicativo Android",printFooterNote:`${Ze} — ${nn}`,webSections:[{id:"web-inicio",badge:"Passo 1",icon:"🚀",title:"Tela Inicial e Primeiros Passos",summary:"Crie uma rotina do zero, abra um arquivo .wkt do seu PC, explore exemplos ou baixe o App Android.",steps:["Clique em «+ Nova Rotina» para abrir o editor com um modelo em branco pronto para configurar.","Clique em «Abrir arquivo .wkt» para carregar uma rotina salva anteriormente no seu computador ou recebida pelo WhatsApp.","Clique em «Baixar App Android (.apk)» para instalar o aplicativo nativo no seu celular ou tablet Android.","Na parte inferior da tela inicial, clique em qualquer rotina de exemplo (Tabata Clássico, Rounds de Boxe ou HIIT Full Body) para visualizar ou editar."],tip:"No canto superior direito você sempre encontra o seletor de Idioma com bandeiras e o botão «📖 Manual»."},{id:"web-rutina",badge:"Passo 2",icon:"📋",title:"Configurar Dados da Rotina e Validação de Nome",summary:"Defina o nome obrigatório, autor, categoria, esporte, ciclos globais e tempo de preparação.",steps:["Nome da Rotina (* Obrigatório): Ao criar uma nova rotina, o campo começa em branco com a sugestão «Ex: HIIT / Tabata».","Validação antes de salvar: Se tentar salvar, visualizar ou compartilhar sem informar o nome da rotina, o campo ficará destacado em vermelho automaticamente.","Autor / Treinador, Categoria e Esporte: Permitem classificar seus treinos (ex. Fitness, HIIT, Boxe, Força) para filtrá-los depois no App Android.","Ciclos Globais e Pausa entre Ciclos: Defina quantas vezes o circuito inteiro se repetirá e, com mais de 1 ciclo, ajuste o descanso entre cada ciclo.","Preparação (seg): Contagem regressiva inicial em âmbar antes do primeiro exercício (5 segundos por padrão, ou 0 para iniciar imediatamente).","Arquivos com várias rotinas: Ao abrir um arquivo .wkt exportado do Android com várias rotinas, um seletor superior permite alternar entre elas mantendo todas ao salvar.","Barra de Métricas: Exibe em tempo real o Tempo Total, Trabalho líquido (TUT), Descanso acumulado e Total de Séries."]},{id:"web-ejercicios",badge:"Passo 3",icon:"💪",title:"Lista de Exercícios, Séries e Tempos",summary:"Configure cada exercício com miniatura GIF grande, séries, trabalho e descansos.",steps:["Cada cartão exibe à esquerda uma miniatura GIF grande (96×96 / 112×112 px) para visualizar claramente a animação 3D do exercício.","Séries: Quantidade de rounds desse exercício antes de avançar para o próximo.","Trabalho (seg): Duração ativa de cada série (verde).","Pausa Séries (seg): Descanso entre séries consecutivas do mesmo exercício (vermelho).","Pausa Final (seg): Descanso ao concluir todas as séries antes do próximo exercício (âmbar).","Use os botões no canto superior direito do cartão para mover acima (↑), abaixo (↓), duplicar (📋) ou excluir (🗑️). É permitido repetir nomes de exercícios."]},{id:"web-catalogo-3d",badge:"Passo 4",icon:"🎨",title:"Catálogo de 40 GIFs, Editor GIF 3D e Salvar com Outro Nome",summary:"Escolha entre 40 animações 3D, personalize qualquer GIF do catálogo com outro nome ou crie qualquer exercício do zero.",steps:["Escolher do Catálogo (40 exercícios): Clique na miniatura do exercício ou em «📚 Catálogo GIFs». Busque por nome ou categoria e clique no cartão desejado.","Editar um GIF do Catálogo e salvar com outro nome: Clique em «✏️ Editar GIF 3D / Renomear» no exercício (ou «✏️ Editar 3D» no catálogo) para abrir o Editor 3D já carregado.","No campo «🏷️ Salvar GIF / Exercício com o nome:», digite o novo nome desejado (ex. «Agachamento com Salto» ou «Flexão Diamante»).","Personalize Postura base (Em pé, Deitado, Prancha, 4 apoios, Sentado), Equipamento (Halteres, Barra, Kettlebell, Caixa, Luvas, Colchonete), Ângulo da Câmera, Velocidade e ângulos na Pose A (Início) e Pose B (Fim).","Criar exercício por texto: Digite qualquer descrição em «✨ Movimento base / Descrição» e clique em «Gerar pose».","Clique em «🎨 Salvar como ... e aplicar» para aplicar o GIF ao exercício e salvá-lo em «⭐ Meu Catálogo Pessoal»."],tip:"Ative «Mover ambos os braços iguais (simétrico)» ou «Mover ambas as pernas iguais» para editar exercícios bilaterais na metade do tempo."},{id:"web-guardar-gif-pc",badge:"Passo 5",icon:"💾",title:"Salvar GIFs no PC para Montar seu Próprio Catálogo",summary:"Escolha em qual pasta do computador salvar cada arquivo .gif e carregue-os quando quiser.",steps:["Em qualquer exercício com GIF, clique em «💾 Salvar GIF no PC...» (também disponível nos cartões do catálogo e dentro do Editor 3D).","A janela nativa «Salvar como...» do sistema será aberta para você escolher livremente a pasta e o nome do arquivo .gif.","Assim você pode organizar suas próprias pastas de GIFs no computador por grupo muscular ou treino.","Para reutilizar um GIF salvo no PC em qualquer rotina, abra o seletor de GIF e clique no botão verde «📂 Carregar GIF de uma pasta do PC»."]},{id:"web-guardar-whatsapp",badge:"Passo 6",icon:"📲",title:"Salvar Rotina (.wkt), Pré-visualização e WhatsApp",summary:"Salve arquivos .wkt na pasta desejada e compartilhe no WhatsApp com cartão visual e ícones.",steps:["Salvar Local (.wkt): Clique em «Salvar Local» na barra superior (ou «Baixar (.wkt)» na Pré-visualização) e escolha a pasta no diálogo «Salvar como...».","Pré-visualização (👁️): Mostra o cartão resumo com o gráfico Trabalho vs. Descanso e a lista completa de exercícios com miniaturas GIF grandes.","Compartilhar pelo WhatsApp no PC: Ao clicar em «Compartilhar WhatsApp», o Cartão Visual (.png) com miniaturas 3D é gerado e copiado automaticamente para a área de transferência.","Na janela do WhatsApp você pode: 1) Colar o cartão no chat com Ctrl + V (ou salvar como .png), 2) Salvar o arquivo .wkt para anexar, e 3) Clicar em «Abrir WhatsApp com a mensagem» para enviar o resumo com ícones e link interativo."]}],androidSections:[{id:"and-lista",badge:"App Android · 1",icon:"📱",title:"Tela Principal de Rotinas e Filtros",summary:"Organize, busque, marque favoritas e inicie suas rotinas com um toque.",steps:["Use a barra de busca superior para encontrar qualquer rotina por nome, categoria, esporte ou autor.","Toque nos filtros horizontais (Todas, Favoritas ⭐, HIIT, Tabata, Boxe, Força) para filtrar a lista.","Em cada cartão toque em «▶ Iniciar» para começar o timer, «⭐» para favoritar, «✏️» para editar, «📋» para duplicar, «📤» para compartilhar ou «🗑️» para excluir.","Toque no selo de sequência («🔥 Xd») no canto superior direito para ver suas estatísticas e histórico."]},{id:"and-menu",badge:"App Android · 2",icon:"⚙️",title:"Menu Geral (⋮ Canto Superior Direito)",summary:"Acesse Estatísticas, Importar/Exportar .wkt, Estúdio Web, Aparência, Idioma/Voz e este Manual.",steps:["🔥 Estatísticas e Sequência: Veja seus dias consecutivos de treino e o histórico de sessões concluídas.","📥 Importar rotina (.wkt): Carregue no App qualquer arquivo .wkt criado na Web ou recebido no WhatsApp.","📤 Exportar rotina (.wkt): Selecione uma ou várias rotinas para exportar ou fazer backup.",`🌐 Abrir Estúdio Web: Abre ${nn} diretamente no navegador.`,"🎨 Aparência e Cores: Escolha entre Clássico, Cyberpunk, Fogo e Gelo ou Alto Contraste, personalize as cores de cada fase e alterne entre Modo Acentos (AMOLED) ou Tela Cheia Imersiva.","🗣️ Idioma e Assistente de Voz: Alterne entre os 7 idiomas com bandeiras e toque em «🔊 Testar» para ouvir a voz do treinador.","📖 Manual de Instruções: Abre este guia completo passo a passo dentro do aplicativo no idioma selecionado."]},{id:"and-editor",badge:"App Android · 3",icon:"✏️",title:"Editor de Rotinas no Celular e Roda de Tempo",summary:"Ajuste tempos com o seletor circular, atalhos rápidos e catálogo de GIFs 3D.",steps:["Toque no botão flutuante «+» para criar uma nova rotina ou no ícone «✏️» para editar uma existente.","Seletor Circular de Tempo: Deslize horas, minutos e segundos, ou toque nos chips rápidos (0s, 10s, 15s, 30s, 45s, 1m) para configurar em um instante.","Botão «Sem descanso»: Toque nele (ou deslize o cartão de descanso) para definir a pausa em 00:00.","Miniatura GIF do Exercício: Toque no quadro de imagem à esquerda do nome para escolher um dos 40 GIFs 3D ou enviar um GIF/imagem da galeria do celular."]},{id:"and-timer",badge:"App Android · 4",icon:"⏱️",title:"Temporizador Ativo, Voz, Música e Segundo Plano",summary:"Treine com avisos de voz, cores por fase, controle de música e execução contínua.",steps:["Código de cores automático (tema Clássico): Âmbar em Preparação, Verde em Trabalho ativo e Vermelho em Descanso (personalizáveis em Aparência).","Animação inteligente: Durante o Trabalho ativo o GIF 3D fica animado no anel; durante Preparação, Descansos ou Pausa ele congela na Posição A (postura inicial) para você se preparar.","Controles ao vivo: Pausar/Retomar (⏯), Pular intervalo (⏭), Reiniciar (🔄) ou ativar/silenciar bipes (🔊) e voz (🗣️) sem parar o treino.","Controle de Mídia e TV Cast: Controle sua música (anterior, play/pausa, próxima e volume vertical) ou transmita a tela para a Smart TV com áudio limpo e sem cortes.","Segundo plano com tela bloqueada: O Serviço em Segundo Plano mantém o cronômetro e as instruções por voz funcionando com precisão mesmo com a tela apagada."]},{id:"and-compartir",badge:"App Android · 5",icon:"🔄",title:"Compartilhar e Importar entre Web, WhatsApp e Celular",summary:"Envie rotinas completas com cartão visual PNG + arquivo .wkt anexo.",steps:["Do App Android para o WhatsApp: Toque em Compartilhar em qualquer rotina e escolha «Compartilhar cartão e .wkt (WhatsApp)». Envia de uma só vez a imagem PNG com miniaturas 3D + o arquivo .wkt + texto formatado.","Receber um arquivo .wkt no celular: Toque no arquivo .wkt no WhatsApp ou na pasta Downloads (ou use «⋮ → Importar rotina (.wkt)») para importar todos os tempos e animações GIF."]}]},fr:{langCode:"fr",title:"Manuel d'Utilisation",subtitle:`Guide complet étape par étape pour ${Ze} (Web) et l'App Android`,printBtn:"Imprimer / PDF",printBtnShort:"PDF",printTitle:"Imprimer ou enregistrer le manuel complet en PDF",webTab:"Manuel App Web",androidTab:"Manuel App Android",sectionsWord:"sections",searchPlaceholder:"🔍 Rechercher dans le manuel (ex. GIF 3D, enregistrer sur PC, WhatsApp, voix)...",noResults:i=>`Aucune section trouvée pour « ${i} ».`,tipLabel:"Astuce :",footerText:`${Ze} & App Android • Compatible avec les fichiers`,footerCompat:"et les GIFs 3D",understoodBtn:"Compris",printWebHeading:`Partie 1 · Manuel de l'Application Web (${Ze})`,printAndroidHeading:"Partie 2 · Manuel de l'Application Android",printFooterNote:`${Ze} — ${nn}`,webSections:[{id:"web-inicio",badge:"Étape 1",icon:"🚀",title:"Écran d'Accueil et Premiers Pas",summary:"Créez une routine de zéro, ouvrez un fichier .wkt depuis votre PC, explorez les exemples ou téléchargez l'App Android.",steps:["Cliquez sur « + Nouvelle Routine » pour ouvrir l'éditeur avec un modèle vierge prêt à être configuré.","Cliquez sur « Ouvrir un fichier .wkt » pour charger une routine enregistrée sur votre ordinateur ou reçue sur WhatsApp.","Cliquez sur « Télécharger l'App Android (.apk) » pour installer l'application native sur votre téléphone ou tablette Android.","En bas de l'accueil, cliquez sur l'une des routines d'exemple (Tabata Classique, Rounds de Boxe ou HIIT Full Body) pour la prévisualiser ou la modifier."],tip:"En haut à droite, le sélecteur de Langue avec drapeaux et le bouton « 📖 Manuel » restent toujours accessibles."},{id:"web-rutina",badge:"Étape 2",icon:"📋",title:"Paramètres de la Routine et Validation du Nom",summary:"Définissez le nom obligatoire, l'auteur, la catégorie, le sport, les cycles globaux et le temps de préparation.",steps:["Nom de la Routine (* Obligatoire) : Lors de la création, le champ est vide avec la suggestion « Ex. : HIIT / Tabata ».","Validation avant enregistrement : Si vous tentez d'enregistrer, prévisualiser ou partager sans nom, le champ s'encadre en rouge automatiquement.","Auteur / Coach, Catégorie et Sport : Classez vos séances (ex. Fitness, HIIT, Boxe, Force) pour les filtrer ensuite dans l'App Android.","Cycles Globaux et Repos entre Cycles : Définissez le nombre de répétitions du circuit complet et, au-delà de 1 cycle, le temps de repos entre les cycles.","Préparation (sec) : Compte à rebours initial en ambre avant le premier exercice (5 secondes par défaut, ou 0 pour démarrer immédiatement).","Fichiers multi-routines : Lors de l'ouverture d'un .wkt contenant plusieurs routines exportées d'Android, un sélecteur en haut permet de naviguer entre elles sans en perdre aucune.","Barre de Métriques : Affiche en direct le Temps Total, le Travail net (TUT), le Repos cumulé et le Total des Séries."]},{id:"web-ejercicios",badge:"Étape 3",icon:"💪",title:"Liste des Exercices, Séries et Durées",summary:"Configurez chaque exercice avec sa grande miniature GIF, ses séries, son travail et ses repos.",steps:["Chaque carte affiche à gauche une grande miniature GIF (96×96 / 112×112 px) montrant clairement l'animation 3D.","Séries : Nombre de répétitions de l'exercice avant de passer au suivant.","Travail (sec) : Durée active de chaque série (vert).","Repos Séries (sec) : Pause entre deux séries consécutives du même exercice (rouge).","Repos Final (sec) : Pause après toutes les séries avant l'exercice suivant (ambre).","Utilisez les boutons en haut à droite de chaque carte pour monter (↑), descendre (↓), dupliquer (📋) ou supprimer (🗑️). Les noms d'exercices répétés sont autorisés."]},{id:"web-catalogo-3d",badge:"Étape 4",icon:"🎨",title:"Catalogue de 40 GIFs, Éditeur GIF 3D et Enregistrer Sous",summary:"Choisissez parmi 40 animations 3D, modifiez n'importe quel GIF du catalogue sous un nouveau nom ou créez un exercice de zéro.",steps:["Choisir dans le Catalogue (40 exercices) : Cliquez sur la miniature ou sur « 📚 Catalogue GIFs », cherchez par nom ou catégorie et cliquez sur une carte.","Modifier un GIF du Catalogue sous un autre nom : Cliquez sur « ✏️ Éditer GIF 3D / Renommer » (ou « ✏️ Éditer 3D » dans le catalogue) pour ouvrir l'Éditeur 3D préchargé.","Dans « 🏷️ Enregistrer le GIF / Exercice sous le nom : », saisissez le nouveau nom souhaité (ex. « Squat Sauté » ou « Pompes Diamant »).","Personnalisez la Posture de base (Debout, Sur le dos, Sur le ventre, Planche, 4 appuis, Assis), l'Équipement (Haltères, Barre, Kettlebell, Box, Gants, Tapis), la Caméra, la Vitesse et les angles Pose A / Pose B.","Créer un exercice à partir d'un texte : Saisissez une description dans « ✨ Mouvement de base / Description » puis cliquez sur « Générer pose ».","Cliquez sur « 🎨 Enregistrer sous ... et appliquer » pour l'appliquer à l'exercice et l'ajouter à « ⭐ Mon Catalogue Personnel »."],tip:"Activez « Bouger les deux bras à l'identique (symétrique) » ou « Bouger les deux jambes à l'identique » pour éditer deux fois plus vite."},{id:"web-guardar-gif-pc",badge:"Étape 5",icon:"💾",title:"Enregistrer les GIFs sur votre PC pour Créer votre Catalogue",summary:"Choisissez le dossier sur votre ordinateur pour sauvegarder chaque fichier .gif et les recharger à volonté.",steps:["Sur tout exercice ayant un GIF, cliquez sur « 💾 Enregistrer le GIF sur PC... » (également disponible dans le catalogue et l'Éditeur 3D).","La fenêtre native « Enregistrer sous... » s'ouvre pour choisir librement le dossier et le nom du fichier .gif.","Organisez ainsi vos propres dossiers de GIFs par groupe musculaire ou type d'entraînement.","Pour réutiliser un GIF stocké sur votre PC, ouvrez le sélecteur de GIF et cliquez sur « 📂 Charger un GIF depuis un dossier du PC »."]},{id:"web-guardar-whatsapp",badge:"Étape 6",icon:"📲",title:"Enregistrer (.wkt), Aperçu et Partage WhatsApp",summary:"Enregistrez vos fichiers .wkt dans le dossier choisi et partagez-les sur WhatsApp avec carte visuelle et icônes.",steps:["Enregistrer localement (.wkt) : Cliquez sur « Enregistrer Local » (ou « Télécharger (.wkt) » dans l'Aperçu) et choisissez le dossier de destination.","Aperçu (👁️) : Affiche la carte récapitulative avec le ratio Travail vs. Repos et la liste complète des exercices avec grandes miniatures GIF.","Partager par WhatsApp depuis le PC : Cliquez sur « Partager WhatsApp » pour générer la Carte Visuelle (.png) avec miniatures 3D et la copier dans le presse-papiers.","Dans la fenêtre WhatsApp : 1) Collez la carte avec Ctrl + V (ou sauvegardez-la en .png), 2) Enregistrez le fichier .wkt pour le joindre, et 3) Cliquez sur « Ouvrir WhatsApp avec le message » pour envoyer le résumé complet."]}],androidSections:[{id:"and-lista",badge:"App Android · 1",icon:"📱",title:"Écran Principal des Routines et Filtres",summary:"Organisez, recherchez, mettez en favori et démarrez vos routines en un geste.",steps:["Utilisez la barre de recherche en haut pour trouver une routine par nom, catégorie, sport ou auteur.","Touchez les filtres horizontaux (Toutes, Favoris ⭐, HIIT, Tabata, Boxe, Force) pour filtrer votre liste.","Sur chaque carte, touchez « ▶ Démarrer » pour lancer le chrono, « ⭐ » pour les favoris, « ✏️ » pour modifier, « 📋 » pour dupliquer, « 📤 » pour partager ou « 🗑️ » pour supprimer.","Touchez le badge de série (« 🔥 Xj ») en haut à droite pour consulter vos statistiques et votre historique."]},{id:"and-menu",badge:"App Android · 2",icon:"⚙️",title:"Menu Général (⋮ En Haut à Droite)",summary:"Accédez aux Statistiques, Importer/Exporter .wkt, Studio Web, Apparence, Langue/Voix et ce Manuel.",steps:["🔥 Statistiques et Série : Consultez vos jours consécutifs d'entraînement et l'historique des séances terminées.","📥 Importer routine (.wkt) : Chargez dans l'App tout fichier .wkt créé sur le Web ou reçu sur WhatsApp.","📤 Exporter routine (.wkt) : Sélectionnez une ou plusieurs routines pour les exporter ou sauvegarder.",`🌐 Ouvrir le Studio Web : Ouvre ${nn} directement dans le navigateur.`,"🎨 Apparence et Couleurs : Choisissez entre Classique, Cyberpunk, Feu et Glace ou Contraste Élevé, personnalisez chaque phase et passez du Mode Accents (AMOLED) au Plein Écran Immersif.","🗣️ Langue et Coach Vocal : Choisissez parmi les 7 langues avec drapeaux et appuyez sur « 🔊 Tester » pour écouter la voix.","📖 Manuel d'Utilisation : Ouvre ce guide complet étape par étape dans la langue sélectionnée."]},{id:"and-editor",badge:"App Android · 3",icon:"✏️",title:"Éditeur Mobile et Molette de Temps",summary:"Réglez les durées avec la molette circulaire, les raccourcis rapides et le catalogue de GIFs 3D.",steps:["Appuyez sur le bouton flottant « + » pour créer une routine ou sur « ✏️ » pour en modifier une.","Sélecteur Circulaire (TimeWheelPicker) : Faites défiler heures, minutes et secondes, ou touchez les puces rapides (0s, 10s, 15s, 30s, 45s, 1m).","Bouton « Sans repos » : Touchez-le (ou balayez la carte de repos) pour mettre la pause à 00:00.","Miniature GIF de l'Exercice : Touchez le cadre d'image à gauche du nom pour choisir parmi les 40 GIFs 3D ou importer un GIF/image depuis votre galerie."]},{id:"and-timer",badge:"App Android · 4",icon:"⏱️",title:"Chronomètre Actif, Voix, Musique et Arrière-Plan",summary:"Entraînez-vous avec annonces vocales, couleurs par phase, contrôle musical et service continu.",steps:["Code couleur automatique (thème Classique) : Ambre en Préparation, Vert en Travail actif et Rouge en Repos (personnalisable dans Apparence).","Animation intelligente : Pendant le Travail actif, le GIF 3D s'anime dans l'anneau ; en Préparation, Repos ou Pause, il reste figé en Position A (posture de départ).","Contrôles en direct : Pause/Reprendre (⏯), Intervalle suivant (⏭), Redémarrer (🔄), activer/couper les bips (🔊) et la voix (🗣️) en direct.","Contrôle Média et Cast TV : Pilotez votre musique (précédent, lecture/pause, suivant et volume vertical) ou diffusez sur votre Smart TV avec un audio fluide sans coupures.","Fonctionnement écran verrouillé : Le Service en Arrière-Plan maintient le chrono et la voix actifs avec précision même écran éteint."]},{id:"and-compartir",badge:"App Android · 5",icon:"🔄",title:"Partager et Importer entre Web, WhatsApp et Mobile",summary:"Envoyez des routines complètes avec carte visuelle PNG + fichier .wkt joint.",steps:["Depuis l'App Android vers WhatsApp : Touchez Partager sur une routine et choisissez « Partager carte et .wkt (WhatsApp) » pour envoyer en une fois l'image PNG 3D + le fichier .wkt + le résumé.","Recevoir un fichier .wkt sur mobile : Touchez simplement le fichier .wkt dans WhatsApp ou Téléchargements (ou via « ⋮ → Importer routine (.wkt) ») pour tout importer automatiquement."]}]},de:{langCode:"de",title:"Benutzerhandbuch",subtitle:`Vollständige Schritt-für-Schritt-Anleitung für ${Ze} (Web) & Android-App`,printBtn:"Drucken / PDF",printBtnShort:"PDF",printTitle:"Vollständiges Handbuch drucken oder als PDF speichern",webTab:"Web-App Handbuch",androidTab:"Android-App Handbuch",sectionsWord:"Abschnitte",searchPlaceholder:"🔍 Im Handbuch suchen (z. B. 3D-GIF, auf PC speichern, WhatsApp, Stimme)...",noResults:i=>`Keine Abschnitte für „${i}“ gefunden.`,tipLabel:"Tipp:",footerText:`${Ze} & Android-App • Kompatibel mit`,footerCompat:"Dateien & 3D-GIFs",understoodBtn:"Verstanden",printWebHeading:`Teil 1 · Handbuch der Web-App (${Ze})`,printAndroidHeading:"Teil 2 · Handbuch der Android-App",printFooterNote:`${Ze} — ${nn}`,webSections:[{id:"web-inicio",badge:"Schritt 1",icon:"🚀",title:"Startseite und Erste Schritte",summary:"Erstelle eine Routine von Grund auf, öffne eine .wkt-Datei vom PC, teste Beispiele oder lade die Android-App herunter.",steps:["Klicke auf «+ Neue Routine», um den Editor mit einer leeren Vorlage zu öffnen.","Klicke auf «.wkt-Datei öffnen», um eine zuvor gespeicherte oder per WhatsApp erhaltene Routine zu laden.","Klicke auf «Android-App herunterladen (.apk)», um die native App auf deinem Android-Smartphone oder -Tablet zu installieren.","Unten auf der Startseite kannst du Beispielroutinen (Klassisches Tabata, Boxrunden, Full-Body HIIT) direkt ansehen oder bearbeiten."],tip:"Oben rechts findest du jederzeit die Sprachauswahl mit Länderflaggen sowie die Schaltfläche «📖 Anleitung»."},{id:"web-rutina",badge:"Schritt 2",icon:"📋",title:"Routinedaten und Namensprüfung",summary:"Lege den Pflichtnamen, Autor, Kategorie, Sportart, globale Zyklen und Vorbereitungszeit fest.",steps:["Routinename (* Pflichtfeld): Beim Erstellen einer neuen Routine ist das Feld leer mit dem Hinweis «z. B. HIIT / Tabata».","Prüfung vor dem Speichern: Fehlt der Routinename beim Speichern, Vorschau oder Teilen, wird das Feld rot hervorgehoben und fokussiert.","Autor / Trainer, Kategorie & Sportart: Ordne deine Workouts (z. B. Fitness, HIIT, Boxen, Kraft), um sie später in der Android-App zu filtern.","Globale Zyklen & Zykluspause: Bestimme, wie oft der gesamte Zirkel wiederholt wird, und stelle bei mehr als 1 Zyklus die Pause dazwischen ein.","Vorbereitung (Sek): Bernsteinfarbener Start-Countdown vor der ersten Übung (Standard 5 Sekunden oder 0 für Sofortstart).","Dateien mit mehreren Routinen: Öffnest du eine aus Android exportierte .wkt-Datei mit mehreren Routinen, erlaubt eine Auswahlleiste oben den Wechsel, ohne andere Routinen zu verlieren.","Live-Metrikleiste: Zeigt Gesamtzeit, reine Trainingszeit (TUT), Gesamtpause und Gesamtrunden in Echtzeit."]},{id:"web-ejercicios",badge:"Schritt 3",icon:"💪",title:"Übungsliste, Runden und Zeiten",summary:"Konfiguriere jede Übung mit großer GIF-Vorschau, Runden, Trainings- und Pausenzeiten.",steps:["Jede Karte zeigt links eine große GIF-Miniatur (96×96 / 112×112 px), in der die 3D-Animation klar erkennbar ist.","Runden: Anzahl der Sätze dieser Übung vor dem Wechsel zur nächsten.","Training (Sek): Aktive Belastungszeit pro Satz (grün).","Rundenpause (Sek): Pause zwischen zwei Sätzen derselben Übung (rot).","Endpause (Sek): Pause nach allen Runden vor Beginn der nächsten Übung (bernstein).","Über die Buttons oben rechts auf jeder Karte kannst du Übungen nach oben (↑), unten (↓) verschieben, duplizieren (📋) oder löschen (🗑️). Doppelte Übungsnamen sind erlaubt."]},{id:"web-catalogo-3d",badge:"Schritt 4",icon:"🎨",title:"40-GIF-Katalog, 3D-GIF-Editor und Unter Neuem Namen Speichern",summary:"Wähle aus 40 3D-Animationen, passe Katalog-GIFs unter neuem Namen an oder erstelle Übungen per Text.",steps:["Aus Katalog wählen (40 Übungen): Klicke auf die Miniatur oder «📚 GIF-Katalog», suche nach Name oder Kategorie und wähle eine Karte.","Katalog-GIF bearbeiten und umbenennen: Klicke auf «✏️ 3D-GIF bearbeiten / Umbenennen» (oder «✏️ 3D bearbeiten» im Katalog), um den 3D-Editor mit der Animation zu öffnen.","Gib unter «🏷️ GIF / Übung speichern als:» den neuen Namen ein (z. B. «Sprungkniebeuge» oder «Diamant-Liegestütze»).","Passe Grundhaltung (Stehend, Rückenlage, Bauchlage, Plank, Vierfüßler, Sitzend), Ausrüstung (Kurzhanteln, Langhantel, Kettlebell, Box, Handschuhe, Matte), Kamerawinkel, Geschwindigkeit sowie Pose A und Pose B an.","Neue Übung per Text erstellen: Gib eine Beschreibung unter «✨ Basisbewegung / Beschreibung» ein und klicke auf «Pose generieren».","Klicke auf «🎨 Speichern als ... und anwenden», um das GIF zuzuweisen und in «⭐ Mein persönlicher Katalog» zu sichern."],tip:"Aktiviere «Beide Arme symmetrisch bewegen» oder «Beide Beine symmetrisch bewegen», um bilaterale Übungen doppelt so schnell zu bearbeiten."},{id:"web-guardar-gif-pc",badge:"Schritt 5",icon:"💾",title:"GIFs auf dem PC Speichern für Deinen Eigenen Katalog",summary:"Wähle einen beliebigen Ordner auf deinem PC zum Speichern jeder .gif-Datei und lade sie jederzeit wieder.",steps:["Klicke bei einer Übung mit GIF auf «💾 GIF auf PC speichern...» (auch im Katalog und im 3D-Editor verfügbar).","Der native «Speichern unter...»-Dialog öffnet sich, damit du Ordner und Dateinamen frei wählen kannst.","So kannst du eigene GIF-Ordner nach Muskelgruppe oder Trainingsart auf deiner Festplatte verwalten.","Um ein gespeichertes GIF wiederzuverwenden, öffne die GIF-Auswahl und klicke auf «📂 GIF aus PC-Ordner laden»."]},{id:"web-guardar-whatsapp",badge:"Schritt 6",icon:"📲",title:"Routine (.wkt) Speichern, Vorschau und WhatsApp-Teilen",summary:"Speichere .wkt-Dateien im Wunschordner und teile sie per WhatsApp mit Bildkarte und Symbolen.",steps:["Lokal speichern (.wkt): Klicke auf «Lokal speichern» (oder «Herunterladen (.wkt)» in der Vorschau) und wähle den Zielordner.","Vorschau (👁️): Zeigt die Übersichtskarte mit dem Verhältnis Training vs. Pause sowie alle Übungen mit großen GIF-Vorschauen.","Per WhatsApp vom PC teilen: Ein Klick auf «WhatsApp teilen» erzeugt automatisch die Bildkarte (.png) mit 3D-Miniaturen und kopiert sie in die Zwischenablage.","Im WhatsApp-Fenster kannst du: 1) Die Karte mit Strg + V in den Chat einfügen (oder als .png speichern), 2) die .wkt-Datei zum Anhängen speichern und 3) «WhatsApp mit Nachricht öffnen» klicken."]}],androidSections:[{id:"and-lista",badge:"Android-App · 1",icon:"📱",title:"Hauptbildschirm der Routinen und Filter",summary:"Organisiere, suche, favorisiere und starte deine Routinen mit einem Tipp.",steps:["Nutze die Suchleiste oben, um Routinen nach Name, Kategorie, Sportart oder Autor zu finden.","Tippe auf die horizontalen Filter (Alle, Favoriten ⭐, HIIT, Tabata, Boxen, Kraft), um gezielt zu filtern.","Tippe auf jeder Karte auf «▶ Starten» für den Timer, «⭐» für Favoriten, «✏️» zum Bearbeiten, «📋» zum Duplizieren, «📤» zum Teilen oder «🗑️» zum Löschen.","Tippe oben rechts auf das Serien-Abzeichen («🔥 Xd»), um Statistiken und Trainingsverlauf anzusehen."]},{id:"and-menu",badge:"Android-App · 2",icon:"⚙️",title:"Hauptmenü (⋮ Oben Rechts)",summary:"Zugriff auf Statistiken, .wkt Import/Export, Web-Studio, Design, Sprache/Stimme und dieses Handbuch.",steps:["🔥 Statistiken & Serie: Prüfe deine aufeinanderfolgenden Trainingstage und abgeschlossene Einheiten.","📥 Routine importieren (.wkt): Lade jede im Web erstellte oder über WhatsApp empfangene .wkt-Datei.","📤 Routine exportieren (.wkt): Wähle eine oder mehrere Routinen gleichzeitig zum Export oder Backup.",`🌐 Web-Studio öffnen: Öffnet ${nn} direkt im Browser.`,"🎨 Design & Farben: Wähle zwischen Klassisch, Cyberpunk, Feuer & Eis oder Hoher Kontrast, passe Phasenfarben an und wechsle zwischen Akzent- (AMOLED) und Vollbildmodus.","🗣️ Sprache & Sprachcoach: Wechsle zwischen allen 7 Sprachen mit Flaggen und tippe auf «🔊 Testen» für eine Hörprobe.","📖 Benutzerhandbuch: Öffnet diese komplette Anleitung direkt in der App in deiner gewählten Sprache."]},{id:"and-editor",badge:"Android-App · 3",icon:"✏️",title:"Mobiler Routinen-Editor und Zeitrad",summary:"Stelle Zeiten mit dem runden Zeitrad, Schnell-Chips und dem 3D-GIF-Katalog ein.",steps:["Tippe auf «+» zum Erstellen einer neuen Routine oder auf «✏️» bei einer vorhandenen.","Kreis-Zeitauswahl (TimeWheelPicker): Scrolle Stunden, Minuten und Sekunden oder tippe auf Schnellwerte (0s, 10s, 15s, 30s, 45s, 1m).","Button «Keine Pause»: Tippe darauf (oder wische die Pausenkarte), um die Pause auf 00:00 zu setzen.","Übungs-GIF: Tippe auf das Bildfeld links neben dem Namen, um eines der 40 3D-GIFs zu wählen oder ein GIF/Bild aus deiner Galerie hochzuladen."]},{id:"and-timer",badge:"Android-App · 4",icon:"⏱️",title:"Aktiver Timer, Stimme, Musik und Hintergrundbetrieb",summary:"Trainiere mit Sprachansagen, Phasenfarben, Musiksteuerung und stabilem Hintergrunddienst.",steps:["Automatische Phasenfarben (Klassisch): Bernstein für Vorbereitung, Grün für aktives Training und Rot für Pause (anpassbar unter Design).","Intelligente Animation: Während aktivem Training läuft das 3D-GIF im Ring; bei Vorbereitung, Pause oder Stopp friert es sauber in Position A (Ausgangshaltung) ein.","Live-Steuerung: Pause/Fortsetzen (⏯), Nächstes Intervall (⏭), Neustart (🔄) sowie Signaltöne (🔊) und Sprache (🗣️) jederzeit umschalten.","Mediensteuerung & TV-Cast: Steuere deine Musik (Zurück, Play/Pause, Weiter, vertikale Lautstärke) oder übertrage den Bildschirm ruckelfrei mit klarem Ton auf deinen Smart-TV.","Betrieb bei gesperrtem Bildschirm: Dank Vordergrunddienst laufen Timer und Sprachansagen auch bei ausgeschaltetem Display präzise weiter."]},{id:"and-compartir",badge:"Android-App · 5",icon:"🔄",title:"Teilen und Importieren zwischen Web, WhatsApp & Handy",summary:"Sende komplette Routinen mit PNG-Übersichtskarte + angehängter .wkt-Datei.",steps:["Von Android zu WhatsApp: Tippe auf Teilen und wähle «Karte & .wkt teilen (WhatsApp)». In einem Schritt werden PNG-Karte mit 3D-Miniaturen + .wkt-Datei + Text gesendet.","Eine .wkt-Datei empfangen: Tippe einfach in WhatsApp oder Downloads auf die .wkt-Datei (oder nutze «⋮ → Routine importieren (.wkt)»), um alle Zeiten und GIFs automatisch zu importieren."]}]},it:{langCode:"it",title:"Manuale di Istruzioni",subtitle:`Guida completa passo dopo passo per ${Ze} (Web) e App Android`,printBtn:"Stampa / PDF",printBtnShort:"PDF",printTitle:"Stampa o salva il manuale completo in PDF",webTab:"Manuale App Web",androidTab:"Manuale App Android",sectionsWord:"sezioni",searchPlaceholder:"🔍 Cerca nel manuale (es. GIF 3D, salva su PC, WhatsApp, voce, tempi)...",noResults:i=>`Nessuna sezione trovata per "${i}".`,tipLabel:"Consiglio:",footerText:`${Ze} & App Android • Compatibile con file`,footerCompat:"e GIF 3D",understoodBtn:"Capito",printWebHeading:`Parte 1 · Manuale dell'Applicazione Web (${Ze})`,printAndroidHeading:"Parte 2 · Manuale dell'Applicazione Android",printFooterNote:`${Ze} — ${nn}`,webSections:[{id:"web-inicio",badge:"Passo 1",icon:"🚀",title:"Schermata Iniziale e Primi Passi",summary:"Crea una routine da zero, apri un file .wkt dal PC, esplora gli esempi o scarica l'App Android.",steps:["Clicca su «+ Nuova Routine» per aprire l'editor con un modello vuoto pronto da configurare.","Clicca su «Apri file .wkt» per caricare una routine salvata sul computer o ricevuta su WhatsApp.","Clicca su «Scarica App Android (.apk)» per installare l'app nativa sul tuo telefono o tablet Android.","In basso nella schermata iniziale puoi cliccare su qualsiasi routine di esempio (Tabata Classico, Round di Boxe o HIIT Full Body) per visualizzarla o modificarla."],tip:"In alto a destra trovi sempre il selettore della Lingua con le bandiere e il pulsante «📖 Manuale»."},{id:"web-rutina",badge:"Passo 2",icon:"📋",title:"Dati della Routine e Validazione del Nome",summary:"Imposta il nome obbligatorio, autore, categoria, sport, cicli globali e conto alla rovescia iniziale.",steps:["Nome della Routine (* Obbligatorio): Creando una nuova routine, il campo parte vuoto con il suggerimento «Es: HIIT / Tabata».","Validazione prima del salvataggio: Se provi a salvare, visualizzare o condividere senza nome, il campo si evidenzia in rosso automaticamente.","Autore / Coach, Categoria e Sport: Classifica i tuoi allenamenti (es. Fitness, HIIT, Boxe, Forza) per filtrarli facilmente nell'App Android.","Cicli Globali e Pausa tra Cicli: Imposta quante volte ripetere l'intero circuito e, con più di 1 ciclo, definisci il recupero tra un ciclo e il successivo.","Preparazione (sec): Conto alla rovescia iniziale ambra prima del primo esercizio (5 secondi di default, oppure 0 per iniziare subito).","File multi-routine: Aprendo un file .wkt esportato da Android con più routine, un selettore in alto consente di passare dall'una all'altra conservandole tutte al salvataggio.","Barra delle Metriche: Mostra in tempo reale Tempo Totale, Lavoro netto (TUT), Recupero totale e Round Totali."]},{id:"web-ejercicios",badge:"Passo 3",icon:"💪",title:"Elenco Esercizi, Round e Tempi",summary:"Configura ogni esercizio con miniatura GIF grande, round, lavoro e recuperi.",steps:["Ogni scheda mostra a sinistra una miniatura GIF grande (96×96 / 112×112 px) per vedere chiaramente l'animazione 3D.","Round: Numero di serie per quell'esercizio prima di passare al successivo.","Lavoro (sec): Durata attiva di ogni serie (verde).","Pausa Round (sec): Recupero tra serie consecutive dello stesso esercizio (rosso).","Pausa Finale (sec): Recupero al termine di tutti i round prima dell'esercizio successivo (ambra).","Usa i pulsanti in alto a destra su ogni scheda per spostare su (↑), giù (↓), duplicare (📋) o eliminare (🗑️). I nomi ripetuti sono consentiti."]},{id:"web-catalogo-3d",badge:"Passo 4",icon:"🎨",title:"Catalogo di 40 GIF, Editor GIF 3D e Salva con Nuovo Nome",summary:"Scegli tra 40 animazioni 3D, modifica qualsiasi GIF del catalogo salvandola con un altro nome o crea esercizi da testo.",steps:["Scegli dal Catalogo (40 esercizi): Clicca sulla miniatura o su «📚 Catalogo GIF», cerca per nome o categoria e seleziona una scheda.","Modifica una GIF del Catalogo e rinominala: Clicca su «✏️ Modifica GIF 3D / Rinomina» (o «✏️ Modifica 3D» nel catalogo) per aprire l'Editor 3D precaricato.","Nel campo «🏷️ Salva GIF / Esercizio con il nome:» digita il nuovo nome desiderato (es. «Jump Squat» o «Piegamenti Diamante»).","Personalizza Postura base (In piedi, Supino, Prono, Plank, Quadrupedia, Seduto), Attrezzatura (Manubri, Bilanciere, Kettlebell, Box, Guantoni, Tappetino), Angolo Camera, Velocità e angoli in Posa A e Posa B.","Crea qualsiasi esercizio da testo: Scrivi una descrizione in «✨ Movimento base / Descrizione» e clicca su «Genera posa».","Clicca su «🎨 Salva come ... e applica» per applicare la GIF all'esercizio e aggiungerla a «⭐ Il Mio Catalogo Personale»."],tip:"Attiva «Muovi entrambe le braccia uguali (simmetrico)» o «Muovi entrambe le gambe uguali» per dimezzare i tempi di modifica."},{id:"web-guardar-gif-pc",badge:"Passo 5",icon:"💾",title:"Salva le GIF sul PC per Creare il Tuo Catalogo",summary:"Scegli la cartella del computer dove salvare ogni file .gif e ricaricali quando vuoi.",steps:["Su qualsiasi esercizio con GIF, clicca su «💾 Salva GIF su PC...» (disponibile anche nel catalogo e dentro l'Editor 3D).","Si aprirà la finestra nativa «Salva con nome...» per scegliere liberamente cartella e nome del file .gif.","Potrai così organizzare sul disco le tue cartelle di GIF per gruppo muscolare o tipo di allenamento.","Per riutilizzare una GIF salvata sul PC, apri il selettore GIF e clicca sul pulsante verde «📂 Carica GIF da una cartella del PC»."]},{id:"web-guardar-whatsapp",badge:"Passo 6",icon:"📲",title:"Salva Routine (.wkt), Anteprima e Condivisione WhatsApp",summary:"Salva i file .wkt nella cartella desiderata e condividili su WhatsApp con scheda visiva e icone.",steps:["Salva in locale (.wkt): Clicca su «Salva Locale» nella barra in alto (o «Scarica (.wkt)» in Anteprima) e scegli la cartella di destinazione.","Anteprima (👁️): Mostra la scheda riepilogativa con il grafico Lavoro vs. Recupero e l'elenco completo degli esercizi con miniature GIF grandi.","Condividi su WhatsApp da PC: Cliccando su «Condividi WhatsApp», viene generata la Scheda Visiva (.png) con miniature 3D e copiata negli appunti.","Nella finestra WhatsApp puoi: 1) Incollare la scheda in chat con Ctrl + V (o salvarla in .png), 2) Salvare il file .wkt da allegare e 3) Cliccare su «Apri WhatsApp con il messaggio»."]}],androidSections:[{id:"and-lista",badge:"App Android · 1",icon:"📱",title:"Schermata Principale delle Routine e Filtri",summary:"Organizza, cerca, aggiungi ai preferiti e avvia le tue routine con un solo tocco.",steps:["Usa la barra di ricerca in alto per trovare una routine per nome, categoria, sport o autore.","Tocca i filtri orizzontali (Tutte, Preferiti ⭐, HIIT, Tabata, Boxe, Forza) per filtrare l'elenco.","Su ogni scheda tocca «▶ Avvia» per partire, «⭐» per i preferiti, «✏️» per modificare, «📋» per duplicare, «📤» per condividere o «🗑️» per eliminare.","Tocca il badge della serie («🔥 Xg») in alto a destra per consultare statistiche e cronologia."]},{id:"and-menu",badge:"App Android · 2",icon:"⚙️",title:"Menu Generale (⋮ In Alto a Destra)",summary:"Accedi a Statistiche, Importa/Esporta .wkt, Studio Web, Aspetto, Lingua/Voce e questo Manuale.",steps:["🔥 Statistiche e Serie: Controlla i giorni consecutivi di allenamento e lo storico delle sessioni completate.","📥 Importa routine (.wkt): Carica nell'App qualsiasi file .wkt creato sul Web o ricevuto su WhatsApp.","📤 Esporta routine (.wkt): Seleziona una o più routine contemporaneamente per esportarle o fare un backup.",`🌐 Apri Studio Web: Apre ${nn} direttamente nel browser.`,"🎨 Aspetto e Colori: Scegli tra Classico, Cyberpunk, Fuoco e Ghiaccio o Alto Contrasto, personalizza i colori di ogni fase e alterna tra Modalità Accenti (AMOLED) e Schermo Intero Immersivo.","🗣️ Lingua e Assistente Vocale: Cambia tra le 7 lingue con bandiere e tocca «🔊 Prova» per ascoltare la voce.","📖 Manuale di Istruzioni: Apre questa guida completa passo dopo passo nella lingua selezionata."]},{id:"and-editor",badge:"App Android · 3",icon:"✏️",title:"Editor Routine su Smartphone e Ruota del Tempo",summary:"Regola i tempi con il selettore circolare, i tasti rapidi e il catalogo di GIF 3D.",steps:["Tocca il pulsante flottante «+» per creare una nuova routine o «✏️» su una esistente.","Selettore Circolare del Tempo (TimeWheelPicker): Scorri ore, minuti e secondi oppure tocca i chip rapidi (0s, 10s, 15s, 30s, 45s, 1m).","Pulsante «Nessuna pausa»: Toccalo (o scorri la scheda pausa) per impostare il recupero su 00:00.","Miniatura GIF dell'Esercizio: Tocca il riquadro a sinistra del nome per scegliere una delle 40 GIF 3D o caricare una GIF/immagine dalla galleria."]},{id:"and-timer",badge:"App Android · 4",icon:"⏱️",title:"Timer Attivo, Voce, Musica e Background",summary:"Allenati con guida vocale, colori per fase, controlli musicali e funzionamento continuo.",steps:["Codice colore automatico (tema Classico): Ambra in Preparazione, Verde in Lavoro attivo e Rosso in Pausa (personalizzabili in Aspetto).","Animazione intelligente: Durante il Lavoro attivo la GIF 3D si anima nell'anello; durante Preparazione, Recupero o Pausa resta ferma in Posizione A (postura iniziale).","Controlli live: Pausa/Riprendi (⏯), Salta intervallo (⏭), Riavvia (🔄), attiva/disattiva segnali acustici (🔊) e voce (🗣️) in tempo reale.","Controlli Media e TV Cast: Gestisci la tua musica (precedente, play/pausa, successiva e volume verticale) o trasmetti lo schermo alla Smart TV con audio fluido e senza interruzioni.","Funzionamento a schermo spento: Grazie al Servizio in Background, timer e voce continuano con precisione anche bloccando il telefono."]},{id:"and-compartir",badge:"App Android · 5",icon:"🔄",title:"Condividi e Importa tra Web, WhatsApp e Smartphone",summary:"Invia routine complete con scheda visiva PNG + file .wkt allegato.",steps:["Dall'App Android a WhatsApp: Tocca Condividi su una routine e scegli «Condividi scheda e .wkt (WhatsApp)» per inviare in un solo passo immagine PNG 3D + file .wkt + riepilogo.","Ricevere un file .wkt sul telefono: Tocca il file .wkt in WhatsApp o in Download (oppure usa «⋮ → Importa routine (.wkt)») per importare tempi e animazioni GIF automaticamente."]}]}};function rx(i){const e=(i||"es").split("-")[0].toLowerCase();return Fl[e]||Fl.es}function Yt(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ax(i,e,t){const n=i.steps.map((a,s)=>`<li><span class="step-num">${s+1}</span><span>${Yt(a)}</span></li>`).join(""),r=i.tip?`<div class="tip"><strong>💡 ${Yt(t)}</strong> ${Yt(i.tip)}</div>`:"";return`
    <article class="card card-${e}">
      <div class="card-head">
        <span class="card-icon">${Yt(i.icon)}</span>
        <div class="card-titles">
          <span class="badge badge-${e}">${Yt(i.badge)}</span>
          <h3>${Yt(i.title)}</h3>
          <p class="summary">${Yt(i.summary)}</p>
        </div>
      </div>
      <ol class="steps">${n}</ol>
      ${r}
    </article>
  `}function sx(i,e){const t=e==="web",n=t?i.webSections:i.androidSections,r=t?i.webTab:i.androidTab,a=t?"💻":"📱",s=t?"#059669":"#0284c7",o=n.map(d=>ax(d,e,i.tipLabel)).join("");return`<!DOCTYPE html>
<html lang="${Yt(i.langCode)}">
<head>
  <meta charset="UTF-8" />
  <title>${Yt(r)} — ${Yt(Ze)}</title>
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
    <h1>${a} ${Yt(r)}</h1>
    <p>${Yt(i.title)} · ${Yt(i.subtitle)}</p>
  </header>

  <section>
    ${o}
  </section>

  <footer class="doc-footer">
    ${Yt(i.printFooterNote)}
  </footer>
</body>
</html>`}const ox=({open:i,onClose:e,langKey:t})=>{const[n,r]=we.useState("web"),[a,s]=we.useState(""),[o,d]=we.useState({}),l=we.useMemo(()=>rx(t),[t]),u=n==="web"?l.webSections:l.androidSections,c=we.useMemo(()=>{const b=a.trim().toLowerCase();return b?u.filter(m=>m.title.toLowerCase().includes(b)||m.summary.toLowerCase().includes(b)||m.steps.some(g=>g.toLowerCase().includes(b))||m.tip&&m.tip.toLowerCase().includes(b)):u},[u,a]);if(!i)return null;const h=b=>{d(m=>({...m,[b]:m[b]===!1}))},p=()=>{var y;const b=sx(l,n),m=document.createElement("iframe");m.style.position="fixed",m.style.right="0",m.style.bottom="0",m.style.width="0",m.style.height="0",m.style.border="0",m.setAttribute("aria-hidden","true"),document.body.appendChild(m);const g=()=>{m.parentNode&&m.parentNode.removeChild(m)},_=m.contentDocument||((y=m.contentWindow)==null?void 0:y.document),M=m.contentWindow;_&&M?(_.open(),_.write(b),_.close(),M.addEventListener("afterprint",g,{once:!0}),window.setTimeout(()=>{try{M.focus(),M.print()}catch{window.print()}finally{window.setTimeout(g,6e4)}},150)):(g(),window.print())},x=n==="web"?l.webTab:l.androidTab;return f.jsx("div",{className:"manual-print-overlay fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5",onClick:e,children:f.jsxs("div",{className:"manual-print-dialog bg-slate-900 border border-slate-700 rounded-3xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden",onClick:b=>b.stopPropagation(),children:[f.jsxs("div",{className:"flex items-center justify-between px-5 py-4 border-b border-slate-800 bg-slate-950/60",children:[f.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[f.jsx("span",{className:"w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shrink-0",children:f.jsx(Il,{size:20})}),f.jsxs("div",{className:"min-w-0",children:[f.jsx("h2",{className:"text-lg sm:text-xl font-black text-white tracking-tight truncate",children:l.title}),f.jsx("p",{className:"text-xs text-slate-400 truncate sm:whitespace-normal",children:l.subtitle})]})]}),f.jsxs("div",{className:"flex items-center gap-2 shrink-0 no-print",children:[f.jsxs("button",{type:"button",onClick:p,className:"flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition cursor-pointer",title:`${l.printBtn} — ${x}`,children:[f.jsx("span",{children:"🖨️"}),f.jsx("span",{className:"hidden sm:inline",children:l.printBtn}),f.jsx("span",{className:"sm:hidden",children:l.printBtnShort})]}),f.jsx("button",{type:"button",onClick:e,className:"w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold flex items-center justify-center cursor-pointer",children:"×"})]})]}),f.jsxs("div",{className:"no-print px-5 pt-3.5 pb-3 bg-slate-950/80 border-b border-slate-800 space-y-3",children:[f.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[f.jsxs("button",{type:"button",onClick:()=>r("web"),className:`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold border transition flex items-center justify-center gap-2 cursor-pointer ${n==="web"?"bg-emerald-500/15 border-emerald-400 text-emerald-300 shadow-sm":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:[f.jsxs("span",{children:["💻 ",l.webTab]}),f.jsxs("span",{className:"text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300",children:[l.webSections.length," ",l.sectionsWord]})]}),f.jsxs("button",{type:"button",onClick:()=>r("android"),className:`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold border transition flex items-center justify-center gap-2 cursor-pointer ${n==="android"?"bg-cyan-500/15 border-cyan-400 text-cyan-300 shadow-sm":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:[f.jsxs("span",{children:["📱 ",l.androidTab]}),f.jsxs("span",{className:"text-[10px] px-1.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300",children:[l.androidSections.length," ",l.sectionsWord]})]})]}),f.jsx("input",{type:"text",value:a,onChange:b=>s(b.target.value),placeholder:l.searchPlaceholder,className:"w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"})]}),f.jsx("div",{className:"manual-print-body p-5 overflow-y-auto flex-1 space-y-3",children:c.length===0?f.jsx("div",{className:"text-center py-8 text-slate-400 text-sm",children:l.noResults(a)}):c.map(b=>{const m=o[b.id]!==!1;return f.jsxs("div",{className:"manual-print-card bg-slate-950/90 border border-slate-800 rounded-2xl overflow-hidden transition",children:[f.jsxs("button",{type:"button",onClick:()=>h(b.id),className:"w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-slate-900/80 transition cursor-pointer",children:[f.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[f.jsx("span",{className:"text-2xl shrink-0",children:b.icon}),f.jsxs("div",{className:"min-w-0",children:[f.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[f.jsx("span",{className:`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border ${n==="web"?"bg-emerald-500/15 text-emerald-400 border-emerald-500/30":"bg-cyan-500/15 text-cyan-300 border-cyan-500/30"}`,children:b.badge}),f.jsx("h3",{className:"text-sm sm:text-base font-black text-white",children:b.title})]}),f.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:b.summary})]})]}),f.jsx("span",{className:"no-print text-slate-400 text-xs font-bold shrink-0",children:m?"▴":"▾"})]}),m&&f.jsxs("div",{className:"px-4 pb-4 pt-1 border-t border-slate-800/80 space-y-2.5",children:[f.jsx("ol",{className:"space-y-2 text-xs sm:text-sm text-slate-200 list-decimal list-inside",children:b.steps.map((g,_)=>f.jsx("li",{className:"leading-relaxed bg-slate-900/70 border border-slate-800/90 rounded-xl px-3 py-2",children:g},_))}),b.tip&&f.jsxs("div",{className:"bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-3.5 py-2.5 text-xs text-emerald-300 font-medium",children:["💡 ",f.jsx("strong",{children:l.tipLabel})," ",b.tip]})]})]},b.id)})}),f.jsxs("div",{className:"no-print px-5 py-3 border-t border-slate-800 bg-slate-950/70 flex items-center justify-between gap-2",children:[f.jsxs("span",{className:"text-[11px] text-slate-400",children:[l.footerText," ",f.jsx("code",{className:"text-emerald-400 font-mono",children:".wkt"})," ",l.footerCompat]}),f.jsx("button",{type:"button",onClick:e,className:"px-4 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black transition cursor-pointer shrink-0",children:l.understoodBtn})]})]})})},lx=({open:i,initialTab:e,t=Tn.es,onClose:n})=>{const[r,a]=we.useState(e),[s,o]=we.useState(""),[d,l]=we.useState("all"),[u,c]=we.useState(null),[h,p]=we.useState(()=>Mn()),x=we.useRef(!1);we.useEffect(()=>{i&&(a(e),p(Mn()))},[i,e]);const b=we.useMemo(()=>{const M=s.trim().toLowerCase();return _n.filter(y=>d!=="all"&&y.discipline!==d?!1:M?y.label.toLowerCase().includes(M)||y.category.toLowerCase().includes(M)||y.key.toLowerCase().includes(M)||qr(y.discipline,t).toLowerCase().includes(M)||Xr(y.muscleGroup,t).toLowerCase().includes(M)||Kr(y.equipment,t).toLowerCase().includes(M):!0)},[s,d,t]),m=we.useMemo(()=>{const M=s.trim().toLowerCase();return M?h.filter(y=>y.label.toLowerCase().includes(M)||y.category.toLowerCase().includes(M)):h},[h,s]);if(!i)return null;const g=M=>{c(M),setTimeout(()=>c(null),3500)},_=async(M,y)=>{try{const E=await Gl(M,y);E&&g(`${t.gifSavedNotice||"💾 GIF guardado"}: ${E}`)}catch(E){console.error(E)}};return f.jsx("div",{className:"fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4",onMouseDown:M=>{x.current=M.target===M.currentTarget},onClick:M=>{x.current&&M.target===M.currentTarget&&n(),x.current=!1},children:f.jsxs("div",{className:"bg-slate-900 border border-slate-700 rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden",onClick:M=>M.stopPropagation(),children:[f.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-b border-slate-800",children:[f.jsxs("div",{className:"flex items-center gap-2",children:[f.jsx("button",{type:"button",onClick:()=>{p(Mn()),a("gallery")},className:`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${r==="gallery"?"bg-cyan-500/20 text-cyan-300 border border-cyan-500/40":"bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-700/60"}`,children:t.gifGalleryBtn||"🖼️ Galería de GIF"}),f.jsx("button",{type:"button",onClick:()=>a("creator3d"),className:`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${r==="creator3d"?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/40":"bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-700/60"}`,children:t.gifEditorBtn||"🎨 Editor de GIF 3D"})]}),f.jsx("button",{type:"button",onClick:n,className:"w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-bold flex items-center justify-center transition cursor-pointer","aria-label":"Cerrar",children:"✕"})]}),f.jsxs("div",{className:"flex-1 overflow-y-auto p-4 sm:p-5 space-y-4",children:[u&&f.jsx("div",{className:"px-3.5 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold",children:u}),r==="creator3d"?f.jsx(Qc,{initialExerciseName:"",t,standalone:!0,onApplyGif:()=>{p(Mn())}}):f.jsxs(f.Fragment,{children:[f.jsx("input",{type:"text",value:s,onChange:M=>o(M.target.value),placeholder:t.searchExercisePlaceholder||"Buscar ejercicio (ej. burpees, boxeo, plancha)...",className:"w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"}),f.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[f.jsxs("button",{type:"button",onClick:()=>l("all"),className:`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${d==="all"?"bg-cyan-500 text-slate-950":"bg-slate-800/90 text-slate-300 hover:bg-slate-700 border border-slate-700/70"}`,children:[t.allDisciplinesLabel||"Todos"," (",_n.length,")"]}),Ol.map(M=>{const y=_n.filter(C=>C.discipline===M).length,E=d===M;return f.jsxs("button",{type:"button",onClick:()=>l(M),className:`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${E?"bg-cyan-500 text-slate-950":"bg-slate-800/90 text-slate-300 hover:bg-slate-700 border border-slate-700/70"}`,children:[qr(M,t)," (",y,")"]},M)})]}),m.length>0&&f.jsxs("div",{className:"space-y-2",children:[f.jsx("div",{className:"flex items-center justify-between",children:f.jsxs("span",{className:"text-xs font-extrabold uppercase tracking-wider text-cyan-400",children:["⭐ ",t.myCatalogTitle||"Mi Catálogo Personal"," (",m.length,")"]})}),f.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3",children:m.map(M=>f.jsxs("div",{className:"rounded-xl p-2.5 border border-cyan-500/40 bg-slate-950/90 flex flex-col items-center gap-2 relative",children:[f.jsx("button",{type:"button",onClick:()=>{p(kl(M.id))},title:t.deleteFromCatalogTitle||"Eliminar de Mi Catálogo",className:"absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white text-xs font-bold flex items-center justify-center cursor-pointer",children:"×"}),f.jsx("img",{src:M.mediaData,alt:M.label,className:"w-24 h-24 rounded-xl object-contain bg-[#101827] border border-slate-800"}),f.jsx("span",{className:"text-xs font-bold text-cyan-200 leading-tight line-clamp-2 text-center",children:M.label}),f.jsx("button",{type:"button",onClick:()=>void _(M.mediaData,M.label),className:"w-full py-1.5 px-2 rounded-lg bg-slate-800 hover:bg-cyan-500/20 text-cyan-300 text-[11px] font-bold transition cursor-pointer",title:t.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:t.saveGifBtn||"💾 Guardar GIF"})]},M.id))})]}),f.jsxs("div",{children:[f.jsx("div",{className:"flex items-center justify-between mb-2",children:f.jsxs("span",{className:"text-xs font-extrabold uppercase tracking-wider text-slate-400",children:[t.integratedCatalog||"Catálogo integrado"," (",b.length,")"]})}),b.length===0?f.jsx("p",{className:"text-xs text-slate-500 text-center py-6",children:t.noSearchResults||"No se encontraron resultados."}):f.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3",children:b.map(M=>f.jsxs("div",{className:"rounded-xl p-2.5 border border-slate-800 hover:border-slate-700 bg-slate-950/90 flex flex-col items-center gap-2 transition",children:[f.jsx("img",{src:M.url,alt:M.label,loading:"lazy",className:"w-24 h-24 rounded-xl object-contain bg-[#101827] border border-slate-800"}),f.jsxs("div",{className:"text-center space-y-1",children:[f.jsx("span",{className:"block text-xs font-bold text-slate-100 leading-tight line-clamp-2",children:M.label}),f.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-1",children:[f.jsx("span",{className:"text-[9px] font-semibold px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300",children:Xr(M.muscleGroup,t)}),f.jsx("span",{className:"text-[9px] font-medium px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800",children:Kr(M.equipment,t)})]})]}),f.jsx("button",{type:"button",onClick:()=>void _(M.url,M.label),className:"w-full py-1.5 px-2 rounded-lg bg-slate-800 hover:bg-cyan-500/20 text-cyan-300 text-[11px] font-bold transition cursor-pointer",title:t.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:t.saveGifBtn||"💾 Guardar GIF"})]},M.key))})]})]})]})]})})},cx=()=>{const[i,e]=we.useState(()=>Co()),[t,n]=we.useState(0),[r,a]=we.useState(!1),[s,o]=we.useState(null),[d,l]=we.useState("welcome"),[u,c]=we.useState(()=>localStorage.getItem("timer_lang_tag")||"SYSTEM"),[h,p]=we.useState(null),[x,b]=we.useState(!1),[m,g]=we.useState(null),_=we.useRef(null),M=we.useRef("preview"),y=we.useMemo(()=>p0(u),[u]),E=Tn[y]||Tn.es,C=P=>{localStorage.setItem("timer_lang_tag",P),c(P)},v=P=>{var ae;const V=(((ae=P.routines[0])==null?void 0:ae.name)||"rutina").toLowerCase().replace(/\s+/g,"_")||"rutina",re=new Blob([JSON.stringify(P,null,2)],{type:"application/octet-stream"}),se=URL.createObjectURL(re),H=document.createElement("a");H.href=se,H.download=`${V}.wkt`,H.click(),URL.revokeObjectURL(se)},A=async P=>{var ae;const re=`${(((ae=P.routines[0])==null?void 0:ae.name)||"rutina").trim().toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"rutina"}.wkt`,se=JSON.stringify(P,null,2),H=window;if(typeof H.showSaveFilePicker=="function")try{const le=await H.showSaveFilePicker({suggestedName:re,types:[{description:"Rutina de entrenamiento (.wkt)",accept:{"application/json":[".wkt"],"application/octet-stream":[".wkt"]}}]}),Re=await le.createWritable();return await Re.write(se),await Re.close(),h&&p(de=>de?{...de,wktSavedName:le.name}:null),!0}catch(le){if((le==null?void 0:le.name)==="AbortError")return!1}return v(P),h&&p(le=>le?{...le,wktSavedName:re}:null),!0},N=()=>{h!=null&&h.cardObjectUrl&&URL.revokeObjectURL(h.cardObjectUrl),p(null)};we.useEffect(()=>{const P=new URLSearchParams(window.location.search),z=P.get("wkt"),V=P.get("mode"),re=P.get("dl");if(z){const se=l0(z);se&&(e(se),n(0),a(!0),l(V==="edit"?"editor":"preview"),o0(se).then(H=>{e(H),re==="1"&&setTimeout(()=>v(H),350)}))}},[]);const L=P=>{var z;M.current=P,o(null),(z=_.current)==null||z.click()},I=async P=>{var V;const z=(V=P.target.files)==null?void 0:V[0];if(P.target.value="",!!z){if(!z.name.toLowerCase().endsWith(".wkt")){o(E.invalidWktErr||"El archivo seleccionado no tiene un formato .wkt válido.");return}try{const re=await z.text(),se=JSON.parse(re);if(!Hc(se)){o(E.invalidWktErr||"El archivo seleccionado no tiene un formato .wkt válido.");return}const H=Hs(se);e(H),n(0),a(!1),o(null),l(M.current)}catch{o(E.readWktErr||"No se pudo leer el archivo .wkt seleccionado.")}}},B=()=>{window.location.href=jc(i)},j=()=>{A(i)},F=(P,z=0)=>{const V=z>=0&&z<P.routines.length?z:0,re=P.routines[V],se=er(re),H=c0(se.totalSeconds),ae=re.exercises.length,le=E.exercisesWord||"ejercicios",Re=E.waShareLine||"📎 Toca la tarjeta o este enlace para abrir la rutina y descargar el archivo .wkt:",de=Vc(P,Dl,!0);return`🔥 ¡${re.name}! • ⏱️ ${H} • 💪 ${ae} ${le}
${Re}
${de}`},q=async(P=i)=>{const z=t>=0&&t<P.routines.length?t:0,V=P.routines[z],re=V.name.toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"rutina",se=JSON.stringify(P,null,2),H=new File([se],`${re}.wkt`,{type:"application/octet-stream"}),ae=F(P,z),le=await qc(P,E,z);if(/Android|iPhone|iPad|iPod/i.test(navigator.userAgent||"")&&le&&typeof navigator.canShare=="function"){const $e=new File([le],`${re}_card.png`,{type:"image/png"});if(navigator.canShare({files:[$e,H]}))try{await navigator.share({title:V.name,text:ae,files:[$e,H]});return}catch(Be){if((Be==null?void 0:Be.name)==="AbortError")return}}let de=!1;if(le&&navigator.clipboard&&typeof ClipboardItem<"u")try{await navigator.clipboard.write([new ClipboardItem({"image/png":le})]),de=!0}catch{de=!1}h!=null&&h.cardObjectUrl&&URL.revokeObjectURL(h.cardObjectUrl);const Fe=le?URL.createObjectURL(le):null;p({workout:P,safeName:re,messageText:ae,cardBlob:le,cardObjectUrl:Fe,copiedToClipboard:de,wktSavedName:null})},$=async()=>{if(!(!(h!=null&&h.cardBlob)||!navigator.clipboard||typeof ClipboardItem>"u"))try{await navigator.clipboard.write([new ClipboardItem({"image/png":h.cardBlob})]),p(P=>P?{...P,copiedToClipboard:!0}:null)}catch{}},k=async()=>{if(!(h!=null&&h.cardBlob))return;const P=`${h.safeName}_card.png`,z=window;if(typeof z.showSaveFilePicker=="function")try{const H=await(await z.showSaveFilePicker({suggestedName:P,types:[{description:"Imagen PNG (.png)",accept:{"image/png":[".png"]}}]})).createWritable();await H.write(h.cardBlob),await H.close();return}catch(se){if((se==null?void 0:se.name)==="AbortError")return}const V=URL.createObjectURL(h.cardBlob),re=document.createElement("a");re.href=V,re.download=P,re.click(),URL.revokeObjectURL(V)},G=()=>{if(!h)return;const P=`https://api.whatsapp.com/send?text=${encodeURIComponent(h.messageText)}`;window.open(P,"_blank")};return f.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950",children:[f.jsx("input",{ref:_,type:"file",accept:".wkt",onChange:I,className:"hidden"}),f.jsxs("header",{className:"max-w-4xl mx-auto w-full px-4 pt-3 flex items-center justify-between gap-2",children:[f.jsx("div",{children:d==="editor"&&f.jsx("button",{type:"button",onClick:()=>l("welcome"),className:"px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/80 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer",children:f.jsx("span",{children:E.homeBtn||"🏠 Inicio"})})}),f.jsxs("div",{className:"flex items-center gap-2",children:[f.jsxs("button",{type:"button",onClick:()=>b(!0),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-emerald-500/50 text-slate-200 text-xs font-bold shadow-sm transition cursor-pointer",title:E.manualBtn||"Manual",children:[f.jsx(Il,{size:15,className:"text-emerald-400 shrink-0"}),f.jsx("span",{children:E.manualBtn||"Manual"})]}),f.jsx(ix,{langTag:u,resolvedLangKey:y,label:E.languageLabel||"Idioma",systemLanguageName:E.systemLanguage,systemLanguageDesc:E.systemLanguageDesc,onChangeLang:C})]})]}),f.jsx(ox,{open:x,onClose:()=>b(!1),langKey:y}),f.jsx(lx,{open:m!==null,initialTab:m||"gallery",t:E,onClose:()=>g(null)}),r&&f.jsxs("div",{className:"bg-emerald-500/10 border-b border-emerald-500/20 text-emerald-400 py-2 px-4 mt-2 flex items-center justify-center gap-3 text-xs font-medium",children:[f.jsx("span",{children:E.sharedBanner||"✨ Rutina cargada desde enlace compartido."}),f.jsx("button",{type:"button",onClick:()=>l(d==="preview"?"editor":"preview"),className:"px-2.5 py-0.5 rounded-md bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-bold transition cursor-pointer",children:d==="preview"?E.editRoutineBtn:E.previewModeBtn})]}),f.jsx("main",{className:"flex-1",children:d==="welcome"?f.jsx("div",{className:"max-w-2xl mx-auto px-4 py-8",children:f.jsxs("div",{className:"bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-center",children:[f.jsx("div",{className:"flex justify-center mb-4",children:f.jsx(Wr,{className:"w-20 h-20 shadow-xl rounded-2xl"})}),f.jsx("h1",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight",children:E.appTitle}),f.jsx("p",{className:"text-sm sm:text-base text-slate-400 mt-2 max-w-md mx-auto",children:E.welcomeDesc||"Diseña, personaliza y comparte tus rutinas de entrenamiento cronometradas (.wkt)"}),f.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3 mt-7",children:[f.jsx("button",{type:"button",onClick:()=>{e(Co()),n(0),o(null),l("editor")},className:"w-full py-4 px-5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-2xl text-base shadow-lg shadow-emerald-500/20 transition cursor-pointer",children:E.newRoutineBtn||"+ Nueva Rutina"}),f.jsxs("button",{type:"button",onClick:()=>L("preview"),className:"w-full py-4 px-5 bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 font-bold rounded-2xl text-base transition flex items-center justify-center gap-2 cursor-pointer",children:[f.jsx(Ll,{size:20}),f.jsx("span",{children:E.openWktBtn||"Abrir archivo .wkt"})]})]}),f.jsxs("a",{href:`./${jr}`,download:jr,className:"mt-3 w-full py-3.5 px-5 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.99] text-white font-black rounded-2xl text-sm sm:text-base shadow-lg shadow-indigo-500/20 transition flex items-center justify-center gap-2 cursor-pointer text-center",children:[f.jsx(Wr,{className:"w-6 h-6 shrink-0"}),f.jsx("span",{children:E.downloadApkBtn||"Descargar App Android (.apk)"})]}),f.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3",children:[f.jsx("button",{type:"button",onClick:()=>g("gallery"),className:"w-full py-2.5 px-4 bg-slate-900/90 hover:bg-slate-800 text-cyan-300 border border-slate-700/80 hover:border-cyan-500/50 font-bold rounded-xl text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer",children:f.jsx("span",{children:E.gifGalleryBtn||"🖼️ Galería de GIF"})}),f.jsx("button",{type:"button",onClick:()=>g("creator3d"),className:"w-full py-2.5 px-4 bg-slate-900/90 hover:bg-slate-800 text-emerald-300 border border-slate-700/80 hover:border-emerald-500/50 font-bold rounded-xl text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer",children:f.jsx("span",{children:E.gifEditorBtn||"🎨 Editor de GIF 3D"})})]}),s&&f.jsxs("p",{className:"mt-3 text-xs text-rose-400 font-semibold",children:["⚠️ ",s]}),f.jsxs("div",{className:"mt-8 pt-6 border-t border-slate-800/90 text-left",children:[f.jsx("h2",{className:"text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3",children:E.examplesTitle||"⚡ O explora una rutina de ejemplo:"}),f.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:fd.map(P=>{const z=P.workout.routines[0],V=er(z);return f.jsxs("button",{type:"button",onClick:()=>{e(Hs(JSON.parse(JSON.stringify(P.workout)))),n(0),l("preview")},className:"text-left bg-slate-950/90 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-4 transition cursor-pointer",children:[f.jsxs("span",{className:"text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",children:[P.badgeIcon," ",P.workout.category]}),f.jsx("h3",{className:"text-base font-black text-white mt-1.5",children:z.name}),f.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:["⏱️ ",yt(V.totalSeconds)," • 💪"," ",z.exercises.length," ",E.exercisesWord||"ejercicios"]})]},P.id)})})]})]})}):d==="preview"?f.jsx(tx,{workout:i,t:E,activeRoutineIndex:t,onSelectRoutineIndex:n,onOpenInApp:B,onEditInWeb:()=>l("editor"),onDownloadWkt:j,onShareWhatsApp:()=>void q(i),onGoHome:()=>l("welcome")}):f.jsx(ex,{initialWorkout:i,activeRoutineIndex:t,onSelectRoutineIndex:n,t:E,onWorkoutChange:e,onSaveFile:A,onOpenFile:()=>L("editor"),onPreviewRoutine:()=>l("preview"),onShareWhatsApp:q})}),h&&f.jsx("div",{className:"fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4",onClick:N,children:f.jsxs("div",{className:"bg-slate-900 border border-slate-700 rounded-3xl max-w-xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden",onClick:P=>P.stopPropagation(),children:[f.jsxs("div",{className:"flex items-center justify-between px-5 py-4 border-b border-slate-800",children:[f.jsxs("div",{className:"flex items-center gap-2.5",children:[f.jsx("span",{className:"w-8 h-8 rounded-xl bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] flex items-center justify-center",children:f.jsx(Vr,{className:"w-4 h-4"})}),f.jsxs("div",{children:[f.jsx("h3",{className:"text-base font-black text-white",children:E.shareWhatsApp}),f.jsx("p",{className:"text-xs text-slate-400",children:E.waCardSubtitle||"Tarjeta visual + archivo .wkt + mensaje con iconos"})]})]}),f.jsx("button",{type:"button",onClick:N,className:"w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold flex items-center justify-center cursor-pointer",children:"×"})]}),f.jsxs("div",{className:"p-5 space-y-4 overflow-y-auto flex-1",children:[h.cardObjectUrl&&f.jsxs("div",{className:"space-y-2",children:[f.jsxs("div",{className:"flex items-center justify-between",children:[f.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-emerald-400",children:E.waStep1||"1. Tarjeta visual de la rutina"}),h.copiedToClipboard&&f.jsx("span",{className:"text-[11px] font-bold text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 rounded-full",children:E.waCopiedBadge||"✓ Copiada al portapapeles (Ctrl + V en WhatsApp)"})]}),f.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-2.5 flex justify-center max-h-64 overflow-y-auto",children:f.jsx("img",{src:h.cardObjectUrl,alt:"Tarjeta de rutina",className:"max-w-full h-auto rounded-xl border border-slate-800"})}),f.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[f.jsx("button",{type:"button",onClick:$,className:"py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition cursor-pointer",children:E.waCopyBtn||"📋 Copiar imagen al portapapeles"}),f.jsx("button",{type:"button",onClick:k,className:"py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition cursor-pointer",children:E.waSavePngBtn||"🖼️ Guardar tarjeta (.png)..."})]})]}),f.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5 space-y-2",children:[f.jsxs("div",{className:"flex items-center justify-between",children:[f.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-cyan-400",children:E.waStep2||"2. Archivo de rutina (.wkt) para adjuntar"}),h.wktSavedName&&f.jsxs("span",{className:"text-[11px] font-bold text-cyan-300",children:["✓ ",E.savedAs||"Guardado",": ",h.wktSavedName]})]}),f.jsxs("button",{type:"button",onClick:()=>void A(h.workout),className:"w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold text-xs border border-cyan-500/30 transition flex items-center justify-center gap-2 cursor-pointer",children:[f.jsx(Nl,{size:15}),f.jsxs("span",{children:[E.waSaveWktBtn||"Elegir dónde guardar",' "',h.safeName,'.wkt"...']})]})]}),f.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5 space-y-2",children:[f.jsx("span",{className:"block text-xs font-extrabold uppercase tracking-wider text-slate-400",children:E.waStep3||"3. Mensaje para WhatsApp (con iconos)"}),f.jsx("pre",{className:"text-xs text-slate-200 whitespace-pre-wrap font-sans bg-slate-900/90 border border-slate-800 rounded-xl p-3 leading-relaxed",children:h.messageText})]}),f.jsxs("button",{type:"button",onClick:G,className:"w-full py-3.5 px-5 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 font-black text-sm shadow-lg shadow-[#25D366]/20 transition flex items-center justify-center gap-2 cursor-pointer",children:[f.jsx(Vr,{className:"w-5 h-5"}),f.jsx("span",{children:E.waOpenBtn||"Abrir WhatsApp con este mensaje"})]})]})]})}),f.jsxs("footer",{className:"border-t border-slate-900 py-4 text-center text-xs text-slate-500",children:[E.appTitle," • ",E.subtitle]})]})};document.title=Ze;pd(document.getElementById("root")).render(f.jsx(we.StrictMode,{children:f.jsx(cx,{})}));
