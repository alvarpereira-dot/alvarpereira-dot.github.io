import{B as hd,a as ft,S as fd,j as p,C as No,T as Qn,F as pd,r as ce,A as md,b as gd,c as xd,d as bd,R as vd,e as Wr,f as zl,g as Gl,W as jr,D as _d,P as Io,h as Hl,i as qr,k as rn,l as Vl,m as Sd,L as yd,n as Md}from"./LanguageSelector-h_9V8dPW.js";const Wl={id:"",name:"Ejercicio 1",workDurationSeconds:30,roundCount:3,restBetweenRoundsSeconds:15,restAfterExerciseSeconds:30};function Do(){return{format:"wkt",version:1,category:"Fitness",sport:"Fitness",routines:[{name:"",author:"",category:"Fitness",sport:"Fitness",routineCycles:1,restBetweenRoutinesSeconds:0,prepareDurationSeconds:5,exercises:[{...Wl,id:"ex-"+Date.now()}]}]}}const wd=[{id:"tabata-clasico",badgeIcon:"⚡",workout:{format:"wkt",version:1,category:"Tabata",sport:"HIIT",routines:[{name:"Tabata Clásico (20/10)",author:"",routineCycles:1,restBetweenRoutinesSeconds:0,prepareDurationSeconds:10,exercises:[{id:"ex-tab-1",name:"Flexiones",workDurationSeconds:20,roundCount:4,restBetweenRoundsSeconds:10,restAfterExerciseSeconds:15,mediaRef:"preset:pushups"},{id:"ex-tab-2",name:"Sentadillas",workDurationSeconds:20,roundCount:4,restBetweenRoundsSeconds:10,restAfterExerciseSeconds:0,mediaRef:"preset:squats"}]}]}},{id:"rondas-boxeo",badgeIcon:"🥊",workout:{format:"wkt",version:1,category:"Combate",sport:"Boxeo",routines:[{name:"Rondas de Boxeo",author:"",routineCycles:1,restBetweenRoutinesSeconds:0,prepareDurationSeconds:10,exercises:[{id:"ex-box-1",name:"Sombra de Boxeo",workDurationSeconds:180,roundCount:2,restBetweenRoundsSeconds:60,restAfterExerciseSeconds:60,mediaRef:"preset:shadow_boxing"},{id:"ex-box-2",name:"Saco Pesado",workDurationSeconds:180,roundCount:2,restBetweenRoundsSeconds:60,restAfterExerciseSeconds:0,mediaRef:"preset:heavy_bag"}]}]}},{id:"hiit-full-body",badgeIcon:"🔥",workout:{format:"wkt",version:1,category:"Cardio / HIIT",sport:"Fitness",routines:[{name:"HIIT Full Body",author:"",routineCycles:1,restBetweenRoutinesSeconds:0,prepareDurationSeconds:10,exercises:[{id:"ex-hiit-1",name:"Burpees",workDurationSeconds:30,roundCount:3,restBetweenRoundsSeconds:15,restAfterExerciseSeconds:30,mediaRef:"preset:burpees"},{id:"ex-hiit-2",name:"Zancadas",workDurationSeconds:30,roundCount:3,restBetweenRoundsSeconds:15,restAfterExerciseSeconds:30,mediaRef:"preset:lunges"},{id:"ex-hiit-3",name:"Plancha Isométrica",workDurationSeconds:30,roundCount:3,restBetweenRoundsSeconds:15,restAfterExerciseSeconds:0,mediaRef:"preset:plank"}]}]}}],jl="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$";function Ad(i){return i===null||i===""?"":Rd(i,6,t=>jl.charAt(t))}function Ed(i){return i===null||i===""?null:(i=i.replace(/ /g,"+"),Cd(i.length,32,e=>Td(jl,i.charAt(e))))}function Td(i,e){return i.indexOf(e)}function Rd(i,e,t){let n,r;const a={},s={};let o="",d="",l="",u=2,c=3,h=2,f="",x=0,v=0;for(let m=0;m<i.length;m+=1)if(o=i.charAt(m),Object.prototype.hasOwnProperty.call(a,o)||(a[o]=c++,s[o]=!0),d=l+o,Object.prototype.hasOwnProperty.call(a,d))l=d;else{if(Object.prototype.hasOwnProperty.call(s,l)){if(l.charCodeAt(0)<256){for(n=0;n<h;n++)x=x<<1,v===e-1?(v=0,f+=t(x),x=0):v++;for(r=l.charCodeAt(0),n=0;n<8;n++)x=x<<1|r&1,v===e-1?(v=0,f+=t(x),x=0):v++,r=r>>1}else{for(r=1,n=0;n<h;n++)x=x<<1|r,v===e-1?(v=0,f+=t(x),x=0):v++,r=0;for(r=l.charCodeAt(0),n=0;n<16;n++)x=x<<1|r&1,v===e-1?(v=0,f+=t(x),x=0):v++,r=r>>1}u--,u===0&&(u=Math.pow(2,h),h++),delete s[l]}else for(r=a[l],n=0;n<h;n++)x=x<<1|r&1,v===e-1?(v=0,f+=t(x),x=0):v++,r=r>>1;u--,u===0&&(u=Math.pow(2,h),h++),a[d]=c++,l=String(o)}if(l!==""){if(Object.prototype.hasOwnProperty.call(s,l)){if(l.charCodeAt(0)<256){for(n=0;n<h;n++)x=x<<1,v===e-1?(v=0,f+=t(x),x=0):v++;for(r=l.charCodeAt(0),n=0;n<8;n++)x=x<<1|r&1,v===e-1?(v=0,f+=t(x),x=0):v++,r=r>>1}else{for(r=1,n=0;n<h;n++)x=x<<1|r,v===e-1?(v=0,f+=t(x),x=0):v++,r=0;for(r=l.charCodeAt(0),n=0;n<16;n++)x=x<<1|r&1,v===e-1?(v=0,f+=t(x),x=0):v++,r=r>>1}u--,u===0&&(u=Math.pow(2,h),h++),delete s[l]}else for(r=a[l],n=0;n<h;n++)x=x<<1|r&1,v===e-1?(v=0,f+=t(x),x=0):v++,r=r>>1;u--,u===0&&(u=Math.pow(2,h),h++)}for(r=2,n=0;n<h;n++)x=x<<1|r&1,v===e-1?(v=0,f+=t(x),x=0):v++,r=r>>1;for(;;)if(x=x<<1,v===e-1){f+=t(x);break}else v++;return f}function Cd(i,e,t){const n=[];let r=4,a=4,s=3,o="";const d=[];let l,u=0,c=0,h=Math.pow(2,2),f=1,x="";const v={val:t(0),position:e,index:1};for(let m=0;m<3;m+=1)n[m]=String(m);for(;f!==h;)c=v.val&v.position,v.position>>=1,v.position===0&&(v.position=e,v.val=t(v.index++)),u|=(c>0?1:0)*f,f<<=1;switch(u){case 0:for(u=0,h=Math.pow(2,8),f=1;f!==h;)c=v.val&v.position,v.position>>=1,v.position===0&&(v.position=e,v.val=t(v.index++)),u|=(c>0?1:0)*f,f<<=1;x=String.fromCharCode(u);break;case 1:for(u=0,h=Math.pow(2,16),f=1;f!==h;)c=v.val&v.position,v.position>>=1,v.position===0&&(v.position=e,v.val=t(v.index++)),u|=(c>0?1:0)*f,f<<=1;x=String.fromCharCode(u);break;case 2:return""}for(n[3]=x,l=x,d.push(x);;){if(v.index>i)return"";for(u=0,h=Math.pow(2,s),f=1;f!==h;)c=v.val&v.position,v.position>>=1,v.position===0&&(v.position=e,v.val=t(v.index++)),u|=(c>0?1:0)*f,f<<=1;let m;switch(m=u){case 0:for(u=0,h=Math.pow(2,8),f=1;f!==h;)c=v.val&v.position,v.position>>=1,v.position===0&&(v.position=e,v.val=t(v.index++)),u|=(c>0?1:0)*f,f<<=1;n[a++]=String.fromCharCode(u),m=a-1,r--;break;case 1:for(u=0,h=Math.pow(2,16),f=1;f!==h;)c=v.val&v.position,v.position>>=1,v.position===0&&(v.position=e,v.val=t(v.index++)),u|=(c>0?1:0)*f,f<<=1;n[a++]=String.fromCharCode(u),m=a-1,r--;break;case 2:return d.join("")}if(r===0&&(r=Math.pow(2,s),s++),n[m])o=n[m];else if(m===a)o=l+l.charAt(0);else return null;d.push(o),n[a++]=l+o.charAt(0),r--,l=o,r===0&&(r=Math.pow(2,s),s++)}}const ql=["fuerza","calistenia","cardio","hiit","combate","movilidad"];function Xr(i,e){const t={fuerza:"Fuerza",calistenia:"Calistenia",cardio:"Cardio",hiit:"HIIT",combate:"Combate",movilidad:"Movilidad"};return(e==null?void 0:e[`disc_${i}`])||t[i]}function Kr(i,e){const t={pecho:"Pecho",espalda:"Espalda",hombros:"Hombros",brazos:"Brazos",piernas:"Piernas",gluteos:"Glúteos",core:"Core",cuerpo_completo:"Cuerpo Completo"};return(e==null?void 0:e[`muscle_${i}`])||t[i]}function Yr(i,e){const t={sin_equipo:"Sin equipo",mancuernas:"Mancuernas",barra:"Barra",kettlebell:"Kettlebell",soga:"Soga",saco:"Saco",cajon:"Cajón",banda:"Banda"};return(e==null?void 0:e[`equip_${i}`])||t[i]}const $r="timer_custom_gifs_v1";function wn(){try{const i=localStorage.getItem($r);if(!i)return[];const e=JSON.parse(i);return Array.isArray(e)?e.filter(t=>!!t&&typeof t.id=="string"&&typeof t.label=="string"&&typeof t.mediaData=="string"&&t.mediaData.startsWith("data:image/")):[]}catch{return[]}}function Yi(i){var s,o;const e=i.label.trim()||"Ejercicio Personalizado",t=wn(),n=t.findIndex(d=>d.label.toLowerCase()===e.toLowerCase()),r={id:n>=0?t[n].id:`custom-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,label:e,category:((s=i.category)==null?void 0:s.trim())||"Personalizado",mediaData:i.mediaData,sourceQuery:((o=i.sourceQuery)==null?void 0:o.trim())||e,createdAt:Date.now()},a=n>=0?t.map((d,l)=>l===n?r:d):[r,...t].slice(0,30);try{localStorage.setItem($r,JSON.stringify(a))}catch{try{localStorage.setItem($r,JSON.stringify(a.slice(0,10)))}catch{}}return a}function Xl(i){const e=wn().filter(t=>t.id!==i);try{localStorage.setItem($r,JSON.stringify(e))}catch{}return e}function Pd(i){return i.trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9_-]+/g,"_").replace(/^_+|_+$/g,"")||"ejercicio_gif"}async function js(i,e){const t=Pd(e),n=t.endsWith(".gif")?t:`${t}.gif`,r=window;if(typeof r.showSaveFilePicker=="function")try{const o=await r.showSaveFilePicker({suggestedName:n,types:[{description:"Animación GIF (.gif)",accept:{"image/gif":[".gif"]}}]}),d=await o.createWritable();return await d.write(i),await d.close(),o.name||n}catch(o){if((o==null?void 0:o.name)==="AbortError")return null}const a=URL.createObjectURL(i),s=document.createElement("a");return s.href=a,s.download=n,document.body.appendChild(s),s.click(),document.body.removeChild(s),URL.revokeObjectURL(a),n}async function Kl(i,e){const n=await(await fetch(i)).blob();return js(n,e)}const Nd=[["jumping_jacks","Jumping Jacks","Cardio",!0,"cardio","cuerpo_completo","sin_equipo"],["burpees","Burpees","HIIT",!0,"hiit","cuerpo_completo","sin_equipo"],["pushups","Flexiones","Fuerza",!0,"calistenia","pecho","sin_equipo"],["squats","Sentadillas","Fuerza",!0,"calistenia","piernas","sin_equipo"],["lunges","Zancadas","Fuerza",!0,"calistenia","piernas","sin_equipo"],["plank","Plancha","Core",!0,"calistenia","core","sin_equipo"],["mountain_climbers","Escaladores","HIIT",!0,"hiit","core","sin_equipo"],["high_knees","Rodillas Arriba","Cardio",!0,"cardio","piernas","sin_equipo"],["crunches","Abdominales","Core",!0,"calistenia","core","sin_equipo"],["bicycle_crunches","Bicicleta Abd.","Core",!0,"calistenia","core","sin_equipo"],["russian_twists","Giros Rusos","Core",!0,"calistenia","core","sin_equipo"],["leg_raises","Elev. Piernas","Core",!0,"calistenia","core","sin_equipo"],["jumping_rope","Saltar Soga","Cardio",!0,"cardio","cuerpo_completo","soga"],["box_jumps","Saltos Cajón","HIIT",!0,"hiit","piernas","cajon"],["kettlebell_swing","Kettlebell Swing","Fuerza",!0,"fuerza","gluteos","kettlebell"],["dumbbell_curl","Curl Bíceps","Fuerza",!0,"fuerza","brazos","mancuernas"],["shoulder_press","Press Hombros","Fuerza",!0,"fuerza","hombros","mancuernas"],["tricep_dips","Fondos Tríceps","Fuerza",!0,"calistenia","brazos","sin_equipo"],["pullups","Dominadas","Fuerza",!0,"calistenia","espalda","barra"],["deadlift","Peso Muerto","Fuerza",!0,"fuerza","espalda","barra"],["bench_press","Press Banca","Fuerza",!0,"fuerza","pecho","barra"],["shadow_boxing","Sombra Boxeo","Boxeo",!0,"combate","cuerpo_completo","sin_equipo"],["heavy_bag","Saco Boxeo","Boxeo",!0,"combate","cuerpo_completo","saco"],["stretch_cool","Estiramiento","Movilidad",!0,"movilidad","cuerpo_completo","sin_equipo"],["calf_raises","Elev. Talones","Fuerza",!1,"calistenia","piernas","sin_equipo"],["glute_bridge","Puente Glúteos","Fuerza",!1,"calistenia","gluteos","sin_equipo"],["side_plank","Plancha Lateral","Core",!1,"calistenia","core","sin_equipo"],["superman","Superman","Core",!1,"calistenia","espalda","sin_equipo"],["wall_sit","Sentadilla Pared","Fuerza",!1,"calistenia","piernas","sin_equipo"],["sumo_squat","Sentadilla Sumo","Fuerza",!1,"fuerza","piernas","kettlebell"],["bent_over_row","Remo Barra","Fuerza",!1,"fuerza","espalda","barra"],["lateral_raises","Elev. Laterales","Fuerza",!1,"fuerza","hombros","mancuernas"],["tricep_kickback","Patada Tríceps","Fuerza",!1,"fuerza","brazos","mancuernas"],["arnold_press","Press Arnold","Fuerza",!1,"fuerza","hombros","mancuernas"],["front_kick","Patada Frontal","Boxeo",!1,"combate","piernas","sin_equipo"],["uppercut_hook","Uppercut y Gancho","Boxeo",!1,"combate","brazos","sin_equipo"],["skater_jumps","Saltos Patinador","Cardio",!1,"cardio","piernas","sin_equipo"],["butt_kicks","Talones al Glúteo","Cardio",!1,"cardio","piernas","sin_equipo"],["flutter_kicks","Patadas Tijera","Core",!1,"calistenia","core","sin_equipo"],["cat_cow","Gato - Vaca","Movilidad",!1,"movilidad","espalda","sin_equipo"],["child_pose","Postura del Niño","Movilidad",!1,"movilidad","espalda","sin_equipo"],["cobra_stretch","Estiramiento Cobra","Movilidad",!1,"movilidad","core","sin_equipo"],["hip_opener","Apertura de Cadera","Movilidad",!1,"movilidad","piernas","sin_equipo"],["jump_squats","Sentadilla con Salto","HIIT",!1,"hiit","piernas","sin_equipo"],["plank_jacks","Plank Jacks","HIIT",!1,"hiit","core","sin_equipo"],["tuck_jumps","Saltos Rodillas al Pecho","HIIT",!1,"hiit","piernas","sin_equipo"],["roundhouse_kick","Patada Circular","Combate",!1,"combate","piernas","sin_equipo"],["knee_strike","Rodillazo Muay Thai","Combate",!1,"combate","cuerpo_completo","sin_equipo"],["slip_weave","Esquive de Boxeo","Combate",!1,"combate","core","sin_equipo"],["sprint_in_place","Sprint en el Lugar","Cardio",!1,"cardio","cuerpo_completo","sin_equipo"],["goblet_squat","Sentadilla Goblet","Fuerza",!1,"fuerza","piernas","kettlebell"],["romanian_deadlift","Peso Muerto Rumano","Fuerza",!1,"fuerza","gluteos","mancuernas"]],Sn=Nd.map(([i,e,t,n,r,a,s])=>({key:i,label:e,category:t,discipline:r,muscleGroup:a,equipment:s,mediaRef:`preset:${i}`,url:`./exercises/${i}.gif`,bundled:n}));function sa(i){if(!i)return;const e=i.startsWith("preset:")?i.slice(7):i;return Sn.find(t=>t.key.toLowerCase()===e.toLowerCase())}function Id(i){const e={...i},t=e.mediaRef||e.mediaId;if(delete e.mediaId,typeof e.mediaData=="string"&&e.mediaData.startsWith("data:image/")?e.mediaData=e.mediaData:delete e.mediaData,t&&typeof t=="string"){const n=sa(t);n?e.mediaRef=n.mediaRef:t.startsWith("preset:")?e.mediaRef=t:delete e.mediaRef}else delete e.mediaRef;return e}function qs(i){if(!i)return null;if(typeof i.mediaData=="string"&&i.mediaData.startsWith("data:image/"))return i.mediaData;const e=sa(i.mediaRef||i.mediaId);return e?e.url:null}function Dd(i){if(!i||!i.includes("base64,"))return null;const e=i.slice(i.indexOf("base64,")+7);if(!e)return null;const t=e.endsWith("==")?2:e.endsWith("=")?1:0,n=Math.max(0,Math.floor(e.length*3/4)-t);return Math.max(1,Math.round(n/1024))}const mn={pelvisOffsetY:0,pelvisOffsetZ:0,pelvisPitch:0,pelvisRoll:0,torsoPitch:0,torsoTwist:0,torsoRoll:0,headPitch:0,leftArmLift:8,rightArmLift:8,leftArmOut:8,rightArmOut:8,leftArmRot:0,rightArmRot:0,leftElbowFlex:12,rightElbowFlex:12,leftHipFlex:0,rightHipFlex:0,leftHipOut:4,rightHipOut:4,leftKneeFlex:4,rightKneeFlex:4};function Ni(i){return{...i,pelvisRoll:-i.pelvisRoll,torsoTwist:-i.torsoTwist,torsoRoll:-i.torsoRoll,leftArmLift:i.rightArmLift,rightArmLift:i.leftArmLift,leftArmOut:i.rightArmOut,rightArmOut:i.leftArmOut,leftArmRot:i.rightArmRot,rightArmRot:i.leftArmRot,leftElbowFlex:i.rightElbowFlex,rightElbowFlex:i.leftElbowFlex,leftHipFlex:i.rightHipFlex,rightHipFlex:i.leftHipFlex,leftHipOut:i.rightHipOut,rightHipOut:i.leftHipOut,leftKneeFlex:i.rightKneeFlex,rightKneeFlex:i.leftKneeFlex}}function Fe(i){switch(i){case"supine":return{...mn,headPitch:15,leftArmLift:0,rightArmLift:0,leftArmOut:12,rightArmOut:12,leftHipFlex:10,rightHipFlex:10,leftKneeFlex:10,rightKneeFlex:10};case"prone":return{...mn,headPitch:-22,leftArmLift:165,rightArmLift:165,leftArmOut:8,rightArmOut:8,leftHipFlex:-5,rightHipFlex:-5};case"plank":return{...mn,headPitch:-15,leftArmLift:88,rightArmLift:88,leftElbowFlex:6,rightElbowFlex:6,leftHipFlex:0,rightHipFlex:0};case"side_plank":return{...mn,headPitch:0,leftArmLift:0,leftArmOut:80,leftArmRot:0,leftElbowFlex:90,rightArmLift:4,rightArmOut:8,rightArmRot:0,rightElbowFlex:12,leftHipOut:2,rightHipOut:4,leftKneeFlex:4,rightKneeFlex:4};case"quadruped":return{...mn,headPitch:-18,leftArmLift:88,rightArmLift:88,leftElbowFlex:4,rightElbowFlex:4,leftHipFlex:88,rightHipFlex:88,leftKneeFlex:90,rightKneeFlex:90};case"kneeling":return{...mn,torsoPitch:4,leftArmLift:20,rightArmLift:20,leftElbowFlex:25,rightElbowFlex:25,leftHipFlex:4,rightHipFlex:4,leftKneeFlex:92,rightKneeFlex:92};case"seated_row":case"seated":return{...mn,torsoPitch:4,leftArmLift:68,rightArmLift:68,leftArmRot:18,rightArmRot:18,leftElbowFlex:18,rightElbowFlex:18,leftHipFlex:88,rightHipFlex:88,leftHipOut:6,rightHipOut:6,leftKneeFlex:18,rightKneeFlex:18};case"seated_bench":return{...mn,torsoPitch:0,leftArmLift:22,rightArmLift:22,leftElbowFlex:55,rightElbowFlex:55,leftHipFlex:88,rightHipFlex:88,leftHipOut:12,rightHipOut:12,leftKneeFlex:90,rightKneeFlex:90};case"hanging":return{...mn,leftArmLift:174,rightArmLift:174,leftArmOut:22,rightArmOut:22,leftElbowFlex:8,rightElbowFlex:8,leftHipFlex:6,rightHipFlex:6,leftKneeFlex:18,rightKneeFlex:18};case"standing":default:return{...mn}}}function Xs(i){switch(i){case"seated_row":return"cable_low";case"seated_bench":return"bench";case"hanging":return"pullup_bar";case"supine":case"prone":case"plank":case"side_plank":case"quadruped":case"kneeling":case"seated":return"mat";case"standing":default:return"none"}}function Ks(i){switch(i){case"side_plank":return"front";case"hanging":return"front";case"supine":case"prone":case"plank":case"quadruped":case"kneeling":return"low_side";case"seated_row":case"seated_bench":case"seated":case"standing":default:return"three_quarter"}}function Fd(i,e="Ejercicio personalizado"){const t=Fe(i);return{title:e,posture:i,prop:Xs(i),camera:Ks(i),frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:{...t},poseB:{...t}}}function Ld(i){return i.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim()}function be(i,e){return e.some(t=>i.includes(t))}const Ud=["Plancha lateral con elevación de cadera","Remo bajo con polea","Jalón al pecho en polea alta","Extensión de tríceps en polea","Rueda abdominal de rodillas","Hip thrust en banco","Bicho muerto alternado","Dominadas en barra"],Od=[{id:"side_plank_iso",family:"Planchas y Core",label:"Plancha lateral isométrica",query:"Plancha lateral isométrica"},{id:"side_plank_dips",family:"Planchas y Core",label:"Plancha lateral con elevación de cadera (Hip dips)",query:"Plancha lateral con elevación de cadera"},{id:"side_plank_star",family:"Planchas y Core",label:"Plancha lateral estrella (abducción pierna)",query:"Plancha lateral estrella con abducción de pierna"},{id:"ab_wheel",family:"Planchas y Core",label:"Rueda abdominal de rodillas",query:"Rueda abdominal de rodillas"},{id:"russian_twist",family:"Planchas y Core",label:"Giro ruso sentado",query:"Giro ruso sentado"},{id:"dead_bug",family:"Planchas y Core",label:"Bicho muerto alternado",query:"Bicho muerto alternado"},{id:"seated_cable_row",family:"Poleas y Tracción",label:"Remo bajo con polea (Gironda)",query:"Remo bajo con polea"},{id:"lat_pulldown",family:"Poleas y Tracción",label:"Jalón al pecho en polea alta",query:"Jalón al pecho en polea alta"},{id:"tricep_pushdown",family:"Poleas y Tracción",label:"Extensión de tríceps en polea alta",query:"Extensión de tríceps en polea alta"},{id:"face_pull",family:"Poleas y Tracción",label:"Face pull en polea media/alta",query:"Face pull en polea"},{id:"cable_curl",family:"Poleas y Tracción",label:"Curl de bíceps en polea baja",query:"Curl de bíceps en polea baja"},{id:"pallof_press",family:"Poleas y Tracción",label:"Press Pallof / Giro leñador en polea",query:"Press Pallof en polea media"},{id:"pullups",family:"Poleas y Tracción",label:"Dominadas en barra",query:"Dominadas en barra"},{id:"bench_press",family:"Banco y Piernas",label:"Press banca con barra",query:"Press banca con barra"},{id:"hip_thrust_bench",family:"Banco y Piernas",label:"Hip thrust apoyado en banco",query:"Hip thrust en banco"},{id:"db_bench_row",family:"Banco y Piernas",label:"Remo unilateral con mancuerna en banco",query:"Remo unilateral con mancuerna en banco"},{id:"seated_shoulder_press",family:"Banco y Piernas",label:"Press militar sentado en banco",query:"Press de hombros sentado con mancuernas"},{id:"bulgarian_squat",family:"Banco y Piernas",label:"Sentadilla búlgara con banco",query:"Sentadilla búlgara"}];function ji(i){const e=i.trim()||"Ejercicio personalizado",t=Ld(e),n=[],r=be(t,["derech","right"])&&!be(t,["izquierd","left"]),a=be(t,["una pierna","un brazo","una mano","unilateral","single leg","single arm","alternad","alterno","alterna","izquierd","derech"]),s=be(t,["isometric","mantener","hold","estatic","aguantar"]);let o="none";if(be(t,["rueda abdominal","ab wheel","ab rollout","rodillo abdominal"])?(o="ab_wheel",n.push("Rueda abdominal")):be(t,["polea alta","jalon","pulldown","pushdown"])?(o="cable_high",n.push("Polea alta")):be(t,["polea media","banda","elastica","pallof","lenador","woodchop"])?(o="cable_mid",n.push("Polea media / Banda")):be(t,["polea","cable","gironda"])?(o="cable_low",n.push("Polea baja")):be(t,["dominada","pullup","pull-up","chin-up","colgado","barra fija"])?(o="pullup_bar",n.push("Barra de dominadas")):be(t,["mancuerna","dumbbell","pesa ","pesas"])?(o="dumbbells",n.push("Mancuernas")):be(t,["barra","barbell","press militar","peso muerto"])?(o="barbell",n.push("Barra")):be(t,["kettlebell","pesa rusa","disco","plate"])?(o="kettlebell",n.push("Kettlebell / Disco")):be(t,["banco","bench"])?(o="bench",n.push("Banco")):be(t,["cajon","box","silla","step","escalon"])?(o="box",n.push("Cajón")):be(t,["boxeo","guante","jab","cross","gancho","hook","uppercut","puno"])&&(o="gloves",n.push("Guantes de boxeo")),be(t,["plancha","plank"])&&be(t,["lateral","side","estrella","star"])||be(t,["hip dip","clamshell","almeja"])){const f=be(t,["cadera","hip dip","subir","bajar","elevacion","dinamic"])&&!be(t,["pierna","estrella","star","abduccion"]),x=be(t,["estrella","star","pierna","abduccion"]),v=be(t,["rotacion","giro","twist","aguja","thread"]);n.push("Plancha lateral 90°",f?"Elevación y descenso de cadera":x?"Abducción de pierna superior (estrella)":v?"Rotación torácica bajo el tronco":"Isométrico sobre antebrazo");const m=Fe("side_plank");let g={...m,rightArmLift:8,rightArmOut:x?155:22,rightElbowFlex:x?8:95},y={...g};return f?(g={...g,pelvisOffsetY:-.14,pelvisRoll:-10,torsoRoll:12},y={...g,pelvisOffsetY:.08,pelvisRoll:8,torsoRoll:-8}):x?(g={...m,rightArmOut:95,rightElbowFlex:10,rightHipOut:8},y={...m,pelvisOffsetY:.03,rightArmOut:162,rightElbowFlex:6,rightHipOut:48}):v?(g={...m,rightArmOut:155,rightArmLift:12,rightElbowFlex:8,torsoTwist:-15},y={...m,torsoTwist:52,torsoPitch:18,rightArmLift:75,rightArmOut:-15,rightArmRot:45,rightElbowFlex:35}):(g={...m,rightArmLift:0,rightArmOut:90,rightElbowFlex:6},y={...g,pelvisOffsetY:.025,rightArmOut:94}),r&&(g=Ni(g),y=Ni(y),n.push("Apoyo lado derecho")),{spec:{title:e,posture:"side_plank",prop:"mat",camera:"front",frameDelayMs:f||x||v?80:95,isometricPulse:!f&&!x&&!v,autoGround:!0,poseA:g,poseB:y},matchedNotes:n,confidence:"high"}}if(be(t,["remo","row","gironda"])&&be(t,["polea","cable","sentado","seated","bajo","gironda","maquina"])&&!be(t,["polea media","banda","de pie"])){n.push("Remo bajo sentado","Cable dinámico en polea baja");const x=Fe("seated_row"),v={...x,pelvisOffsetZ:.07,torsoPitch:18,headPitch:-8,leftArmLift:78,rightArmLift:78,leftArmOut:6,rightArmOut:6,leftArmRot:22,rightArmRot:22,leftElbowFlex:10,rightElbowFlex:10},m={...x,pelvisOffsetZ:-.05,torsoPitch:-8,headPitch:4,leftArmLift:a?76:-18,rightArmLift:-18,leftArmOut:12,rightArmOut:12,leftArmRot:28,rightArmRot:28,leftElbowFlex:a?12:104,rightElbowFlex:104,torsoTwist:a?18:0};return{spec:{title:e,posture:"seated_row",prop:"cable_low",camera:"three_quarter",frameDelayMs:80,isometricPulse:s,autoGround:!0,poseA:v,poseB:m},matchedNotes:n,confidence:"high"}}if(be(t,["jalon","pulldown","polea alta"])&&!be(t,["tricep","cuerda","pushdown","abdominal","crunch"])){n.push("Sentado en banco","Tracción vertical en polea alta");const f=Fe("seated_bench");return{spec:{title:e,posture:"seated_bench",prop:"cable_high",camera:"three_quarter",frameDelayMs:82,isometricPulse:s,autoGround:!0,poseA:{...f,torsoPitch:-4,leftArmLift:162,rightArmLift:162,leftArmOut:32,rightArmOut:32,leftElbowFlex:12,rightElbowFlex:12},poseB:{...f,torsoPitch:-14,headPitch:-10,leftArmLift:58,rightArmLift:58,leftArmOut:62,rightArmOut:62,leftArmRot:-15,rightArmRot:-15,leftElbowFlex:118,rightElbowFlex:118}},matchedNotes:n,confidence:"high"}}if(be(t,["tricep","pushdown","extension en polea"])&&be(t,["polea","cable","cuerda","pushdown"])){n.push("De pie frente a polea alta","Extensión de codos");const f=Fe("standing");return{spec:{title:e,posture:"standing",prop:"cable_high",camera:"three_quarter",frameDelayMs:78,isometricPulse:!1,autoGround:!0,poseA:{...f,torsoPitch:12,leftHipFlex:12,rightHipFlex:12,leftKneeFlex:14,rightKneeFlex:14,leftArmLift:14,rightArmLift:14,leftArmOut:8,rightArmOut:8,leftArmRot:22,rightArmRot:22,leftElbowFlex:118,rightElbowFlex:118},poseB:{...f,torsoPitch:12,leftHipFlex:12,rightHipFlex:12,leftKneeFlex:14,rightKneeFlex:14,leftArmLift:6,rightArmLift:6,leftArmOut:14,rightArmOut:14,leftArmRot:10,rightArmRot:10,leftElbowFlex:8,rightElbowFlex:8}},matchedNotes:n,confidence:"high"}}if(be(t,["face pull","facepull","jalon a la cara","deltoides posterior en polea"])){n.push("Polea media/alta","Tracción hacia la cara con rotación externa");const f=Fe("standing");return{spec:{title:e,posture:"standing",prop:"cable_mid",camera:"three_quarter",frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:{...f,torsoPitch:-4,leftArmLift:88,rightArmLift:88,leftArmOut:14,rightArmOut:14,leftElbowFlex:12,rightElbowFlex:12},poseB:{...f,torsoPitch:-8,leftArmLift:82,rightArmLift:82,leftArmOut:78,rightArmOut:78,leftArmRot:-55,rightArmRot:-55,leftElbowFlex:108,rightElbowFlex:108}},matchedNotes:n,confidence:"high"}}if(be(t,["pallof","lenador","woodchop"])){const f=be(t,["lenador","woodchop","giro"]);n.push("Core anti-rotación en polea media");const x=Fe("standing");return{spec:{title:e,posture:"standing",prop:"cable_mid",camera:"three_quarter",frameDelayMs:82,isometricPulse:!1,autoGround:!0,poseA:{...x,leftKneeFlex:18,rightKneeFlex:18,leftHipOut:16,rightHipOut:16,torsoTwist:f?-36:0,leftArmLift:68,rightArmLift:68,leftArmRot:35,rightArmRot:35,leftElbowFlex:f?25:105,rightElbowFlex:f?25:105},poseB:{...x,leftKneeFlex:18,rightKneeFlex:18,leftHipOut:16,rightHipOut:16,torsoTwist:f?38:0,leftArmLift:86,rightArmLift:86,leftArmRot:22,rightArmRot:22,leftElbowFlex:10,rightElbowFlex:10}},matchedNotes:n,confidence:"high"}}if(o==="ab_wheel"||be(t,["rueda abdominal","ab wheel","rollout"])){n.push("De rodillas","Extensión con rueda abdominal");const f=Fe("kneeling");return{spec:{title:e,posture:"kneeling",prop:"ab_wheel",camera:"low_side",frameDelayMs:88,isometricPulse:!1,autoGround:!0,poseA:{...f,pelvisOffsetZ:-.15,pelvisPitch:25,torsoPitch:32,leftHipFlex:52,rightHipFlex:52,leftKneeFlex:105,rightKneeFlex:105,leftArmLift:65,rightArmLift:65,leftArmRot:18,rightArmRot:18,leftElbowFlex:12,rightElbowFlex:12},poseB:{...f,pelvisOffsetZ:.24,pelvisOffsetY:-.18,pelvisPitch:56,torsoPitch:22,headPitch:-20,leftHipFlex:12,rightHipFlex:12,leftKneeFlex:98,rightKneeFlex:98,leftArmLift:148,rightArmLift:148,leftArmRot:18,rightArmRot:18,leftElbowFlex:8,rightElbowFlex:8}},matchedNotes:n,confidence:"high"}}if(be(t,["remo"])&&be(t,["banco","bench"])){n.push("Apoyo en banco","Remo unilateral con mancuerna");const f=Fe("standing");return{spec:{title:e,posture:"standing",prop:"dumbbells",camera:"side",frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:{...f,pelvisOffsetY:-.08,torsoPitch:56,headPitch:-25,leftHipFlex:55,rightHipFlex:38,leftKneeFlex:45,rightKneeFlex:22,leftArmLift:62,leftElbowFlex:12,rightArmLift:58,rightElbowFlex:10},poseB:{...f,pelvisOffsetY:-.08,torsoPitch:56,torsoTwist:-14,headPitch:-25,leftHipFlex:55,rightHipFlex:38,leftKneeFlex:45,rightKneeFlex:22,leftArmLift:62,leftElbowFlex:12,rightArmLift:-18,rightElbowFlex:102}},matchedNotes:n,confidence:"high"}}if(be(t,["bicho muerto","dead bug","deadbug"]))return n.push("Boca arriba en colchoneta","Movimiento cruzado brazo/pierna"),{spec:{title:e,posture:"supine",prop:o==="none"?"mat":o,camera:"low_side",frameDelayMs:90,isometricPulse:s,autoGround:!0,poseA:s?{...Fe("supine"),leftArmLift:90,rightArmLift:90,leftHipFlex:90,rightHipFlex:90,leftKneeFlex:90,rightKneeFlex:90}:{...Fe("supine"),leftArmLift:165,rightArmLift:90,leftHipFlex:90,rightHipFlex:12,leftKneeFlex:90,rightKneeFlex:10},poseB:s?{...Fe("supine"),pelvisOffsetY:.02,leftArmLift:94,rightArmLift:94,leftHipFlex:86,rightHipFlex:86,leftKneeFlex:90,rightKneeFlex:90}:{...Fe("supine"),leftArmLift:90,rightArmLift:165,leftHipFlex:12,rightHipFlex:90,leftKneeFlex:10,rightKneeFlex:90}},matchedNotes:n,confidence:"high"};if(be(t,["toque de talon","tocar talon","talones","heel touch","penguin"]))return n.push("Boca arriba","Rodillas flexionadas y balanceo lateral"),{spec:{title:e,posture:"supine",prop:"mat",camera:"three_quarter",frameDelayMs:75,isometricPulse:!1,autoGround:!0,poseA:{...Fe("supine"),torsoPitch:24,torsoTwist:-18,torsoRoll:-16,headPitch:22,leftArmLift:25,rightArmLift:15,leftArmOut:22,rightArmOut:10,leftHipFlex:58,rightHipFlex:58,leftKneeFlex:112,rightKneeFlex:112},poseB:{...Fe("supine"),torsoPitch:24,torsoTwist:18,torsoRoll:16,headPitch:22,leftArmLift:15,rightArmLift:25,leftArmOut:10,rightArmOut:22,leftHipFlex:58,rightHipFlex:58,leftKneeFlex:112,rightKneeFlex:112}},matchedNotes:n,confidence:"high"};if(be(t,["puente","glute bridge","hip thrust","elevacion de cadera"])){const f=be(t,["hip thrust","banco","bench"]);return n.push(f?"Espalda apoyada en banco":"Boca arriba en colchoneta",a?"A una pierna":"Extensión completa de cadera"),{spec:{title:e,posture:"supine",prop:f?"bench":"mat",camera:"low_side",frameDelayMs:85,isometricPulse:s,autoGround:!f,poseA:{...Fe("supine"),pelvisOffsetY:f?.08:0,pelvisPitch:f?18:0,torsoPitch:f?24:0,leftHipFlex:62,rightHipFlex:a?82:62,leftKneeFlex:112,rightKneeFlex:a?12:112,leftArmLift:0,rightArmLift:0,leftArmOut:f?55:14,rightArmOut:f?55:14},poseB:{...Fe("supine"),pelvisOffsetY:f?.3:.22,pelvisPitch:0,torsoPitch:f?8:22,headPitch:18,leftHipFlex:2,rightHipFlex:a?55:2,leftKneeFlex:92,rightKneeFlex:a?10:92,leftArmLift:-12,rightArmLift:-12,leftArmOut:f?55:14,rightArmOut:f?55:14}},matchedNotes:n,confidence:"high"}}if(be(t,["cuello","neck","cervical"]))return n.push("Activación cervical",s?"Isométrico":"Movilidad de cuello"),{spec:{title:e,posture:"standing",prop:"none",camera:"three_quarter",frameDelayMs:95,isometricPulse:!0,autoGround:!0,poseA:{...Fe("standing"),headPitch:s?-6:-22,leftArmLift:65,rightArmLift:12,leftElbowFlex:115,rightElbowFlex:18},poseB:{...Fe("standing"),headPitch:s?6:22,leftArmLift:65,rightArmLift:12,leftElbowFlex:115,rightElbowFlex:18}},matchedNotes:n,confidence:"high"};if(be(t,["bird dog","birddog","perro de caza","perro pajaro"]))return n.push("Cuatro apoyos","Extensión cruzada"),{spec:{title:e,posture:"quadruped",prop:"mat",camera:"low_side",frameDelayMs:90,isometricPulse:!1,autoGround:!0,poseA:{...Fe("quadruped"),leftArmLift:170,rightArmLift:88,leftHipFlex:88,rightHipFlex:-8,leftKneeFlex:90,rightKneeFlex:8},poseB:{...Fe("quadruped"),leftArmLift:88,rightArmLift:170,leftHipFlex:-8,rightHipFlex:88,leftKneeFlex:8,rightKneeFlex:90}},matchedNotes:n,confidence:"high"};if(be(t,["patada de gluteo","donkey kick","glute kick","hidrante","cuatro apoyos","cuadrupedia"])){n.push("Cuatro apoyos en colchoneta");const f=be(t,["hidrante","lateral","abduccion"]);return{spec:{title:e,posture:"quadruped",prop:"mat",camera:"low_side",frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:Fe("quadruped"),poseB:{...Fe("quadruped"),leftHipFlex:f?85:-25,leftHipOut:f?55:0,leftKneeFlex:85}},matchedNotes:n,confidence:"high"}}if(be(t,["escalador","mountain climber","climber"]))return n.push("Plancha dinámica","Rodillas alternadas al pecho"),{spec:{title:e,posture:"plank",prop:"mat",camera:"low_side",frameDelayMs:70,isometricPulse:!1,autoGround:!0,poseA:{...Fe("plank"),leftHipFlex:75,leftKneeFlex:95,rightHipFlex:0,rightKneeFlex:5},poseB:{...Fe("plank"),leftHipFlex:0,leftKneeFlex:5,rightHipFlex:75,rightKneeFlex:95}},matchedNotes:n,confidence:"high"};if(be(t,["burpee"]))return n.push("HIIT Completo","Sentadilla profunda a salto vertical"),{spec:{title:e,posture:"standing",prop:"mat",camera:"three_quarter",frameDelayMs:75,isometricPulse:!1,autoGround:!1,poseA:{...Fe("standing"),pelvisOffsetY:-.42,torsoPitch:45,leftHipFlex:105,rightHipFlex:105,leftKneeFlex:115,rightKneeFlex:115,leftArmLift:75,rightArmLift:75},poseB:{...Fe("standing"),pelvisOffsetY:.18,torsoPitch:-5,leftArmLift:170,rightArmLift:170,leftArmOut:18,rightArmOut:18}},matchedNotes:n,confidence:"high"};if(be(t,["bicicleta","bicycle"]))return n.push("Core","Bicicleta abdominal alternada"),{spec:{title:e,posture:"supine",prop:"mat",camera:"low_side",frameDelayMs:75,isometricPulse:!1,autoGround:!0,poseA:{...Fe("supine"),torsoPitch:28,torsoTwist:-28,headPitch:20,leftArmLift:85,rightArmLift:85,leftElbowFlex:115,rightElbowFlex:115,leftHipFlex:88,leftKneeFlex:95,rightHipFlex:20,rightKneeFlex:10},poseB:{...Fe("supine"),torsoPitch:28,torsoTwist:28,headPitch:20,leftArmLift:85,rightArmLift:85,leftElbowFlex:115,rightElbowFlex:115,leftHipFlex:20,leftKneeFlex:10,rightHipFlex:88,rightKneeFlex:95}},matchedNotes:n,confidence:"high"};if(be(t,["patadas tijera","flutter kick","elev. piernas","elevacion de piernas","leg raise"])){if(be(t,["colgado","barra","hanging"]))return n.push("Colgado en barra","Elevación de piernas"),{spec:{title:e,posture:"hanging",prop:"pullup_bar",camera:"three_quarter",frameDelayMs:82,isometricPulse:!1,autoGround:!1,poseA:Fe("hanging"),poseB:{...Fe("hanging"),pelvisPitch:-15,leftHipFlex:92,rightHipFlex:92,leftKneeFlex:12,rightKneeFlex:12}},matchedNotes:n,confidence:"high"};const f=be(t,["tijera","flutter","altern"]);return n.push("Core inferior",f?"Patadas tijera alternadas":"Elevación de piernas"),{spec:{title:e,posture:"supine",prop:"mat",camera:"low_side",frameDelayMs:f?70:85,isometricPulse:!1,autoGround:!0,poseA:{...Fe("supine"),leftHipFlex:f?55:15,rightHipFlex:15,leftKneeFlex:6,rightKneeFlex:6},poseB:{...Fe("supine"),leftHipFlex:f?15:82,rightHipFlex:f?55:82,leftKneeFlex:6,rightKneeFlex:6}},matchedNotes:n,confidence:"high"}}if(be(t,["gato","vaca","cat cow","cat-cow"]))return n.push("Movilidad espinal en cuatro apoyos"),{spec:{title:e,posture:"quadruped",prop:"mat",camera:"low_side",frameDelayMs:90,isometricPulse:!1,autoGround:!0,poseA:{...Fe("quadruped"),torsoPitch:18,headPitch:25,pelvisOffsetY:.04},poseB:{...Fe("quadruped"),torsoPitch:-16,headPitch:-28,pelvisOffsetY:-.04}},matchedNotes:n,confidence:"high"};if(be(t,["superman","espinal","hiperextension"])&&!be(t,["plancha","plank"]))return n.push("Boca abajo","Extensión lumbar Superman"),{spec:{title:e,posture:"prone",prop:"mat",camera:"low_side",frameDelayMs:85,isometricPulse:!1,autoGround:!1,poseA:Fe("prone"),poseB:{...Fe("prone"),torsoPitch:-24,headPitch:-32,leftArmLift:178,rightArmLift:178,leftHipFlex:-24,rightHipFlex:-24}},matchedNotes:n,confidence:"high"};if(be(t,["press banca","bench press","press de pecho","aperturas en banco"])){const f=be(t,["apertura","fly"]);return n.push("Tumbado sobre banco",f?"Aperturas con mancuernas":"Press de pecho con barra"),{spec:{title:e,posture:"supine",prop:f?"dumbbells":"bench",camera:"three_quarter",frameDelayMs:80,isometricPulse:!1,autoGround:!1,poseA:{...Fe("supine"),pelvisOffsetY:.28,leftArmLift:f?78:48,rightArmLift:f?78:48,leftArmOut:f?78:55,rightArmOut:f?78:55,leftElbowFlex:f?22:105,rightElbowFlex:f?22:105,leftHipFlex:25,rightHipFlex:25,leftHipOut:16,rightHipOut:16,leftKneeFlex:95,rightKneeFlex:95},poseB:{...Fe("supine"),pelvisOffsetY:.28,leftArmLift:92,rightArmLift:92,leftArmOut:10,rightArmOut:10,leftElbowFlex:8,rightElbowFlex:8,leftHipFlex:25,rightHipFlex:25,leftHipOut:16,rightHipOut:16,leftKneeFlex:95,rightKneeFlex:95}},matchedNotes:n,confidence:"high"}}if(be(t,["sombra boxeo","saco boxeo","shadow boxing","heavy bag","uppercut","gancho","jab","boxeo"]))return n.push("Combate / Boxeo","Combinación de guardia y golpeo"),{spec:{title:e,posture:"standing",prop:"gloves",camera:"three_quarter",frameDelayMs:70,isometricPulse:!1,autoGround:!0,poseA:{...Fe("standing"),torsoPitch:8,torsoTwist:-22,leftArmLift:92,leftElbowFlex:12,rightArmLift:65,rightElbowFlex:112,leftHipFlex:18,rightHipFlex:-12,leftKneeFlex:18,rightKneeFlex:18},poseB:{...Fe("standing"),torsoPitch:10,torsoTwist:26,leftArmLift:65,leftElbowFlex:112,rightArmLift:95,rightElbowFlex:14,leftHipFlex:-12,rightHipFlex:18,leftKneeFlex:18,rightKneeFlex:18}},matchedNotes:n,confidence:"high"};if(be(t,["swing","balanceo"]))return n.push("Potencia de cadera","Kettlebell Swing"),{spec:{title:e,posture:"standing",prop:"kettlebell",camera:"side",frameDelayMs:75,isometricPulse:!1,autoGround:!0,poseA:{...Fe("standing"),pelvisOffsetY:-.18,torsoPitch:48,leftHipFlex:65,rightHipFlex:65,leftKneeFlex:38,rightKneeFlex:38,leftArmLift:20,rightArmLift:20,leftHipOut:16,rightHipOut:16},poseB:{...Fe("standing"),pelvisOffsetY:0,torsoPitch:-4,leftArmLift:92,rightArmLift:92,leftHipOut:16,rightHipOut:16}},matchedNotes:n,confidence:"high"};if(be(t,["patada tricep","kickback","fondos tricep","tricep dip","fondos"])){const f=be(t,["fondo","dip"]);return n.push("Fuerza de tríceps",f?"Fondos en banco/cajón":"Extensión de codo inclinado"),{spec:{title:e,posture:"standing",prop:f?"box":"dumbbells",camera:"side",frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:f?{...Fe("standing"),pelvisOffsetY:-.22,leftArmLift:-35,rightArmLift:-35,leftElbowFlex:15,rightElbowFlex:15,leftHipFlex:65,rightHipFlex:65,leftKneeFlex:75,rightKneeFlex:75}:{...Fe("standing"),torsoPitch:45,leftHipFlex:45,rightHipFlex:45,leftKneeFlex:25,rightKneeFlex:25,leftArmLift:-25,rightArmLift:-25,leftElbowFlex:110,rightElbowFlex:110},poseB:f?{...Fe("standing"),pelvisOffsetY:-.38,leftArmLift:-45,rightArmLift:-45,leftElbowFlex:95,rightElbowFlex:95,leftHipFlex:78,rightHipFlex:78,leftKneeFlex:92,rightKneeFlex:92}:{...Fe("standing"),torsoPitch:45,leftHipFlex:45,rightHipFlex:45,leftKneeFlex:25,rightKneeFlex:25,leftArmLift:-38,rightArmLift:-38,leftElbowFlex:6,rightElbowFlex:6}},matchedNotes:n,confidence:"high"}}if(be(t,["dominada","pullup","pull-up","chin-up"]))return n.push("Barra de dominadas","Tracción vertical completa"),{spec:{title:e,posture:"hanging",prop:"pullup_bar",camera:"front",frameDelayMs:85,isometricPulse:!1,autoGround:!1,poseA:{...Fe("hanging"),pelvisOffsetY:-.04,leftArmLift:172,rightArmLift:172,leftArmOut:24,rightArmOut:24,leftElbowFlex:10,rightElbowFlex:10,leftKneeFlex:32,rightKneeFlex:32},poseB:{...Fe("hanging"),pelvisOffsetY:.28,torsoPitch:-8,leftArmLift:122,rightArmLift:122,leftArmOut:56,rightArmOut:56,leftElbowFlex:122,rightElbowFlex:122,leftKneeFlex:42,rightKneeFlex:42}},matchedNotes:n,confidence:"high"};if(be(t,["plancha","plank"]))return be(t,["superman"])?(n.push("Plancha","Extensión alternada brazo/pierna"),{spec:{title:e,posture:"plank",prop:"mat",camera:"low_side",frameDelayMs:90,isometricPulse:!1,autoGround:!0,poseA:{...Fe("plank"),leftArmLift:172,rightHipFlex:-16},poseB:{...Fe("plank"),rightArmLift:172,leftHipFlex:-16}},matchedNotes:n,confidence:"high"}):be(t,["toque de hombro","shoulder tap","hombros"])?(n.push("Plancha","Toques de hombro alternados"),{spec:{title:e,posture:"plank",prop:"mat",camera:"three_quarter",frameDelayMs:75,isometricPulse:!1,autoGround:!0,poseA:{...Fe("plank"),leftArmLift:105,leftArmOut:-20,leftArmRot:35,leftElbowFlex:120},poseB:{...Fe("plank"),rightArmLift:105,rightArmOut:-20,rightArmRot:35,rightElbowFlex:120}},matchedNotes:n,confidence:"high"}):(n.push("Plancha abdominal en antebrazos"),{spec:{title:e,posture:"plank",prop:"mat",camera:"low_side",frameDelayMs:95,isometricPulse:!0,autoGround:!0,poseA:{...Fe("plank"),leftArmLift:90,rightArmLift:90,leftArmRot:20,rightArmRot:20,leftElbowFlex:88,rightElbowFlex:88,pelvisOffsetY:-.18},poseB:{...Fe("plank"),leftArmLift:90,rightArmLift:90,leftArmRot:20,rightArmRot:20,leftElbowFlex:88,rightElbowFlex:88,pelvisOffsetY:-.15,torsoPitch:3}},matchedNotes:n,confidence:"high"});if(be(t,["giro ruso","russian twist"])){n.push("Sentado en V","Rotación oblicua de tronco");const f=Fe("seated_row");return{spec:{title:e,posture:"seated_row",prop:o==="none"?"kettlebell":o,camera:"three_quarter",frameDelayMs:78,isometricPulse:!1,autoGround:!0,poseA:{...f,torsoPitch:-24,torsoTwist:-44,leftHipFlex:105,rightHipFlex:105,leftKneeFlex:68,rightKneeFlex:68,leftArmLift:58,rightArmLift:58,leftArmRot:32,rightArmRot:32,leftElbowFlex:75,rightElbowFlex:75},poseB:{...f,torsoPitch:-24,torsoTwist:44,leftHipFlex:105,rightHipFlex:105,leftKneeFlex:68,rightKneeFlex:68,leftArmLift:58,rightArmLift:58,leftArmRot:32,rightArmRot:32,leftElbowFlex:75,rightElbowFlex:75}},matchedNotes:n,confidence:"high"}}let d="standing";be(t,["boca arriba","tumbado","acostado","abdominal","crunch","hollow","v-up","sit up"])?(d="supine",n.push("Postura boca arriba")):be(t,["boca abajo","superman","lumbar","espinal"])?(d="prone",n.push("Postura boca abajo")):be(t,["rodillas","arrodillado","kneeling"])?(d="kneeling",n.push("Postura de rodillas")):be(t,["sentado","seated"])&&(d=o==="cable_low"?"seated_row":"seated_bench",n.push("Postura sentada")),o==="none"&&d!=="standing"&&(o=Xs(d));const l=Fe(d),u=Fe(d);let c=Ks(d),h=!1;if(be(t,["sentadilla","squat","silla"]))if(h=!0,be(t,["bulgara","bulgarian"]))o="bench",c="side",n.push("Sentadilla búlgara con pie trasero elevado"),l.leftHipFlex=12,l.rightHipFlex=-28,l.rightKneeFlex=62,u.pelvisOffsetY=-.28,u.torsoPitch=14,u.leftHipFlex=82,u.leftKneeFlex=92,u.rightHipFlex=-22,u.rightKneeFlex=98,u.leftArmLift=58,u.rightArmLift=58;else{n.push("Flexión de piernas (sentadilla)");const x=be(t,["sumo","abierta"]);l.leftHipOut=x?28:8,l.rightHipOut=x?28:8,u.pelvisOffsetY=-.34,u.torsoPitch=18,u.leftHipFlex=82,u.rightHipFlex=a?25:82,u.leftHipOut=x?34:10,u.rightHipOut=x?34:10,u.leftKneeFlex=96,u.rightKneeFlex=a?10:96,u.leftArmLift=65,u.rightArmLift=65,(o==="dumbbells"||o==="kettlebell")&&(l.leftArmLift=45,l.rightArmLift=45,l.leftElbowFlex=95,l.rightElbowFlex=95,u.leftArmLift=55,u.rightArmLift=55,u.leftElbowFlex=95,u.rightElbowFlex=95)}else be(t,["zancada","estocada","lunge"])?(h=!0,n.push("Zancada"),c="side",u.pelvisOffsetY=-.26,u.leftHipFlex=78,u.leftKneeFlex=85,u.rightHipFlex=-22,u.rightKneeFlex=88,u.leftArmLift=45,u.rightArmLift=45):be(t,["flexion","pushup","push-up","lagartija"])?(h=!0,d="plank",o="mat",c="low_side",n.push("Flexiones en suelo"),Object.assign(l,Fe("plank")),Object.assign(u,Fe("plank"),{pelvisOffsetY:-.2,leftArmLift:58,rightArmLift:58,leftArmOut:28,rightArmOut:28,leftElbowFlex:105,rightElbowFlex:105})):be(t,["remo","row"])?(h=!0,o==="none"&&(o="dumbbells"),c="three_quarter",n.push(o==="cable_mid"?"Remo en polea media / banda":"Remo inclinado"),o==="cable_mid"?(l.leftArmLift=82,l.rightArmLift=82,l.leftArmRot=20,l.rightArmRot=20,l.leftElbowFlex=10,l.rightElbowFlex=10,Object.assign(u,l),u.leftArmLift=-12,u.rightArmLift=a?82:-12,u.leftElbowFlex=102,u.rightElbowFlex=a?10:102):(l.pelvisOffsetY=-.06,l.torsoPitch=38,l.headPitch=-25,l.leftHipFlex=42,l.rightHipFlex=42,l.leftKneeFlex=24,l.rightKneeFlex=24,l.leftArmLift=45,l.rightArmLift=45,Object.assign(u,l),u.leftArmLift=-10,u.leftElbowFlex=92,a?(l.rightArmLift=-10,l.rightElbowFlex=92,u.rightArmLift=45,u.rightElbowFlex=10):(u.rightArmLift=-10,u.rightElbowFlex=92))):be(t,["curl","bicep"])?(h=!0,o==="none"&&(o="dumbbells"),n.push(o==="cable_low"?"Curl de bíceps en polea baja":"Flexión de bíceps"),l.leftArmLift=o==="cable_low"?22:8,l.rightArmLift=o==="cable_low"?22:8,l.leftArmRot=o==="cable_low"?18:0,l.rightArmRot=o==="cable_low"?18:0,l.leftElbowFlex=12,l.rightElbowFlex=a?128:12,Object.assign(u,l),u.leftElbowFlex=128,u.rightElbowFlex=a?12:128):be(t,["press","hombro","militar","empuje arriba"])?(h=!0,(o==="none"||o==="bench")&&(o="dumbbells"),n.push("Empuje vertical sobre cabeza"),l.leftArmLift=42,l.rightArmLift=42,l.leftArmOut=30,l.rightArmOut=30,l.leftElbowFlex=105,l.rightElbowFlex=105,u.leftArmLift=172,u.rightArmLift=a?42:172,u.leftArmOut=10,u.rightArmOut=a?30:10,u.leftElbowFlex=8,u.rightElbowFlex=a?105:8):be(t,["lateral","vuelo","pajaro","abduccion brazo"])?(h=!0,o==="none"&&(o="dumbbells"),c="front",n.push("Elevación lateral"),l.leftArmOut=10,l.rightArmOut=10,u.leftArmOut=88,u.rightArmOut=88,u.leftElbowFlex=16,u.rightElbowFlex=16):be(t,["peso muerto","deadlift","buenos dias","good morning","bisagra"])?(h=!0,c="side",n.push("Bisagra de cadera"),u.pelvisOffsetY=-.06,u.torsoPitch=58,u.headPitch=-28,u.leftHipFlex=58,u.rightHipFlex=58,u.leftKneeFlex=20,u.rightKneeFlex=20,u.leftArmLift=58,u.rightArmLift=58):be(t,["patada","kick","rodillazo","rodilla"])?(h=!0,c="three_quarter",n.push("Patada / elevación de pierna"),l.leftArmLift=55,l.rightArmLift=55,l.leftElbowFlex=95,l.rightElbowFlex=95,Object.assign(u,l),u.leftHipFlex=95,u.leftKneeFlex=be(t,["rodilla","knee"])?95:10):be(t,["salto","jump","tijera","jack","skipping"])?(h=!0,c="front",n.push("Salto dinámico"),u.pelvisOffsetY=.14,u.leftArmOut=145,u.rightArmOut=145,u.leftHipOut=26,u.rightHipOut=26):be(t,["giro","rotacion","twist","oblicuo"])?(h=!0,n.push("Rotación de tronco"),l.torsoTwist=-38,l.leftArmLift=65,l.rightArmLift=65,l.leftArmRot=24,l.rightArmRot=24,l.leftElbowFlex=45,l.rightElbowFlex=45,Object.assign(u,l),u.torsoTwist=38):be(t,["abdominal","crunch","encogimiento","sit up"])?(h=!0,d="supine",o="mat",c="low_side",n.push("Flexión abdominal"),Object.assign(l,Fe("supine"),{leftHipFlex:58,rightHipFlex:58,leftKneeFlex:112,rightKneeFlex:112,leftArmLift:90,rightArmLift:90,leftElbowFlex:110,rightElbowFlex:110}),Object.assign(u,l,{torsoPitch:36,headPitch:25})):be(t,["elevacion","elevar","subir","levantar"])&&(h=!0,n.push("Elevación controlada"),be(t,["pierna","leg","rodilla"])?(u.leftHipFlex=78,u.rightHipFlex=a?0:78):(u.leftArmLift=155,u.rightArmLift=a?10:155));return s&&h&&(n.push("Variante isométrica"),Object.assign(l,u),u.pelvisOffsetY=Math.min(.35,u.pelvisOffsetY+.02),u.torsoPitch=Math.min(90,u.torsoPitch+2)),{spec:{title:e,posture:d,prop:o,camera:c,frameDelayMs:s?95:80,isometricPulse:s,autoGround:d!=="prone"&&o!=="bench",poseA:l,poseB:u},matchedNotes:n.length>0?n:["Postura base sugerida (ajusta Pose A y Pose B a tu gusto)"],confidence:h?"high":n.length>0?"medium":"low"}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ys="187",Bd=0,Fo=1,kd=2,Lr=1,Yl=2,qi=3,fi=0,Jt=1,yn=2,Ii=0,Ki=1,Lo=2,Uo=3,Oo=4,zd=5,Pi=100,Gd=101,Hd=102,Vd=103,Wd=104,jd=200,qd=201,Xd=202,Kd=203,$l=204,Zl=205,Yd=206,$d=207,Zd=208,Jd=209,Qd=210,eu=211,tu=212,nu=213,iu=214,ts=0,ns=1,is=2,$i=3,rs=4,as=5,ss=6,os=7,Jl=0,ru=1,au=2,On=0,Ql=1,ec=2,tc=3,$s=4,nc=5,ic=6,rc=7,ac=300,Fi=301,Zi=302,xa=303,ba=304,ls=1e3,Un=1001,cs=1002,kt=1003,su=1004,lr=1005,Zt=1006,va=1007,$n=1008,nn=1009,sc=1010,oc=1011,Ji=1012,Zs=1013,Rn=1014,An=1015,Cn=1016,Js=1017,Qs=1018,Li=1020,lc=35902,cc=35899,dc=1021,uc=1022,En=1023,ei=1026,Zn=1027,hc=1028,eo=1029,pi=1030,to=1031,no=1033,Ur=33776,Or=33777,Br=33778,kr=33779,ds=35840,us=35841,hs=35842,fs=35843,ps=36196,ms=37492,gs=37496,xs=37488,bs=37489,Zr=37490,vs=37491,_s=37808,Ss=37809,ys=37810,Ms=37811,ws=37812,As=37813,Es=37814,Ts=37815,Rs=37816,Cs=37817,Ps=37818,Ns=37819,Is=37820,Ds=37821,Fs=36492,Ls=36494,Us=36495,Os=36283,Bs=36284,Jr=36285,ks=36286,ou=3200,zs=0,lu=1,Yn="",on="srgb",Qr="srgb-linear",ea="linear",ut="srgb",_a=7680,cu=519,du=512,uu=513,hu=514,fc=515,fu=516,pu=517,pc=518,mc=519,mu=35044,Bo="300 es",pn=2e3,Qi=2001;function gu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ta(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xu(){const i=ta("canvas");return i.style.display="block",i}const ko={};function zo(...i){const e="THREE."+i.shift();console.log(e,...i)}function gc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=gc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=gc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function zr(...i){const e=i.join(" ");e in ko||(ko[e]=!0,Xe(...i))}function bu(i,e,t){return new Promise(function(n,r){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const vu={[ts]:ts,[is]:ss,[rs]:rs,[$i]:as,[ns]:ns,[ss]:is,[os]:os,[as]:$i};class gi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}}const Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sa=Math.PI/180,Gs=180/Math.PI;function nr(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function _u(i,e){return(i%e+e)%e}function ya(i,e,t){return(1-t)*i+t*e}function Su(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function io(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yu(i,e){if(e.constructor===Float32Array)return i;const t=io(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Mu(i,e){if(e.constructor===Float32Array)return i;const t=io(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const go=class go{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};go.prototype.isVector2=!0;let Ve=go;class xi{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,o){let d=n[r+0],l=n[r+1],u=n[r+2],c=n[r+3],h=a[s+0],f=a[s+1],x=a[s+2],v=a[s+3];if(c!==v||d!==h||l!==f||u!==x){let m=d*h+l*f+u*x+c*v;m<0&&(h=-h,f=-f,x=-x,v=-v,m=-m);let g=1-o;if(m<.9995){const y=Math.acos(m),w=Math.sin(y);g=Math.sin(g*y)/w,o=Math.sin(o*y)/w,d=d*g+h*o,l=l*g+f*o,u=u*g+x*o,c=c*g+v*o}else{d=d*g+h*o,l=l*g+f*o,u=u*g+x*o,c=c*g+v*o;const y=1/Math.sqrt(d*d+l*l+u*u+c*c);d*=y,l*=y,u*=y,c*=y}}e[t]=d,e[t+1]=l,e[t+2]=u,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,r,a,s){const o=n[r],d=n[r+1],l=n[r+2],u=n[r+3],c=a[s],h=a[s+1],f=a[s+2],x=a[s+3];return e[t]=o*x+u*c+d*f-l*h,e[t+1]=d*x+u*h+l*c-o*f,e[t+2]=l*x+u*f+o*h-d*c,e[t+3]=u*x-o*c-d*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,d=Math.sin,l=o(n/2),u=o(r/2),c=o(a/2),h=d(n/2),f=d(r/2),x=d(a/2);switch(s){case"XYZ":this._x=h*u*c+l*f*x,this._y=l*f*c-h*u*x,this._z=l*u*x+h*f*c,this._w=l*u*c-h*f*x;break;case"YXZ":this._x=h*u*c+l*f*x,this._y=l*f*c-h*u*x,this._z=l*u*x-h*f*c,this._w=l*u*c+h*f*x;break;case"ZXY":this._x=h*u*c-l*f*x,this._y=l*f*c+h*u*x,this._z=l*u*x+h*f*c,this._w=l*u*c-h*f*x;break;case"ZYX":this._x=h*u*c-l*f*x,this._y=l*f*c+h*u*x,this._z=l*u*x-h*f*c,this._w=l*u*c+h*f*x;break;case"YZX":this._x=h*u*c+l*f*x,this._y=l*f*c+h*u*x,this._z=l*u*x-h*f*c,this._w=l*u*c-h*f*x;break;case"XZY":this._x=h*u*c-l*f*x,this._y=l*f*c-h*u*x,this._z=l*u*x+h*f*c,this._w=l*u*c+h*f*x;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],o=t[5],d=t[9],l=t[2],u=t[6],c=t[10],h=n+o+c;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-d)*f,this._y=(a-l)*f,this._z=(s-r)*f}else if(n>o&&n>c){const f=2*Math.sqrt(1+n-o-c);this._w=(u-d)/f,this._x=.25*f,this._y=(r+s)/f,this._z=(a+l)/f}else if(o>c){const f=2*Math.sqrt(1+o-n-c);this._w=(a-l)/f,this._x=(r+s)/f,this._y=.25*f,this._z=(d+u)/f}else{const f=2*Math.sqrt(1+c-n-o);this._w=(s-r)/f,this._x=(a+l)/f,this._y=(d+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,a=e._z,s=e._w,o=t._x,d=t._y,l=t._z,u=t._w;return this._x=n*u+s*o+r*l-a*d,this._y=r*u+s*d+a*o-n*l,this._z=a*u+s*l+n*d-r*o,this._w=s*u-n*o-r*d-a*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,a=-a,s=-s,o=-o);let d=1-t;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);d=Math.sin(d*l)/u,t=Math.sin(t*l)/u,this._x=this._x*d+n*t,this._y=this._y*d+r*t,this._z=this._z*d+a*t,this._w=this._w*d+s*t,this._onChangeCallback()}else this._x=this._x*d+n*t,this._y=this._y*d+r*t,this._z=this._z*d+a*t,this._w=this._w*d+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const xo=class xo{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Go.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Go.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,o=e.z,d=e.w,l=2*(s*r-o*n),u=2*(o*t-a*r),c=2*(a*n-s*t);return this.x=t+d*l+s*c-o*u,this.y=n+d*u+o*l-a*c,this.z=r+d*c+a*u-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,a=e.z,s=t.x,o=t.y,d=t.z;return this.x=r*d-a*o,this.y=a*s-n*d,this.z=n*o-r*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ma.copy(this).projectOnVector(e),this.sub(Ma)}reflect(e){return this.sub(Ma.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xo.prototype.isVector3=!0;let X=xo;const Ma=new X,Go=new xi,bo=class bo{constructor(e,t,n,r,a,s,o,d,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,d,l)}set(e,t,n,r,a,s,o,d,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=d,u[6]=n,u[7]=s,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[3],d=n[6],l=n[1],u=n[4],c=n[7],h=n[2],f=n[5],x=n[8],v=r[0],m=r[3],g=r[6],y=r[1],w=r[4],M=r[7],T=r[2],R=r[5],_=r[8];return a[0]=s*v+o*y+d*T,a[3]=s*m+o*w+d*R,a[6]=s*g+o*M+d*_,a[1]=l*v+u*y+c*T,a[4]=l*m+u*w+c*R,a[7]=l*g+u*M+c*_,a[2]=h*v+f*y+x*T,a[5]=h*m+f*w+x*R,a[8]=h*g+f*M+x*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],d=e[6],l=e[7],u=e[8];return t*s*u-t*o*l-n*a*u+n*o*d+r*a*l-r*s*d}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],d=e[6],l=e[7],u=e[8],c=u*s-o*l,h=o*d-u*a,f=l*a-s*d,x=t*c+n*h+r*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/x;return e[0]=c*v,e[1]=(r*l-u*n)*v,e[2]=(o*n-r*s)*v,e[3]=h*v,e[4]=(u*t-r*d)*v,e[5]=(r*a-o*t)*v,e[6]=f*v,e[7]=(n*d-l*t)*v,e[8]=(s*t-n*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,o){const d=Math.cos(a),l=Math.sin(a);return this.set(n*d,n*l,-n*(d*s+l*o)+s+e,-r*l,r*d,-r*(-l*s+d*o)+o+t,0,0,1),this}scale(e,t){return zr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wa.makeScale(e,t)),this}rotate(e){return zr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wa.makeRotation(-e)),this}translate(e,t){return zr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};bo.prototype.isMatrix3=!0;let Ke=bo;const wa=new Ke,Ho=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vo=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wu(){const i={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===ut&&(r.r=Bn(r.r),r.g=Bn(r.g),r.b=Bn(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===ut&&(r.r=Di(r.r),r.g=Di(r.g),r.b=Di(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Yn?ea:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qr]:{primaries:e,whitePoint:n,transfer:ea,toXYZ:Ho,fromXYZ:Vo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:Ho,fromXYZ:Vo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}const it=wu();function Bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Di(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let bi;class Au{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bi===void 0&&(bi=ta("canvas")),bi.width=e.width,bi.height=e.height;const r=bi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=bi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ta("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Bn(a[s]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bn(t[n]/255)*255):t[n]=Bn(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Eu=0;class ro{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Aa(r[s].image)):a.push(Aa(r[s]))}else a=Aa(r);n.url=a}return t||(e.images[this.uuid]=n),n}}function Aa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Au.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}let Tu=0;const Ea=new X;class Yt extends gi{constructor(e=Yt.DEFAULT_IMAGE,t=Yt.DEFAULT_MAPPING,n=Un,r=Un,a=Zt,s=$n,o=En,d=nn,l=Yt.DEFAULT_ANISOTROPY,u=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=nr(),this.name="",this.source=new ro(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=d,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ea).x}get height(){return this.source.getSize(Ea).y}get depth(){return this.source.getSize(Ea).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ac)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ls:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case cs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ls:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case cs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=ac;Yt.DEFAULT_ANISOTROPY=1;const vo=class vo{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a;const d=e.elements,l=d[0],u=d[4],c=d[8],h=d[1],f=d[5],x=d[9],v=d[2],m=d[6],g=d[10];if(Math.abs(u-h)<.01&&Math.abs(c-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(c+v)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(l+1)/2,M=(f+1)/2,T=(g+1)/2,R=(u+h)/4,_=(c+v)/4,A=(x+m)/4;return w>M&&w>T?w<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(w),r=R/n,a=_/n):M>T?M<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(M),n=R/r,a=A/r):T<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(T),n=_/a,r=A/a),this.set(n,r,a,t),this}let y=Math.sqrt((m-x)*(m-x)+(c-v)*(c-v)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(c-v)/y,this.z=(h-u)/y,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vo.prototype.isVector4=!0;let Mt=vo;class Ru extends gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=new Yt({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new ro(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Tn extends Ru{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class xc extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Cu extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const aa=class aa{constructor(e,t,n,r,a,s,o,d,l,u,c,h,f,x,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,d,l,u,c,h,f,x,v,m)}set(e,t,n,r,a,s,o,d,l,u,c,h,f,x,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=d,g[2]=l,g[6]=u,g[10]=c,g[14]=h,g[3]=f,g[7]=x,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new aa().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/vi.setFromMatrixColumn(e,0).length(),a=1/vi.setFromMatrixColumn(e,1).length(),s=1/vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),d=Math.cos(r),l=Math.sin(r),u=Math.cos(a),c=Math.sin(a);if(e.order==="XYZ"){const h=s*u,f=s*c,x=o*u,v=o*c;t[0]=d*u,t[4]=-d*c,t[8]=l,t[1]=f+x*l,t[5]=h-v*l,t[9]=-o*d,t[2]=v-h*l,t[6]=x+f*l,t[10]=s*d}else if(e.order==="YXZ"){const h=d*u,f=d*c,x=l*u,v=l*c;t[0]=h+v*o,t[4]=x*o-f,t[8]=s*l,t[1]=s*c,t[5]=s*u,t[9]=-o,t[2]=f*o-x,t[6]=v+h*o,t[10]=s*d}else if(e.order==="ZXY"){const h=d*u,f=d*c,x=l*u,v=l*c;t[0]=h-v*o,t[4]=-s*c,t[8]=x+f*o,t[1]=f+x*o,t[5]=s*u,t[9]=v-h*o,t[2]=-s*l,t[6]=o,t[10]=s*d}else if(e.order==="ZYX"){const h=s*u,f=s*c,x=o*u,v=o*c;t[0]=d*u,t[4]=x*l-f,t[8]=h*l+v,t[1]=d*c,t[5]=v*l+h,t[9]=f*l-x,t[2]=-l,t[6]=o*d,t[10]=s*d}else if(e.order==="YZX"){const h=s*d,f=s*l,x=o*d,v=o*l;t[0]=d*u,t[4]=v-h*c,t[8]=x*c+f,t[1]=c,t[5]=s*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*c+x,t[10]=h-v*c}else if(e.order==="XZY"){const h=s*d,f=s*l,x=o*d,v=o*l;t[0]=d*u,t[4]=-c,t[8]=l*u,t[1]=h*c+v,t[5]=s*u,t[9]=f*c-x,t[2]=x*c-f,t[6]=o*u,t[10]=v*c+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pu,e,Nu)}lookAt(e,t,n){const r=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),Hn.crossVectors(n,en),Hn.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Hn.crossVectors(n,en)),Hn.normalize(),cr.crossVectors(en,Hn),r[0]=Hn.x,r[4]=cr.x,r[8]=en.x,r[1]=Hn.y,r[5]=cr.y,r[9]=en.y,r[2]=Hn.z,r[6]=cr.z,r[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[4],d=n[8],l=n[12],u=n[1],c=n[5],h=n[9],f=n[13],x=n[2],v=n[6],m=n[10],g=n[14],y=n[3],w=n[7],M=n[11],T=n[15],R=r[0],_=r[4],A=r[8],I=r[12],N=r[1],F=r[5],L=r[9],V=r[13],P=r[2],W=r[6],j=r[10],z=r[14],G=r[3],C=r[7],k=r[11],K=r[15];return a[0]=s*R+o*N+d*P+l*G,a[4]=s*_+o*F+d*W+l*C,a[8]=s*A+o*L+d*j+l*k,a[12]=s*I+o*V+d*z+l*K,a[1]=u*R+c*N+h*P+f*G,a[5]=u*_+c*F+h*W+f*C,a[9]=u*A+c*L+h*j+f*k,a[13]=u*I+c*V+h*z+f*K,a[2]=x*R+v*N+m*P+g*G,a[6]=x*_+v*F+m*W+g*C,a[10]=x*A+v*L+m*j+g*k,a[14]=x*I+v*V+m*z+g*K,a[3]=y*R+w*N+M*P+T*G,a[7]=y*_+w*F+M*W+T*C,a[11]=y*A+w*L+M*j+T*k,a[15]=y*I+w*V+M*z+T*K,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],o=e[5],d=e[9],l=e[13],u=e[2],c=e[6],h=e[10],f=e[14],x=e[3],v=e[7],m=e[11],g=e[15],y=d*f-l*h,w=o*f-l*c,M=o*h-d*c,T=s*f-l*u,R=s*h-d*u,_=s*c-o*u;return t*(v*y-m*w+g*M)-n*(x*y-m*T+g*R)+r*(x*w-v*T+g*_)-a*(x*M-v*R+m*_)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],s=e[5],o=e[9],d=e[2],l=e[6],u=e[10];return t*(s*u-o*l)-n*(a*u-o*d)+r*(a*l-s*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],d=e[6],l=e[7],u=e[8],c=e[9],h=e[10],f=e[11],x=e[12],v=e[13],m=e[14],g=e[15],y=t*o-n*s,w=t*d-r*s,M=t*l-a*s,T=n*d-r*o,R=n*l-a*o,_=r*l-a*d,A=u*v-c*x,I=u*m-h*x,N=u*g-f*x,F=c*m-h*v,L=c*g-f*v,V=h*g-f*m,P=y*V-w*L+M*F+T*N-R*I+_*A;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/P;return e[0]=(o*V-d*L+l*F)*W,e[1]=(r*L-n*V-a*F)*W,e[2]=(v*_-m*R+g*T)*W,e[3]=(h*R-c*_-f*T)*W,e[4]=(d*N-s*V-l*I)*W,e[5]=(t*V-r*N+a*I)*W,e[6]=(m*M-x*_-g*w)*W,e[7]=(u*_-h*M+f*w)*W,e[8]=(s*L-o*N+l*A)*W,e[9]=(n*N-t*L-a*A)*W,e[10]=(x*R-v*M+g*y)*W,e[11]=(c*M-u*R-f*y)*W,e[12]=(o*I-s*F-d*A)*W,e[13]=(t*F-n*I+r*A)*W,e[14]=(v*w-x*T-m*y)*W,e[15]=(u*T-c*w+h*y)*W,this}scale(e){const t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,o=e.y,d=e.z,l=a*s,u=a*o;return this.set(l*s+n,l*o-r*d,l*d+r*o,0,l*o+r*d,u*o+n,u*d-r*s,0,l*d-r*o,u*d+r*s,a*d*d+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,a=t._x,s=t._y,o=t._z,d=t._w,l=a+a,u=s+s,c=o+o,h=a*l,f=a*u,x=a*c,v=s*u,m=s*c,g=o*c,y=d*l,w=d*u,M=d*c,T=n.x,R=n.y,_=n.z;return r[0]=(1-(v+g))*T,r[1]=(f+M)*T,r[2]=(x-w)*T,r[3]=0,r[4]=(f-M)*R,r[5]=(1-(h+g))*R,r[6]=(m+y)*R,r[7]=0,r[8]=(x+w)*_,r[9]=(m-y)*_,r[10]=(1-(h+v))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let s=vi.set(r[0],r[1],r[2]).length();const o=vi.set(r[4],r[5],r[6]).length(),d=vi.set(r[8],r[9],r[10]).length();a<0&&(s=-s),cn.copy(this);const l=1/s,u=1/o,c=1/d;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=u,cn.elements[5]*=u,cn.elements[6]*=u,cn.elements[8]*=c,cn.elements[9]*=c,cn.elements[10]*=c,t.setFromRotationMatrix(cn),n.x=s,n.y=o,n.z=d,this}makePerspective(e,t,n,r,a,s,o=pn,d=!1){const l=this.elements,u=2*a/(t-e),c=2*a/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r);let x,v;if(d)x=a/(s-a),v=s*a/(s-a);else if(o===pn)x=-(s+a)/(s-a),v=-2*s*a/(s-a);else if(o===Qi)x=-s/(s-a),v=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=c,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,a,s,o=pn,d=!1){const l=this.elements,u=2/(t-e),c=2/(n-r),h=-(t+e)/(t-e),f=-(n+r)/(n-r);let x,v;if(d)x=1/(s-a),v=s/(s-a);else if(o===pn)x=-2/(s-a),v=-(s+a)/(s-a);else if(o===Qi)x=-1/(s-a),v=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=c,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=x,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};aa.prototype.isMatrix4=!0;let wt=aa;const vi=new X,cn=new wt,Pu=new X(0,0,0),Nu=new X(1,1,1),Hn=new X,cr=new X,en=new X,Wo=new wt,jo=new xi;class ti{constructor(e=0,t=0,n=0,r=ti.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,a=r[0],s=r[4],o=r[8],d=r[1],l=r[5],u=r[9],c=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(d,l)):(this._y=Math.atan2(-c,a),this._z=0);break;case"ZXY":this._x=Math.asin(nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-c,f),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(d,a));break;case"ZYX":this._y=Math.asin(-nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(d,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-c,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-nt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jo.setFromEuler(this),this.setFromQuaternion(jo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ti.DEFAULT_ORDER="XYZ";class bc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Iu=0;const qo=new X,_i=new xi,Nn=new wt,dr=new X,zi=new X,Du=new X,Fu=new xi,Xo=new X(1,0,0),Ko=new X(0,1,0),Yo=new X(0,0,1),$o={type:"added"},Lu={type:"removed"},Si={type:"childadded",child:null},Ta={type:"childremoved",child:null};class zt extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zt.DEFAULT_UP.clone();const e=new X,t=new ti,n=new xi,r=new X(1,1,1);function a(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new wt},normalMatrix:{value:new Ke}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _i.setFromAxisAngle(e,t),this.quaternion.multiply(_i),this}rotateOnWorldAxis(e,t){return _i.setFromAxisAngle(e,t),this.quaternion.premultiply(_i),this}rotateX(e){return this.rotateOnAxis(Xo,e)}rotateY(e){return this.rotateOnAxis(Ko,e)}rotateZ(e){return this.rotateOnAxis(Yo,e)}translateOnAxis(e,t){return qo.copy(e).applyQuaternion(this.quaternion),this.position.add(qo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xo,e)}translateY(e){return this.translateOnAxis(Ko,e)}translateZ(e){return this.translateOnAxis(Yo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?dr.copy(e):dr.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(zi,dr,this.up):Nn.lookAt(dr,zi,this.up),this.quaternion.setFromRotationMatrix(Nn),r&&(Nn.extractRotation(r.matrixWorld),_i.setFromRotationMatrix(Nn),this.quaternion.premultiply(_i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($o),Si.child=e,this.dispatchEvent(Si),Si.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lu),Ta.child=e,this.dispatchEvent(Ta),Ta.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($o),Si.child=e,this.dispatchEvent(Si),Si.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,e,Du),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zi,Fu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,d){return o[d.uuid]===void 0&&(o[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const d=o.shapes;if(Array.isArray(d))for(let l=0,u=d.length;l<u;l++){const c=d[l];a(e.shapes,c)}else a(e.shapes,d)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let d=0,l=this.material.length;d<l;d++)o.push(a(e.materials,this.material[d]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const d=this.animations[o];r.animations.push(a(e.animations,d))}}if(t){const o=s(e.geometries),d=s(e.materials),l=s(e.textures),u=s(e.images),c=s(e.shapes),h=s(e.skeletons),f=s(e.animations),x=s(e.nodes);o.length>0&&(n.geometries=o),d.length>0&&(n.materials=d),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),c.length>0&&(n.shapes=c),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=r,n;function s(o){const d=[];for(const l in o){const u=o[l];delete u.metadata,d.push(u)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}zt.DEFAULT_UP=new X(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class vt extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Uu={type:"move"};class Ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null;const o=this._targetRay,d=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),g=this._getHandJoint(l,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const u=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],h=u.position.distanceTo(c.position),f=.02,x=.005;l.inputState.pinching&&h>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Uu)))}return o!==null&&(o.visible=r!==null),d!==null&&(d.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const vc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},ur={h:0,s:0,l:0};function Ca(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class rt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=it.workingColorSpace){if(e=_u(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=Ca(s,a,e+1/3),this.g=Ca(s,a,e),this.b=Ca(s,a,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t=on){function n(a){a!==void 0&&parseFloat(a)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){const n=vc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bn(e.r),this.g=Bn(e.g),this.b=Bn(e.b),this}copyLinearToSRGB(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return it.workingToColorSpace(Wt.copy(this),e),Math.round(nt(Wt.r*255,0,255))*65536+Math.round(nt(Wt.g*255,0,255))*256+Math.round(nt(Wt.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Wt.copy(this),t);const n=Wt.r,r=Wt.g,a=Wt.b,s=Math.max(n,r,a),o=Math.min(n,r,a);let d,l;const u=(o+s)/2;if(o===s)d=0,l=0;else{const c=s-o;switch(l=u<=.5?c/(s+o):c/(2-s-o),s){case n:d=(r-a)/c+(r<a?6:0);break;case r:d=(a-n)/c+2;break;case a:d=(n-r)/c+4;break}d/=6}return e.h=d,e.s=l,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=on){it.workingToColorSpace(Wt.copy(this),e);const t=Wt.r,n=Wt.g,r=Wt.b;return e!==on?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(ur);const n=ya(Vn.h,ur.h,t),r=ya(Vn.s,ur.s,t),a=ya(Vn.l,ur.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wt=new rt;rt.NAMES=vc;class Ou extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const dn=new X,In=new X,Pa=new X,Dn=new X,yi=new X,Mi=new X,Zo=new X,Na=new X,Ia=new X,Da=new X,Fa=new Mt,La=new Mt,Ua=new Mt;class fn{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),dn.subVectors(e,t),r.cross(dn);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){dn.subVectors(r,t),In.subVectors(n,t),Pa.subVectors(e,t);const s=dn.dot(dn),o=dn.dot(In),d=dn.dot(Pa),l=In.dot(In),u=In.dot(Pa),c=s*l-o*o;if(c===0)return a.set(0,0,0),null;const h=1/c,f=(l*d-o*u)*h,x=(s*u-o*d)*h;return a.set(1-f-x,x,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(e,t,n,r,a,s,o,d){return this.getBarycoord(e,t,n,r,Dn)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(a,Dn.x),d.addScaledVector(s,Dn.y),d.addScaledVector(o,Dn.z),d)}static getInterpolatedAttribute(e,t,n,r,a,s){return Fa.setScalar(0),La.setScalar(0),Ua.setScalar(0),Fa.fromBufferAttribute(e,t),La.fromBufferAttribute(e,n),Ua.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Fa,a.x),s.addScaledVector(La,a.y),s.addScaledVector(Ua,a.z),s}static isFrontFacing(e,t,n,r){return dn.subVectors(n,t),In.subVectors(e,t),dn.cross(In).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),dn.cross(In).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return fn.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return fn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,a=this.c;let s,o;yi.subVectors(r,n),Mi.subVectors(a,n),Na.subVectors(e,n);const d=yi.dot(Na),l=Mi.dot(Na);if(d<=0&&l<=0)return t.copy(n);Ia.subVectors(e,r);const u=yi.dot(Ia),c=Mi.dot(Ia);if(u>=0&&c<=u)return t.copy(r);const h=d*c-u*l;if(h<=0&&d>=0&&u<=0&&d-u>0)return s=d/(d-u),t.copy(n).addScaledVector(yi,s);Da.subVectors(e,a);const f=yi.dot(Da),x=Mi.dot(Da);if(x>=0&&f<=x)return t.copy(a);const v=f*l-d*x;if(v<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(Mi,o);const m=u*x-f*c;if(m<=0&&c-u>=0&&f-x>=0)return Zo.subVectors(a,r),o=(c-u)/(c-u+(f-x)),t.copy(r).addScaledVector(Zo,o);const g=1/(m+v+h);return s=v*g,o=h*g,t.copy(n).addScaledVector(yi,s).addScaledVector(Mi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ir{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,un):un.fromBufferAttribute(a,s),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hr.copy(n.boundingBox)),hr.applyMatrix4(e.matrixWorld),this.union(hr)}const r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gi),fr.subVectors(this.max,Gi),wi.subVectors(e.a,Gi),Ai.subVectors(e.b,Gi),Ei.subVectors(e.c,Gi),Wn.subVectors(Ai,wi),jn.subVectors(Ei,Ai),ai.subVectors(wi,Ei);let t=[0,-Wn.z,Wn.y,0,-jn.z,jn.y,0,-ai.z,ai.y,Wn.z,0,-Wn.x,jn.z,0,-jn.x,ai.z,0,-ai.x,-Wn.y,Wn.x,0,-jn.y,jn.x,0,-ai.y,ai.x,0];return!Oa(t,wi,Ai,Ei,fr)||(t=[1,0,0,0,1,0,0,0,1],!Oa(t,wi,Ai,Ei,fr))?!1:(pr.crossVectors(Wn,jn),t=[pr.x,pr.y,pr.z],Oa(t,wi,Ai,Ei,fr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Fn=[new X,new X,new X,new X,new X,new X,new X,new X],un=new X,hr=new ir,wi=new X,Ai=new X,Ei=new X,Wn=new X,jn=new X,ai=new X,Gi=new X,fr=new X,pr=new X,si=new X;function Oa(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){si.fromArray(i,a);const o=r.x*Math.abs(si.x)+r.y*Math.abs(si.y)+r.z*Math.abs(si.z),d=e.dot(si),l=t.dot(si),u=n.dot(si);if(Math.max(-Math.max(d,l,u),Math.min(d,l,u))>o)return!1}return!0}const Pt=new X,mr=new Ve;let Bu=0;class ui extends gi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=mu,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=e!==void 0?io(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix3(e),this.setXY(t,mr.x,mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yu(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mu(e,this.array)}}class _c extends ui{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Sc extends ui{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class lt extends ui{constructor(e,t,n){super(new Float32Array(e),t,n)}}const ku=new ir,Hi=new X,Ba=new X;class ao{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):ku.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hi.subVectors(e,this.center);const t=Hi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Hi,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ba.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hi.copy(e.center).add(Ba)),this.expandByPoint(Hi.copy(e.center).sub(Ba))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let zu=0;const an=new wt,ka=new zt,Ti=new X,tn=new ir,Vi=new ir,Lt=new X;class Qt extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gu(e)?Sc:_c)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Ke().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return ka.lookAt(e),ka.updateMatrix(),this.applyMatrix4(ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ti).negate(),this.translate(Ti.x,Ti.y,Ti.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,a=e.length;r<a;r++){const s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new lt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ir);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const a=t[n];tn.setFromBufferAttribute(a),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ao);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){const o=t[a];Vi.setFromBufferAttribute(o),this.morphTargetsRelative?(Lt.addVectors(tn.min,Vi.min),tn.expandByPoint(Lt),Lt.addVectors(tn.max,Vi.max),tn.expandByPoint(Lt)):(tn.expandByPoint(Vi.min),tn.expandByPoint(Vi.max))}tn.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)Lt.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(Lt));if(t)for(let a=0,s=t.length;a<s;a++){const o=t[a],d=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Lt.fromBufferAttribute(o,l),d&&(Ti.fromBufferAttribute(e,l),Lt.add(Ti)),r=Math.max(r,n.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,a=t.uv;let s=this.getAttribute("tangent");(s===void 0||s.count!==n.count)&&(s=new ui(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));const o=[],d=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new X,d[I]=new X;const u=new X,c=new X,h=new X,f=new Ve,x=new Ve,v=new Ve,m=new X,g=new X;function y(I,N,F){l[I]=l[N]=l[F]=1,u.fromBufferAttribute(n,I),c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,F),f.fromBufferAttribute(a,I),x.fromBufferAttribute(a,N),v.fromBufferAttribute(a,F),c.sub(u),h.sub(u),x.sub(f),v.sub(f);const L=1/(x.x*v.y-v.x*x.y);isFinite(L)&&(m.copy(c).multiplyScalar(v.y).addScaledVector(h,-x.y).multiplyScalar(L),g.copy(h).multiplyScalar(x.x).addScaledVector(c,-v.x).multiplyScalar(L),o[I].add(m),o[N].add(m),o[F].add(m),d[I].add(g),d[N].add(g),d[F].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,N=w.length;I<N;++I){const F=w[I],L=F.start,V=F.count;for(let P=L,W=L+V;P<W;P+=3)y(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const M=new X,T=new X,R=new X,_=new X;function A(I){R.fromBufferAttribute(r,I),_.copy(R);const N=o[I];M.copy(N),M.sub(R.multiplyScalar(R.dot(N))).normalize(),T.crossVectors(_,N);const L=T.dot(d[I])<0?-1:1;s.setXYZW(I,M.x,M.y,M.z,L)}for(let I=0,N=n.count;I<N;++I)l[I]&&A(I);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ui(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const r=new X,a=new X,s=new X,o=new X,d=new X,l=new X,u=new X,c=new X;if(e)for(let h=0,f=e.count;h<f;h+=3){const x=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,m),u.subVectors(s,a),c.subVectors(r,a),u.cross(c),o.fromBufferAttribute(n,x),d.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),o.add(u),d.add(u),l.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,d.x,d.y,d.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),a.fromBufferAttribute(t,h+1),s.fromBufferAttribute(t,h+2),u.subVectors(s,a),c.subVectors(r,a),u.cross(c),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(o,d){const l=o.array,u=o.itemSize,c=o.normalized,h=new l.constructor(d.length*u);let f=0,x=0;for(let v=0,m=d.length;v<m;v++){o.isInterleavedBufferAttribute?f=d[v]*o.data.stride+o.offset:f=d[v]*u;for(let g=0;g<u;g++)h[x++]=l[f++]}return new ui(h,u,c)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Qt,n=this.index.array,r=this.attributes;for(const o in r){const d=r[o],l=e(d,n);t.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const d=[],l=a[o];for(let u=0,c=l.length;u<c;u++){const h=l[u],f=e(h,n);d.push(f)}t.morphAttributes[o]=d}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,d=s.length;o<d;o++){const l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const d=this.parameters;for(const l in d)d[l]!==void 0&&(e[l]=d[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const d in n){const l=n[d];e.data.attributes[d]=l.toJSON(e.data)}const r={};let a=!1;for(const d in this.morphAttributes){const l=this.morphAttributes[d],u=[];for(let c=0,h=l.length;c<h;c++){const f=l[c];u.push(f.toJSON(e.data))}u.length>0&&(r[d]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(t))}const a=e.morphAttributes;for(const l in a){const u=[],c=a[l];for(let h=0,f=c.length;h<f;h++)u.push(c[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let l=0,u=s.length;l<u;l++){const c=s[l];this.addGroup(c.start,c.count,c.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const za=new X,Gu=new X,Hu=new Ke;class Kn{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=za.subVectors(n,t).cross(Gu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(za),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Hu.getNormalMatrix(e),r=this.coplanarPoint(za).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Vu=0;class rr extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=Ki,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$l,this.blendDst=Zl,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_a,this.stencilZFail=_a,this.stencilZPass=_a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){const s=[];for(const o in a){const d=a[o];delete d.metadata,s.push(d)}return s}if(t){const a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ln=new X,Ga=new X,gr=new X,xr=new X;class Wu{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ln)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ln.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ln.copy(this.origin).addScaledVector(this.direction,t),Ln.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ga.copy(e).add(t).multiplyScalar(.5),gr.copy(t).sub(e).normalize(),xr.copy(this.origin).sub(Ga);const a=e.distanceTo(t)*.5,s=-this.direction.dot(gr),o=xr.dot(this.direction),d=-xr.dot(gr),l=xr.lengthSq(),u=Math.abs(1-s*s);let c,h,f,x;if(u>0)if(c=s*d-o,h=s*o-d,x=a*u,c>=0)if(h>=-x)if(h<=x){const v=1/u;c*=v,h*=v,f=c*(c+s*h+2*o)+h*(s*c+h+2*d)+l}else h=a,c=Math.max(0,-(s*h+o)),f=-c*c+h*(h+2*d)+l;else h=-a,c=Math.max(0,-(s*h+o)),f=-c*c+h*(h+2*d)+l;else h<=-x?(c=Math.max(0,-(-s*a+o)),h=c>0?-a:Math.min(Math.max(-a,-d),a),f=-c*c+h*(h+2*d)+l):h<=x?(c=0,h=Math.min(Math.max(-a,-d),a),f=h*(h+2*d)+l):(c=Math.max(0,-(s*a+o)),h=c>0?a:Math.min(Math.max(-a,-d),a),f=-c*c+h*(h+2*d)+l);else h=s>0?-a:a,c=Math.max(0,-(s*h+o)),f=-c*c+h*(h+2*d)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(Ga).addScaledVector(gr,h),f}intersectSphere(e,t){if(e.radius<0)return null;Ln.subVectors(e.center,this.origin);const n=Ln.dot(this.direction),r=Ln.dot(Ln)-n*n,a=e.radius*e.radius;if(r>a)return null;const s=Math.sqrt(a-r),o=n-s,d=n+s;return d<0?null:o<0?this.at(d,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,o,d;const l=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(a=(e.min.y-h.y)*u,s=(e.max.y-h.y)*u):(a=(e.max.y-h.y)*u,s=(e.min.y-h.y)*u),n>s||a>r||((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),c>=0?(o=(e.min.z-h.z)*c,d=(e.max.z-h.z)*c):(o=(e.max.z-h.z)*c,d=(e.min.z-h.z)*c),n>d||o>r)||((o>n||n!==n)&&(n=o),(d<r||r!==r)&&(r=d),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ln)!==null}intersectTriangle(e,t,n,r,a){const s=this.origin,o=this.direction,d=o.x,l=o.y,u=o.z,c=e.x-s.x,h=e.y-s.y,f=e.z-s.z,x=t.x-s.x,v=t.y-s.y,m=t.z-s.z,g=n.x-s.x,y=n.y-s.y,w=n.z-s.z,M=Math.abs(d),T=Math.abs(l),R=Math.abs(u);let _,A,I,N,F,L,V,P,W,j,z,G;if(M>=T&&M>=R?(I=d,L=c,W=x,G=g,d>=0?(_=l,A=u,N=h,F=f,V=v,P=m,j=y,z=w):(_=u,A=l,N=f,F=h,V=m,P=v,j=w,z=y)):T>=R?(I=l,L=h,W=v,G=y,l>=0?(_=u,A=d,N=f,F=c,V=m,P=x,j=w,z=g):(_=d,A=u,N=c,F=f,V=x,P=m,j=g,z=w)):(I=u,L=f,W=m,G=w,u>=0?(_=d,A=l,N=c,F=h,V=x,P=v,j=g,z=y):(_=l,A=d,N=h,F=c,V=v,P=x,j=y,z=g)),I===0)return null;const C=_/I,k=A/I,K=1/I,ie=N-C*L,ae=F-k*L,H=V-C*W,se=P-k*W,oe=j-C*G,Te=z-k*G,le=oe*se-Te*H,Ue=ie*Te-ae*oe,$e=H*ae-se*ie;if(r){if(le<0||Ue<0||$e<0)return null}else if((le<0||Ue<0||$e<0)&&(le>0||Ue>0||$e>0))return null;const Me=le+Ue+$e;if(Me===0)return null;const me=K*(le*L+Ue*W+$e*G);return(Me>0?me<0:me>0)?null:this.at(me/Me,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class yc extends rr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=Jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Jo=new wt,oi=new Wu,br=new ao,Qo=new X,vr=new X,_r=new X,Sr=new X,Ha=new X,yr=new X,el=new X,Mr=new X;class ke extends zt{constructor(e=new Qt,t=new yc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(a&&o){yr.set(0,0,0);for(let d=0,l=a.length;d<l;d++){const u=o[d],c=a[d];u!==0&&(Ha.fromBufferAttribute(c,e),s?yr.addScaledVector(Ha,u):yr.addScaledVector(Ha.sub(t),u))}t.add(yr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(a),oi.copy(e.ray).recast(e.near),!(br.containsPoint(oi.origin)===!1&&(oi.intersectSphere(br,Qo)===null||oi.origin.distanceToSquared(Qo)>(e.far-e.near)**2))&&(Jo.copy(a).invert(),oi.copy(e.ray).applyMatrix4(Jo),!(n.boundingBox!==null&&oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,oi)))}_computeIntersections(e,t,n){let r;const a=this.geometry,s=this.material,o=a.index,d=a.attributes.position,l=a.attributes.uv,u=a.attributes.uv1,c=a.attributes.normal,h=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(s))for(let x=0,v=h.length;x<v;x++){const m=h[x],g=s[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,T=w;M<T;M+=3){const R=o.getX(M),_=o.getX(M+1),A=o.getX(M+2);r=wr(this,g,e,n,l,u,c,R,_,A),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const x=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=x,g=v;m<g;m+=3){const y=o.getX(m),w=o.getX(m+1),M=o.getX(m+2);r=wr(this,s,e,n,l,u,c,y,w,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(d!==void 0)if(Array.isArray(s))for(let x=0,v=h.length;x<v;x++){const m=h[x],g=s[m.materialIndex],y=Math.max(m.start,f.start),w=Math.min(d.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,T=w;M<T;M+=3){const R=M,_=M+1,A=M+2;r=wr(this,g,e,n,l,u,c,R,_,A),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const x=Math.max(0,f.start),v=Math.min(d.count,f.start+f.count);for(let m=x,g=v;m<g;m+=3){const y=m,w=m+1,M=m+2;r=wr(this,s,e,n,l,u,c,y,w,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function ju(i,e,t,n,r,a,s,o){let d;if(e.side===Jt?d=n.intersectTriangle(s,a,r,!0,o):d=n.intersectTriangle(r,a,s,e.side===fi,o),d===null)return null;Mr.copy(o),Mr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Mr);return l<t.near||l>t.far?null:{distance:l,point:Mr.clone(),object:i}}function wr(i,e,t,n,r,a,s,o,d,l){i.getVertexPosition(o,vr),i.getVertexPosition(d,_r),i.getVertexPosition(l,Sr);const u=ju(i,e,t,n,vr,_r,Sr,el);if(u){const c=new X;fn.getBarycoord(el,vr,_r,Sr,c),r&&(u.uv=fn.getInterpolatedAttribute(r,o,d,l,c,new Ve)),a&&(u.uv1=fn.getInterpolatedAttribute(a,o,d,l,c,new Ve)),s&&(u.normal=fn.getInterpolatedAttribute(s,o,d,l,c,new X),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:d,c:l,normal:new X,materialIndex:0};fn.getNormal(vr,_r,Sr,h.normal),u.face=h,u.barycoord=c}return u}class qu extends Yt{constructor(e=null,t=1,n=1,r,a,s,o,d,l=kt,u=kt,c,h){super(null,s,o,d,l,u,r,a,c,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const li=new ao,Xu=new Ve(.5,.5),Ar=new X;class er{constructor(e=new Kn,t=new Kn,n=new Kn,r=new Kn,a=new Kn,s=new Kn){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pn,n=!1){const r=this.planes,a=e.elements,s=a[0],o=a[1],d=a[2],l=a[3],u=a[4],c=a[5],h=a[6],f=a[7],x=a[8],v=a[9],m=a[10],g=a[11],y=a[12],w=a[13],M=a[14],T=a[15];if(r[0].setComponents(l-s,f-u,g-x,T-y).normalize(),r[1].setComponents(l+s,f+u,g+x,T+y).normalize(),r[2].setComponents(l+o,f+c,g+v,T+w).normalize(),r[3].setComponents(l-o,f-c,g-v,T-w).normalize(),n)r[4].setComponents(d,h,m,M).normalize(),r[5].setComponents(l-d,f-h,g-m,T-M).normalize();else if(r[4].setComponents(l-d,f-h,g-m,T-M).normalize(),t===pn)r[5].setComponents(l+d,f+h,g+m,T+M).normalize();else if(t===Qi)r[5].setComponents(d,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(e){li.center.set(0,0,0);const t=Xu.distanceTo(e.center);return li.radius=.7071067811865476+t,li.applyMatrix4(e.matrixWorld),this.intersectsSphere(li)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Ar.x=r.normal.x>0?e.max.x:e.min.x,Ar.y=r.normal.y>0?e.max.y:e.min.y,Ar.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const tl=new wt;class so{constructor(){this.coordinateSystem=pn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const a=t[r];tl.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new er),n[r].setFromProjectionMatrix(tl,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new er),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new so().copy(this)}}class Mc extends Yt{constructor(e=[],t=Fi,n,r,a,s,o,d,l,u){super(e,t,n,r,a,s,o,d,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ui extends Yt{constructor(e,t,n=Rn,r,a,s,o=kt,d=kt,l,u=ei,c=1){if(u!==ei&&u!==Zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:c};super(h,r,a,s,o,d,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ro(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class wc extends Ui{constructor(e,t=Rn,n=Fi,r,a,s=kt,o=kt,d,l=ei){const u={width:e,height:e,depth:1},c=[u,u,u,u,u,u];super(e,e,t,n,r,a,s,o,d,l),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ac extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ut extends Qt{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};const o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);const d=[],l=[],u=[],c=[];let h=0,f=0;x("z","y","x",-1,-1,n,t,e,s,a,0),x("z","y","x",1,-1,n,t,-e,s,a,1),x("x","z","y",1,1,e,n,t,r,s,2),x("x","z","y",1,-1,e,n,-t,r,s,3),x("x","y","z",1,-1,e,t,n,r,a,4),x("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(d),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(c,2));function x(v,m,g,y,w,M,T,R,_,A,I){const N=M/_,F=T/A,L=M/2,V=T/2,P=R/2,W=_+1,j=A+1;let z=0,G=0;const C=new X;for(let k=0;k<j;k++){const K=k*F-V;for(let ie=0;ie<W;ie++){const ae=ie*N-L;C[v]=ae*y,C[m]=K*w,C[g]=P,l.push(C.x,C.y,C.z),C[v]=0,C[m]=0,C[g]=R>0?1:-1,u.push(C.x,C.y,C.z),c.push(ie/_),c.push(1-k/A),z+=1}}for(let k=0;k<A;k++)for(let K=0;K<_;K++){const ie=h+K+W*k,ae=h+K+W*(k+1),H=h+(K+1)+W*(k+1),se=h+(K+1)+W*k;d.push(ie,ae,se),d.push(ae,H,se),G+=6}o.addGroup(f,G,I),f+=G,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ut(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class na extends Qt{constructor(e=1,t=1,n=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));const s=[],o=[],d=[],l=[],u=t/2,c=Math.PI/2*e,h=t,f=2*c+h,x=n*2+a,v=r+1,m=new X,g=new X;for(let y=0;y<=x;y++){let w=0,M=0,T=0,R=0;if(y<=n){const I=y/n,N=I*Math.PI/2;M=-u-e*Math.cos(N),T=e*Math.sin(N),R=-e*Math.cos(N),w=I*c}else if(y<=n+a){const I=(y-n)/a;M=-u+I*t,T=e,R=0,w=c+I*h}else{const I=(y-n-a)/n,N=I*Math.PI/2;M=u+e*Math.sin(N),T=e*Math.cos(N),R=e*Math.sin(N),w=c+h+I*c}const _=Math.max(0,Math.min(1,w/f));let A=0;y===0?A=.5/r:y===x&&(A=-.5/r);for(let I=0;I<=r;I++){const N=I/r,F=N*Math.PI*2,L=Math.sin(F),V=Math.cos(F);g.x=-T*V,g.y=M,g.z=T*L,o.push(g.x,g.y,g.z),m.set(-T*V,R,T*L),m.normalize(),d.push(m.x,m.y,m.z),l.push(N+A,_)}if(y>0){const I=(y-1)*v;for(let N=0;N<r;N++){const F=I+N,L=I+N+1,V=y*v+N,P=y*v+N+1;s.push(F,L,V),s.push(L,P,V)}}}this.setIndex(s),this.setAttribute("position",new lt(o,3)),this.setAttribute("normal",new lt(d,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new na(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class oo extends Qt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const a=[],s=[],o=[],d=[],l=new X,u=new Ve;s.push(0,0,0),o.push(0,0,1),d.push(.5,.5);for(let c=0,h=3;c<=t;c++,h+=3){const f=n+c/t*r;l.x=e*Math.cos(f),l.y=e*Math.sin(f),s.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(s[h]/e+1)/2,u.y=(s[h+1]/e+1)/2,d.push(u.x,u.y)}for(let c=1;c<=t;c++)a.push(c,c+1,0);this.setIndex(a),this.setAttribute("position",new lt(s,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class jt extends Qt{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,o=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:d};const l=this;r=Math.floor(r),a=Math.floor(a);const u=[],c=[],h=[],f=[];let x=0;const v=[],m=n/2;let g=0;y(),s===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(f,2));function y(){const M=new X,T=new X;let R=0;const _=(t-e)/n;for(let A=0;A<=a;A++){const I=[],N=A/a,F=N*(t-e)+e;for(let L=0;L<=r;L++){const V=L/r,P=V*d+o,W=Math.sin(P),j=Math.cos(P);T.x=F*W,T.y=-N*n+m,T.z=F*j,c.push(T.x,T.y,T.z),M.set(W,_,j).normalize(),h.push(M.x,M.y,M.z),f.push(V,1-N),I.push(x++)}v.push(I)}for(let A=0;A<r;A++)for(let I=0;I<a;I++){const N=v[I][A],F=v[I+1][A],L=v[I+1][A+1],V=v[I][A+1];(e>0||I!==0)&&(u.push(N,F,V),R+=3),(t>0||I!==a-1)&&(u.push(F,L,V),R+=3)}l.addGroup(g,R,0),g+=R}function w(M){const T=x,R=new Ve,_=new X;let A=0;const I=M===!0?e:t,N=M===!0?1:-1;for(let L=1;L<=r;L++)c.push(0,m*N,0),h.push(0,N,0),f.push(.5,.5),x++;const F=x;for(let L=0;L<=r;L++){const P=L/r*d+o,W=Math.cos(P),j=Math.sin(P);_.x=I*j,_.y=m*N,_.z=I*W,c.push(_.x,_.y,_.z),h.push(0,N,0),R.x=W*.5+.5,R.y=j*.5*N+.5,f.push(R.x,R.y),x++}for(let L=0;L<r;L++){const V=T+L,P=F+L;M===!0?u.push(P,P+1,V):u.push(P+1,P,V),A+=3}l.addGroup(g,A,M===!0?1:2),g+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class oa extends Qt{constructor(e=[new Ve(0,-.5),new Ve(.5,0),new Ve(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=nt(r,0,Math.PI*2);const a=[],s=[],o=[],d=[],l=[],u=1/t,c=new X,h=new Ve,f=new X,x=new X,v=new X;let m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-m,f.z=g*0,v.copy(f),f.normalize(),d.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),d.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),d.push(f.x,f.y,f.z),v.copy(x)}for(let y=0;y<=t;y++){const w=n+y*u*r,M=Math.sin(w),T=Math.cos(w);for(let R=0;R<=e.length-1;R++){c.x=e[R].x*M,c.y=e[R].y,c.z=e[R].x*T,s.push(c.x,c.y,c.z),h.x=y/t,h.y=R/(e.length-1),o.push(h.x,h.y);const _=d[3*R+0]*M,A=d[3*R+1],I=d[3*R+0]*T;l.push(_,A,I)}}for(let y=0;y<t;y++)for(let w=0;w<e.length-1;w++){const M=w+y*e.length,T=M,R=M+e.length,_=M+e.length+1,A=M+1;a.push(T,R,A),a.push(_,A,R)}this.setIndex(a),this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(o,2)),this.setAttribute("normal",new lt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oa(e.points,e.segments,e.phiStart,e.phiLength)}}class la extends Qt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const a=e/2,s=t/2,o=Math.floor(n),d=Math.floor(r),l=o+1,u=d+1,c=e/o,h=t/d,f=[],x=[],v=[],m=[];for(let g=0;g<u;g++){const y=g*h-s;for(let w=0;w<l;w++){const M=w*c-a;x.push(M,-y,0),v.push(0,0,1),m.push(w/o),m.push(1-g/d)}}for(let g=0;g<d;g++)for(let y=0;y<o;y++){const w=y+l*g,M=y+l*(g+1),T=y+1+l*(g+1),R=y+1+l*g;f.push(w,M,R),f.push(M,T,R)}this.setIndex(f),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new la(e.width,e.height,e.widthSegments,e.heightSegments)}}class lo extends Qt{constructor(e=.5,t=1,n=32,r=1,a=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n),r=Math.max(1,r);const o=[],d=[],l=[],u=[];let c=e;const h=(t-e)/r,f=new X,x=new Ve;for(let v=0;v<=r;v++){for(let m=0;m<=n;m++){const g=a+m/n*s;f.x=c*Math.cos(g),f.y=c*Math.sin(g),d.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,u.push(x.x,x.y)}c+=h}for(let v=0;v<r;v++){const m=v*(n+1);for(let g=0;g<n;g++){const y=g+m,w=y,M=y+n+1,T=y+n+2,R=y+1;o.push(w,M,R),o.push(M,T,R)}}this.setIndex(o),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(l,3)),this.setAttribute("uv",new lt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class vn extends Qt{constructor(e=1,t=32,n=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const d=Math.min(s+o,Math.PI);let l=0;const u=[],c=new X,h=new X,f=[],x=[],v=[],m=[];for(let g=0;g<=n;g++){const y=[],w=g/n,M=s+w*o,T=e*Math.cos(M),R=Math.sqrt(e*e-T*T);let _=0;g===0&&s===0?_=.5/t:g===n&&d===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){const I=A/t,N=r+I*a;c.x=-R*Math.cos(N),c.y=T,c.z=R*Math.sin(N),x.push(c.x,c.y,c.z),h.copy(c).normalize(),v.push(h.x,h.y,h.z),m.push(I+_,1-w),y.push(l++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){const w=u[g][y+1],M=u[g][y],T=u[g+1][y],R=u[g+1][y+1];(g!==0||s>0)&&f.push(w,M,R),(g!==n-1||d<Math.PI)&&f.push(M,T,R)}this.setIndex(f),this.setAttribute("position",new lt(x,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class co extends Qt{constructor(e=1,t=.4,n=12,r=48,a=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},n=Math.floor(n),r=Math.floor(r);const d=[],l=[],u=[],c=[],h=new X,f=new X,x=new X;for(let v=0;v<=n;v++){const m=s+v/n*o;for(let g=0;g<=r;g++){const y=g/r*a;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),x.subVectors(f,h).normalize(),u.push(x.x,x.y,x.z),c.push(g/r),c.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=r;m++){const g=(r+1)*v+m-1,y=(r+1)*(v-1)+m-1,w=(r+1)*(v-1)+m,M=(r+1)*v+m;d.push(g,y,M),d.push(y,w,M)}this.setIndex(d),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new co(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Oi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(nl(r))r.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(nl(r[0])){const a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function Kt(i){const e={};for(let t=0;t<i.length;t++){const n=Oi(i[t]);for(const r in n)e[r]=n[r]}return e}function nl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ku(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ec(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const Yu={clone:Oi,merge:Kt};var $u=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mi extends rr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$u,this.fragmentShader=Zu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Oi(e.uniforms),this.uniformsGroups=Ku(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new rt().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ve().fromArray(r.value);break;case"v3":this.uniforms[n].value=new X().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Mt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(r.value);break;case"m4":this.uniforms[n].value=new wt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Ju extends mi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Xt extends rr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zs,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qu extends rr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ou,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class eh extends rr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Tc extends zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class th extends Tc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Va=new wt,il=new X,rl=new X;class nh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=nn,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new er,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;il.setFromMatrixPosition(e.matrixWorld),t.position.copy(il),rl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Va.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Va,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,d=r?r.x/a.x:0,l=r?r.y/a.y:0;e.coordinateSystem===Qi||e.reversedDepth?t.set(.5*s,0,0,.5*s+d,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+d,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Va)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Er=new X,Tr=new xi,gn=new X;class Rc extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Er,Tr,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Er,Tr,gn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Er,Tr,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Er,Tr,gn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const qn=new X,al=new Ve,sl=new Ve;class hn extends Rc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(Sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qn.x,qn.y).multiplyScalar(-e/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-e/qn.z)}getViewSize(e,t){return this.getViewBounds(e,al,sl),t.subVectors(sl,al)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Sa*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const d=s.fullWidth,l=s.fullHeight;a+=s.offsetX*r/d,t-=s.offsetY*n/l,r*=s.width/d,n*=s.height/l}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Cc extends Rc{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=n-e,s=n+e,o=r+t,d=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=u*this.view.offsetY,d=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ih extends nh{constructor(){super(new Cc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wa extends Tc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new ih}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ri=-90,Ci=1;class Hs extends zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new hn(Ri,Ci,e,t);r.layers=this.layers,this.add(r);const a=new hn(Ri,Ci,e,t);a.layers=this.layers,this.add(a);const s=new hn(Ri,Ci,e,t);s.layers=this.layers,this.add(s);const o=new hn(Ri,Ci,e,t);o.layers=this.layers,this.add(o);const d=new hn(Ri,Ci,e,t);d.layers=this.layers,this.add(d);const l=new hn(Ri,Ci,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,o,d]=t;for(const l of t)this.remove(l);if(e===pn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===Qi)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,s,o,d,l,u]=this.children,c=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(c,h,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class rh extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function ol(i,e,t,n){const r=ah(n);switch(t){case dc:return i*e;case hc:return i*e/r.components*r.byteLength;case eo:return i*e/r.components*r.byteLength;case pi:return i*e*2/r.components*r.byteLength;case to:return i*e*2/r.components*r.byteLength;case uc:return i*e*3/r.components*r.byteLength;case En:return i*e*4/r.components*r.byteLength;case no:return i*e*4/r.components*r.byteLength;case Ur:case Or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Br:case kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case us:case fs:return Math.max(i,16)*Math.max(e,8)/4;case ds:case hs:return Math.max(i,8)*Math.max(e,8)/2;case ps:case ms:case xs:case bs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gs:case Zr:case vs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _s:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ss:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ys:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ms:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ws:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case As:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Es:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ts:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Rs:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Cs:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ps:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ns:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Is:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ds:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fs:case Ls:case Us:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Os:case Bs:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Jr:case ks:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ah(i){switch(i){case nn:case sc:return{byteLength:1,components:1};case Ji:case oc:case Cn:return{byteLength:2,components:1};case Js:case Qs:return{byteLength:2,components:4};case Rn:case Zs:case An:return{byteLength:4,components:1};case lc:case cc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ys}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ys);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Pc(){let i=null,e=!1,t=null,n=null;function r(a,s){n=i.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function sh(i){const e=new WeakMap;function t(o,d){const l=o.array,u=o.usage,c=l.byteLength,h=i.createBuffer();i.bindBuffer(d,h),i.bufferData(d,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:c}}function n(o,d,l){const u=d.array,c=d.updateRanges;if(i.bindBuffer(l,o),c.length===0)i.bufferSubData(l,0,u);else{c.sort((f,x)=>f.start-x.start);let h=0;for(let f=1;f<c.length;f++){const x=c[h],v=c[f];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++h,c[h]=v)}c.length=h+1;for(let f=0,x=c.length;f<x;f++){const v=c[f];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}d.clearUpdateRanges()}d.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const d=e.get(o);d&&(i.deleteBuffer(d.buffer),e.delete(o))}function s(o,d){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,d));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,d),l.version=o.version}}return{get:r,remove:a,update:s}}var oh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lh=`#ifdef USE_ALPHAHASH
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
#endif`,ch=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fh=`#ifdef USE_AOMAP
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
#endif`,ph=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mh=`#ifdef USE_BATCHING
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
#endif`,gh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_h=`#ifdef USE_IRIDESCENCE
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
#endif`,Sh=`#ifdef USE_BUMPMAP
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
#endif`,yh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ah=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Th=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rh=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ch=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ph=`#define PI 3.141592653589793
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
} // validated`,Nh=`vec3 transformedNormal = objectNormal;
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
#endif`,Ih=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Uh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Oh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bh=`#ifdef USE_ENVMAP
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
#endif`,kh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zh=`#ifdef USE_ENVMAP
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
#endif`,Gh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hh=`#ifdef USE_ENVMAP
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
#endif`,Vh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xh=`#ifdef USE_GRADIENTMAP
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
}`,Kh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$h=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zh=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jh=`#ifdef USE_ENVMAP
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
#endif`,Qh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rf=`PhysicalMaterial material;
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
#endif`,af=`uniform sampler2D dfgLUT;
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
}`,sf=`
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
#endif`,of=`#if defined( RE_IndirectDiffuse )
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
#endif`,lf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,df=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ff=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xf=`#if defined( USE_POINTS_UV )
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
#endif`,bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_f=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sf=`#if defined( USE_MORPHCOLORS )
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
#endif`,yf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mf=`#ifdef USE_MORPHTARGETS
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
#endif`,wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ef=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pf=`#ifdef USE_NORMALMAP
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
#endif`,Nf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,If=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Df=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ff=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Uf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Of=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qf=`float getShadowMask() {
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
}`,Xf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kf=`#ifdef USE_SKINNING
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
#endif`,Yf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$f=`#ifdef USE_SKINNING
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
#endif`,Zf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ep=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tp=`#ifdef USE_TRANSMISSION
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
#endif`,np=`#ifdef USE_TRANSMISSION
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
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const op=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lp=`uniform sampler2D t2D;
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`uniform float backgroundBlurriness;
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`#include <common>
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
}`,pp=`#if DEPTH_PACKING == 3200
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
}`,mp=`#define DISTANCE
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
}`,gp=`#define DISTANCE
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vp=`uniform float scale;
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
}`,_p=`uniform vec3 diffuse;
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
}`,Sp=`#include <common>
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
}`,yp=`uniform vec3 diffuse;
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
}`,Mp=`#define LAMBERT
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
}`,wp=`#define LAMBERT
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
}`,Ap=`#define MATCAP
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
}`,Ep=`#define MATCAP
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
}`,Tp=`#define NORMAL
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
}`,Rp=`#define NORMAL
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
}`,Cp=`#define PHONG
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
}`,Pp=`#define PHONG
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
}`,Np=`#define STANDARD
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
}`,Ip=`#define STANDARD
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
}`,Dp=`#define TOON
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
}`,Fp=`#define TOON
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
}`,Lp=`uniform float size;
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
}`,Up=`uniform vec3 diffuse;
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
}`,Op=`#include <common>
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
}`,Bp=`uniform vec3 color;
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
}`,kp=`uniform float rotation;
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
}`,zp=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:oh,alphahash_pars_fragment:lh,alphamap_fragment:ch,alphamap_pars_fragment:dh,alphatest_fragment:uh,alphatest_pars_fragment:hh,aomap_fragment:fh,aomap_pars_fragment:ph,batching_pars_vertex:mh,batching_vertex:gh,begin_vertex:xh,beginnormal_vertex:bh,bsdfs:vh,iridescence_fragment:_h,bumpmap_pars_fragment:Sh,clipping_planes_fragment:yh,clipping_planes_pars_fragment:Mh,clipping_planes_pars_vertex:wh,clipping_planes_vertex:Ah,color_fragment:Eh,color_pars_fragment:Th,color_pars_vertex:Rh,color_vertex:Ch,common:Ph,defaultnormal_vertex:Nh,displacementmap_pars_vertex:Ih,displacementmap_vertex:Dh,emissivemap_fragment:Fh,emissivemap_pars_fragment:Lh,colorspace_fragment:Uh,colorspace_pars_fragment:Oh,envmap_fragment:Bh,envmap_common_pars_fragment:kh,envmap_pars_fragment:zh,envmap_pars_vertex:Gh,envmap_physical_pars_fragment:Jh,envmap_vertex:Hh,fog_vertex:Vh,fog_pars_vertex:Wh,fog_fragment:jh,fog_pars_fragment:qh,gradientmap_pars_fragment:Xh,lightmap_pars_fragment:Kh,lights_lambert_fragment:Yh,lights_lambert_pars_fragment:$h,lights_pars_begin:Zh,lights_toon_fragment:Qh,lights_toon_pars_fragment:ef,lights_phong_fragment:tf,lights_phong_pars_fragment:nf,lights_physical_fragment:rf,lights_physical_pars_fragment:af,lights_fragment_begin:sf,lights_fragment_maps:of,lights_fragment_end:lf,lightprobes_pars_fragment:cf,logdepthbuf_fragment:df,logdepthbuf_pars_fragment:uf,logdepthbuf_pars_vertex:hf,logdepthbuf_vertex:ff,map_fragment:pf,map_pars_fragment:mf,map_particle_fragment:gf,map_particle_pars_fragment:xf,metalnessmap_fragment:bf,metalnessmap_pars_fragment:vf,morphinstance_vertex:_f,morphcolor_vertex:Sf,morphnormal_vertex:yf,morphtarget_pars_vertex:Mf,morphtarget_vertex:wf,normal_fragment_begin:Af,normal_fragment_maps:Ef,normal_pars_fragment:Tf,normal_pars_vertex:Rf,normal_vertex:Cf,normalmap_pars_fragment:Pf,clearcoat_normal_fragment_begin:Nf,clearcoat_normal_fragment_maps:If,clearcoat_pars_fragment:Df,iridescence_pars_fragment:Ff,opaque_fragment:Lf,packing:Uf,premultiplied_alpha_fragment:Of,project_vertex:Bf,dithering_fragment:kf,dithering_pars_fragment:zf,roughnessmap_fragment:Gf,roughnessmap_pars_fragment:Hf,shadowmap_pars_fragment:Vf,shadowmap_pars_vertex:Wf,shadowmap_vertex:jf,shadowmask_pars_fragment:qf,skinbase_vertex:Xf,skinning_pars_vertex:Kf,skinning_vertex:Yf,skinnormal_vertex:$f,specularmap_fragment:Zf,specularmap_pars_fragment:Jf,tonemapping_fragment:Qf,tonemapping_pars_fragment:ep,transmission_fragment:tp,transmission_pars_fragment:np,uv_pars_fragment:ip,uv_pars_vertex:rp,uv_vertex:ap,worldpos_vertex:sp,background_vert:op,background_frag:lp,backgroundCube_vert:cp,backgroundCube_frag:dp,cube_vert:up,cube_frag:hp,depth_vert:fp,depth_frag:pp,distance_vert:mp,distance_frag:gp,equirect_vert:xp,equirect_frag:bp,linedashed_vert:vp,linedashed_frag:_p,meshbasic_vert:Sp,meshbasic_frag:yp,meshlambert_vert:Mp,meshlambert_frag:wp,meshmatcap_vert:Ap,meshmatcap_frag:Ep,meshnormal_vert:Tp,meshnormal_frag:Rp,meshphong_vert:Cp,meshphong_frag:Pp,meshphysical_vert:Np,meshphysical_frag:Ip,meshtoon_vert:Dp,meshtoon_frag:Fp,points_vert:Lp,points_frag:Up,shadow_vert:Op,shadow_frag:Bp,sprite_vert:kp,sprite_frag:zp},Ee={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},_n={basic:{uniforms:Kt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Kt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Kt([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Kt([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Kt([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new rt(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Kt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Kt([Ee.points,Ee.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Kt([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Kt([Ee.common,Ee.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Kt([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Kt([Ee.sprite,Ee.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:Kt([Ee.common,Ee.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:Kt([Ee.lights,Ee.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};_n.physical={uniforms:Kt([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const Rr={r:0,b:0,g:0},Gp=new wt,Nc=new Ke;Nc.set(-1,0,0,0,1,0,0,0,1);function Hp(i,e,t,n,r,a){const s=new rt(0);let o=r===!0?0:1,d,l,u=null,c=0,h=null;function f(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){const M=y.backgroundBlurriness>0;w=e.get(w,M)}return w}function x(y){let w=!1;const M=f(y);M===null?m(s,o):M&&M.isColor&&(m(M,1),w=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,w){const M=f(w);M&&M.isCubeTexture?(l===void 0&&(l=new ke(new Ut(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:Oi(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,R,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Gp.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Nc),l.material.toneMapped=it.getTransfer(M.colorSpace)!==ut,(u!==M||c!==M.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,c=M.version,h=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(d===void 0&&(d=new ke(new la(2,2),new mi({name:"BackgroundMaterial",uniforms:Oi(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(d)),d.material.uniforms.t2D.value=M,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.toneMapped=it.getTransfer(M.colorSpace)!==ut,M.matrixAutoUpdate===!0&&M.updateMatrix(),d.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||c!==M.version||h!==i.toneMapping)&&(d.material.needsUpdate=!0,u=M,c=M.version,h=i.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null))}function m(y,w){y.getRGB(Rr,Ec(i)),t.buffers.color.setClear(Rr.r,Rr.g,Rr.b,w,a)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return s},setClearColor:function(y,w=1){s.set(y),o=w,m(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(s,o)},render:x,addToRenderList:v,dispose:g}}function Vp(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let a=r,s=!1;function o(F,L,V,P,W){let j=!1;const z=c(F,P,V,L);a!==z&&(a=z,l(a.object)),j=f(F,P,V,W),j&&x(F,P,V,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(j||s)&&(s=!1,M(F,L,V,P),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function d(){return i.createVertexArray()}function l(F){return i.bindVertexArray(F)}function u(F){return i.deleteVertexArray(F)}function c(F,L,V,P){const W=P.wireframe===!0;let j=n[L.id];j===void 0&&(j={},n[L.id]=j);const z=F.isInstancedMesh===!0?F.id:0;let G=j[z];G===void 0&&(G={},j[z]=G);let C=G[V.id];C===void 0&&(C={},G[V.id]=C);let k=C[W];return k===void 0&&(k=h(d()),C[W]=k),k}function h(F){const L=[],V=[],P=[];for(let W=0;W<t;W++)L[W]=0,V[W]=0,P[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:V,attributeDivisors:P,object:F,attributes:{},index:null}}function f(F,L,V,P){const W=a.attributes,j=L.attributes;let z=0;const G=V.getAttributes();for(const C in G)if(G[C].location>=0){const K=W[C];let ie=j[C];if(ie===void 0&&(C==="instanceMatrix"&&F.instanceMatrix&&(ie=F.instanceMatrix),C==="instanceColor"&&F.instanceColor&&(ie=F.instanceColor)),K===void 0||K.attribute!==ie||ie&&K.data!==ie.data)return!0;z++}return a.attributesNum!==z||a.index!==P}function x(F,L,V,P){const W={},j=L.attributes;let z=0;const G=V.getAttributes();for(const C in G)if(G[C].location>=0){let K=j[C];K===void 0&&(C==="instanceMatrix"&&F.instanceMatrix&&(K=F.instanceMatrix),C==="instanceColor"&&F.instanceColor&&(K=F.instanceColor));const ie={};ie.attribute=K,K&&K.data&&(ie.data=K.data),W[C]=ie,z++}a.attributes=W,a.attributesNum=z,a.index=P}function v(){const F=a.newAttributes;for(let L=0,V=F.length;L<V;L++)F[L]=0}function m(F){g(F,0)}function g(F,L){const V=a.newAttributes,P=a.enabledAttributes,W=a.attributeDivisors;V[F]=1,P[F]===0&&(i.enableVertexAttribArray(F),P[F]=1),W[F]!==L&&(i.vertexAttribDivisor(F,L),W[F]=L)}function y(){const F=a.newAttributes,L=a.enabledAttributes;for(let V=0,P=L.length;V<P;V++)L[V]!==F[V]&&(i.disableVertexAttribArray(V),L[V]=0)}function w(F,L,V,P,W,j,z){z===!0?i.vertexAttribIPointer(F,L,V,W,j):i.vertexAttribPointer(F,L,V,P,W,j)}function M(F,L,V,P){v();const W=P.attributes,j=V.getAttributes(),z=L.defaultAttributeValues;for(const G in j){const C=j[G];if(C.location>=0){let k=W[G];if(k===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(k=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(k=F.instanceColor)),k!==void 0){const K=k.normalized,ie=k.itemSize,ae=e.get(k);if(ae===void 0)continue;const H=ae.buffer,se=ae.type,oe=ae.bytesPerElement,Te=se===i.INT||se===i.UNSIGNED_INT||k.gpuType===Zs;if(k.isInterleavedBufferAttribute){const le=k.data,Ue=le.isInterleavedBuffer===!0?le.stride:le.itemSize,$e=k.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Me=0;Me<C.locationSize;Me++)g(C.location+Me,le.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Me=0;Me<C.locationSize;Me++)m(C.location+Me);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Me=0;Me<C.locationSize;Me++)w(C.location+Me,ie/C.locationSize,se,K,Ue*oe,($e+ie/C.locationSize*Me)*oe,Te)}else{if(k.isInstancedBufferAttribute){for(let le=0;le<C.locationSize;le++)g(C.location+le,k.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let le=0;le<C.locationSize;le++)m(C.location+le);i.bindBuffer(i.ARRAY_BUFFER,H);for(let le=0;le<C.locationSize;le++)w(C.location+le,ie/C.locationSize,se,K,ie*oe,ie/C.locationSize*le*oe,Te)}}else if(z!==void 0){const K=z[G];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(C.location,K);break;case 3:i.vertexAttrib3fv(C.location,K);break;case 4:i.vertexAttrib4fv(C.location,K);break;default:i.vertexAttrib1fv(C.location,K)}}}}y()}function T(){I();for(const F in n){const L=n[F];for(const V in L){const P=L[V];for(const W in P){const j=P[W];for(const z in j)u(j[z].object),delete j[z];delete P[W]}}delete n[F]}}function R(F){if(n[F.id]===void 0)return;const L=n[F.id];for(const V in L){const P=L[V];for(const W in P){const j=P[W];for(const z in j)u(j[z].object),delete j[z];delete P[W]}}delete n[F.id]}function _(F){for(const L in n){const V=n[L];for(const P in V){const W=V[P];if(W[F.id]===void 0)continue;const j=W[F.id];for(const z in j)u(j[z].object),delete j[z];delete W[F.id]}}}function A(F){for(const L in n){const V=n[L],P=F.isInstancedMesh===!0?F.id:0,W=V[P];if(W!==void 0){for(const j in W){const z=W[j];for(const G in z)u(z[G].object),delete z[G];delete W[j]}delete V[P],Object.keys(V).length===0&&delete n[L]}}}function I(){N(),s=!0,a!==r&&(a=r,l(a.object))}function N(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:I,resetDefaultState:N,dispose:T,releaseStatesOfGeometry:R,releaseStatesOfObject:A,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Wp(i,e,t){let n;function r(d){n=d}function a(d,l){i.drawArrays(n,d,l),t.update(l,n,1)}function s(d,l,u){u!==0&&(i.drawArraysInstanced(n,d,l,u),t.update(l,n,u))}function o(d,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,n,1)}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function jp(i,e,t,n){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(_){return!(_!==En&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const A=_===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==nn&&_!==An&&!A&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function d(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=d(l);u!==l&&(Xe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&c===!1;t.reversedDepthBuffer===!0&&c===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&c===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:d,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:c,maxTextures:f,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:M,maxSamples:T,samples:R}}function qp(i){const e=this;let t=null,n=0,r=!1,a=!1;const s=new Kn,o=new Ke,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(c,h){const f=c.length!==0||h||n!==0||r;return r=h,n=c.length,f},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(c,h){t=u(c,h,0)},this.setState=function(c,h,f){const x=c.clippingPlanes,v=c.clipIntersection,m=c.clipShadows,g=i.get(c);if(!r||x===null||x.length===0||a&&!m)a?u(null):l();else{const y=a?0:n,w=y*4;let M=g.clippingState||null;d.value=M,M=u(x,h,w,f);for(let T=0;T!==w;++T)M[T]=t[T];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){d.value!==t&&(d.value=t,d.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(c,h,f,x){const v=c!==null?c.length:0;let m=null;if(v!==0){if(m=d.value,x!==!0||m===null){const g=f+v*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,M=f;w!==v;++w,M+=4)s.copy(c[w]).applyMatrix4(y,o),s.normal.toArray(m,M),m[M+3]=s.constant}d.value=m,d.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}class uo extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Mc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ut(5,5,5),a=new mi({name:"CubemapFromEquirect",uniforms:Oi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:Ii});a.uniforms.tEquirect.value=t;const s=new ke(r,a),o=t.minFilter;return t.minFilter===$n&&(t.minFilter=Zt),new Hs(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}}const ll=256,Xp=3,Kp=20,Ic=256,Dc=16,Yp=3,$p=new X,Zp=new rt;class ia{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Hs(1,10,null),this._boxMesh=new ke(new Ut(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){const{size:s=256,position:o=$p}=a,d=this._renderer;this._setSize(s);const l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const c=d.autoClear,h=d.autoClearColor,f=d.autoClearDepth,x=d.autoClearStencil,v=e.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,v===null&&(e.background=d.getClearColor(Zp));const m=new Hs(n,r,u);return m.position.copy(o),m.update(d,e),d.autoClear=c,d.autoClearColor=h,d.autoClearDepth=f,d.autoClearStencil=x,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ul(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ll,Su(e))}_fromTexture(e,t){e.mapping===Fi||e.mapping===Zi?this._setSize(e.image.length===0?ll:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=cl(e,!1,!1),n=Math.log2(e)-Xp;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=e,a.activeMipmapLevel=t;const s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Fi||e.mapping===Zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=ul()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Jp(),this._integrationMaterial=Qp());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Dc);for(let s=0;s<=n;s++){const o=ia.lodToRoughness(s,n);if(s>n-Yp)a.roughness.value=o,this._renderCube(e,s,this._integrationMaterial);else{const d=o>0?Math.log2(t)+.5*Math.log2(6/(Ic*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=d,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=em());const n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(a,0,n)}}function cl(i,e,t){return new uo(i,{minFilter:$n,generateMipmaps:e,type:Cn,colorSpace:Qr,depthBuffer:t})}function ar(i,e,t){return new mi({name:i,uniforms:e,vertexShader:Qe.cube_vert,fragmentShader:t,side:Jt,blending:Ii,depthTest:!1,depthWrite:!1})}function Jp(){return ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ic}u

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
	`)}function Qp(){return ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dc}},`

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
	`)}function em(){return ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kp}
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
	`)}function dl(){return ar("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ul(){return ar("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function tm(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,f=!1){return h==null?null:f?s(h):a(h)}function a(h){if(h&&h.isTexture){const f=h.mapping;if(f===xa||f===ba)if(e.has(h)){const x=e.get(h).texture;return o(x,h.mapping)}else{const x=h.image;if(x&&x.height>0){const v=new uo(x.height);return v.fromEquirectangularTexture(i,h),e.set(h,v),h.addEventListener("dispose",l),o(v.texture,h.mapping)}else return null}}return h}function s(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const f=h.mapping,x=f===xa||f===ba,v=f===Fi||f===Zi;if(x||v){let m=t.get(h);const g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new ia(i)),m=x?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{const y=h.image;return x&&y&&y.height>0||v&&y&&d(y)?(n===null&&(n=new ia(i)),m=x?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===xa?h.mapping=Fi:f===ba&&(h.mapping=Zi),h}function d(h){let f=0;const x=6;for(let v=0;v<x;v++)h[v]!==void 0&&f++;return f===x}function l(h){const f=h.target;f.removeEventListener("dispose",l);const x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function u(h){const f=h.target;f.removeEventListener("dispose",u);const x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function c(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:c}}function nm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&zr("WebGLRenderer: "+n+" extension not supported."),r}}}function im(i,e,t,n){const r={},a=new WeakMap,s=new FinalizationRegistry(x=>delete r[x]);function o(x){d(x.target)}function d(x){x.index!==null&&e.remove(x.index);for(const m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete r[x.id],s.unregister(x);const v=a.get(x);v&&(e.remove(v),a.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,v){return r[v.id]!==void 0||(v.addEventListener("dispose",o),r[v.id]=new WeakRef(v),s.register(v,v.id,v),t.memory.geometries++),v}function u(x){const v=x.attributes;for(const m in v)e.update(v[m],i.ARRAY_BUFFER)}function c(x){const v=x.index,m=x.attributes.position;let g=0;if(m===void 0)return;const y=v!==null?v.array.length:m.array.length/3-1,w=m.count>=65535?Sc:_c,M=new w(Math.ceil(y/3)*6,1),T=M.array;if(v!==null){const _=v.array;g=v.version;for(let A=0,I=0;A<y;A+=3){const N=_[A+0],F=_[A+1],L=_[A+2];T[I++]=N,T[I++]=F,T[I++]=F,T[I++]=L,T[I++]=L,T[I++]=N}}else{g=m.version;for(let _=0,A=0;_<y;_+=3){const I=_+0,N=_+1,F=_+2;T[A++]=I,T[A++]=N,T[A++]=N,T[A++]=F,T[A++]=F,T[A++]=I}}M.version=g;const R=a.get(x);R&&e.remove(R),a.set(x,M)}function h(x){const v=a.get(x);if(v){const m=x.index;m!==null&&v.version<m.version&&c(x)}else c(x);return a.get(x)}function f(){for(const x in r){const v=r[x].deref();v!==void 0&&d(v)}}return{get:l,update:u,getWireframeAttribute:h,dispose:f}}function rm(i,e,t){let n;function r(c){n=c}let a,s;function o(c){a=c.type,s=c.bytesPerElement}function d(c,h){i.drawElements(n,h,a,c*s),t.update(h,n,1)}function l(c,h,f){f!==0&&(i.drawElementsInstanced(n,h,a,c*s,f),t.update(h,n,f))}function u(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,a,c,0,f);let v=0;for(let m=0;m<f;m++)v+=h[m];t.update(v,n,1)}this.setMode=r,this.setIndex=o,this.render=d,this.renderInstances=l,this.renderMultiDraw=u}function am(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,s,o){switch(t.calls++,s){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:ot("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function sm(i,e,t){const n=new WeakMap,r=new Mt;function a(s,o,d){const l=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==c){let I=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();const f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let w=0;f===!0&&(w=1),x===!0&&(w=2),v===!0&&(w=3);let M=o.attributes.position.count*w,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const R=new Float32Array(M*T*4*c),_=new xc(R,M,T,c);_.type=An,_.needsUpdate=!0;const A=w*4;for(let N=0;N<c;N++){const F=m[N],L=g[N],V=y[N],P=M*T*4*N;for(let W=0;W<F.count;W++){const j=W*A;f===!0&&(r.fromBufferAttribute(F,W),R[P+j+0]=r.x,R[P+j+1]=r.y,R[P+j+2]=r.z,R[P+j+3]=0),x===!0&&(r.fromBufferAttribute(L,W),R[P+j+4]=r.x,R[P+j+5]=r.y,R[P+j+6]=r.z,R[P+j+7]=0),v===!0&&(r.fromBufferAttribute(V,W),R[P+j+8]=r.x,R[P+j+9]=r.y,R[P+j+10]=r.z,R[P+j+11]=V.itemSize===4?r.w:1)}}h={count:c,texture:_,size:new Ve(M,T)},n.set(o,h),o.addEventListener("dispose",I)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)d.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const x=o.morphTargetsRelative?1:1-f;d.getUniforms().setValue(i,"morphTargetBaseInfluence",x),d.getUniforms().setValue(i,"morphTargetInfluences",l)}d.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:a}}function om(i,e,t,n,r){let a=new WeakMap;function s(l){const u=r.render.frame,c=l.geometry,h=e.get(l,c);if(a.get(h)!==u&&(e.update(h),a.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",d)===!1&&l.addEventListener("dispose",d),a.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),a.set(l,u))),l.isSkinnedMesh){const f=l.skeleton;a.get(f)!==u&&(f.update(),a.set(f,u))}return h}function o(){a=new WeakMap}function d(l){const u=l.target;u.removeEventListener("dispose",d),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:s,dispose:o}}const lm={[Ql]:"LINEAR_TONE_MAPPING",[ec]:"REINHARD_TONE_MAPPING",[tc]:"CINEON_TONE_MAPPING",[$s]:"ACES_FILMIC_TONE_MAPPING",[ic]:"AGX_TONE_MAPPING",[rc]:"NEUTRAL_TONE_MAPPING",[nc]:"CUSTOM_TONE_MAPPING"};function cm(i,e,t,n,r,a){const s=new Tn(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,d=null,l=null;const u=new Qt;u.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new lt([0,2,0,0,2,0],2));const c=new Ju({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ke(u,c),f=new Cc(-1,1,1,-1,0,1);let x=null,v=null,m=!1,g,y=null,w=[],M=!1;this.setSize=function(T,R){s.setSize(T,R),o!==null&&o.setSize(T,R),d!==null&&d.setSize(T,R);for(let _=0;_<w.length;_++){const A=w[_];A.setSize&&A.setSize(T,R)}},this.setEffects=function(T){w=T,M=w.length>0&&w[0].isRenderPass===!0;const R=s.width,_=s.height;w.length>0&&o===null&&(o=new Tn(R,_,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),d=new Tn(R,_,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));const A=r===!0&&w.some(I=>I.needsDepthTexture===!0);A!==(s.depthTexture!==null)&&(A===!0&&l===null&&(l=new Ui(R,_),a===!0&&(l.format=Zn,l.type=Li)),s.dispose(),s.depthTexture=A?l:null,s.resolveDepthBuffer=A,s.storeMultisampledDepthBuffer=A);for(let I=0;I<w.length;I++){const N=w[I];N.setSize&&N.setSize(R,_),A&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(T,R){if(m||T.toneMapping===On&&w.length===0)return!1;if(y=R,R!==null){const _=R.width,A=R.height;(s.width!==_||s.height!==A)&&this.setSize(_,A)}return M===!1&&T.setRenderTarget(s),g=T.toneMapping,T.toneMapping=On,!0},this.hasRenderPass=function(){return M},this.end=function(T,R){T.toneMapping=g,m=!0;let _=s,A=o;for(let I=0;I<w.length;I++){const N=w[I];N.enabled!==!1&&(N.render(T,A,_,R),N.needsSwap!==!1&&(_=A,A=A===o?d:o))}if(x!==T.outputColorSpace||v!==T.toneMapping){x=T.outputColorSpace,v=T.toneMapping,c.defines={},it.getTransfer(x)===ut&&(c.defines.SRGB_TRANSFER="");const I=lm[v];I&&(c.defines[I]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(y),T.render(h,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),d!==null&&d.dispose(),u.dispose(),c.dispose()}}const Fc=new Yt,Lc=new Ui(1,1),Uc=new wc(1),Oc=new xc,Bc=new Cu,kc=new Mc,hl=[],fl=[],pl=new Float32Array(16),ml=new Float32Array(9),gl=new Float32Array(4);function Bi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let a=hl[r];if(a===void 0&&(a=new Float32Array(r),hl[r]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(a,o)}return a}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ca(i,e){let t=fl[e];t===void 0&&(t=new Int32Array(e),fl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function um(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function hm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function fm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function pm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Nt(t,n))return;gl.set(n),i.uniformMatrix2fv(this.addr,!1,gl),It(t,n)}}function mm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Nt(t,n))return;ml.set(n),i.uniformMatrix3fv(this.addr,!1,ml),It(t,n)}}function gm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Nt(t,n))return;pl.set(n),i.uniformMatrix4fv(this.addr,!1,pl),It(t,n)}}function xm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function bm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function vm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function _m(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function Sm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ym(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function Mm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function wm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function da(i){return i.version===0&&(i.compareFunction=mc,i.needsUpdate=!0),i}function Am(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_2D_SHADOW?a=da(Lc):a=Fc,t.setTexture2D(e||a,r)}function Em(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Bc,r)}function Tm(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=da(Uc):a=kc,t.setTextureCube(e||a,r)}function Rm(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Oc,r)}function Cm(i){switch(i){case 5126:return dm;case 35664:return um;case 35665:return hm;case 35666:return fm;case 35674:return pm;case 35675:return mm;case 35676:return gm;case 5124:case 35670:return xm;case 35667:case 35671:return bm;case 35668:case 35672:return vm;case 35669:case 35673:return _m;case 5125:return Sm;case 36294:return ym;case 36295:return Mm;case 36296:return wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Am;case 35679:case 36299:case 36307:return Em;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return Rm}}function Pm(i,e){i.uniform1fv(this.addr,e)}function Nm(i,e){const t=Bi(e,this.size,2);i.uniform2fv(this.addr,t)}function Im(i,e){const t=Bi(e,this.size,3);i.uniform3fv(this.addr,t)}function Dm(i,e){const t=Bi(e,this.size,4);i.uniform4fv(this.addr,t)}function Fm(i,e){const t=Bi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Lm(i,e){const t=Bi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Um(i,e){const t=Bi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Om(i,e){i.uniform1iv(this.addr,e)}function Bm(i,e){i.uniform2iv(this.addr,e)}function km(i,e){i.uniform3iv(this.addr,e)}function zm(i,e){i.uniform4iv(this.addr,e)}function Gm(i,e){i.uniform1uiv(this.addr,e)}function Hm(i,e){i.uniform2uiv(this.addr,e)}function Vm(i,e){i.uniform3uiv(this.addr,e)}function Wm(i,e){i.uniform4uiv(this.addr,e)}function jm(i,e,t){const n=this.cache,r=e.length,a=ca(t,r);Nt(n,a)||(i.uniform1iv(this.addr,a),It(n,a));let s;this.type===i.SAMPLER_2D_SHADOW?s=da(Lc):s=Fc;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function qm(i,e,t){const n=this.cache,r=e.length,a=ca(t,r);Nt(n,a)||(i.uniform1iv(this.addr,a),It(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Bc,a[s])}function Xm(i,e,t){const n=this.cache,r=e.length,a=ca(t,r);Nt(n,a)||(i.uniform1iv(this.addr,a),It(n,a));let s;this.type===i.SAMPLER_CUBE_SHADOW?s=da(Uc):s=kc;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||s,a[o])}function Km(i,e,t){const n=this.cache,r=e.length,a=ca(t,r);Nt(n,a)||(i.uniform1iv(this.addr,a),It(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Oc,a[s])}function Ym(i){switch(i){case 5126:return Pm;case 35664:return Nm;case 35665:return Im;case 35666:return Dm;case 35674:return Fm;case 35675:return Lm;case 35676:return Um;case 5124:case 35670:return Om;case 35667:case 35671:return Bm;case 35668:case 35672:return km;case 35669:case 35673:return zm;case 5125:return Gm;case 36294:return Hm;case 36295:return Vm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return Km}}class $m{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cm(t.type)}}class Zm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ym(t.type)}}class Jm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let a=0,s=r.length;a!==s;++a){const o=r[a];o.setValue(e,t[o.id],n)}}}const ja=/(\w+)(\])?(\[|\.)?/g;function xl(i,e){i.seq.push(e),i.map[e.id]=e}function Qm(i,e,t){const n=i.name,r=n.length;for(ja.lastIndex=0;;){const a=ja.exec(n),s=ja.lastIndex;let o=a[1];const d=a[2]==="]",l=a[3];if(d&&(o=o|0),l===void 0||l==="["&&s+2===r){xl(t,l===void 0?new $m(o,i,e):new Zm(o,i,e));break}else{let c=t.map[o];c===void 0&&(c=new Jm(o),xl(t,c)),t=c}}}class Gr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=e.getActiveUniform(t,s),d=e.getUniformLocation(t,o.name);Qm(o,d,this)}const r=[],a=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){const a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){const o=t[a],d=n[o.id];d.needsUpdate!==!1&&o.setValue(e,d.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,a=e.length;r!==a;++r){const s=e[r];s.id in t&&n.push(s)}return n}}function bl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const eg=37297;let tg=0;function ng(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){const o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}const vl=new Ke;function ig(i){it._getMatrix(vl,it.workingColorSpace,i);const e=`mat3( ${vl.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case ea:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function _l(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+ng(i.getShaderSource(e),o)}else return a}function rg(i,e){const t=ig(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const ag={[Ql]:"Linear",[ec]:"Reinhard",[tc]:"Cineon",[$s]:"ACESFilmic",[ic]:"AgX",[rc]:"Neutral",[nc]:"Custom"};function sg(i,e){const t=ag[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Cr=new X;function og(){it.getLuminanceCoefficients(Cr);const i=Cr.x.toFixed(4),e=Cr.y.toFixed(4),t=Cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xi).join(`
`)}function cg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function dg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const a=i.getActiveAttrib(e,r),s=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function Xi(i){return i!==""}function Sl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function yl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vs(i){return i.replace(ug,hg)}function hg(i,e){const t=Qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vs(t)}const fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ml(i){return i.replace(fg,pg)}function pg(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function wl(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const mg={[Lr]:"SHADOWMAP_TYPE_PCF",[qi]:"SHADOWMAP_TYPE_VSM"};function gg(i){return mg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const xg={[Zi]:"ENVMAP_MODE_REFRACTION"};function bg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const vg={[Jl]:"ENVMAP_BLENDING_MULTIPLY",[ru]:"ENVMAP_BLENDING_MIX",[au]:"ENVMAP_BLENDING_ADD"};function _g(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":vg[i.combine]||"ENVMAP_BLENDING_NONE"}function Sg(i,e,t,n){const r=i.getContext(),a=t.defines;let s=t.vertexShader,o=t.fragmentShader;const d=gg(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=bg(t),c=_g(t),h=lg(t),f=cg(a),x=r.createProgram();let v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Xi).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Xi).join(`
`),m.length>0&&(m+=`
`)):(v=[wl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xi).join(`
`),m=[wl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==On?"#define TONE_MAPPING":"",t.toneMapping!==On?Qe.tonemapping_pars_fragment:"",t.toneMapping!==On?sg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,rg("linearToOutputTexel",t.outputColorSpace),og(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xi).join(`
`)),s=Vs(s),s=Sl(s,t),s=yl(s,t),o=Vs(o),o=Sl(o,t),o=yl(o,t),s=Ml(s),o=Ml(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Bo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=g+v+s,w=g+m+o,M=bl(r,r.VERTEX_SHADER,y),T=bl(r,r.FRAGMENT_SHADER,w);r.attachShader(x,M),r.attachShader(x,T),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(N){if(i.debug.checkShaderErrors){const F=r.getProgramInfoLog(x)||"",L=r.getShaderInfoLog(M)||"",V=r.getShaderInfoLog(T)||"",P=F.trim(),W=L.trim(),j=V.trim();let z=!0,G=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,M,T);else{const C=_l(r,M,"vertex"),k=_l(r,T,"fragment");ot("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+P+`
`+C+`
`+k)}else P!==""?Xe("WebGLProgram: Program Info Log:",P):(W===""||j==="")&&(G=!1);G&&(N.diagnostics={runnable:z,programLog:P,vertexShader:{log:W,prefix:v},fragmentShader:{log:j,prefix:m}})}r.deleteShader(M),r.deleteShader(T),_=new Gr(r,x),A=dg(r,x)}let _;this.getUniforms=function(){return _===void 0&&R(this),_};let A;this.getAttributes=function(){return A===void 0&&R(this),A};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(x,eg)),I},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=T,this}let yg=0;class Mg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new wg(e),t.set(e,n)),n}}class wg{constructor(e){this.id=yg++,this.code=e,this.usedTimes=0}}function Ag(i){return i===pi||i===Zr||i===Jr}function Eg(i,e,t,n,r,a){const s=new bc,o=new Mg,d=new Set,l=[],u=new Map,c=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return d.add(_),_===0?"uv":`uv${_}`}function x(_,A,I,N,F,L){const V=N.fog,P=F.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?N.environment:null,j=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=e.get(_.envMap||W,j),G=h[_.type];let C=n.precision;_.precision!==null&&(C=n.getMaxPrecision(_.precision),C!==_.precision&&Xe("WebGLProgram.getParameters:",_.precision,"not supported, using",C,"instead."));const k=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,K=k!==void 0?k.length:0;let ie=0;P.morphAttributes.position!==void 0&&(ie=1),P.morphAttributes.normal!==void 0&&(ie=2),P.morphAttributes.color!==void 0&&(ie=3);let ae,H,se,oe;if(G){const Ae=_n[G];ae=Ae.vertexShader,H=Ae.fragmentShader}else{ae=_.vertexShader,H=_.fragmentShader;const Ae=o.getVertexShaderStage(_),dt=o.getFragmentShaderStage(_);o.update(_,Ae,dt),se=Ae.id,oe=dt.id}const Te=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),Ue=F.isInstancedMesh===!0,$e=F.isBatchedMesh===!0,Me=!!_.map,me=!!_.matcap,Ge=!!z,$=Ge&&z.isPMREMTexture===!0,de=!!_.aoMap,we=!!_.lightMap,Le=!!_.bumpMap&&_.wireframe===!1,Pe=!!_.normalMap,qe=!!_.displacementMap,De=!!_.emissiveMap,We=!!_.metalnessMap,ct=!!_.roughnessMap,pt=_.anisotropy>0,B=_.clearcoat>0,Et=_.diffuseRoughness>0,mt=_.dispersion>0,gt=_.retroreflectivity>0,ve=_.iridescence>0,Tt=_.sheen>0,He=_.transmission>0,je=pt&&!!_.anisotropyMap,b=B&&!!_.clearcoatMap,S=B&&!!_.clearcoatNormalMap,U=B&&!!_.clearcoatRoughnessMap,ne=Et&&!!_.diffuseRoughnessMap,ee=ve&&!!_.iridescenceMap,he=ve&&!!_.iridescenceThicknessMap,fe=Tt&&!!_.sheenColorMap,Q=Tt&&!!_.sheenRoughnessMap,te=!!_.specularMap,ge=!!_.specularColorMap,D=!!_.specularIntensityMap,re=He&&!!_.transmissionMap,J=He&&!!_.thicknessMap,_e=!!_.gradientMap,pe=!!_.alphaMap,xe=_.alphaTest>0,Be=!!_.alphaHash,Je=!!_.extensions;let ue=On;_.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(ue=i.toneMapping);const ze=$?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ze={shaderID:G,shaderType:_.type,shaderName:_.name,vertexShader:ae,fragmentShader:H,defines:_.defines,customVertexShaderID:se,customFragmentShaderID:oe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:C,batching:$e,batchingColor:$e&&F._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&F.instanceColor!==null,instancingMorph:Ue&&F.morphTexture!==null,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Me,matcap:me,envMap:Ge,envMapMode:Ge&&z.mapping,envMapPMREM:$,envMapMaxLod:$?ze.length-1:null,envMapSize:$?ze[0].width:null,aoMap:de,lightMap:we,bumpMap:Le,normalMap:Pe,displacementMap:qe,emissiveMap:De,normalMapObjectSpace:Pe&&_.normalMapType===lu,normalMapTangentSpace:Pe&&_.normalMapType===zs,packedNormalMap:Pe&&_.normalMapType===zs&&Ag(_.normalMap.format),metalnessMap:We,roughnessMap:ct,anisotropy:pt,anisotropyMap:je,clearcoat:B,clearcoatMap:b,clearcoatNormalMap:S,clearcoatRoughnessMap:U,diffuseRoughness:Et,diffuseRoughnessMap:ne,dispersion:mt,retroreflection:gt,iridescence:ve,iridescenceMap:ee,iridescenceThicknessMap:he,sheen:Tt,sheenColorMap:fe,sheenRoughnessMap:Q,specularMap:te,specularColorMap:ge,specularIntensityMap:D,transmission:He,transmissionMap:re,thicknessMap:J,gradientMap:_e,opaque:_.transparent===!1&&_.blending===Ki&&_.alphaToCoverage===!1,alphaMap:pe,alphaTest:xe,alphaHash:Be,combine:_.combine,mapUv:Me&&f(_.map.channel),aoMapUv:de&&f(_.aoMap.channel),lightMapUv:we&&f(_.lightMap.channel),bumpMapUv:Le&&f(_.bumpMap.channel),normalMapUv:Pe&&f(_.normalMap.channel),displacementMapUv:qe&&f(_.displacementMap.channel),emissiveMapUv:De&&f(_.emissiveMap.channel),metalnessMapUv:We&&f(_.metalnessMap.channel),roughnessMapUv:ct&&f(_.roughnessMap.channel),anisotropyMapUv:je&&f(_.anisotropyMap.channel),clearcoatMapUv:b&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(_.sheenRoughnessMap.channel),specularMapUv:te&&f(_.specularMap.channel),specularColorMapUv:ge&&f(_.specularColorMap.channel),specularIntensityMapUv:D&&f(_.specularIntensityMap.channel),transmissionMapUv:re&&f(_.transmissionMap.channel),thicknessMapUv:J&&f(_.thicknessMap.channel),alphaMapUv:pe&&f(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Pe||pt),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!P.attributes.uv&&(Me||pe),fog:!!V,useFog:_.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&Pe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:le,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ie,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:L.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:Me&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===ut,decodeVideoTextureEmissive:De&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===ut,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===yn,flipSided:_.side===Jt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Je&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&_.extensions.multiDraw===!0||$e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ze.vertexUv1s=d.has(1),Ze.vertexUv2s=d.has(2),Ze.vertexUv3s=d.has(3),d.clear(),Ze}function v(_){const A=[];if(_.shaderID?A.push(_.shaderID):(A.push(_.customVertexShaderID),A.push(_.customFragmentShaderID)),_.defines!==void 0)for(const I in _.defines)A.push(I),A.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(m(A,_),g(A,_),A.push(i.outputColorSpace)),A.push(_.customProgramCacheKey),A.join()}function m(_,A){_.push(A.precision),_.push(A.outputColorSpace),_.push(A.envMapMode),_.push(A.envMapPMREM),_.push(A.envMapMaxLod),_.push(A.envMapSize),_.push(A.mapUv),_.push(A.alphaMapUv),_.push(A.lightMapUv),_.push(A.aoMapUv),_.push(A.bumpMapUv),_.push(A.normalMapUv),_.push(A.displacementMapUv),_.push(A.emissiveMapUv),_.push(A.metalnessMapUv),_.push(A.roughnessMapUv),_.push(A.anisotropyMapUv),_.push(A.clearcoatMapUv),_.push(A.clearcoatNormalMapUv),_.push(A.clearcoatRoughnessMapUv),_.push(A.diffuseRoughnessMapUv),_.push(A.iridescenceMapUv),_.push(A.iridescenceThicknessMapUv),_.push(A.sheenColorMapUv),_.push(A.sheenRoughnessMapUv),_.push(A.specularMapUv),_.push(A.specularColorMapUv),_.push(A.specularIntensityMapUv),_.push(A.transmissionMapUv),_.push(A.thicknessMapUv),_.push(A.combine),_.push(A.fogExp2),_.push(A.sizeAttenuation),_.push(A.morphTargetsCount),_.push(A.numSunLights),_.push(A.numDirLights),_.push(A.numPointLights),_.push(A.numSpotLights),_.push(A.numSpotLightMaps),_.push(A.numHemiLights),_.push(A.numRectAreaLights),_.push(A.numSunLightShadows),_.push(A.numDirLightShadows),_.push(A.numPointLightShadows),_.push(A.numSpotLightShadows),_.push(A.numSpotLightShadowsWithMaps),_.push(A.numLightProbes),_.push(A.numLightProbeGrids),_.push(A.shadowMapType),_.push(A.toneMapping),_.push(A.numClippingPlanes),_.push(A.numClipIntersection),_.push(A.depthPacking)}function g(_,A){s.disableAll(),A.instancing&&s.enable(0),A.instancingColor&&s.enable(1),A.instancingMorph&&s.enable(2),A.matcap&&s.enable(3),A.envMap&&s.enable(4),A.normalMapObjectSpace&&s.enable(5),A.normalMapTangentSpace&&s.enable(6),A.clearcoat&&s.enable(7),A.iridescence&&s.enable(8),A.alphaTest&&s.enable(9),A.vertexColors&&s.enable(10),A.vertexAlphas&&s.enable(11),A.vertexUv1s&&s.enable(12),A.vertexUv2s&&s.enable(13),A.vertexUv3s&&s.enable(14),A.vertexTangents&&s.enable(15),A.anisotropy&&s.enable(16),A.alphaHash&&s.enable(17),A.batching&&s.enable(18),A.dispersion&&s.enable(19),A.retroreflection&&s.enable(24),A.diffuseRoughness&&s.enable(25),A.batchingColor&&s.enable(20),A.gradientMap&&s.enable(21),A.packedNormalMap&&s.enable(22),A.vertexNormals&&s.enable(23),_.push(s.mask),s.disableAll(),A.fog&&s.enable(0),A.useFog&&s.enable(1),A.flatShading&&s.enable(2),A.logarithmicDepthBuffer&&s.enable(3),A.reversedDepthBuffer&&s.enable(4),A.skinning&&s.enable(5),A.morphTargets&&s.enable(6),A.morphNormals&&s.enable(7),A.morphColors&&s.enable(8),A.premultipliedAlpha&&s.enable(9),A.shadowMapEnabled&&s.enable(10),A.doubleSided&&s.enable(11),A.flipSided&&s.enable(12),A.useDepthPacking&&s.enable(13),A.dithering&&s.enable(14),A.transmission&&s.enable(15),A.sheen&&s.enable(16),A.opaque&&s.enable(17),A.pointsUvs&&s.enable(18),A.decodeVideoTexture&&s.enable(19),A.decodeVideoTextureEmissive&&s.enable(20),A.alphaToCoverage&&s.enable(21),A.numLightProbeGrids>0&&s.enable(22),A.hasPositionAttribute&&s.enable(23),_.push(s.mask)}function y(_){const A=h[_.type];let I;if(A){const N=_n[A];I=Yu.clone(N.uniforms)}else I=_.uniforms;return I}function w(_,A){let I=u.get(A);return I!==void 0?++I.usedTimes:(I=new Sg(i,A,_,r),l.push(I),u.set(A,I)),I}function M(_){if(--_.usedTimes===0){const A=l.indexOf(_);l[A]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function R(){o.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:y,acquireProgram:w,releaseProgram:M,releaseShaderCache:T,programs:l,dispose:R}}function Tg(){let i=new WeakMap;function e(s){return i.has(s)}function t(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function r(s,o,d){i.get(s)[o]=d}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:a}}function Rg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Al(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function El(){const i=[];let e=0;const t=[],n=[],r=[];function a(){e=0,t.length=0,n.length=0,r.length=0}function s(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,x,v,m,g){let y=i[e];return y===void 0?(y={id:h.id,object:h,geometry:f,material:x,materialVariant:s(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:g},i[e]=y):(y.id=h.id,y.object=h,y.geometry=f,y.material=x,y.materialVariant=s(h),y.groupOrder=v,y.renderOrder=h.renderOrder,y.z=m,y.group=g),e++,y}function d(h,f,x,v,m,g,y){y.reversedDepth===!0&&(m=-m);const w=o(h,f,x,v,m,g);x.transmission>0?n.push(w):x.transparent===!0?r.push(w):t.push(w)}function l(h,f,x,v,m,g){const y=o(h,f,x,v,m,g);x.transmission>0?n.unshift(y):x.transparent===!0?r.unshift(y):t.unshift(y)}function u(h,f){t.length>1&&t.sort(h||Rg),n.length>1&&n.sort(f||Al),r.length>1&&r.sort(f||Al)}function c(){for(let h=e,f=i.length;h<f;h++){const x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:r,init:a,push:d,unshift:l,finish:c,sort:u}}function Cg(){let i=new WeakMap;function e(n,r){const a=i.get(n);let s;return a===void 0?(s=new El,i.set(n,[s])):r>=a.length?(s=new El,a.push(s)):s=a[r],s}function t(){i=new WeakMap}return{get:e,dispose:t}}function Pg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new rt};break;case"SpotLight":t={position:new X,direction:new X,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function Ng(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Ig=0;function Dg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Fg(i){const e=new Pg,t=Ng(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new X);const r=new X,a=new wt,s=new wt;function o(l){let u=0,c=0,h=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let f=0,x=0,v=0,m=0,g=0,y=0,w=0,M=0,T=0,R=0,_=0,A=0,I=0,N=0;l.sort(Dg);for(let L=0,V=l.length;L<V;L++){const P=l[L],W=P.color,j=P.intensity,z=P.distance;let G=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===pi?G=P.shadow.map.texture:G=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=W.r*j,c+=W.g*j,h+=W.b*j;else if(P.isLightProbe){for(let C=0;C<9;C++)n.probe[C].addScaledVector(P.sh.coefficients[C],j);N++}else if(P.isSunLight){const C=e.get(P);if(C.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const k=P.shadow,K=t.get(P);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[x]=K,n.sunShadowMap[x]=G;const ie=k.getViewportCount();for(let ae=0;ae<ie;ae++)n.sunShadowMatrix[v+ae]=k.getMatrix(ae),n.sunShadowCascade[v+ae]=k._cascadeData[ae];v+=ie,x++}n.sun[f]=C,f++}else if(P.isDirectionalLight){const C=e.get(P);if(C.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const k=P.shadow,K=t.get(P);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize=k.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=P.shadow.matrix,T++}n.directional[m]=C,m++}else if(P.isSpotLight){const C=e.get(P);C.position.setFromMatrixPosition(P.matrixWorld),C.color.copy(W).multiplyScalar(j),C.distance=z,C.coneCos=Math.cos(P.angle),C.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),C.decay=P.decay,n.spot[y]=C;const k=P.shadow;if(P.map&&(n.spotLightMap[A]=P.map,A++,k.updateMatrices(P),P.castShadow&&I++),n.spotLightMatrix[y]=k.matrix,P.castShadow){const K=t.get(P);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize=k.mapSize,n.spotShadow[y]=K,n.spotShadowMap[y]=G,_++}y++}else if(P.isRectAreaLight){const C=e.get(P);C.color.copy(W).multiplyScalar(j),C.halfWidth.set(P.width*.5,0,0),C.halfHeight.set(0,P.height*.5,0),n.rectArea[w]=C,w++}else if(P.isPointLight){const C=e.get(P);if(C.color.copy(P.color).multiplyScalar(P.intensity),C.distance=P.distance,C.decay=P.decay,P.castShadow){const k=P.shadow,K=t.get(P);K.shadowIntensity=k.intensity,K.shadowBias=k.bias,K.shadowNormalBias=k.normalBias,K.shadowRadius=k.radius,K.shadowMapSize=k.mapSize,K.shadowCameraNear=k.camera.near,K.shadowCameraFar=k.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=P.shadow.matrix,R++}n.point[g]=C,g++}else if(P.isHemisphereLight){const C=e.get(P);C.skyColor.copy(P.color).multiplyScalar(j),C.groundColor.copy(P.groundColor).multiplyScalar(j),n.hemi[M]=C,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=c,n.ambient[2]=h;const F=n.hash;(F.sunLength!==f||F.directionalLength!==m||F.pointLength!==g||F.spotLength!==y||F.rectAreaLength!==w||F.hemiLength!==M||F.numSunShadows!==x||F.numDirectionalShadows!==T||F.numPointShadows!==R||F.numSpotShadows!==_||F.numSpotMaps!==A||F.numLightProbes!==N)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=w,n.point.length=g,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+A-I,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=N,F.sunLength=f,F.directionalLength=m,F.pointLength=g,F.spotLength=y,F.rectAreaLength=w,F.hemiLength=M,F.numSunShadows=x,F.numDirectionalShadows=T,F.numPointShadows=R,F.numSpotShadows=_,F.numSpotMaps=A,F.numLightProbes=N,n.version=Ig++)}function d(l,u){let c=0,h=0,f=0,x=0,v=0,m=0;const g=u.matrixWorldInverse;for(let y=0,w=l.length;y<w;y++){const M=l[y];if(M.isSunLight){const T=n.sun[c];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),c++}else if(M.isDirectionalLight){const T=n.directional[h];T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),h++}else if(M.isSpotLight){const T=n.spot[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),x++}else if(M.isRectAreaLight){const T=n.rectArea[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),s.identity(),a.copy(M.matrixWorld),a.premultiply(g),s.extractRotation(a),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(s),T.halfHeight.applyMatrix4(s),v++}else if(M.isPointLight){const T=n.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const T=n.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:d,state:n}}function Tl(i){const e=new Fg(i),t=[],n=[],r=[];function a(c){u.camera=c,t.length=0,n.length=0,r.length=0}function s(c){c.isLightProbeGrid?r.push(c):t.push(c)}function o(c){n.push(c)}function d(){e.setup(t),r.sort((c,h)=>c.priority-h.priority||c.id-h.id)}function l(c){e.setupView(t,c)}const u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:d,setupLightsView:l,pushLight:s,pushShadow:o}}function Lg(i){let e=new WeakMap;function t(r,a=0){const s=e.get(r);let o;return s===void 0?(o=new Tl(i),e.set(r,[o])):a>=s.length?(o=new Tl(i),s.push(o)):o=s[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Ug=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Og=`uniform sampler2D shadow_pass;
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
}`,Bg=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],kg=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Rl=new wt,Wi=new X,qa=new X;function zg(i,e,t){let n=new er;const r=new Ve,a=new Ve,s=new Mt,o=new Qu,d=new eh,l={},u=t.maxTextureSize,c={[fi]:Jt,[Jt]:fi,[yn]:yn},h=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:Ug,fragmentShader:Og}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const x=new Qt;x.setAttribute("position",new ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ke(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lr;let g=this.type;this.render=function(R,_,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;this.type===Yl&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lr);const I=i.getRenderTarget(),N=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ii),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const V=g!==this.type;V&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(W=>W.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,W=R.length;P<W;P++){const j=R[P],z=j.shadow;if(z===void 0){Xe("WebGLShadowMap:",j,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const G=z.getFrameExtents();r.multiply(G),a.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/G.x),r.x=a.x*G.x,z.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/G.y),r.y=a.y*G.y,z.mapSize.y=a.y));const C=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=C,z.map===null||V===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===qi){if(j.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Tn(r.x,r.y,{format:pi,type:Cn,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),z.map.texture.name=j.name+".shadowMap",z.map.depthTexture=new Ui(r.x,r.y,An),z.map.depthTexture.name=j.name+".shadowMapDepth",z.map.depthTexture.format=ei,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=kt,z.map.depthTexture.magFilter=kt}else j.isPointLight?(z.map=new uo(r.x),z.map.depthTexture=new wc(r.x,Rn)):(z.map=new Tn(r.x,r.y),z.map.depthTexture=new Ui(r.x,r.y,Rn)),z.map.depthTexture.name=j.name+".shadowMap",z.map.depthTexture.format=ei,this.type===Lr?(z.map.depthTexture.compareFunction=C?pc:fc,z.map.depthTexture.minFilter=Zt,z.map.depthTexture.magFilter=Zt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=kt,z.map.depthTexture.magFilter=kt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);const k=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();j.isPointLight!==!0&&z.updateMatrices(j,A);const K=z.camera.layers.mask&4294967294?z.camera.layers:A.layers;for(let ie=0;ie<k;ie++){const ae=z.getCamera(ie);if(j.isPointLight){const H=z.camera,se=z.matrix,oe=j.distance||H.far;oe!==H.far&&(H.far=oe,H.updateProjectionMatrix()),Wi.setFromMatrixPosition(j.matrixWorld),H.position.copy(Wi),qa.copy(H.position),qa.add(Bg[ie]),H.up.copy(kg[ie]),H.lookAt(qa),H.updateMatrixWorld(),se.makeTranslation(-Wi.x,-Wi.y,-Wi.z),Rl.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Rl,H.coordinateSystem,H.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ie),i.clear();else{ie===0&&(i.setRenderTarget(z.map),i.clear());const H=z.getViewport(ie);s.set(a.x*H.x,a.y*H.y,a.x*H.z,a.y*H.w),L.viewport(s)}n=z.getFrustum(ie),M(_,A,ae,j,K,this.type)}z.isPointLightShadow!==!0&&this.type===qi&&y(z,A),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,N,F)};function y(R,_){const A=e.update(v);h.defines.VSM_SAMPLES!==R.blurSamples&&(h.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null?R.mapPass=new Tn(r.x,r.y,{format:pi,type:Cn}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),h.uniforms.shadow_pass.value=R.map.depthTexture,h.uniforms.resolution.value.set(R.map.width,R.map.height),h.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(_,null,A,h,v,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(_,null,A,f,v,null)}function w(R,_,A,I){let N=null;const F=A.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(F!==void 0)N=F;else if(N=A.isPointLight===!0?d:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const L=N.uuid,V=_.uuid;let P=l[L];P===void 0&&(P={},l[L]=P);let W=P[V];W===void 0&&(W=N.clone(),P[V]=W,_.addEventListener("dispose",T)),N=W}if(N.visible=_.visible,N.wireframe=_.wireframe,I===qi?N.side=_.shadowSide!==null?_.shadowSide:_.side:N.side=_.shadowSide!==null?_.shadowSide:c[_.side],N.alphaMap=_.alphaMap,N.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,N.map=_.map,N.clipShadows=_.clipShadows,N.clippingPlanes=_.clippingPlanes,N.clipIntersection=_.clipIntersection,N.displacementMap=_.displacementMap,N.displacementScale=_.displacementScale,N.displacementBias=_.displacementBias,N.wireframeLinewidth=_.wireframeLinewidth,N.linewidth=_.linewidth,A.isPointLight===!0&&N.isMeshDistanceMaterial===!0){const L=i.properties.get(N);L.light=A}return N}function M(R,_,A,I,N,F){if(R.visible===!1)return;if(R.layers.test(N)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&F===qi)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,R.matrixWorld);const P=e.update(R),W=R.material;if(Array.isArray(W)){const j=P.groups;for(let z=0,G=j.length;z<G;z++){const C=j[z],k=W[C.materialIndex];if(k&&k.visible){const K=w(R,k,I,F);R.onBeforeShadow(i,R,_,A,P,K,C),i.renderBufferDirect(A,null,P,K,R,C),R.onAfterShadow(i,R,_,A,P,K,C)}}}else if(W.visible){const j=w(R,W,I,F);R.onBeforeShadow(i,R,_,A,P,j,null),i.renderBufferDirect(A,null,P,j,R,null),R.onAfterShadow(i,R,_,A,P,j,null)}}const V=R.children;for(let P=0,W=V.length;P<W;P++)M(V[P],_,A,I,N,F)}function T(R){R.target.removeEventListener("dispose",T);for(const A in l){const I=l[A],N=R.target.uuid;N in I&&(I[N].dispose(),delete I[N])}}}function Gg(i,e){function t(){let D=!1;const re=new Mt;let J=null;const _e=new Mt(0,0,0,0);return{setMask:function(pe){J!==pe&&!D&&(i.colorMask(pe,pe,pe,pe),J=pe)},setLocked:function(pe){D=pe},setClear:function(pe,xe,Be,Je,ue){ue===!0&&(pe*=Je,xe*=Je,Be*=Je),re.set(pe,xe,Be,Je),_e.equals(re)===!1&&(i.clearColor(pe,xe,Be,Je),_e.copy(re))},reset:function(){D=!1,J=null,_e.set(-1,0,0,0)}}}function n(){let D=!1,re=!1,J=null,_e=null,pe=null;return{setReversed:function(xe){if(re!==xe){const Be=e.get("EXT_clip_control");xe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),re=xe;const Je=pe;pe=null,this.setClear(Je)}},getReversed:function(){return re},setTest:function(xe){xe?le(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(xe){J!==xe&&!D&&(i.depthMask(xe),J=xe)},setFunc:function(xe){if(re&&(xe=vu[xe]),_e!==xe){switch(xe){case ts:i.depthFunc(i.NEVER);break;case ns:i.depthFunc(i.ALWAYS);break;case is:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case rs:i.depthFunc(i.EQUAL);break;case as:i.depthFunc(i.GEQUAL);break;case ss:i.depthFunc(i.GREATER);break;case os:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=xe}},setLocked:function(xe){D=xe},setClear:function(xe){pe!==xe&&(pe=xe,re&&(xe=1-xe),i.clearDepth(xe))},reset:function(){D=!1,J=null,_e=null,pe=null,re=!1}}}function r(){let D=!1,re=null,J=null,_e=null,pe=null,xe=null,Be=null,Je=null,ue=null;return{setTest:function(ze){D||(ze?le(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(ze){re!==ze&&!D&&(i.stencilMask(ze),re=ze)},setFunc:function(ze,Ze,Ae){(J!==ze||_e!==Ze||pe!==Ae)&&(i.stencilFunc(ze,Ze,Ae),J=ze,_e=Ze,pe=Ae)},setOp:function(ze,Ze,Ae){(xe!==ze||Be!==Ze||Je!==Ae)&&(i.stencilOp(ze,Ze,Ae),xe=ze,Be=Ze,Je=Ae)},setLocked:function(ze){D=ze},setClear:function(ze){ue!==ze&&(i.clearStencil(ze),ue=ze)},reset:function(){D=!1,re=null,J=null,_e=null,pe=null,xe=null,Be=null,Je=null,ue=null}}}const a=new t,s=new n,o=new r;let d={};const l=new WeakMap;let u={},c={},h={},f=new WeakMap,x=[],v=null,m=!1,g=null,y=null,w=null,M=null,T=null,R=null,_=null,A=new rt(0,0,0),I=0,N=!1,F=null,L=null,V=null,P=null,W=null;const j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,G=0;const C=i.getParameter(i.VERSION);C.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(C)[1]),z=G>=1):C.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(C)[1]),z=G>=2);let k=null,K={};const ie=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),H=new Mt().fromArray(ie),se=new Mt().fromArray(ae);function oe(D,re,J,_e){const pe=new Uint8Array(4),xe=i.createTexture();i.bindTexture(D,xe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<J;Be++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(re+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return xe}const Te={};Te[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),le(i.DEPTH_TEST),s.setFunc($i),Le(!1),Pe(Fo),le(i.CULL_FACE),de(Ii);function le(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function Ue(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function $e(D,re){return h[D]!==re?(i.bindFramebuffer(D,re),h[D]=re,D===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=re),D===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=re),!0):!1}function Me(D,re){let J=x,_e=!1;if(D){J=f.get(re),J===void 0&&(J=[],f.set(re,J));const pe=D.textures;if(J.length!==pe.length||J[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Be=pe.length;xe<Be;xe++)J[xe]=i.COLOR_ATTACHMENT0+xe;J.length=pe.length,_e=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,_e=!0);_e&&i.drawBuffers(J)}function me(D){return v!==D?(i.useProgram(D),v=D,!0):!1}const Ge={[Pi]:i.FUNC_ADD,[Gd]:i.FUNC_SUBTRACT,[Hd]:i.FUNC_REVERSE_SUBTRACT};Ge[Vd]=i.MIN,Ge[Wd]=i.MAX;const $={[jd]:i.ZERO,[qd]:i.ONE,[Xd]:i.SRC_COLOR,[$l]:i.SRC_ALPHA,[Qd]:i.SRC_ALPHA_SATURATE,[Zd]:i.DST_COLOR,[Yd]:i.DST_ALPHA,[Kd]:i.ONE_MINUS_SRC_COLOR,[Zl]:i.ONE_MINUS_SRC_ALPHA,[Jd]:i.ONE_MINUS_DST_COLOR,[$d]:i.ONE_MINUS_DST_ALPHA,[eu]:i.CONSTANT_COLOR,[tu]:i.ONE_MINUS_CONSTANT_COLOR,[nu]:i.CONSTANT_ALPHA,[iu]:i.ONE_MINUS_CONSTANT_ALPHA};function de(D,re,J,_e,pe,xe,Be,Je,ue,ze){if(D===Ii){m===!0&&(Ue(i.BLEND),m=!1);return}if(m===!1&&(le(i.BLEND),m=!0),D!==zd){if(D!==g||ze!==N){if((y!==Pi||T!==Pi)&&(i.blendEquation(i.FUNC_ADD),y=Pi,T=Pi),ze)switch(D){case Ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lo:i.blendFunc(i.ONE,i.ONE);break;case Uo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",D);break}else switch(D){case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uo:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oo:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",D);break}w=null,M=null,R=null,_=null,A.set(0,0,0),I=0,g=D,N=ze}return}pe=pe||re,xe=xe||J,Be=Be||_e,(re!==y||pe!==T)&&(i.blendEquationSeparate(Ge[re],Ge[pe]),y=re,T=pe),(J!==w||_e!==M||xe!==R||Be!==_)&&(i.blendFuncSeparate($[J],$[_e],$[xe],$[Be]),w=J,M=_e,R=xe,_=Be),(Je.equals(A)===!1||ue!==I)&&(i.blendColor(Je.r,Je.g,Je.b,ue),A.copy(Je),I=ue),g=D,N=!1}function we(D,re){D.side===yn?Ue(i.CULL_FACE):le(i.CULL_FACE);let J=D.side===Jt;re&&(J=!J),Le(J),D.blending===Ki&&D.transparent===!1?de(Ii):de(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),a.setMask(D.colorWrite);const _e=D.stencilWrite;o.setTest(_e),_e&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),De(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(D){F!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),F=D)}function Pe(D){D!==Bd?(le(i.CULL_FACE),D!==L&&(D===Fo?i.cullFace(i.BACK):D===kd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),L=D}function qe(D){D!==V&&(z&&i.lineWidth(D),V=D)}function De(D,re,J){D?(le(i.POLYGON_OFFSET_FILL),(P!==re||W!==J)&&(P=re,W=J,s.getReversed()&&(re=-re,J=-J),i.polygonOffset(re,J))):Ue(i.POLYGON_OFFSET_FILL)}function We(D){D?le(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function ct(D){D===void 0&&(D=i.TEXTURE0+j-1),k!==D&&(i.activeTexture(D),k=D)}function pt(D,re,J){J===void 0&&(k===null?J=i.TEXTURE0+j-1:J=k);let _e=K[J];_e===void 0&&(_e={type:void 0,texture:void 0},K[J]=_e),(_e.type!==D||_e.texture!==re)&&(k!==J&&(i.activeTexture(J),k=J),i.bindTexture(D,re||Te[D]),_e.type=D,_e.texture=re)}function B(){const D=K[k];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Et(){try{i.compressedTexImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function mt(){try{i.compressedTexImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function gt(){try{i.texSubImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function ve(){try{i.texSubImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function Tt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function je(){try{i.texStorage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function b(){try{i.texStorage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function S(){try{i.texImage2D(...arguments)}catch(D){ot("WebGLState:",D)}}function U(){try{i.texImage3D(...arguments)}catch(D){ot("WebGLState:",D)}}function ne(D){return c[D]!==void 0?c[D]:i.getParameter(D)}function ee(D,re){c[D]!==re&&(i.pixelStorei(D,re),c[D]=re)}function he(D){H.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),H.copy(D))}function fe(D){se.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),se.copy(D))}function Q(D,re){let J=l.get(re);J===void 0&&(J=new WeakMap,l.set(re,J));let _e=J.get(D);_e===void 0&&(_e=i.getUniformBlockIndex(re,D.name),i.uniformBlockBinding(re,_e,_e),J.set(D,_e))}function te(D,re,J){const pe=l.get(re).get(D);d[pe]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,pe,J),d[pe]=J)}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},c={},k=null,K={},h={},d={},f=new WeakMap,x=[],v=null,m=!1,g=null,y=null,w=null,M=null,T=null,R=null,_=null,A=new rt(0,0,0),I=0,N=!1,F=null,L=null,V=null,P=null,W=null,H.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:le,disable:Ue,bindFramebuffer:$e,drawBuffers:Me,useProgram:me,setBlending:de,setMaterial:we,setFlipSided:Le,setCullFace:Pe,setLineWidth:qe,setPolygonOffset:De,setScissorTest:We,activeTexture:ct,bindTexture:pt,unbindTexture:B,compressedTexImage2D:Et,compressedTexImage3D:mt,texImage2D:S,texImage3D:U,pixelStorei:ee,getParameter:ne,updateUBOMapping:Q,uniformBlockBinding:te,texStorage2D:je,texStorage3D:b,texSubImage2D:gt,texSubImage3D:ve,compressedTexSubImage2D:Tt,compressedTexSubImage3D:He,scissor:he,viewport:fe,reset:ge}}function Hg(i,e,t,n,r,a,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ve,u=new WeakMap,c=new Set;let h;const f=new WeakMap,x=new Set,v=new FinalizationRegistry(b=>x.delete(b));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,S){return m?new OffscreenCanvas(b,S):ta("canvas")}function y(b,S,U){let ne=1;const ee=je(b);if((ee.width>U||ee.height>U)&&(ne=U/Math.max(ee.width,ee.height)),ne<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const he=Math.floor(ne*ee.width),fe=Math.floor(ne*ee.height);h===void 0&&(h=g(he,fe));const Q=S?g(he,fe):h;return Q.width=he,Q.height=fe,Q.getContext("2d").drawImage(b,0,0,he,fe),Xe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+he+"x"+fe+")."),Q}else return"data"in b&&Xe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),b;return b}function w(b){return b.generateMipmaps}function M(b){i.generateMipmap(b)}function T(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(b,S,U,ne,ee,he=!1){if(b!==null){if(i[b]!==void 0)return i[b];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let fe;ne&&(fe=e.get("EXT_texture_norm16"),fe||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=S;if(S===i.RED&&(U===i.FLOAT&&(Q=i.R32F),U===i.HALF_FLOAT&&(Q=i.R16F),U===i.UNSIGNED_BYTE&&(Q=i.R8),U===i.UNSIGNED_SHORT&&fe&&(Q=fe.R16_EXT),U===i.SHORT&&fe&&(Q=fe.R16_SNORM_EXT)),S===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(Q=i.R8UI),U===i.UNSIGNED_SHORT&&(Q=i.R16UI),U===i.UNSIGNED_INT&&(Q=i.R32UI),U===i.BYTE&&(Q=i.R8I),U===i.SHORT&&(Q=i.R16I),U===i.INT&&(Q=i.R32I)),S===i.RG&&(U===i.FLOAT&&(Q=i.RG32F),U===i.HALF_FLOAT&&(Q=i.RG16F),U===i.UNSIGNED_BYTE&&(Q=i.RG8),U===i.UNSIGNED_SHORT&&fe&&(Q=fe.RG16_EXT),U===i.SHORT&&fe&&(Q=fe.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(Q=i.RG8UI),U===i.UNSIGNED_SHORT&&(Q=i.RG16UI),U===i.UNSIGNED_INT&&(Q=i.RG32UI),U===i.BYTE&&(Q=i.RG8I),U===i.SHORT&&(Q=i.RG16I),U===i.INT&&(Q=i.RG32I)),S===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),U===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),U===i.UNSIGNED_INT&&(Q=i.RGB32UI),U===i.BYTE&&(Q=i.RGB8I),U===i.SHORT&&(Q=i.RGB16I),U===i.INT&&(Q=i.RGB32I)),S===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),U===i.UNSIGNED_INT&&(Q=i.RGBA32UI),U===i.BYTE&&(Q=i.RGBA8I),U===i.SHORT&&(Q=i.RGBA16I),U===i.INT&&(Q=i.RGBA32I)),S===i.RGB&&(U===i.UNSIGNED_SHORT&&fe&&(Q=fe.RGB16_EXT),U===i.SHORT&&fe&&(Q=fe.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),S===i.RGBA){const te=he?ea:it.getTransfer(ee);U===i.FLOAT&&(Q=i.RGBA32F),U===i.HALF_FLOAT&&(Q=i.RGBA16F),U===i.UNSIGNED_BYTE&&(Q=te===ut?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&fe&&(Q=fe.RGBA16_EXT),U===i.SHORT&&fe&&(Q=fe.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(b,S){let U;return b?S===null||S===Rn||S===Li?U=i.DEPTH24_STENCIL8:S===An?U=i.DEPTH32F_STENCIL8:S===Ji&&(U=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Rn||S===Li?U=i.DEPTH_COMPONENT24:S===An?U=i.DEPTH_COMPONENT32F:S===Ji&&(U=i.DEPTH_COMPONENT16),U}function A(b,S){return w(b)===!0||b.isFramebufferTexture&&b.minFilter!==kt&&b.minFilter!==Zt?Math.log2(Math.max(S.width,S.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?S.mipmaps.length:1}function I(b){const S=new WeakRef(b);n.get(b).__ref=S,x.add(S),v.register(b,S,S)}function N(b){const S=n.get(b).__ref;S!==void 0&&(x.delete(S),v.unregister(S))}function F(b){V(b.target)}function L(b){P(b.target)}function V(b){b.removeEventListener("dispose",F),N(b),j(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&c.delete(b)}function P(b){b.removeEventListener("dispose",L),N(b),G(b)}function W(){for(const b of x){const S=b.deref();S!==void 0&&(S.isRenderTarget===!0?P(S):V(S))}x.clear(),c.clear()}function j(b){const S=n.get(b);if(S.__webglInit===void 0)return;const U=b.source,ne=f.get(U);if(ne){const ee=ne[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&z(b),Object.keys(ne).length===0&&f.delete(U)}n.remove(b)}function z(b){const S=n.get(b);i.deleteTexture(S.__webglTexture);const U=b.source,ne=f.get(U);delete ne[S.__cacheKey],s.memory.textures--}function G(b){const S=n.get(b);S.__depthDisposeCallback&&S.__depthDisposeCallback();const U=b.depthTexture;if(U&&U.renderTarget===b&&V(U),b.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let he=0;he<S.__webglFramebuffer[ee].length;he++)i.deleteFramebuffer(S.__webglFramebuffer[ee][he]);else i.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)i.deleteFramebuffer(S.__webglFramebuffer[ee]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const ne=b.textures;for(let ee=0,he=ne.length;ee<he;ee++){const fe=n.get(ne[ee]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),s.memory.textures--),n.remove(ne[ee])}n.remove(b)}let C=0;function k(){C=0}function K(){return C}function ie(b){C=b}function ae(){const b=C;return b>=r.maxTextures&&Xe("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+r.maxTextures),C+=1,b}function H(b){const S=[];return S.push(b.wrapS),S.push(b.wrapT),S.push(b.wrapR||0),S.push(b.magFilter),S.push(b.minFilter),S.push(b.anisotropy),S.push(b.internalFormat),S.push(b.format),S.push(b.type),S.push(b.generateMipmaps),S.push(b.mipmapsAutoUpdate),S.push(b.premultiplyAlpha),S.push(b.flipY),S.push(b.unpackAlignment),S.push(b.colorSpace),S.join()}function se(b,S){const U=n.get(b);if(b.isVideoTexture&&Tt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&U.__version!==b.version){const ne=b.image;if(ne===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{we(U,b,S);return}}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+S)}function oe(b,S){const U=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){we(U,b,S);return}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+S)}function Te(b,S){const U=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){we(U,b,S);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+S)}function le(b,S){const U=n.get(b);if(b.version>0&&U.__version!==b.version){Le(U,b,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+S)}const Ue={[ls]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[cs]:i.MIRRORED_REPEAT},$e={[kt]:i.NEAREST,[su]:i.NEAREST_MIPMAP_NEAREST,[lr]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[va]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},Me={[du]:i.NEVER,[mc]:i.ALWAYS,[uu]:i.LESS,[fc]:i.LEQUAL,[hu]:i.EQUAL,[pc]:i.GEQUAL,[fu]:i.GREATER,[pu]:i.NOTEQUAL};function me(b,S){if(S.type===An&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Zt||S.magFilter===va||S.magFilter===lr||S.magFilter===$n||S.minFilter===Zt||S.minFilter===va||S.minFilter===lr||S.minFilter===$n)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,Ue[S.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Ue[S.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Ue[S.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,$e[S.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,$e[S.minFilter]),S.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Me[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===kt||S.minFilter!==lr&&S.minFilter!==$n||S.type===An&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ge(b,S){let U=!1;b.__webglInit===void 0&&(b.__webglInit=!0,S.addEventListener("dispose",F),I(S));const ne=S.source;let ee=f.get(ne);ee===void 0&&(ee={},f.set(ne,ee));const he=H(S);if(he!==b.__cacheKey){ee[he]===void 0&&(ee[he]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,U=!0),ee[he].usedTimes++;const fe=ee[b.__cacheKey];fe!==void 0&&(ee[b.__cacheKey].usedTimes--,fe.usedTimes===0&&z(S)),b.__cacheKey=he,b.__webglTexture=ee[he].texture}return U}function $(b,S,U){return Math.floor(Math.floor(b/U)/S)}function de(b,S,U,ne){const he=b.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,U,ne,S.data);else{he.sort((D,re)=>D.start-re.start);let fe=0;for(let D=1;D<he.length;D++){const re=he[fe],J=he[D],_e=re.start+re.count,pe=$(J.start,S.width,4),xe=$(re.start,S.width,4);J.start<=_e+1&&pe===xe&&$(J.start+J.count-1,S.width,4)===pe?re.count=Math.max(re.count,J.start+J.count-re.start):(++fe,he[fe]=J)}he.length=fe+1;const Q=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let D=0,re=he.length;D<re;D++){const J=he[D],_e=Math.floor(J.start/4),pe=Math.ceil(J.count/4),xe=_e%S.width,Be=Math.floor(_e/S.width),Je=pe,ue=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(i.TEXTURE_2D,0,xe,Be,Je,ue,U,ne,S.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function we(b,S,U){let ne=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ne=i.TEXTURE_3D);const ee=Ge(b,S),he=S.source;t.bindTexture(ne,b.__webglTexture,i.TEXTURE0+U);const fe=n.get(he);if(he.version!==fe.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const ue=it.getPrimaries(it.workingColorSpace),ze=S.colorSpace===Yn?null:it.getPrimaries(S.colorSpace),Ze=S.colorSpace===Yn||ue===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let te=y(S.image,!1,r.maxTextureSize);te=He(S,te);const ge=a.convert(S.format,S.colorSpace),D=a.convert(S.type);let re=R(S.internalFormat,ge,D,S.normalized,S.colorSpace,S.isVideoTexture);me(ne,S);let J;const _e=S.mipmaps,pe=S.isVideoTexture!==!0,xe=fe.__version===void 0||ee===!0,Be=he.dataReady,Je=A(S,te);if(S.isDepthTexture)re=_(S.format===Zn,S.type),xe&&(pe?t.texStorage2D(i.TEXTURE_2D,1,re,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,re,te.width,te.height,0,ge,D,null));else if(S.isDataTexture)if(_e.length>0){pe&&xe&&t.texStorage2D(i.TEXTURE_2D,Je,re,_e[0].width,_e[0].height);for(let ue=0,ze=_e.length;ue<ze;ue++)J=_e[ue],pe?Be&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,J.width,J.height,ge,D,J.data):t.texImage2D(i.TEXTURE_2D,ue,re,J.width,J.height,0,ge,D,J.data);S.generateMipmaps=!1}else pe?(xe&&t.texStorage2D(i.TEXTURE_2D,Je,re,te.width,te.height),Be&&de(S,te,ge,D)):t.texImage2D(i.TEXTURE_2D,0,re,te.width,te.height,0,ge,D,te.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){pe&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,re,_e[0].width,_e[0].height,te.depth);for(let ue=0,ze=_e.length;ue<ze;ue++)if(J=_e[ue],S.format!==En)if(ge!==null)if(pe){if(Be)if(S.layerUpdates.size>0){const Ze=ol(J.width,J.height,S.format,S.type);for(const Ae of S.layerUpdates){const dt=J.data.subarray(Ae*Ze/J.data.BYTES_PER_ELEMENT,(Ae+1)*Ze/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Ae,J.width,J.height,1,ge,dt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,J.width,J.height,te.depth,ge,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,re,J.width,J.height,te.depth,0,J.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,J.width,J.height,te.depth,ge,D,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,re,J.width,J.height,te.depth,0,ge,D,J.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{pe&&xe&&t.texStorage2D(i.TEXTURE_2D,Je,re,_e[0].width,_e[0].height);for(let ue=0,ze=_e.length;ue<ze;ue++)J=_e[ue],S.format!==En?ge!==null?pe?Be&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,J.width,J.height,ge,J.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,re,J.width,J.height,0,J.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Be&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,J.width,J.height,ge,D,J.data):t.texImage2D(i.TEXTURE_2D,ue,re,J.width,J.height,0,ge,D,J.data)}else if(S.isDataArrayTexture)if(pe){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,re,te.width,te.height,te.depth),Be)if(S.layerUpdates.size>0){const ue=ol(te.width,te.height,S.format,S.type);for(const ze of S.layerUpdates){const Ze=te.data.subarray(ze*ue/te.data.BYTES_PER_ELEMENT,(ze+1)*ue/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,te.width,te.height,1,ge,D,Ze)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ge,D,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,te.width,te.height,te.depth,0,ge,D,te.data);else if(S.isData3DTexture)pe?(xe&&t.texStorage3D(i.TEXTURE_3D,Je,re,te.width,te.height,te.depth),Be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ge,D,te.data)):t.texImage3D(i.TEXTURE_3D,0,re,te.width,te.height,te.depth,0,ge,D,te.data);else if(S.isFramebufferTexture){if(xe)if(pe)t.texStorage2D(i.TEXTURE_2D,Je,re,te.width,te.height);else{let ue=te.width,ze=te.height;for(let Ze=0;Ze<Je;Ze++)t.texImage2D(i.TEXTURE_2D,Ze,re,ue,ze,0,ge,D,null),ue>>=1,ze>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){const ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),te.parentNode!==ue){ue.appendChild(te),c.add(S),ue.onpaint=ze=>{const Ze=ze.changedElements;for(const Ae of c)Ze.includes(Ae.image)&&(Ae.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,te);else{const Ze=i.RGBA,Ae=i.RGBA,dt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ze,Ae,dt,te)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if(pe&&xe){const ue=je(_e[0]);t.texStorage2D(i.TEXTURE_2D,Je,re,ue.width,ue.height)}for(let ue=0,ze=_e.length;ue<ze;ue++)J=_e[ue],pe?Be&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,ge,D,J):t.texImage2D(i.TEXTURE_2D,ue,re,ge,D,J);S.generateMipmaps=!1}else if(pe){if(xe){const ue=je(te);t.texStorage2D(i.TEXTURE_2D,Je,re,ue.width,ue.height)}Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,D,te)}else t.texImage2D(i.TEXTURE_2D,0,re,ge,D,te);w(S)&&S.mipmapsAutoUpdate===!0&&M(ne),fe.__version=he.version,S.onUpdate&&S.onUpdate(S)}b.__version=S.version}function Le(b,S,U){if(S.image.length!==6)return;const ne=Ge(b,S),ee=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+U);const he=n.get(ee);if(ee.version!==he.__version||ne===!0){t.activeTexture(i.TEXTURE0+U);const fe=it.getPrimaries(it.workingColorSpace),Q=S.colorSpace===Yn?null:it.getPrimaries(S.colorSpace),te=S.colorSpace===Yn||fe===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const ge=S.isCompressedTexture||S.image[0].isCompressedTexture,D=S.image[0]&&S.image[0].isDataTexture,re=[];for(let Ae=0;Ae<6;Ae++)!ge&&!D?re[Ae]=y(S.image[Ae],!0,r.maxCubemapSize):re[Ae]=D?S.image[Ae].image:S.image[Ae],re[Ae]=He(S,re[Ae]);const J=re[0],_e=a.convert(S.format,S.colorSpace),pe=a.convert(S.type);let xe=R(S.internalFormat,_e,pe,S.normalized,S.colorSpace);const Be=S.isVideoTexture!==!0,Je=he.__version===void 0||ne===!0,ue=ee.dataReady;let ze=A(S,J);me(i.TEXTURE_CUBE_MAP,S);let Ze;if(S.isDepthTexture){if(xe=_(S.format===Zn,S.type),Je)if(Be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,J.width,J.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,xe,J.width,J.height,0,_e,pe,null)}else if(ge){Be&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,xe,J.width,J.height);for(let Ae=0;Ae<6;Ae++){Ze=re[Ae].mipmaps;for(let dt=0;dt<Ze.length;dt++){const Dt=Ze[dt];S.format!==En?_e!==null?Be?ue&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,dt,0,0,Dt.width,Dt.height,_e,Dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,dt,xe,Dt.width,Dt.height,0,Dt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,dt,0,0,Dt.width,Dt.height,_e,pe,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,dt,xe,Dt.width,Dt.height,0,_e,pe,Dt.data)}}}else{if(Ze=S.mipmaps,Be&&Je){Ze.length>0&&ze++;const Ae=je(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,xe,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(D){Be?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,re[Ae].width,re[Ae].height,_e,pe,re[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,xe,re[Ae].width,re[Ae].height,0,_e,pe,re[Ae].data);for(let dt=0;dt<Ze.length;dt++){const zn=Ze[dt].image[Ae].image;Be?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,dt+1,0,0,zn.width,zn.height,_e,pe,zn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,dt+1,xe,zn.width,zn.height,0,_e,pe,zn.data)}}else{Be?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,_e,pe,re[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,xe,_e,pe,re[Ae]);for(let dt=0;dt<Ze.length;dt++){const Dt=Ze[dt];Be?ue&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,dt+1,0,0,_e,pe,Dt.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,dt+1,xe,_e,pe,Dt.image[Ae])}}}w(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),he.__version=ee.version,S.onUpdate&&S.onUpdate(S)}b.__version=S.version}function Pe(b,S,U,ne,ee,he){const fe=a.convert(U.format,U.colorSpace),Q=a.convert(U.type),te=R(U.internalFormat,fe,Q,U.normalized,U.colorSpace),ge=n.get(S),D=n.get(U);if(D.__renderTarget=S,!ge.__hasExternalTextures){const re=Math.max(1,S.width>>he),J=Math.max(1,S.height>>he);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,he,te,re,J,S.depth,0,fe,Q,null):t.texImage2D(ee,he,te,re,J,0,fe,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),ve(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ee,D.__webglTexture,0,gt(S)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ee,D.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(b,S,U){if(i.bindRenderbuffer(i.RENDERBUFFER,b),S.depthBuffer){const ne=S.depthTexture,ee=ne&&ne.isDepthTexture?ne.type:null,he=_(S.stencilBuffer,ee),fe=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(S),he,S.width,S.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(S),he,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,he,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,b)}else{const ne=S.textures;for(let ee=0;ee<ne.length;ee++){const he=ne[ee],fe=a.convert(he.format,he.colorSpace),Q=a.convert(he.type),te=R(he.internalFormat,fe,Q,he.normalized,he.colorSpace);ve(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(S),te,S.width,S.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(S),te,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,te,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(b,S,U){const ne=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=n.get(S.depthTexture);ee.__renderTarget=S;const he=ne?S.depthTexture.image[0]:S.depthTexture.image;(!ee.__webglTexture||he.width!==S.width||he.height!==S.height)&&(he.width=S.width,he.height=S.height,S.depthTexture.needsUpdate=!0),ne?le(S.depthTexture,0):se(S.depthTexture,0);const fe=ee.__webglTexture,Q=gt(S),te=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,ge=S.depthTexture.format===Zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ei)ve(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,te,fe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ge,te,fe,0);else if(S.depthTexture.format===Zn)ve(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,te,fe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,ge,te,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(b){const S=n.get(b),U=b.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==b.depthTexture){const ne=b.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ne){const ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ne.removeEventListener("dispose",ee)};ne.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=ne}if(b.depthTexture&&!S.__autoAllocateDepthBuffer)if(U)for(let ne=0;ne<6;ne++)De(S.__webglFramebuffer[ne],b,ne);else b.texture.mipmaps.length>0?De(S.__webglFramebuffer[0],b,0):De(S.__webglFramebuffer,b,0);else if(U){S.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ne]),S.__webglDepthbuffer[ne]===void 0)S.__webglDepthbuffer[ne]=i.createRenderbuffer(),qe(S.__webglDepthbuffer[ne],b,!1);else{const ee=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=S.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,he)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),qe(S.__webglDepthbuffer,b,!1);else{const ee=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(b,S,U){const ne=n.get(b);S!==void 0&&Pe(ne.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&We(b)}function pt(b){const S=b.texture,U=n.get(b),ne=n.get(S);b.addEventListener("dispose",L),I(b);const ee=b.textures,he=b.isWebGLCubeRenderTarget===!0,fe=ee.length>1;if(fe||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=S.version,s.memory.textures++),he){U.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0){U.__webglFramebuffer[Q]=[];for(let te=0;te<S.mipmaps.length;te++)U.__webglFramebuffer[Q][te]=i.createFramebuffer()}else U.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(S.mipmaps.length>0){U.__webglFramebuffer=[];for(let Q=0;Q<S.mipmaps.length;Q++)U.__webglFramebuffer[Q]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(fe)for(let Q=0,te=ee.length;Q<te;Q++){const ge=n.get(ee[Q]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),s.memory.textures++)}if(b.samples>0&&ve(b)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let Q=0;Q<ee.length;Q++){const te=ee[Q];U.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[Q]);const ge=a.convert(te.format,te.colorSpace),D=a.convert(te.type),re=R(te.internalFormat,ge,D,te.normalized,te.colorSpace,b.isXRRenderTarget===!0),J=gt(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,re,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,U.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),qe(U.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),me(i.TEXTURE_CUBE_MAP,S);for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0)for(let te=0;te<S.mipmaps.length;te++)Pe(U.__webglFramebuffer[Q][te],b,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,te);else Pe(U.__webglFramebuffer[Q],b,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);w(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let Q=0,te=ee.length;Q<te;Q++){const ge=ee[Q],D=n.get(ge);let re=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(re=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,D.__webglTexture),me(re,ge),Pe(U.__webglFramebuffer,b,ge,i.COLOR_ATTACHMENT0+Q,re,0),w(ge)&&M(re)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Q=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,ne.__webglTexture),me(Q,S),S.mipmaps.length>0)for(let te=0;te<S.mipmaps.length;te++)Pe(U.__webglFramebuffer[te],b,S,i.COLOR_ATTACHMENT0,Q,te);else Pe(U.__webglFramebuffer,b,S,i.COLOR_ATTACHMENT0,Q,0);w(S)?M(Q):S.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&We(b)}function B(b){const S=b.textures;for(let U=0,ne=S.length;U<ne;U++){const ee=S[U];if(w(ee)&&ee.mipmapsAutoUpdate===!0){const he=T(b),fe=n.get(ee).__webglTexture;t.bindTexture(he,fe),M(he),t.unbindTexture()}}}const Et=[];function mt(b){if(b.samples>0){if(ve(b)===!1){const S=b.textures,U=b.width,ne=b.height;let ee=i.COLOR_BUFFER_BIT;const he=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(b),Q=S.length>1;if(Q)for(let ge=0;ge<S.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ge=0;ge<S.length;ge++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ge]);const D=n.get(S[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,U,ne,0,0,U,ne,ee,i.NEAREST),d===!0&&(Et.length=0,Et.push(i.COLOR_ATTACHMENT0+ge),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&Et.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Et))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let ge=0;ge<S.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,fe.__webglColorRenderbuffer[ge]);const D=n.get(S[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,D,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&d){const S=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function gt(b){return Math.min(r.maxSamples,b.samples)}function ve(b){const S=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Tt(b){const S=s.render.frame;u.get(b)!==S&&(u.set(b,S),b.update())}function He(b,S){const U=b.colorSpace,ne=b.format,ee=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||U!==Qr&&U!==Yn&&(it.getTransfer(U)===ut?(ne!==En||ee!==nn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",U)),S}function je(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=ae,this.resetTextureUnits=k,this.getTextureUnits=K,this.setTextureUnits=ie,this.setTexture2D=se,this.setTexture2DArray=oe,this.setTexture3D=Te,this.setTextureCube=le,this.rebindTextures=ct,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=ve,this.dispose=W}function Vg(i,e){function t(n,r=Yn){let a;const s=it.getTransfer(r);if(n===nn)return i.UNSIGNED_BYTE;if(n===Js)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qs)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sc)return i.BYTE;if(n===oc)return i.SHORT;if(n===Ji)return i.UNSIGNED_SHORT;if(n===Zs)return i.INT;if(n===Rn)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===dc)return i.ALPHA;if(n===uc)return i.RGB;if(n===En)return i.RGBA;if(n===ei)return i.DEPTH_COMPONENT;if(n===Zn)return i.DEPTH_STENCIL;if(n===hc)return i.RED;if(n===eo)return i.RED_INTEGER;if(n===pi)return i.RG;if(n===to)return i.RG_INTEGER;if(n===no)return i.RGBA_INTEGER;if(n===Ur||n===Or||n===Br||n===kr)if(s===ut)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Ur)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===kr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Ur)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===kr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ds||n===us||n===hs||n===fs)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===ds)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===us)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hs)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fs)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ps||n===ms||n===gs||n===xs||n===bs||n===Zr||n===vs)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===ps||n===ms)return s===ut?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===gs)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===xs)return a.COMPRESSED_R11_EAC;if(n===bs)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Zr)return a.COMPRESSED_RG11_EAC;if(n===vs)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_s||n===Ss||n===ys||n===Ms||n===ws||n===As||n===Es||n===Ts||n===Rs||n===Cs||n===Ps||n===Ns||n===Is||n===Ds)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===_s)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ss)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ys)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ms)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ws)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===As)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Es)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ts)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rs)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cs)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ps)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ns)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Is)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ds)return s===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fs||n===Ls||n===Us)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Fs)return s===ut?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ls)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Us)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Os||n===Bs||n===Jr||n===ks)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Os)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Bs)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ks)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Li?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Wg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jg=`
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

}`;class qg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Ac(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new mi({vertexShader:Wg,fragmentShader:jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new la(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xg extends gi{constructor(e,t){super();const n=this;let r=null,a=1,s=null,o="local-floor",d=1,l=null,u=null,c=null,h=null,f=null,x=null;const v=typeof XRWebGLBinding<"u",m=new qg,g={},y=t.getContextAttributes();let w=null,M=null;const T=[],R=[],_=new Ve;let A=null,I=null;const N=new hn;N.viewport=new Mt;const F=new hn;F.viewport=new Mt;const L=[N,F],V=new rh;let P=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let se=T[H];return se===void 0&&(se=new Ra,T[H]=se),se.getTargetRaySpace()},this.getControllerGrip=function(H){let se=T[H];return se===void 0&&(se=new Ra,T[H]=se),se.getGripSpace()},this.getHand=function(H){let se=T[H];return se===void 0&&(se=new Ra,T[H]=se),se.getHandSpace()};function j(H){const se=R.indexOf(H.inputSource);if(se===-1)return;const oe=T[se];oe!==void 0&&(oe.update(H.inputSource,H.frame,l||s),oe.dispatchEvent({type:H.type,data:H.inputSource}))}function z(){r.removeEventListener("select",j),r.removeEventListener("selectstart",j),r.removeEventListener("selectend",j),r.removeEventListener("squeeze",j),r.removeEventListener("squeezestart",j),r.removeEventListener("squeezeend",j),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",G);for(let H=0;H<T.length;H++){const se=R[H];se!==null&&(R[H]=null,T[H].disconnect(se))}P=null,W=null,m.reset();for(const H in g)delete g[H];if(e.setRenderTarget(w),f=null,h=null,c=null,r=null,M=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(_.width,_.height,!1),I!==null){const H=I.camera;H.fov=I.fov,H.zoom=I.zoom,H.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){a=H,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return c===null&&v&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",j),r.addEventListener("selectstart",j),r.addEventListener("selectend",j),r.addEventListener("squeeze",j),r.addEventListener("squeezestart",j),r.addEventListener("squeezeend",j),r.addEventListener("end",z),r.addEventListener("inputsourceschange",G),y.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,Te=null,le=null;y.depth&&(le=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=y.stencil?Zn:ei,Te=y.stencil?Li:Rn);const Ue={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:a};c=this.getBinding(),h=c.createProjectionLayer(Ue),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Tn(h.textureWidth,h.textureHeight,{format:En,type:nn,depthTexture:new Ui(h.textureWidth,h.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const oe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Tn(f.framebufferWidth,f.framebufferHeight,{format:En,type:nn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(d),l=null,s=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(H){for(let se=0;se<H.removed.length;se++){const oe=H.removed[se],Te=R.indexOf(oe);Te>=0&&(R[Te]=null,T[Te].disconnect(oe))}for(let se=0;se<H.added.length;se++){const oe=H.added[se];let Te=R.indexOf(oe);if(Te===-1){for(let Ue=0;Ue<T.length;Ue++)if(Ue>=R.length){R.push(oe),Te=Ue;break}else if(R[Ue]===null){R[Ue]=oe,Te=Ue;break}if(Te===-1)break}const le=T[Te];le&&le.connect(oe)}}function C(H,se){se===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(se.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let se=H.near,oe=H.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(oe=m.depthFar)),V.near=F.near=N.near=se,V.far=F.far=N.far=oe,(P!==V.near||W!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),P=V.near,W=V.far),V.layers.mask=H.layers.mask|6,N.layers.mask=V.layers.mask&-5,F.layers.mask=V.layers.mask&-3;const Te=H.parent,le=V.cameras;C(V,Te);for(let Ue=0;Ue<le.length;Ue++)C(le[Ue],Te);V.projectionMatrix.copy(N.projectionMatrix),V.projectionMatrixInverse.copy(N.projectionMatrixInverse),I===null&&H.isPerspectiveCamera&&(I={camera:H,fov:H.fov,zoom:H.zoom}),k(H,V,Te)};function k(H,se,oe){oe===null?H.matrix.copy(se.matrixWorld):(H.matrix.copy(oe.matrixWorld),H.matrix.invert(),H.matrix.multiply(se.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(se.projectionMatrix),H.projectionMatrixInverse.copy(se.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Gs*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(h===null&&f===null))return d},this.setFoveation=function(H){d=H,h!==null&&(h.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(H){return g[H]};let K=null;function ie(H,se){if(u=se.getViewerPose(l||s),x=se,u!==null){const oe=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Te=!1;oe.length!==V.cameras.length&&(V.cameras.length=0,Te=!0);for(let Me=0;Me<oe.length;Me++){const me=oe[Me];let Ge=null;if(f!==null)Ge=f.getViewport(me);else{const de=c.getViewSubImage(h,me);Ge=de.viewport,Me===0&&(e.setRenderTargetTextures(M,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(M))}let $=L[Me];$===void 0&&($=new hn,$.layers.enable(Me),$.viewport=new Mt,L[Me]=$),$.matrix.fromArray(me.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(me.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),Me===0&&(V.matrix.copy($.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Te===!0&&V.cameras.push($)}const le=r.enabledFeatures;if(le&&le.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){c=n.getBinding();const Me=c.getDepthInformation(oe[0]);Me&&Me.isValid&&Me.texture&&m.init(Me,r.renderState)}if(le&&le.includes("camera-access")&&v){e.state.unbindTexture(),c=n.getBinding();for(let Me=0;Me<oe.length;Me++){const me=oe[Me].camera;if(me){let Ge=g[me];Ge||(Ge=new Ac,g[me]=Ge);const $=c.getCameraImage(me);Ge.sourceTexture=$}}}}for(let oe=0;oe<T.length;oe++){const Te=R[oe],le=T[oe];Te!==null&&le!==void 0&&le.update(Te,se,l||s)}K&&K(H,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),x=null}const ae=new Pc;ae.setAnimationLoop(ie),this.setAnimationLoop=function(H){K=H},this.dispose=function(){}}}const Kg=new wt,zc=new Ke;zc.set(-1,0,0,0,1,0,0,0,1);function Yg(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ec(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,y,w,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(m,g):g.isMeshLambertMaterial?(a(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(m,g),c(m,g)):g.isMeshPhongMaterial?(a(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(a(m,g),x(m,g)):g.isMeshDepthMaterial?a(m,g):g.isMeshDistanceMaterial?(a(m,g),v(m,g)):g.isMeshNormalMaterial?a(m,g):g.isLineBasicMaterial?(s(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?d(m,g,y,w):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Jt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Jt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const y=e.get(g),w=y.envMap,M=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(zc),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function s(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function d(m,g,y,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=w*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function c(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Jt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function $g(i,e,t,n){let r={},a={};function s(y,w){const M=w.program;n.uniformBlockBinding(y,M,r[y.id])}function o(y,w){let M=r[y.id];M===void 0&&(x(y),M=d(y),r[y.id]=M,y.addEventListener("dispose",m));const T=w.program;n.updateUBOMapping(y,T);const R=e.render.frame;a[y.id]!==R&&(l(y),a[y.id]=R)}function d(y){const w=i.createBuffer(),M=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(y){const w=r[y.id],M=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let R=0,_=M.length;R<_;R++){const A=M[R];if(Array.isArray(A))for(let I=0,N=A.length;I<N;I++)u(A[I],R,I,T);else u(A,R,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,w,M,T){if(h(y,w,M,T)===!0){const R=y.__offset,_=y.value;if(Array.isArray(_)){let A=0;for(let I=0;I<_.length;I++){const N=_[I],F=v(N,!0);c(N,y.__data,A),A+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else c(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,y.__data)}}function c(y,w,M){typeof y=="number"||typeof y=="boolean"?w[M]=y:y.isMatrix3?(w[M]=y.elements[0],w[M+1]=y.elements[1],w[M+2]=y.elements[2],w[M+3]=0,w[M+4]=y.elements[3],w[M+5]=y.elements[4],w[M+6]=y.elements[5],w[M+7]=0,w[M+8]=y.elements[6],w[M+9]=y.elements[7],w[M+10]=y.elements[8],w[M+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-M),M):y.toArray(w,M)}function h(y,w,M,T){const R=y.value,_=w+"_"+M;if(Array.isArray(R)){T[_]===void 0&&(T[_]=[]);const A=T[_];let I=!1;for(let N=0;N<R.length;N++)f(R[N],A,N)===!0&&(I=!0);return I}return f(R,T,_)}function f(y,w,M){if(w[M]===void 0)return typeof y=="number"||typeof y=="boolean"?w[M]=y:ArrayBuffer.isView(y)?w[M]=y.slice():w[M]=y.clone(),!0;{const T=w[M];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return w[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function x(y){const w=y.uniforms;let M=0;const T=16;for(let _=0,A=w.length;_<A;_++){const I=Array.isArray(w[_])?w[_]:[w[_]];for(let N=0,F=I.length;N<F;N++){const L=I[N],V=Array.isArray(L.value)?L.value:[L.value],P=Array.isArray(w[_])||Array.isArray(L.value);let W=M;for(let z=0,G=V.length;z<G;z++){const C=V[z],k=v(C,P),K=M%T,ie=K%k.boundary,ae=K+ie;M+=ie,ae!==0&&T-ae<k.storage&&(M+=T-ae),z===0&&(W=M),M+=k.storage}const j=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new j((M-W)/Float32Array.BYTES_PER_ELEMENT),L.__offset=W}}const R=M%T;return R>0&&(M+=T-R),y.__size=M,y.__cache={},this}function v(y,w){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){const w=y.target;w.removeEventListener("dispose",m),i.deleteBuffer(r[w.id]),delete r[w.id],delete a[w.id]}function g(){for(const y in r)i.deleteBuffer(r[y]);r={},a={}}return{bind:s,update:o,dispose:g}}const Zg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let xn=null;function Jg(){return xn===null&&(xn=new qu(Zg,16,16,pi,Cn),xn.name="DFG_LUT",xn.minFilter=Zt,xn.magFilter=Zt,xn.wrapS=Un,xn.wrapT=Un,xn.generateMipmaps=!1,xn.needsUpdate=!0),xn}class Qg{constructor(e={}){const{canvas:t=xu(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:h=!1,outputBufferType:f=nn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=s;const v=f,m=new Set([no,to,eo]),g=new Set([nn,Rn,Ji,Li,Js,Qs]),y=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let T=null,R=null;const _=[],A=[];let I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let F=!1,L=null,V=null,P=null,W=null;this._outputColorSpace=on;let j=0,z=0,G=null,C=-1,k=null;const K=new Mt,ie=new Mt;let ae=null;const H=new rt(0);let se=0,oe=t.width,Te=t.height,le=1,Ue=null,$e=null;const Me=new Mt(0,0,oe,Te),me=new Mt(0,0,oe,Te);let Ge=!1;const $=new er,de=new so;let we=!1,Le=!1;const Pe=new wt,qe=new X,De=new Mt,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function pt(){return G===null?le:1}let B=n;function Et(E,O){return t.getContext(E,O)}let mt,gt,ve,Tt,He,je,b,S,U,ne,ee,he,fe,Q,te,ge,D,re,J,_e,pe,xe,Be;try{const E={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:d,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ys}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),B===null){const O="webgl2";if(B=Et(O,E),B===null)throw Et(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(E){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),ot("WebGLRenderer: "+E.message),E}function Je(){mt=new nm(B),mt.init(),pe=new Vg(B,mt),gt=new jp(B,mt,e,pe),ve=new Gg(B,mt),gt.reversedDepthBuffer&&h&&ve.buffers.depth.setReversed(!0),V=B.createFramebuffer(),P=B.createFramebuffer(),W=B.createFramebuffer(),Tt=new am(B),He=new Tg,je=new Hg(B,mt,ve,He,gt,pe,Tt),b=new tm(N),S=new sh(B),xe=new Vp(B,S),U=new im(B,S,Tt,xe),ne=new om(B,U,S,xe,Tt),re=new sm(B,gt,je),te=new qp(He),ee=new Eg(N,b,mt,gt,xe,te),he=new Yg(N,He),fe=new Cg,Q=new Lg(mt),D=new Hp(N,b,ve,ne,x,d),ge=new zg(N,ne,gt),Be=new $g(B,Tt,gt,ve),J=new Wp(B,mt,Tt),_e=new rm(B,mt,Tt),Tt.programs=ee.programs,N.capabilities=gt,N.extensions=mt,N.properties=He,N.renderLists=fe,N.shadowMap=ge,N.state=ve,N.info=Tt}v!==nn&&(I=new cm(v,t.width,t.height,o,r,a));const ue=new Xg(N,B);this.xr=ue,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const E=mt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=mt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(E){E!==void 0&&(le=E,this.setSize(oe,Te,!1))},this.getSize=function(E){return E.set(oe,Te)},this.setSize=function(E,O,Z=!0){if(ue.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=E,Te=O,t.width=Math.floor(E*le),t.height=Math.floor(O*le),Z===!0&&(t.style.width=E+"px",t.style.height=O+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,O)},this.getDrawingBufferSize=function(E){return E.set(oe*le,Te*le).floor()},this.setDrawingBufferSize=function(E,O,Z){oe=E,Te=O,le=Z,t.width=Math.floor(E*Z),t.height=Math.floor(O*Z),this.setViewport(0,0,E,O)},this.setEffects=function(E){if(v===nn){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let O=0;O<E.length;O++)if(E[O].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(K)},this.getViewport=function(E){return E.copy(Me)},this.setViewport=function(E,O,Z,q){E.isVector4?Me.set(E.x,E.y,E.z,E.w):Me.set(E,O,Z,q),ve.viewport(K.copy(Me).multiplyScalar(pt()).round())},this.getScissor=function(E){return E.copy(me)},this.setScissor=function(E,O,Z,q){E.isVector4?me.set(E.x,E.y,E.z,E.w):me.set(E,O,Z,q),ve.scissor(ie.copy(me).multiplyScalar(pt()).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(E){ve.setScissorTest(Ge=E)},this.setOpaqueSort=function(E){Ue=E},this.setTransparentSort=function(E){$e=E},this.getClearColor=function(E){return E.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(E=!0,O=!0,Z=!0){let q=0;if(E){let Y=!1;if(G!==null){const ye=G.texture.format;Y=m.has(ye)}if(Y){const ye=G.texture.type,Ce=g.has(ye),Se=D.getClearColor(),Re=D.getClearAlpha(),Oe=Se.r,Ye=Se.g,et=Se.b;Ce?(y[0]=Oe,y[1]=Ye,y[2]=et,y[3]=Re,B.clearBufferuiv(B.COLOR,0,y)):(w[0]=Oe,w[1]=Ye,w[2]=et,w[3]=Re,B.clearBufferiv(B.COLOR,0,w))}else q|=B.COLOR_BUFFER_BIT}O&&(q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),L=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),D.dispose(),fe.dispose(),Q.dispose(),je.dispose(),He.dispose(),b.dispose(),ne.dispose(),U.dispose(),xe.dispose(),Be.dispose(),ee.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",So),ue.removeEventListener("sessionend",yo),ni.stop()};function ze(E){E.preventDefault(),zo("WebGLRenderer: Context Lost."),F=!0}function Ze(){zo("WebGLRenderer: Context Restored."),F=!1;const E=Tt.autoReset,O=ge.enabled,Z=ge.autoUpdate,q=ge.needsUpdate,Y=ge.type;Je(),Tt.autoReset=E,ge.enabled=O,ge.autoUpdate=Z,ge.needsUpdate=q,ge.type=Y}function Ae(E){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function dt(E){const O=E.target;O.removeEventListener("dispose",dt),Dt(O)}function Dt(E){zn(E),He.remove(E)}function zn(E){const O=He.get(E).programs;O!==void 0&&(O.forEach(function(Z){ee.releaseProgram(Z)}),E.isShaderMaterial&&ee.releaseShaderCache(E))}this.renderBufferDirect=function(E,O,Z,q,Y,ye){O===null&&(O=We);const Ce=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Se=cd(E,O,Z,q,Y);ve.setMaterial(q,Ce);let Re=Z.index,Oe=1;if(q.wireframe===!0){if(Re=U.getWireframeAttribute(Z),Re===void 0)return;Oe=2}const Ye=Z.drawRange,et=Z.attributes.position;let Ne=Ye.start*Oe,tt=(Ye.start+Ye.count)*Oe;ye!==null&&(Ne=Math.max(Ne,ye.start*Oe),tt=Math.min(tt,(ye.start+ye.count)*Oe)),Re!==null?(Ne=Math.max(Ne,0),tt=Math.min(tt,Re.count)):et!=null&&(Ne=Math.max(Ne,0),tt=Math.min(tt,et.count));const Ct=tt-Ne;if(Ct<0||Ct===1/0)return;xe.setup(Y,q,Se,Z,Re);let xt,ht=J;if(Re!==null&&(xt=S.get(Re),ht=_e,ht.setIndex(xt)),Y.isMesh)q.wireframe===!0?(ve.setLineWidth(q.wireframeLinewidth*pt()),ht.setMode(B.LINES)):ht.setMode(B.TRIANGLES);else if(Y.isLine){let Gt=q.linewidth;Gt===void 0&&(Gt=1),ve.setLineWidth(Gt*pt()),Y.isLineSegments?ht.setMode(B.LINES):Y.isLineLoop?ht.setMode(B.LINE_LOOP):ht.setMode(B.LINE_STRIP)}else Y.isPoints?ht.setMode(B.POINTS):Y.isSprite&&ht.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))ht.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Gt=Y._multiDrawStarts,Ie=Y._multiDrawCounts,qt=Y._multiDrawCount,st=Re?S.get(Re).bytesPerElement:1,ii=He.get(q).currentProgram.getUniforms();for(let Ht=0;Ht<qt;Ht++)ii.setValue(B,"_gl_DrawID",Ht),ht.render(Gt[Ht]/st,Ie[Ht])}else if(Y.isInstancedMesh)ht.renderInstances(Ne,Ct,Y.count);else if(Z.isInstancedBufferGeometry){const Gt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ie=Math.min(Z.instanceCount,Gt);ht.renderInstances(Ne,Ct,Ie)}else ht.render(Ne,Ct)};function _o(E,O,Z,q){L!==null&&E.isNodeMaterial&&L.setObject(q,E),we===!0&&te.setState(E,Z,!1),E.transparent===!0&&E.side===yn&&E.forceSinglePass===!1?(E.side=Jt,E.needsUpdate=!0,ki(E,O,q),E.side=fi,E.needsUpdate=!0,ki(E,O,q),E.side=yn):ki(E,O,q)}this.compile=function(E,O,Z=null){Z===null&&(Z=E),L!==null&&L.renderStart(E,O,Z),R=Q.get(Z),R.init(O),A.push(R),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(R.pushLight(Y),Y.castShadow&&R.pushShadow(Y))}),E!==Z&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(R.pushLight(Y),Y.castShadow&&R.pushShadow(Y))}),R.setupLights(),L!==null&&L.updateLights(R.state.lightsArray),Le=this.localClippingEnabled,we=te.init(this.clippingPlanes,Le),we===!0&&te.setGlobalState(this.clippingPlanes,O),L!==null&&ge.render(R.state.shadowsArray,Z,O);const q=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const ye=Y.material;if(ye)if(Array.isArray(ye))for(let Ce=0;Ce<ye.length;Ce++){const Se=ye[Ce];_o(Se,Z,O,Y),q.add(Se)}else _o(ye,Z,O,Y),q.add(ye)}),R=A.pop(),L!==null&&L.renderEnd(),q},this.compileAsync=function(E,O,Z=null){const q=this.compile(E,O,Z);return new Promise(Y=>{function ye(){if(q.forEach(function(Ce){const Re=He.get(Ce).currentProgram;(Re===void 0||Re.isReady())&&q.delete(Ce)}),q.size===0){Y(E);return}setTimeout(ye,10)}mt.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let ma=null;function od(E){ma&&ma(E)}function So(){ni.stop()}function yo(){ni.start()}const ni=new Pc;ni.setAnimationLoop(od),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(E){ma=E,ue.setAnimationLoop(E),E===null?ni.stop():ni.start()},ue.addEventListener("sessionstart",So),ue.addEventListener("sessionend",yo),this.render=function(E,O){if(O!==void 0&&O.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;L!==null&&L.renderStart(E,O);const Z=ue.enabled===!0&&ue.isPresenting===!0,q=I!==null&&(G===null||Z)&&I.begin(N,G);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(O),O=ue.getCamera()),E.isScene===!0&&E.onBeforeRender(N,E,O,G),R=Q.get(E,A.length),R.init(O),R.state.textureUnits=je.getTextureUnits(),A.push(R),Pe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?de.setFromArrayCamera(O):$.setFromProjectionMatrix(Pe,pn,O.reversedDepth),Le=this.localClippingEnabled,we=te.init(this.clippingPlanes,Le),T=fe.get(E,_.length),T.init(),_.push(T),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){const Ce=N.xr.getDepthSensingMesh();Ce!==null&&ga(Ce,O,-1/0,N.sortObjects)}ga(E,O,0,N.sortObjects),T.finish(),L!==null&&L.updateLights(R.state.lightsArray),N.sortObjects===!0&&T.sort(Ue,$e),ct=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,ct&&D.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),we===!0&&te.beginShadows();const Y=R.state.shadowsArray;if(ge.render(Y,E,O),we===!0&&te.endShadows(),(q&&I.hasRenderPass())===!1){const Ce=T.opaque,Se=T.transmissive;if(R.setupLights(),O.isArrayCamera){const Re=O.cameras;if(Se.length>0)for(let Oe=0,Ye=Re.length;Oe<Ye;Oe++){const et=Re[Oe];wo(Ce,Se,E,et)}ct&&D.render(E);for(let Oe=0,Ye=Re.length;Oe<Ye;Oe++){const et=Re[Oe];Mo(T,E,et,et.viewport)}}else Se.length>0&&wo(Ce,Se,E,O),ct&&D.render(E),Mo(T,E,O)}G!==null&&z===0&&(je.updateMultisampleRenderTarget(G),je.updateRenderTargetMipmap(G)),q&&I.end(N),E.isScene===!0&&E.onAfterRender(N,E,O),xe.resetDefaultState(),C=-1,k=null,A.pop(),A.length>0?(R=A[A.length-1],je.setTextureUnits(R.state.textureUnits),we===!0&&te.setGlobalState(N.clippingPlanes,R.state.camera)):R=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,L!==null&&L.renderEnd()};function ga(E,O,Z,q){if(E.visible===!1)return;if(E.layers.test(O.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(O);else if(E.isLight)R.pushLight(E),E.castShadow&&R.pushShadow(E);else if(E.isSprite){const Ce=O.isArrayCamera?de:$;if(!E.frustumCulled||E.intersectsFrustum(Ce)){q&&De.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Pe);const Se=ne.update(E),Re=E.material;Re.visible&&T.push(E,Se,Re,Z,De.z,null,O)}}else if(E.isMesh||E.isLine||E.isPoints){const Ce=O.isArrayCamera?de:$;if(!E.frustumCulled||E.intersectsFrustum(Ce)){const Se=ne.update(E),Re=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),De.copy(E.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),De.copy(Se.boundingSphere.center)),De.applyMatrix4(E.matrixWorld).applyMatrix4(Pe)),Array.isArray(Re)){const Oe=Se.groups;for(let Ye=0,et=Oe.length;Ye<et;Ye++){const Ne=Oe[Ye],tt=Re[Ne.materialIndex];tt&&tt.visible&&T.push(E,Se,tt,Z,De.z,Ne,O)}}else Re.visible&&T.push(E,Se,Re,Z,De.z,null,O)}}}const ye=E.children;for(let Ce=0,Se=ye.length;Ce<Se;Ce++)ga(ye[Ce],O,Z,q)}function Mo(E,O,Z,q){const{opaque:Y,transmissive:ye,transparent:Ce}=E;R.setupLightsView(Z),we===!0&&te.setGlobalState(N.clippingPlanes,Z),q&&ve.viewport(K.copy(q)),Y.length>0&&sr(Y,O,Z),ye.length>0&&sr(ye,O,Z),Ce.length>0&&sr(Ce,O,Z),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function wo(E,O,Z,q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[q.id]===void 0){const Ne=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[q.id]=new Tn(1,1,{generateMipmaps:!0,type:Ne?Cn:nn,minFilter:$n,samples:Math.max(4,gt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}const ye=R.state.transmissionRenderTarget[q.id],Ce=q.viewport||K;ye.setSize(Ce.z*N.transmissionResolutionScale,Ce.w*N.transmissionResolutionScale);const Se=N.getRenderTarget(),Re=N.getActiveCubeFace(),Oe=N.getActiveMipmapLevel();N.setRenderTarget(ye),N.getClearColor(H),se=N.getClearAlpha(),se<1&&N.setClearColor(16777215,.5),N.clear(),ct&&D.render(Z);const Ye=N.toneMapping;N.toneMapping=On;const et=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),R.setupLightsView(q),we===!0&&te.setGlobalState(N.clippingPlanes,q),sr(E,Z,q),je.updateMultisampleRenderTarget(ye),je.updateRenderTargetMipmap(ye),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let tt=0,Ct=O.length;tt<Ct;tt++){const xt=O[tt],{object:ht,geometry:Gt,material:Ie,group:qt}=xt;if(Ie.side===yn&&ht.layers.test(q.layers)){const st=Ie.side;Ie.side=Jt,Ie.needsUpdate=!0,Ao(ht,Z,q,Gt,Ie,qt),Ie.side=st,Ie.needsUpdate=!0,Ne=!0}}Ne===!0&&(je.updateMultisampleRenderTarget(ye),je.updateRenderTargetMipmap(ye))}N.setRenderTarget(Se,Re,Oe),N.setClearColor(H,se),et!==void 0&&(q.viewport=et),N.toneMapping=Ye}function sr(E,O,Z){const q=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,ye=E.length;Y<ye;Y++){const Ce=E[Y],{object:Se,geometry:Re,group:Oe}=Ce;let Ye=Ce.material;Ye.allowOverride===!0&&q!==null&&(Ye=q),Se.layers.test(Z.layers)&&Ao(Se,O,Z,Re,Ye,Oe)}}function Ao(E,O,Z,q,Y,ye){L!==null&&Y.isNodeMaterial&&L.setObject(E,Y),E.onBeforeRender(N,O,Z,q,Y,ye),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(N,O,Z,q,E,ye),Y.transparent===!0&&Y.side===yn&&Y.forceSinglePass===!1?(Y.side=Jt,Y.needsUpdate=!0,N.renderBufferDirect(Z,O,q,Y,E,ye),Y.side=fi,Y.needsUpdate=!0,N.renderBufferDirect(Z,O,q,Y,E,ye),Y.side=yn):N.renderBufferDirect(Z,O,q,Y,E,ye),E.onAfterRender(N,O,Z,q,Y,ye)}function Eo(E){let O=0;for(const Z of E)Z.texture!==null&&O++;return O}function ki(E,O,Z){O.isScene!==!0&&(O=We);const q=He.get(E),Y=R.state.lights,ye=R.state.shadowsArray,Ce=Y.state.version,Se=ee.getParameters(E,Y.state,ye,O,Z,R.state.lightProbeGridArray),Re=ee.getProgramCacheKey(Se);let Oe=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;const Ye=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=b.get(E.envMap||q.environment,Ye),q.envMapRotation=q.environment!==null&&E.envMap===null?O.environmentRotation:E.envMapRotation,Oe===void 0&&(E.addEventListener("dispose",dt),Oe=new Map,q.programs=Oe,q.programVariants=new Map);let et=Oe.get(Re);if(et!==void 0){if(q.currentProgram===et&&q.lightsStateVersion===Ce)return Ro(E,Se),et}else Se.uniforms=ee.getUniforms(E),L!==null&&E.isNodeMaterial&&L.build(E,Z,Se),E.onBeforeCompile(Se,N),et=ee.acquireProgram(Se,Re),Oe.set(Re,et),q.uniforms=Se.uniforms;const Ne=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ne.clippingPlanes=te.uniform),Ro(E,Se),q.needsLights=ud(E),q.lightsStateVersion=Ce,q.needsLights&&(Ne.ambientLightColor.value=Y.state.ambient,Ne.lightProbe.value=Y.state.probe,Ne.sunLights.value=Y.state.sun,Ne.sunLightShadows.value=Y.state.sunShadow,Ne.directionalLights.value=Y.state.directional,Ne.directionalLightShadows.value=Y.state.directionalShadow,Ne.spotLights.value=Y.state.spot,Ne.spotLightShadows.value=Y.state.spotShadow,Ne.rectAreaLights.value=Y.state.rectArea,Ne.ltc_1.value=Y.state.rectAreaLTC1,Ne.ltc_2.value=Y.state.rectAreaLTC2,Ne.pointLights.value=Y.state.point,Ne.pointLightShadows.value=Y.state.pointShadow,Ne.hemisphereLights.value=Y.state.hemi,Ne.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ne.sunShadowCascade.value=Y.state.sunShadowCascade,Ne.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ne.spotLightMatrix.value=Y.state.spotLightMatrix,Ne.spotLightMap.value=Y.state.spotLightMap,Ne.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=Eo(R.state.lightProbeGridArray),q.currentProgram=et,q.uniformsList=null,et}function ld(E,O,Z,q,Y){const ye=He.get(E),Ce=ye.currentProgram.id+","+q+","+Y;let Se=ye.programVariants.get(Ce);return Se===void 0?(Se=ki(E,O,Z),ye.programVariants.set(Ce,Se)):(ye.currentProgram=Se,ye.uniformsList=null,ye.outputColorSpace=q,ye.toneMapping=Y),Se}function To(E){if(E.uniformsList===null){const O=E.currentProgram.getUniforms();E.uniformsList=Gr.seqWithValue(O.seq,E.uniforms)}return E.uniformsList}function Ro(E,O){const Z=He.get(E);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function cd(E,O,Z,q,Y){O.isScene!==!0&&(O=We),je.resetTextureUnits();const ye=O.fog,Ce=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,Se=G===null?N.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:it.workingColorSpace,Re=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Oe=b.get(q.envMap||Ce,Re),Ye=q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,et=!!Z.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ne=!!Z.morphAttributes.position,tt=!!Z.morphAttributes.normal,Ct=!!Z.morphAttributes.color;let xt=On;q.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(xt=N.toneMapping);const ht=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Gt=ht!==void 0?ht.length:0,Ie=He.get(q),qt=R.state.lights;if(we===!0&&(Le===!0||E!==k)){const _t=E===k&&q.id===C;te.setState(q,E,_t)}let st=!1,ii=!1;q.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==qt.state.version||Y.isBatchedMesh&&Ie.batching===!1||!Y.isBatchedMesh&&Ie.batching===!0||Y.isBatchedMesh&&Ie.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ie.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ie.instancing===!1||!Y.isInstancedMesh&&Ie.instancing===!0||Y.isSkinnedMesh&&Ie.skinning===!1||!Y.isSkinnedMesh&&Ie.skinning===!0||Y.isInstancedMesh&&Ie.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ie.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ie.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ie.instancingMorph===!1&&Y.morphTexture!==null||Ie.envMap!==Oe||q.fog===!0&&Ie.fog!==ye||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==te.numPlanes||Ie.numIntersection!==te.numIntersection)||Ie.vertexAlphas!==Ye||Ie.vertexTangents!==et||Ie.morphTargets!==Ne||Ie.morphNormals!==tt||Ie.morphColors!==Ct||Ie.morphTargetsCount!==Gt||Ie.numLightProbeGrids!==Eo(R.state.lightProbeGridArray)?st=!0:(Ie.outputColorSpace!==Se||Ie.toneMapping!==xt)&&(ii=!0):(st=!0,Ie.__version=q.version);let Ht=Ie.currentProgram;(st===!0||ii===!0)&&(Ht=ii===!0?ld(q,O,Y,Se,xt):ki(q,O,Y),L&&q.isNodeMaterial&&L.onUpdateProgram(q,Ht,Ie));let or=!1,Gn=!1,ri=!1;const at=Ht.getUniforms(),Bt=Ie.uniforms;if(ve.useProgram(Ht.program)&&(or=!0,Gn=!0,ri=!0),q.id!==C&&(C=q.id,Gn=!0),or||k!==E){ve.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),at.setValue(B,"projectionMatrix",E.projectionMatrix),at.setValue(B,"viewMatrix",E.matrixWorldInverse);const Ft=at.map.cameraPosition;Ft!==void 0&&Ft.setValue(B,qe.setFromMatrixPosition(E.matrixWorld)),gt.logarithmicDepthBuffer&&at.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&at.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),k!==E&&(k=E,Gn=!0,ri=!0)}if(Ie.needsLights&&(qt.state.sunShadowMap.length>0&&at.setValue(B,"sunShadowMap",qt.state.sunShadowMap,je),qt.state.directionalShadowMap.length>0&&at.setValue(B,"directionalShadowMap",qt.state.directionalShadowMap,je),qt.state.spotShadowMap.length>0&&at.setValue(B,"spotShadowMap",qt.state.spotShadowMap,je),qt.state.pointShadowMap.length>0&&at.setValue(B,"pointShadowMap",qt.state.pointShadowMap,je)),Y.isSkinnedMesh){at.setOptional(B,Y,"bindMatrix"),at.setOptional(B,Y,"bindMatrixInverse");const _t=Y.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),at.setValue(B,"boneTexture",_t.boneTexture,je))}Y.isBatchedMesh&&(at.setOptional(B,Y,"batchingTexture"),at.setValue(B,"batchingTexture",Y._matricesTexture,je),at.setOptional(B,Y,"batchingIdTexture"),at.setValue(B,"batchingIdTexture",Y._indirectTexture,je),at.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&at.setValue(B,"batchingColorTexture",Y._colorsTexture,je));const ln=Z.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&re.update(Y,Z,Ht),(Gn||Ie.receiveShadow!==Y.receiveShadow)&&(Ie.receiveShadow=Y.receiveShadow,at.setValue(B,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(Bt.envMapIntensity.value=O.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=Jg()),Gn){if(at.setValue(B,"toneMappingExposure",N.toneMappingExposure),Ie.needsLights&&dd(Bt,ri),ye&&q.fog===!0&&he.refreshFogUniforms(Bt,ye),he.refreshMaterialUniforms(Bt,q,le,Te,R.state.transmissionRenderTarget[E.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){const _t=M;let Ft=0;for(const Pn of R.state.lightProbeGridArray)Pn.texture!==null&&(_t.textures[Ft]=Pn.texture,_t.min[Ft]=Pn.boundingBox.min,_t.max[Ft]=Pn.boundingBox.max,_t.resolution[Ft]=Pn.resolution,Ft++);for(const Pn in _t)_t[Pn].length=Ft;Bt.probesSH.value=_t.textures,Bt.probesMin.value=_t.min,Bt.probesMax.value=_t.max,Bt.probesResolution.value=_t.resolution}Gr.upload(B,To(Ie),Bt,je)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Gr.upload(B,To(Ie),Bt,je),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&at.setValue(B,"center",Y.center),at.setValue(B,"modelViewMatrix",Y.modelViewMatrix),at.setValue(B,"normalMatrix",Y.normalMatrix),at.setValue(B,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){const _t=q.uniformsGroups;for(let Ft=0,Pn=_t.length;Ft<Pn;Ft++){const Po=_t[Ft];Be.update(Po,Ht),Be.bind(Po,Ht)}}return Ht}function dd(E,O){E.ambientLightColor.needsUpdate=O,E.lightProbe.needsUpdate=O,E.sunLights.needsUpdate=O,E.sunLightShadows.needsUpdate=O,E.directionalLights.needsUpdate=O,E.directionalLightShadows.needsUpdate=O,E.pointLights.needsUpdate=O,E.pointLightShadows.needsUpdate=O,E.spotLights.needsUpdate=O,E.spotLightShadows.needsUpdate=O,E.rectAreaLights.needsUpdate=O,E.hemisphereLights.needsUpdate=O}function ud(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(E,O,Z){const q=He.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),He.get(E.texture).__webglTexture=O,He.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Z,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,O){const Z=He.get(E);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(E,O=0,Z=0){G=E,j=O,z=Z;let q=null,Y=!1,ye=!1;if(E){const Se=He.get(E);if(Se.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(B.FRAMEBUFFER,Se.__webglFramebuffer),K.copy(E.viewport),ie.copy(E.scissor),ae=E.scissorTest,ve.viewport(K),ve.scissor(ie),ve.setScissorTest(ae),C=-1;return}else if(Se.__webglFramebuffer===void 0)je.setupRenderTarget(E);else if(Se.__hasExternalTextures)je.rebindTextures(E,He.get(E.texture).__webglTexture,He.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ye=E.depthTexture;if(Se.__boundDepthTexture!==Ye){if(Ye!==null&&He.has(Ye)&&(E.width!==Ye.image.width||E.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(E)}}const Re=E.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(ye=!0);const Oe=He.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Oe[O])?q=Oe[O][Z]:q=Oe[O],Y=!0):E.samples>0&&je.useMultisampledRTT(E)===!1?q=He.get(E).__webglMultisampledFramebuffer:Array.isArray(Oe)?q=Oe[Z]:q=Oe,K.copy(E.viewport),ie.copy(E.scissor),ae=E.scissorTest}else K.copy(Me).multiplyScalar(le).floor(),ie.copy(me).multiplyScalar(le).floor(),ae=Ge;if(Z!==0&&(q=V),ve.bindFramebuffer(B.FRAMEBUFFER,q)&&ve.drawBuffers(E,q),ve.viewport(K),ve.scissor(ie),ve.setScissorTest(ae),Y){const Se=He.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,Se.__webglTexture,Z)}else if(ye){const Se=O;for(let Re=0;Re<E.textures.length;Re++){const Oe=He.get(E.textures[Re]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Re,Oe.__webglTexture,Z,Se)}}else if(E!==null&&Z!==0){const Se=He.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Se.__webglTexture,Z)}C=-1};function Co(E){const O=He.get(E);return(O.__readFormat!==E.format||O.__readType!==E.type)&&(O.__readFormat=E.format,O.__readType=E.type,O.__formatReadable=gt.textureFormatReadable(E.format),O.__typeReadable=gt.textureTypeReadable(E.type)),O}this.readRenderTargetPixels=function(E,O,Z,q,Y,ye,Ce,Se=0){if(!(E&&E.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=He.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ce!==void 0&&(Re=Re[Ce],Array.isArray(Re)&&(Re=Re[0])),Re){ve.bindFramebuffer(B.FRAMEBUFFER,Re);try{const Oe=E.textures[Se],Ye=Oe.format,et=Oe.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Se);const Ne=Co(Oe);if(Ne.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=E.width-q&&Z>=0&&Z<=E.height-Y&&B.readPixels(O,Z,q,Y,pe.convert(Ye),pe.convert(et),ye)}finally{const Oe=G!==null?He.get(G).__webglFramebuffer:null;ve.bindFramebuffer(B.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(E,O,Z,q,Y,ye,Ce,Se=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=He.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ce!==void 0&&(Re=Re[Ce],Array.isArray(Re)&&(Re=Re[0])),Re)if(O>=0&&O<=E.width-q&&Z>=0&&Z<=E.height-Y){ve.bindFramebuffer(B.FRAMEBUFFER,Re);const Oe=E.textures[Se],Ye=Oe.format,et=Oe.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Se);const Ne=Co(Oe);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,tt),B.bufferData(B.PIXEL_PACK_BUFFER,ye.byteLength,B.STREAM_READ),B.readPixels(O,Z,q,Y,pe.convert(Ye),pe.convert(et),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const Ct=G!==null?He.get(G).__webglFramebuffer:null;ve.bindFramebuffer(B.FRAMEBUFFER,Ct);const xt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await bu(B,xt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,tt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ye),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(tt),B.deleteSync(xt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,O=null,Z=0){const q=Math.pow(2,-Z),Y=Math.floor(E.image.width*q),ye=Math.floor(E.image.height*q),Ce=O!==null?O.x:0,Se=O!==null?O.y:0;je.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,Ce,Se,Y,ye),ve.unbindTexture()},this.copyTextureToTexture=function(E,O,Z=null,q=null,Y=0,ye=0){let Ce,Se,Re,Oe,Ye,et,Ne,tt,Ct;const xt=E.isCompressedTexture?E.mipmaps[ye]:E.image;if(Z!==null)Ce=Z.max.x-Z.min.x,Se=Z.max.y-Z.min.y,Re=Z.isBox3?Z.max.z-Z.min.z:1,Oe=Z.min.x,Ye=Z.min.y,et=Z.isBox3?Z.min.z:0;else{const at=Math.pow(2,-Y);Ce=Math.floor(xt.width*at),Se=Math.floor(xt.height*at),E.isDataArrayTexture?Re=xt.depth:E.isData3DTexture?Re=Math.floor(xt.depth*at):Re=1,Oe=0,Ye=0,et=0}q!==null?(Ne=q.x,tt=q.y,Ct=q.z):(Ne=0,tt=0,Ct=0);const ht=pe.convert(O.format),Gt=pe.convert(O.type);let Ie;O.isData3DTexture?(je.setTexture3D(O,0),Ie=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(je.setTexture2DArray(O,0),Ie=B.TEXTURE_2D_ARRAY):(je.setTexture2D(O,0),Ie=B.TEXTURE_2D),ve.activeTexture(B.TEXTURE0),ve.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),ve.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ve.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);const qt=ve.getParameter(B.UNPACK_ROW_LENGTH),st=ve.getParameter(B.UNPACK_IMAGE_HEIGHT),ii=ve.getParameter(B.UNPACK_SKIP_PIXELS),Ht=ve.getParameter(B.UNPACK_SKIP_ROWS),or=ve.getParameter(B.UNPACK_SKIP_IMAGES);ve.pixelStorei(B.UNPACK_ROW_LENGTH,xt.width),ve.pixelStorei(B.UNPACK_IMAGE_HEIGHT,xt.height),ve.pixelStorei(B.UNPACK_SKIP_PIXELS,Oe),ve.pixelStorei(B.UNPACK_SKIP_ROWS,Ye),ve.pixelStorei(B.UNPACK_SKIP_IMAGES,et);const Gn=E.isDataArrayTexture||E.isData3DTexture,ri=O.isDataArrayTexture||O.isData3DTexture;if(E.isDepthTexture){const at=He.get(E),Bt=He.get(O),ln=He.get(at.__renderTarget),_t=He.get(Bt.__renderTarget);ve.bindFramebuffer(B.READ_FRAMEBUFFER,ln.__webglFramebuffer),ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Ft=0;Ft<Re;Ft++)Gn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,He.get(E).__webglTexture,Y,et+Ft),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,He.get(O).__webglTexture,ye,Ct+Ft)),B.blitFramebuffer(Oe,Ye,Oe+Ce,Ye+Se,Ne,tt,Ne+Ce,tt+Se,B.DEPTH_BUFFER_BIT,B.NEAREST);ve.bindFramebuffer(B.READ_FRAMEBUFFER,null),ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||He.has(E)){const at=He.get(E),Bt=He.get(O);ve.bindFramebuffer(B.READ_FRAMEBUFFER,P),ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,W);for(let ln=0;ln<Re;ln++)Gn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,at.__webglTexture,Y,et+ln):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,at.__webglTexture,Y),ri?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Bt.__webglTexture,ye,Ct+ln):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Bt.__webglTexture,ye),Y!==0?B.blitFramebuffer(Oe,Ye,Oe+Ce,Ye+Se,Ne,tt,Ne+Ce,tt+Se,B.COLOR_BUFFER_BIT,B.NEAREST):ri?B.copyTexSubImage3D(Ie,ye,Ne,tt,Ct+ln,Oe,Ye,Ce,Se):B.copyTexSubImage2D(Ie,ye,Ne,tt,Oe,Ye,Ce,Se);ve.bindFramebuffer(B.READ_FRAMEBUFFER,null),ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ri?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(Ie,ye,Ne,tt,Ct,Ce,Se,Re,ht,Gt,xt.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Ie,ye,Ne,tt,Ct,Ce,Se,Re,ht,xt.data):B.texSubImage3D(Ie,ye,Ne,tt,Ct,Ce,Se,Re,ht,Gt,xt):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ye,Ne,tt,Ce,Se,ht,Gt,xt.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ye,Ne,tt,xt.width,xt.height,ht,xt.data):B.texSubImage2D(B.TEXTURE_2D,ye,Ne,tt,Ce,Se,ht,Gt,xt);ve.pixelStorei(B.UNPACK_ROW_LENGTH,qt),ve.pixelStorei(B.UNPACK_IMAGE_HEIGHT,st),ve.pixelStorei(B.UNPACK_SKIP_PIXELS,ii),ve.pixelStorei(B.UNPACK_SKIP_ROWS,Ht),ve.pixelStorei(B.UNPACK_SKIP_IMAGES,or),ye===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Ie),ve.unbindTexture()},this.initRenderTarget=function(E){He.get(E).__webglFramebuffer===void 0&&je.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?je.setTextureCube(E,0):E.isData3DTexture?je.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?je.setTexture2DArray(E,0):je.setTexture2D(E,0),ve.unbindTexture()},this.resetState=function(){j=0,z=0,G=null,ve.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}var e0={trailer:59};function Gc(i=256){let e=0,t=new Uint8Array(i);return{get buffer(){return t.buffer},reset(){e=0},bytesView(){return t.subarray(0,e)},bytes(){return t.slice(0,e)},writeByte(r){n(e+1),t[e]=r,e++},writeBytes(r,a=0,s=r.length){n(e+s);for(let o=0;o<s;o++)t[e++]=r[o+a]},writeBytesView(r,a=0,s=r.byteLength){n(e+s),t.set(r.subarray(a,a+s),e),e+=s}};function n(r){var a=t.length;if(a>=r)return;var s=1024*1024;r=Math.max(r,a*(a<s?2:1.125)>>>0),a!=0&&(r=Math.max(r,256));let o=t;t=new Uint8Array(r),e>0&&t.set(o.subarray(0,e),0)}}var Xa=12,Cl=5003,t0=[0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535];function n0(i,e,t,n,r=Gc(512),a=new Uint8Array(256),s=new Int32Array(Cl),o=new Int32Array(Cl)){let d=s.length,l=Math.max(2,n);a.fill(0),o.fill(0),s.fill(-1);let u=0,c=0,h=l+1,f=h,x=!1,v=f,m=(1<<v)-1,g=1<<h-1,y=g+1,w=g+2,M=0,T=t[0],R=0;for(let I=d;I<65536;I*=2)++R;R=8-R,r.writeByte(l),A(g);let _=t.length;for(let I=1;I<_;I++)e:{let N=t[I],F=(N<<Xa)+T,L=N<<R^T;if(s[L]===F){T=o[L];break e}let V=L===0?1:d-L;for(;s[L]>=0;)if(L-=V,L<0&&(L+=d),s[L]===F){T=o[L];break e}A(T),T=N,w<1<<Xa?(o[L]=w++,s[L]=F):(s.fill(-1),w=g+2,x=!0,A(g))}return A(T),A(y),r.writeByte(0),r.bytesView();function A(I){for(u&=t0[c],c>0?u|=I<<c:u=I,c+=v;c>=8;)a[M++]=u&255,M>=254&&(r.writeByte(M),r.writeBytesView(a,0,M),M=0),u>>=8,c-=8;if((w>m||x)&&(x?(v=f,m=(1<<v)-1,x=!1):(++v,m=v===Xa?1<<v:(1<<v)-1)),I==y){for(;c>0;)a[M++]=u&255,M>=254&&(r.writeByte(M),r.writeBytesView(a,0,M),M=0),u>>=8,c-=8;M>0&&(r.writeByte(M),r.writeBytesView(a,0,M),M=0)}}}var i0=n0;function Hc(i,e,t){return i<<8&63488|e<<2&992|t>>3}function Vc(i,e,t,n){return i>>4|e&240|(t&240)<<4|(n&240)<<8}function Wc(i,e,t){return i>>4<<8|e&240|t>>4}function Pr(i,e,t){return i<e?e:i>t?t:i}function Hr(i){return i*i}function Pl(i,e,t){var n=0,r=1e100;let a=i[e],s=a.cnt;a.ac;let o=a.rc,d=a.gc,l=a.bc;for(var u=a.fw;u!=0;u=i[u].fw){let h=i[u],f=h.cnt,x=s*f/(s+f);if(!(x>=r)){var c=0;c+=x*Hr(h.rc-o),!(c>=r)&&(c+=x*Hr(h.gc-d),!(c>=r)&&(c+=x*Hr(h.bc-l),!(c>=r)&&(r=c,n=u)))}}a.err=r,a.nn=n}function Ka(){return{ac:0,rc:0,gc:0,bc:0,cnt:0,nn:0,fw:0,bk:0,tm:0,mtm:0,err:0}}function r0(i,e){let t=e==="rgb444"?4096:65536,n=new Array(t),r=i.length;if(e==="rgba4444")for(let a=0;a<r;++a){let s=i[a],o=s>>24&255,d=s>>16&255,l=s>>8&255,u=s&255,c=Vc(u,l,d,o),h=c in n?n[c]:n[c]=Ka();h.rc+=u,h.gc+=l,h.bc+=d,h.ac+=o,h.cnt++}else if(e==="rgb444")for(let a=0;a<r;++a){let s=i[a],o=s>>16&255,d=s>>8&255,l=s&255,u=Wc(l,d,o),c=u in n?n[u]:n[u]=Ka();c.rc+=l,c.gc+=d,c.bc+=o,c.cnt++}else for(let a=0;a<r;++a){let s=i[a],o=s>>16&255,d=s>>8&255,l=s&255,u=Hc(l,d,o),c=u in n?n[u]:n[u]=Ka();c.rc+=l,c.gc+=d,c.bc+=o,c.cnt++}return n}function ho(i,e,t={}){let{format:n="rgb565",clearAlpha:r=!0,clearAlphaColor:a=0,clearAlphaThreshold:s=0,oneBitAlpha:o=!1}=t;if(!i||!i.buffer)throw new Error("quantize() expected RGBA Uint8Array data");if(!(i instanceof Uint8Array)&&!(i instanceof Uint8ClampedArray))throw new Error("quantize() expected RGBA Uint8Array data");let d=new Uint32Array(i.buffer),l=t.useSqrt!==!1,u=n==="rgba4444",c=r0(d,n),h=c.length,f=h-1,x=new Uint32Array(h+1);for(var v=0,m=0;m<h;++m){let P=c[m];if(P!=null){var g=1/P.cnt;u&&(P.ac*=g),P.rc*=g,P.gc*=g,P.bc*=g,c[v++]=P}}Hr(e)/v<.022&&(l=!1);for(var m=0;m<v-1;++m)c[m].fw=m+1,c[m+1].bk=m,l&&(c[m].cnt=Math.sqrt(c[m].cnt));l&&(c[m].cnt=Math.sqrt(c[m].cnt));var y,w,M;for(m=0;m<v;++m){Pl(c,m);var T=c[m].err;for(w=++x[0];w>1&&(M=w>>1,!(c[y=x[M]].err<=T));w=M)x[w]=y;x[w]=m}var R=v-e;for(m=0;m<R;){for(var _;;){var A=x[1];if(_=c[A],_.tm>=_.mtm&&c[_.nn].mtm<=_.tm)break;_.mtm==f?A=x[1]=x[x[0]--]:(Pl(c,A),_.tm=m);var T=c[A].err;for(w=1;(M=w+w)<=x[0]&&(M<x[0]&&c[x[M]].err>c[x[M+1]].err&&M++,!(T<=c[y=x[M]].err));w=M)x[w]=y;x[w]=A}var I=c[_.nn],N=_.cnt,F=I.cnt,g=1/(N+F);u&&(_.ac=g*(N*_.ac+F*I.ac)),_.rc=g*(N*_.rc+F*I.rc),_.gc=g*(N*_.gc+F*I.gc),_.bc=g*(N*_.bc+F*I.bc),_.cnt+=I.cnt,_.mtm=++m,c[I.bk].fw=I.fw,c[I.fw].bk=I.bk,I.mtm=f}let L=[];var V=0;for(m=0;;++V){let P=Pr(Math.round(c[m].rc),0,255),W=Pr(Math.round(c[m].gc),0,255),j=Pr(Math.round(c[m].bc),0,255),z=255;u&&(z=Pr(Math.round(c[m].ac),0,255),o&&(z=z<=(typeof o=="number"?o:127)?0:255),r&&z<=s&&(P=W=j=a,z=0));let G=u?[P,W,j,z]:[P,W,j];if(a0(L,G)||L.push(G),(m=c[m].fw)==0)break}return L}function a0(i,e){for(let t=0;t<i.length;t++){let n=i[t],r=n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2],a=n.length>=4&&e.length>=4?n[3]===e[3]:!0;if(r&&a)return!0}return!1}function fo(i,e,t="rgb565"){if(!i||!i.buffer)throw new Error("quantize() expected RGBA Uint8Array data");if(!(i instanceof Uint8Array)&&!(i instanceof Uint8ClampedArray))throw new Error("quantize() expected RGBA Uint8Array data");if(e.length>256)throw new Error("applyPalette() only works with 256 colors or less");let n=new Uint32Array(i.buffer),r=n.length,a=t==="rgb444"?4096:65536,s=new Uint8Array(r),o=new Array(a);if(t==="rgba4444")for(let d=0;d<r;d++){let l=n[d],u=l>>24&255,c=l>>16&255,h=l>>8&255,f=l&255,x=Vc(f,h,c,u),v=x in o?o[x]:o[x]=s0(f,h,c,u,e);s[d]=v}else{let d=t==="rgb444"?Wc:Hc;for(let l=0;l<r;l++){let u=n[l],c=u>>16&255,h=u>>8&255,f=u&255,x=d(f,h,c),v=x in o?o[x]:o[x]=o0(f,h,c,e);s[l]=v}}return s}function s0(i,e,t,n,r){let a=0,s=1e100;for(let o=0;o<r.length;o++){let d=r[o],l=d[3],u=di(l-n);if(u>s)continue;let c=d[0];if(u+=di(c-i),u>s)continue;let h=d[1];if(u+=di(h-e),u>s)continue;let f=d[2];u+=di(f-t),!(u>s)&&(s=u,a=o)}return a}function o0(i,e,t,n){let r=0,a=1e100;for(let s=0;s<n.length;s++){let o=n[s],d=o[0],l=di(d-i);if(l>a)continue;let u=o[1];if(l+=di(u-e),l>a)continue;let c=o[2];l+=di(c-t),!(l>a)&&(a=l,r=s)}return r}function di(i){return i*i}function po(i={}){let{initialCapacity:e=4096,auto:t=!0}=i,n=Gc(e),r=5003,a=new Uint8Array(256),s=new Int32Array(r),o=new Int32Array(r),d=!1;return{reset(){n.reset(),d=!1},finish(){n.writeByte(e0.trailer)},bytes(){return n.bytes()},bytesView(){return n.bytesView()},get buffer(){return n.buffer},get stream(){return n},writeHeader:l,writeFrame(u,c,h,f={}){let{transparent:x=!1,transparentIndex:v=0,delay:m=0,palette:g=null,repeat:y=0,colorDepth:w=8,dispose:M=-1}=f,T=!1;if(t?d||(T=!0,l(),d=!0):T=!!f.first,c=Math.max(0,Math.floor(c)),h=Math.max(0,Math.floor(h)),T){if(!g)throw new Error("First frame must include a { palette } option");c0(n,c,h,g,w),Nl(n,g),y>=0&&d0(n,y)}let R=Math.round(m/10);l0(n,M,R,x,v);let _=!!g&&!T;u0(n,c,h,_?g:null),_&&Nl(n,g),h0(n,u,c,h,w,a,s,o)}};function l(){jc(n,"GIF89a")}}function l0(i,e,t,n,r){i.writeByte(33),i.writeByte(249),i.writeByte(4),r<0&&(r=0,n=!1);var a,s;n?(a=1,s=2):(a=0,s=0),e>=0&&(s=e&7),s<<=2,i.writeByte(0|s|0|a),Jn(i,t),i.writeByte(r||0),i.writeByte(0)}function c0(i,e,t,n,r=8){let a=1,s=0,o=mo(n.length)-1,d=a<<7|r-1<<4|s<<3|o;Jn(i,e),Jn(i,t),i.writeBytes([d,0,0])}function d0(i,e){i.writeByte(33),i.writeByte(255),i.writeByte(11),jc(i,"NETSCAPE2.0"),i.writeByte(3),i.writeByte(1),Jn(i,e),i.writeByte(0)}function Nl(i,e){let t=1<<mo(e.length);for(let n=0;n<t;n++){let r=[0,0,0];n<e.length&&(r=e[n]),i.writeByte(r[0]),i.writeByte(r[1]),i.writeByte(r[2])}}function u0(i,e,t,n){if(i.writeByte(44),Jn(i,0),Jn(i,0),Jn(i,e),Jn(i,t),n){let r=0,a=0,s=mo(n.length)-1;i.writeByte(128|r|a|0|s)}else i.writeByte(0)}function h0(i,e,t,n,r=8,a,s,o){i0(t,n,e,r,i,a,s,o)}function Jn(i,e){i.writeByte(e&255),i.writeByte(e>>8&255)}function jc(i,e){for(var t=0;t<e.length;t++)i.writeByte(e.charCodeAt(t))}function mo(i){return Math.max(Math.ceil(Math.log2(i)),1)}const bn=200,bt=Math.PI/180;function At(i,e,t){return i+(e-i)*t}function f0(i,e,t){return{pelvisOffsetY:At(i.pelvisOffsetY,e.pelvisOffsetY,t),pelvisOffsetZ:At(i.pelvisOffsetZ??0,e.pelvisOffsetZ??0,t),pelvisPitch:At(i.pelvisPitch??0,e.pelvisPitch??0,t),pelvisRoll:At(i.pelvisRoll??0,e.pelvisRoll??0,t),torsoPitch:At(i.torsoPitch,e.torsoPitch,t),torsoTwist:At(i.torsoTwist,e.torsoTwist,t),torsoRoll:At(i.torsoRoll,e.torsoRoll,t),headPitch:At(i.headPitch,e.headPitch,t),leftArmLift:At(i.leftArmLift,e.leftArmLift,t),rightArmLift:At(i.rightArmLift,e.rightArmLift,t),leftArmOut:At(i.leftArmOut,e.leftArmOut,t),rightArmOut:At(i.rightArmOut,e.rightArmOut,t),leftArmRot:At(i.leftArmRot??0,e.leftArmRot??0,t),rightArmRot:At(i.rightArmRot??0,e.rightArmRot??0,t),leftElbowFlex:At(i.leftElbowFlex,e.leftElbowFlex,t),rightElbowFlex:At(i.rightElbowFlex,e.rightElbowFlex,t),leftHipFlex:At(i.leftHipFlex,e.leftHipFlex,t),rightHipFlex:At(i.rightHipFlex,e.rightHipFlex,t),leftHipOut:At(i.leftHipOut,e.leftHipOut,t),rightHipOut:At(i.rightHipOut,e.rightHipOut,t),leftKneeFlex:At(i.leftKneeFlex,e.leftKneeFlex,t),rightKneeFlex:At(i.rightKneeFlex,e.rightKneeFlex,t)}}function Xn(i,e,t,n=20){const r=t/2,a=[],s=6;for(let d=0;d<=s;d++){const l=d/s*(Math.PI/2);a.push(new Ve(Math.sin(l)*e,-r-Math.cos(l)*e))}a.push(new Ve((e+i)*.52,0));for(let d=0;d<=s;d++){const l=d/s*(Math.PI/2);a.push(new Ve(Math.cos(l)*i,r+Math.sin(l)*i))}const o=new oa(a,n);return o.computeVertexNormals(),o}class Mn{constructor(e,t=320){this.canvas=e,this.outCanvas=document.createElement("canvas"),this.outCanvas.width=bn,this.outCanvas.height=bn;const n=this.outCanvas.getContext("2d",{willReadFrequently:!0});if(!n)throw new Error("No se pudo inicializar el lienzo 2D para exportar GIF.");this.outCtx=n,this.renderer=new Qg({canvas:this.canvas,antialias:!0,preserveDrawingBuffer:!0,alpha:!1}),this.renderer.setSize(t,t,!1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Yl,this.renderer.toneMapping=$s,this.renderer.toneMappingExposure=1.12,this.scene=new Ou,this.scene.background=new rt(1054759),this.camera=new hn(34,1,.1,100);const r=new th(14742270,1976635,1.05);this.scene.add(r);const a=new Wa(16774635,1.85);a.position.set(2.4,4.2,3.4),a.castShadow=!0,a.shadow.mapSize.set(512,512),a.shadow.camera.near=.5,a.shadow.camera.far=14,a.shadow.camera.left=-2.6,a.shadow.camera.right=2.6,a.shadow.camera.top=3.2,a.shadow.camera.bottom=-1.5,a.shadow.bias=-.001,this.scene.add(a);const s=new Wa(9684477,.85);s.position.set(-3,2.2,1.8),this.scene.add(s);const o=new Wa(16708551,.95);o.position.set(0,2.8,-3.2),this.scene.add(o);const d=new ke(new oo(2.2,48),new Xt({color:1515571,roughness:.92,metalness:.04}));d.rotation.x=-Math.PI/2,d.receiveShadow=!0,this.scene.add(d);const l=new ke(new lo(1.45,1.49,48),new yc({color:3359061,side:yn}));l.rotation.x=-Math.PI/2,l.position.y=.002,this.scene.add(l);const u=new Xt({color:9741240,roughness:.46,metalness:.12}),c=new Xt({color:15680580,roughness:.42,metalness:.04}),h=new Xt({color:12131356,roughness:.5,metalness:.05}),f=new Xt({color:14870768,roughness:.48,metalness:.06}),x=new Xt({color:988970,roughness:.75,metalness:.05}),v=new Xt({color:13358561,roughness:.25,metalness:.85}),m=new Xt({color:4674921,roughness:.45,metalness:.65}),g=new Xt({color:1976635,roughness:.55,metalness:.25}),y=new Xt({color:988970,roughness:.65,metalness:.08}),w=new Xt({color:16347926,roughness:.45,metalness:.1}),M=new Xt({color:3718648,roughness:.3,metalness:.7}),T=new Xt({color:1976635,roughness:.85,metalness:.05}),R=new Xt({color:14427686,roughness:.35,metalness:.08}),_=()=>{const de=new vt,we=new ke(new jt(.015,.015,.2,12),v);we.rotation.z=Math.PI/2,de.add(we);for(const Le of[-.075,.075]){const Pe=new ke(new jt(.055,.055,.036,16),g);Pe.rotation.z=Math.PI/2,Pe.position.x=Le,Pe.castShadow=!0,de.add(Pe)}return de},A=()=>{const we=new vt,Le=new ke(new jt(.016,.016,1.22,14),v);Le.rotation.z=Math.PI/2,Le.castShadow=!0,we.add(Le);for(const Pe of[-1,1]){const qe=new ke(new jt(.145,.145,.042,22),g);qe.rotation.z=Math.PI/2,qe.position.x=Pe*(1.22*.42),qe.castShadow=!0,we.add(qe);const De=new ke(new jt(.148,.148,.012,22),w);De.rotation.z=Math.PI/2,De.position.x=Pe*(1.22*.42),we.add(De)}return we},I=()=>{const de=new vt,we=new ke(new vn(.088,18,14),g);we.scale.set(1,.92,1),we.position.y=-.09,we.castShadow=!0,de.add(we);const Le=new ke(new co(.052,.014,10,20,Math.PI),v);return Le.position.y=-.01,de.add(Le),de},N=()=>{const de=new vt,we=new ke(new Ut(.34,.07,1.16),y);we.position.set(0,.39,0),we.castShadow=!0,we.receiveShadow=!0,de.add(we);const Le=new ke(new Ut(.06,.045,1.04),m);Le.position.set(0,.33,0),de.add(Le);for(const Pe of[-.44,.44]){const qe=new ke(new Ut(.055,.34,.055),m);qe.position.set(0,.17,Pe),qe.castShadow=!0,de.add(qe);const De=new ke(new Ut(.38,.03,.07),g);De.position.set(0,.015,Pe),de.add(De)}return de},F=()=>{const de=new vt,we=2.18,Le=.62;for(const qe of[-1,1]){const De=new ke(new jt(.028,.032,we,14),m);De.position.set(qe*Le,we/2,0),De.castShadow=!0,de.add(De);const We=new ke(new Ut(.12,.03,.65),g);We.position.set(qe*Le,.015,0),de.add(We)}const Pe=new ke(new jt(.02,.02,Le*2+.08,16),v);return Pe.rotation.z=Math.PI/2,Pe.position.set(0,we,0),Pe.castShadow=!0,de.add(Pe),de},L=()=>{const de=new vt,we=new ke(new jt(.014,.014,.32,12),v);we.rotation.z=Math.PI/2,de.add(we);const Le=new ke(new jt(.095,.095,.042,24),g);Le.rotation.z=Math.PI/2,Le.castShadow=!0,de.add(Le);const Pe=new ke(new jt(.058,.058,.046,20),w);return Pe.rotation.z=Math.PI/2,de.add(Pe),de},V=new vt,P=new vt;P.position.set(0,.92,0),V.add(P);const W=new ke(Xn(.145,.148,.14,24),c);W.scale.set(1.16,1,.78),W.position.y=.01,W.castShadow=!0,P.add(W);const j=new ke(new jt(.144,.148,.042,24),h);j.scale.set(1.16,1,.78),j.position.y=.095,j.castShadow=!0,P.add(j);const z=new vt;z.position.set(0,.1,0),P.add(z);const G=new ke(Xn(.145,.132,.16,24),u);G.scale.set(1.12,1,.72),G.position.y=.08,G.castShadow=!0,z.add(G);const C=new vt;C.position.set(0,.14,0),z.add(C);const k=[new Ve(.001,0),new Ve(.132,.01),new Ve(.15,.08),new Ve(.172,.175),new Ve(.165,.22),new Ve(.125,.252),new Ve(.058,.282),new Ve(.001,.285)],K=new oa(k,26);K.computeVertexNormals();const ie=new ke(K,u);ie.scale.set(1.2,1,.74),ie.castShadow=!0,C.add(ie);const ae=new vt;ae.position.set(0,.275,.008),C.add(ae);const H=new ke(Xn(.047,.055,.062,18),u);H.position.y=.038,H.castShadow=!0,ae.add(H);const se=new vt;se.position.set(0,.078,.008),ae.add(se);const oe=new ke(new vn(.1,24,20),u);oe.scale.set(.86,1.08,.96),oe.position.y=.1,oe.castShadow=!0,se.add(oe);const Te=new ke(new vn(.066,18,14),u);Te.scale.set(.82,.85,.92),Te.position.set(0,.046,.022),Te.castShadow=!0,se.add(Te);const le=de=>{const we=new vt;we.position.set(de*.205,.215,0),C.add(we);const Le=new ke(new vn(.058,16,14),u);Le.scale.set(.95,1.08,.92),Le.castShadow=!0,we.add(Le);const Pe=new ke(Xn(.052,.041,.22,18),u);Pe.position.y=-.135,Pe.castShadow=!0,we.add(Pe);const qe=new vt;qe.position.set(0,-.275,0),we.add(qe);const De=new ke(new vn(.041,14,12),u);De.castShadow=!0,qe.add(De);const We=new ke(Xn(.042,.029,.2,18),u);We.position.y=-.12,We.castShadow=!0,qe.add(We);const ct=new vt;ct.position.set(0,-.245,0),qe.add(ct);const pt=new ke(new na(.026,.055,6,12),u);pt.scale.set(.68,1,1.15),pt.position.y=-.042,pt.castShadow=!0,ct.add(pt);const B=new ke(new vn(.054,16,14),R);B.scale.set(.95,1.18,1.02),B.position.y=-.045,B.visible=!1,B.castShadow=!0,ct.add(B);const Et=_();return Et.position.set(0,-.055,.015),Et.rotation.y=Math.PI/2,Et.visible=!1,ct.add(Et),{shoulder:we,elbow:qe,wrist:ct,hand:pt,glove:B,dumbbell:Et}},Ue=de=>{const we=new vt;we.position.set(de*.102,-.03,0),P.add(we);const Le=new ke(Xn(.088,.084,.14,20),c);Le.position.y=-.08,Le.castShadow=!0,we.add(Le);const Pe=new ke(Xn(.074,.054,.23,20),u);Pe.position.y=-.275,Pe.castShadow=!0,we.add(Pe);const qe=new vt;qe.position.set(0,-.43,0),we.add(qe);const De=new ke(new vn(.054,16,14),u);De.castShadow=!0,qe.add(De);const We=new ke(Xn(.058,.036,.31,20),u);We.position.y=-.195,We.castShadow=!0,qe.add(We);const ct=new vt;ct.position.set(0,-.39,0),qe.add(ct);const pt=new ke(new na(.04,.105,8,12),f);pt.rotation.x=Math.PI/2,pt.position.set(0,-.025,.042),pt.scale.set(1.02,1,.85),pt.castShadow=!0,ct.add(pt);const B=new ke(new Ut(.084,.02,.185),x);return B.position.set(0,-.048,.042),B.castShadow=!0,ct.add(B),{hip:we,knee:qe,ankle:ct,sole:B}};this.athlete={root:V,pelvis:P,spine:z,chest:C,neck:ae,head:se,leftArm:le(1),rightArm:le(-1),leftLeg:Ue(1),rightLeg:Ue(-1)},this.scene.add(this.athlete.root),this.propMat=new ke(new Ut(.9,.024,1.95),T),this.propMat.position.set(0,.012,0),this.propMat.receiveShadow=!0,this.scene.add(this.propMat),this.propBarbell=A(),this.scene.add(this.propBarbell),this.propKettlebell=I(),this.scene.add(this.propKettlebell),this.propBox=new ke(new Ut(.68,.38,.56),new Xt({color:3359061,roughness:.72,metalness:.1})),this.propBox.position.set(0,.19,-.18),this.propBox.castShadow=!0,this.propBox.receiveShadow=!0,this.scene.add(this.propBox),this.propBench=N(),this.scene.add(this.propBench),this.propPullupBar=F(),this.scene.add(this.propPullupBar),this.propAbWheel=L(),this.scene.add(this.propAbWheel),this.propCableTower=new vt;const $e=new ke(new Ut(.46,.04,.52),g);$e.position.set(0,.02,0),this.propCableTower.add($e);const Me=new ke(new Ut(.11,2.22,.11),m);Me.position.set(0,1.11,0),Me.castShadow=!0,this.propCableTower.add(Me);const me=new ke(new Ut(.28,.75,.14),g);me.position.set(0,.48,-.02),this.propCableTower.add(me),this.cableBoom=new ke(new Ut(.09,.07,.52),m),this.cableBoom.position.set(0,2.18,-.2),this.propCableTower.add(this.cableBoom),this.cableFootPlate=new ke(new Ut(.42,.18,.05),g),this.cableFootPlate.position.set(0,.11,-.22),this.cableFootPlate.rotation.x=-.22,this.propCableTower.add(this.cableFootPlate),this.cablePulleyWheel=new ke(new jt(.065,.065,.035,18),w),this.cablePulleyWheel.rotation.z=Math.PI/2,this.propCableTower.add(this.cablePulleyWheel),this.scene.add(this.propCableTower),this.cableLineMesh=new ke(new jt(.008,.008,1,8),M),this.scene.add(this.cableLineMesh),this.cableHandleGroup=new vt;const Ge=new ke(new jt(.015,.015,.42,12),v);Ge.rotation.z=Math.PI/2,this.cableHandleGroup.add(Ge);const $=new ke(new vn(.026,12,10),w);this.cableHandleGroup.add($),this.scene.add(this.cableHandleGroup)}getPostureBase(e){switch(e){case"supine":return{y:.12,z:-.18,pitchRad:-1.52,rollRad:0,rootYawRad:Math.PI/2};case"prone":return{y:.11,z:0,pitchRad:1.54,rollRad:0,rootYawRad:Math.PI/2};case"plank":return{y:.56,z:-.1,pitchRad:1.38,rollRad:0,rootYawRad:Math.PI/2};case"side_plank":return{y:.36,z:0,pitchRad:0,rollRad:-78*bt,rootYawRad:0};case"quadruped":return{y:.48,z:-.16,pitchRad:1.5,rollRad:0,rootYawRad:Math.PI/2};case"kneeling":return{y:.5,z:-.22,pitchRad:0,rollRad:0,rootYawRad:Math.PI/2};case"seated_row":case"seated":return{y:.16,z:-.34,pitchRad:0,rollRad:0,rootYawRad:0};case"seated_bench":return{y:.48,z:-.1,pitchRad:0,rollRad:0,rootYawRad:0};case"hanging":return{y:1.24,z:0,pitchRad:0,rollRad:0,rootYawRad:0};case"standing":default:return{y:.92,z:0,pitchRad:0,rollRad:0,rootYawRad:0}}}static isFloorPosture(e){return e==="supine"||e==="prone"||e==="plank"||e==="side_plank"||e==="quadruped"||e==="kneeling"||e==="seated_row"||e==="seated"}static getCameraTargetY(e){return e==="hanging"?1.18:e==="seated_bench"?.78:Mn.isFloorPosture(e)?.38:.95}static getPresetOrbit(e,t){const n=Mn.isFloorPosture(t),a=t==="hanging"?3.65:n?2.75:3.25;switch(e){case"front":return{yaw:0,pitch:n?.24:.12,distance:a};case"side":return{yaw:n?.12:Math.PI/2-.05,pitch:n?.2:.1,distance:a};case"low_side":return{yaw:.72,pitch:.2,distance:n?2.85:3.1};case"overhead":return{yaw:.24,pitch:1.05,distance:3.15};case"three_quarter":default:return{yaw:.56,pitch:n?.26:.15,distance:a}}}applyCamera(e){const t=Mn.getCameraTargetY(e.posture),n=Mn.getPresetOrbit(e.camera,e.posture),r=e.orbitYaw??n.yaw,a=Math.max(-.05,Math.min(1.38,e.orbitPitch??n.pitch)),s=Math.max(1.6,Math.min(5.2,e.orbitDistance??n.distance)),o=Math.cos(a),d=s*o*Math.sin(r),l=t+s*Math.sin(a),u=s*o*Math.cos(r);this.camera.position.set(d,Math.max(.18,l),u),this.camera.lookAt(0,t,0)}applyProps(e,t){const n=this.athlete,r=e==="cable_low"||e==="cable_mid"||e==="cable_high",a=e==="bench"||t==="seated_bench";this.propMat.visible=!a&&(e==="mat"||e==="ab_wheel"||t==="supine"||t==="prone"||t==="plank"||t==="side_plank"||t==="quadruped"||t==="kneeling"||t==="seated_row"||t==="seated"),t==="side_plank"?this.propMat.rotation.y=Math.PI/2:t==="standing"||t==="seated_row"||t==="seated"||t==="seated_bench"?this.propMat.rotation.y=0:this.propMat.rotation.y=Math.PI/2,this.propBarbell.visible=e==="barbell",this.propKettlebell.visible=e==="kettlebell",this.propBox.visible=e==="box",this.propBench.visible=a,this.propPullupBar.visible=e==="pullup_bar"||t==="hanging",this.propAbWheel.visible=e==="ab_wheel",a&&(t==="supine"?(this.propBench.rotation.y=Math.PI/2,this.propBench.position.set(-.22,0,0)):t==="standing"?(this.propBench.rotation.y=Math.PI/2,this.propBench.position.set(0,0,-.58)):(this.propBench.rotation.y=0,this.propBench.position.set(0,0,-.18))),this.propCableTower.visible=r,this.cableLineMesh.visible=r,this.cableHandleGroup.visible=r,r&&(this.propCableTower.rotation.y=0,e==="cable_low"?(this.propCableTower.position.set(0,0,.86),this.cablePulleyWheel.position.set(0,.24,-.09),this.cableBoom.visible=!1,this.cableFootPlate.visible=t==="seated_row"||t==="seated"):e==="cable_mid"?(this.propCableTower.position.set(0,0,.94),this.cablePulleyWheel.position.set(0,1.12,-.09),this.cableBoom.visible=!1,this.cableFootPlate.visible=!1):(this.propCableTower.position.set(0,0,.62),this.cablePulleyWheel.position.set(0,2.12,-.38),this.cableBoom.visible=!0,this.cableFootPlate.visible=!1));for(const s of[n.leftArm,n.rightArm])s.hand.visible=e!=="gloves",s.glove.visible=e==="gloves",s.dumbbell.visible=e==="dumbbells"}applyAutoGround(e){if(e.autoGround===!1||e.posture==="hanging"||e.prop==="pullup_bar")return;const t=this.athlete;t.root.updateMatrixWorld(!0);const n=[{obj:t.leftLeg.sole,radius:.012},{obj:t.rightLeg.sole,radius:.012},{obj:t.leftLeg.knee,radius:.052},{obj:t.rightLeg.knee,radius:.052},{obj:t.leftArm.elbow,radius:.042},{obj:t.rightArm.elbow,radius:.042},{obj:t.leftArm.hand,radius:.032},{obj:t.rightArm.hand,radius:.032},{obj:t.pelvis,radius:.11}],r=new X;let a=1/0;for(const o of n){o.obj.getWorldPosition(r);const d=r.y-o.radius;d<a&&(a=d)}if(!Number.isFinite(a))return;const s=this.propMat.visible?.024:.002;a<s?t.root.position.y+=s-a:Mn.isFloorPosture(e.posture)&&a>s+.01&&a<s+.35&&(t.root.position.y-=a-s)}updateDynamicCableAndProps(e,t){const n=this.athlete;n.root.updateMatrixWorld(!0);const r=new X,a=new X;n.leftArm.hand.getWorldPosition(r),n.rightArm.hand.getWorldPosition(a);const s=r.clone().add(a).multiplyScalar(.5);if((e.prop==="barbell"||e.prop==="bench"&&e.posture==="supine")&&(this.propBarbell.visible=e.prop==="barbell"||e.prop==="bench"&&e.posture==="supine"&&r.y>.45,this.propBarbell.visible&&(this.propBarbell.position.copy(s),this.propBarbell.position.y+=.01,this.propBarbell.rotation.y=t)),e.prop==="kettlebell"&&(this.propKettlebell.position.copy(s),this.propKettlebell.position.y-=.02),e.prop==="ab_wheel"&&(this.propAbWheel.position.copy(s),this.propAbWheel.position.y=Math.max(.11,s.y-.02),this.propAbWheel.rotation.y=t),e.prop==="cable_low"||e.prop==="cable_mid"||e.prop==="cable_high"){this.propCableTower.updateMatrixWorld(!0);const o=new X;this.cablePulleyWheel.getWorldPosition(o);const d=r.distanceTo(a),l=d>.55?r.z<a.z?r.clone():a.clone():s.clone();this.cableHandleGroup.position.copy(l);const u=Math.max(.18,Math.min(.58,d+.06));this.cableHandleGroup.scale.set(u/.42,1,1);const c=l.clone().sub(o),h=Math.max(.05,c.length()),f=o.clone().add(l).multiplyScalar(.5);this.cableLineMesh.position.copy(f),this.cableLineMesh.scale.set(1,h,1);const x=new X(0,1,0),v=new xi().setFromUnitVectors(x,c.normalize());this.cableLineMesh.quaternion.copy(v)}}applySpecAtProgress(e,t){const n=.5-.5*Math.cos(t*Math.PI*2),r=f0(e.poseA,e.poseB,n);this.applyPose(e,r)}applyStaticPose(e,t){this.applyPose(e,t==="A"?e.poseA:e.poseB)}applyPose(e,t){const n=this.athlete,r=this.getPostureBase(e.posture);n.root.position.set(0,0,0),n.root.rotation.set(0,r.rootYawRad,0),n.pelvis.position.set(0,r.y+t.pelvisOffsetY,r.z+(t.pelvisOffsetZ??0)),n.pelvis.rotation.order="YXZ",n.pelvis.rotation.set(r.pitchRad+(t.pelvisPitch??0)*bt,0,r.rollRad+(t.pelvisRoll??0)*bt),n.spine.rotation.order="YXZ",n.spine.rotation.set(t.torsoPitch*bt*.55,t.torsoTwist*bt*.55,t.torsoRoll*bt*.55),n.chest.rotation.order="YXZ",n.chest.rotation.set(t.torsoPitch*bt*.45,t.torsoTwist*bt*.45,t.torsoRoll*bt*.45),n.neck.rotation.set(0,0,0),n.head.rotation.set(t.headPitch*bt,0,0),n.leftArm.shoulder.rotation.order="XZY",n.leftArm.shoulder.rotation.set(-t.leftArmLift*bt,(t.leftArmRot??0)*bt,t.leftArmOut*bt),n.leftArm.elbow.rotation.order="XYZ",n.leftArm.elbow.rotation.set(-t.leftElbowFlex*bt,0,0),n.leftArm.wrist.rotation.set(0,0,0),n.rightArm.shoulder.rotation.order="XZY",n.rightArm.shoulder.rotation.set(-t.rightArmLift*bt,-(t.rightArmRot??0)*bt,-t.rightArmOut*bt),n.rightArm.elbow.rotation.order="XYZ",n.rightArm.elbow.rotation.set(-t.rightElbowFlex*bt,0,0),n.rightArm.wrist.rotation.set(0,0,0),n.leftLeg.hip.rotation.order="XZY",n.leftLeg.hip.rotation.set(-t.leftHipFlex*bt,0,t.leftHipOut*bt),n.leftLeg.knee.rotation.set(t.leftKneeFlex*bt,0,0),n.leftLeg.ankle.rotation.set(0,0,0),n.rightLeg.hip.rotation.order="XZY",n.rightLeg.hip.rotation.set(-t.rightHipFlex*bt,0,-t.rightHipOut*bt),n.rightLeg.knee.rotation.set(t.rightKneeFlex*bt,0,0),n.rightLeg.ankle.rotation.set(0,0,0),this.applyProps(e.prop,e.posture),this.applyAutoGround(e),this.updateDynamicCableAndProps(e,r.rootYawRad),this.applyCamera(e),this.renderer.render(this.scene,this.camera)}async exportGifDataUri(e){const n=Math.max(55,Math.min(140,e.frameDelayMs||80)),r=po();for(let h=0;h<18;h++){this.applySpecAtProgress(e,h/18),this.outCtx.clearRect(0,0,bn,bn),this.outCtx.drawImage(this.canvas,0,0,bn,bn);const x=this.outCtx.getImageData(0,0,bn,bn).data,v=ho(x,76),m=fo(x,v);r.writeFrame(m,bn,bn,{palette:v,delay:n})}r.finish();const a=r.bytes(),s=32768,o=[];for(let h=0;h<a.length;h+=s)o.push(String.fromCharCode(...a.subarray(h,h+s)));const l=`data:image/gif;base64,${btoa(o.join(""))}`,u=Math.max(1,Math.round(a.length/1024)),c=new Blob([new Uint8Array(a)],{type:"image/gif"});return{mediaData:l,sizeKb:u,blob:c}}dispose(){this.renderer.dispose()}}const p0=`${hd}://import?data=`;function qc(i){if(!i||typeof i!="object")return!1;const e=i;if(e.format!=="wkt"||e.version!==1||!Array.isArray(e.routines)||e.routines.length===0)return!1;for(const t of e.routines)if(typeof t!="object"||!t||typeof t.name!="string"||!Array.isArray(t.exercises))return!1;return!0}function m0(i){if(!i)return;const e=i.trim().toLowerCase();if(e)return Sn.find(t=>t.label.toLowerCase()===e||t.key.toLowerCase()===e.replace(/\s+/g,"_"))}function Ws(i){const e=(i.category||"Fitness").trim()||"Fitness",t=(i.sport||e).trim()||e;return{...i,category:e,sport:t,routines:i.routines.map(n=>{const r=(n.category||e).trim()||e,a=(n.sport||t).trim()||r;return{...n,category:r,sport:a,restBetweenRoutinesSeconds:Math.max(0,n.restBetweenRoutinesSeconds??0),exercises:n.exercises.map(s=>typeof s.mediaRef=="string"&&s.mediaRef.startsWith("pose3d:")?{...s}:Id(s))}})}}function g0(i){return{...i,routines:i.routines.map(e=>({...e,exercises:e.exercises.map(t=>{var l;const n=typeof t.mediaData=="string"&&t.mediaData.startsWith("data:image/"),r=t.mediaRef||t.mediaId,a=sa(r)||m0(t.name),{mediaData:s,mediaId:o,...d}=t;return a?d.mediaRef=a.mediaRef:typeof r=="string"&&r.startsWith("pose3d:")?d.mediaRef=r:n&&((l=t.name)!=null&&l.trim())?d.mediaRef=`pose3d:${t.name.trim()}`:delete d.mediaRef,d})}))}}async function x0(i){if(!i.routines.some(t=>t.exercises.some(n=>!n.mediaData&&typeof n.mediaRef=="string"&&n.mediaRef.startsWith("pose3d:")))||typeof document>"u")return i;try{const t=document.createElement("canvas");t.width=240,t.height=240;const n=new Mn(t,240),r=new Map,a=[];for(const s of i.routines){const o=[];for(const d of s.exercises)if(!d.mediaData&&typeof d.mediaRef=="string"&&d.mediaRef.startsWith("pose3d:")){const l=d.mediaRef.slice(7).trim()||d.name.trim()||"Sentadillas";let u=r.get(l);if(!u){const f=ji(l).spec;u=(await n.exportGifDataUri(f)).mediaData,r.set(l,u)}const{mediaRef:c,...h}=d;o.push({...h,mediaData:u})}else o.push(d);a.push({...s,exercises:o})}return n.dispose(),{...i,routines:a}}catch{return i}}function Xc(i){const e=g0(i),t=JSON.stringify(e);return Ad(t)}function b0(i){try{const e=Ed(i);if(!e)return null;const t=JSON.parse(e);return qc(t)?Ws(t):null}catch(e){return console.error("Failed to decode workout from URL:",e),null}}function Kc(i,e=window.location.origin+window.location.pathname,t=!0){const n=Xc(i),r=new URL(e);return r.searchParams.set("wkt",n),t&&r.searchParams.set("dl","1"),r.toString()}function Yc(i){const e=Xc(i);return`${p0}${e}`}function ua(i){const e=Math.max(1,i.roundCount||1),t=Math.max(0,i.workDurationSeconds||0)*e,n=Math.max(0,i.restBetweenRoundsSeconds||0)*(e-1),r=Math.max(0,i.restAfterExerciseSeconds||0),a=n+r;return{totalSeconds:t+a,workSeconds:t,restSeconds:a}}function tr(i){const e=Math.max(1,i.routineCycles||1),t=Math.max(0,i.prepareDurationSeconds||0),n=Math.max(0,i.restBetweenRoutinesSeconds||0)*Math.max(0,e-1);let r=0,a=0,s=0;for(const l of i.exercises){const u=ua(l);r+=u.workSeconds,a+=u.restSeconds,s+=Math.max(1,l.roundCount||1)}const o=r*e,d=a*e+t+n;return{totalSeconds:o+d,tutSeconds:o,restSeconds:d,totalRounds:s*e,exerciseCount:i.exercises.length}}function yt(i){const e=Math.max(0,Math.floor(i)),t=Math.floor(e/3600),n=Math.floor(e%3600/60),r=e%60,a=n.toString().padStart(2,"0"),s=r.toString().padStart(2,"0");return t>0?`${t.toString().padStart(2,"0")}:${a}:${s}`:`${a}:${s}`}function v0(i){const e=Math.max(0,Math.floor(i)),t=Math.floor(e/3600),n=Math.floor(e%3600/60),r=e%60;return t>0&&n>0&&r>0?`${t}h ${n}m ${r}s`:t>0&&n>0?`${t}h ${n}m`:t>0&&r>0?`${t}h ${r}s`:t>0?`${t}h`:n>0&&r>0?`${n}m ${r}s`:n>0?`${n}m`:`${r}s`}const Il=6,Nr=1080;function _0(i){return i?new Promise(e=>{const t=new Image;t.crossOrigin="anonymous";const n=setTimeout(()=>e(null),2e3);t.onload=()=>{clearTimeout(n),e(t)},t.onerror=()=>{clearTimeout(n),e(null)},t.src=i}):Promise.resolve(null)}function sn(i,e,t,n,r,a){i.beginPath(),i.moveTo(e+a,t),i.arcTo(e+n,t,e+n,t+r,a),i.arcTo(e+n,t+r,e,t+r,a),i.arcTo(e,t+r,e,t,a),i.arcTo(e,t,e+n,t,a),i.closePath()}function Ya(i,e,t){if(i.measureText(e).width<=t)return e;let n=e;for(;n.length>0&&i.measureText(`${n}...`).width>t;)n=n.slice(0,-1);return`${n}...`}function Ir(i,e,t,n,r,a,s){i.font="bold 22px system-ui, -apple-system, sans-serif";const d=i.measureText(e).width+32;return sn(i,t,n,d,44,22),i.fillStyle=r,i.fill(),i.lineWidth=2,i.strokeStyle=a,i.stroke(),i.fillStyle=s,i.textAlign="left",i.fillText(e,t+16,n+30),t+d}function Dr(i,e,t,n,r,a,s){i.font="bold 19px ui-monospace, SFMono-Regular, monospace";const d=i.measureText(e).width+22;return sn(i,t,n,d,36,8),i.fillStyle=r,i.fill(),i.lineWidth=1.5,i.strokeStyle=a,i.stroke(),i.fillStyle=s,i.textAlign="left",i.fillText(e,t+11,n+25),t+d}async function $c(i,e,t=0){const n=t>=0&&t<i.routines.length?t:0,r=i.routines[n];if(!r)return null;const a=r.exercises.slice(0,Il),s=await Promise.all(a.map(z=>_0(qs(z)))),o=Math.max(0,r.exercises.length-Il),d=!!(r.author&&r.author.trim());let l=610;d&&(l+=42),l+=a.length*136,o>0&&(l+=84),l+=86;const u=document.createElement("canvas");u.width=Nr,u.height=Math.round(l);const c=u.getContext("2d");if(!c)return null;c.fillStyle="#020617",c.fillRect(0,0,u.width,u.height);const h=32,f=h,x=h,v=Nr-h*2,m=l-h*2,g=c.createLinearGradient(0,x,0,x+m);g.addColorStop(0,"#0f172a"),g.addColorStop(1,"#020617"),sn(c,f,x,v,m,48),c.fillStyle=g,c.fill(),c.lineWidth=3,c.strokeStyle="rgba(16, 185, 129, 0.35)",c.stroke();const y=h+44,w=Nr-h-44;let M=h+48,T=y;T=Ir(c,e.previewBadge||"✨ Rutina Compartida",T,M,"rgba(16, 185, 129, 0.15)","rgba(16, 185, 129, 0.35)","#34d399")+14;const R=r.category||i.category,_=r.sport||i.sport;R&&(T=Ir(c,`🏷️ ${R}`,T,M,"#1e293b","#334155","#cbd5e1")+14),_&&(T=Ir(c,`🏅 ${_}`,T,M,"#1e293b","#334155","#67e8f9")+14),r.routineCycles>1&&Ir(c,`🔄 ${r.routineCycles}x ${e.cycles||e.cyclesLabel||"Ciclos"}`,T,M,"rgba(6, 182, 212, 0.2)","rgba(6, 182, 212, 0.35)","#67e8f9"),M+=86,c.font="900 54px system-ui, -apple-system, sans-serif",c.fillStyle="#ffffff",c.textAlign="left";const A=Ya(c,r.name||"Rutina",w-y);if(c.fillText(A,y,M),d){M+=42,c.font="600 26px system-ui, -apple-system, sans-serif",c.fillStyle="#94a3b8";const z=`👤 ${e.sharedBy||"Compartida por"}: ${r.author}`;c.fillText(Ya(c,z,w-y),y,M)}M+=40;const I=tr(r),N=18,F=(w-y-N*3)/4,L=130;[{label:(e.totalTime||"TIEMPO TOTAL").toUpperCase(),value:yt(I.totalSeconds),bg:"rgba(2, 6, 23, 0.9)",border:"#1e293b",labelColor:"#94a3b8",valColor:"#ffffff"},{label:(e.tut||"TRABAJO (TUT)").toUpperCase(),value:yt(I.tutSeconds),bg:"rgba(15, 77, 42, 0.45)",border:"rgba(16, 185, 129, 0.4)",labelColor:"#6ee7b7",valColor:"#34d399"},{label:(e.rest||"DESCANSO").toUpperCase(),value:yt(I.restSeconds),bg:"rgba(122, 13, 30, 0.45)",border:"rgba(244, 63, 94, 0.4)",labelColor:"#fda4af",valColor:"#fb7185"},{label:(e.totalRounds||"RONDAS TOTALES").toUpperCase(),value:`${I.totalRounds} (${I.exerciseCount})`,bg:"rgba(2, 6, 23, 0.9)",border:"#1e293b",labelColor:"#94a3b8",valColor:"#22d3ee"}].forEach((z,G)=>{const C=y+(F+N)*G;sn(c,C,M,F,L,28),c.fillStyle=z.bg,c.fill(),c.lineWidth=2.5,c.strokeStyle=z.border,c.stroke(),c.font="bold 18px system-ui, -apple-system, sans-serif",c.fillStyle=z.labelColor,c.textAlign="center",c.fillText(z.label,C+F/2,M+44),c.font="900 36px ui-monospace, SFMono-Regular, monospace",c.fillStyle=z.valColor,c.fillText(z.value,C+F/2,M+96)}),M+=L+36;const P=I.totalSeconds>0?Math.round(I.tutSeconds/I.totalSeconds*100):50,W=Math.max(0,100-P);c.font="bold 23px system-ui, -apple-system, sans-serif",c.fillStyle="#94a3b8",c.textAlign="left",c.fillText(e.workVsRestRatio||"Distribución Trabajo vs Descanso",y,M),c.fillStyle="#34d399",c.textAlign="right",c.fillText(`${P}% / ${W}%`,w,M),M+=16;const j=18;if(sn(c,y,M,w-y,j,9),c.fillStyle="#f43f5e",c.fill(),P>0){const z=Math.max(18,(w-y)*(P/100));sn(c,y,M,z,j,9),c.fillStyle="#10b981",c.fill()}if(M+=j+44,c.font="800 25px system-ui, -apple-system, sans-serif",c.fillStyle="#cbd5e1",c.textAlign="left",c.fillText(`${(e.exercisesList||"LISTA DE EJERCICIOS").toUpperCase()} (${r.exercises.length})`,y,M),r.prepareDurationSeconds>0){const z=`⏱️ ${e.prepareBadge||"Preparación"}: ${yt(r.prepareDurationSeconds)}`;c.font="bold 22px ui-monospace, SFMono-Regular, monospace";const G=c.measureText(z).width+28,C=w-G;sn(c,C,M-30,G,40,12),c.fillStyle="rgba(94, 58, 0, 0.55)",c.fill(),c.lineWidth=2,c.strokeStyle="rgba(245, 158, 11, 0.45)",c.stroke(),c.fillStyle="#fcd34d",c.textAlign="left",c.fillText(z,C+14,M-3)}if(M+=26,a.forEach((z,G)=>{sn(c,y,M,w-y,120,26),c.fillStyle="rgba(2, 6, 23, 0.82)",c.fill(),c.lineWidth=2,c.strokeStyle="#1e293b",c.stroke();const k=y+22,K=M+34;sn(c,k,K,52,52,14),c.fillStyle="rgba(16, 185, 129, 0.15)",c.fill(),c.lineWidth=2,c.strokeStyle="rgba(16, 185, 129, 0.35)",c.stroke(),c.font="900 24px system-ui, -apple-system, sans-serif",c.fillStyle="#34d399",c.textAlign="center",c.fillText(String(G+1),k+26,K+35);const ie=s[G];let ae=y+94;if(ie){const le=y+88,Ue=M+20,$e=80;c.save(),sn(c,le,Ue,$e,$e,18),c.fillStyle="#101827",c.fill(),c.clip(),c.drawImage(ie,le,Ue,$e,$e),c.restore(),sn(c,le,Ue,$e,$e,18),c.lineWidth=2,c.strokeStyle="#334155",c.stroke(),ae=y+186}c.font="bold 28px system-ui, -apple-system, sans-serif",c.fillStyle="#f1f5f9",c.textAlign="left";const H=w-ae-195;c.fillText(Ya(c,z.name||`Ejercicio ${G+1}`,H),ae,M+48);let se=ae;const oe=M+64;se=Dr(c,`🔄 ${z.roundCount} ${e.rounds||"Rondas"}`,se,oe,"#1e293b","#334155","#67e8f9")+10,se=Dr(c,`⚡ ${yt(z.workDurationSeconds)}`,se,oe,"rgba(15, 77, 42, 0.65)","rgba(16, 185, 129, 0.45)","#6ee7b7")+10,z.restBetweenRoundsSeconds>0&&(se=Dr(c,`💨 ${yt(z.restBetweenRoundsSeconds)}`,se,oe,"rgba(122, 13, 30, 0.65)","rgba(244, 63, 94, 0.45)","#fda4af")+10),z.restAfterExerciseSeconds>0&&Dr(c,`🛑 ${yt(z.restAfterExerciseSeconds)}`,se,oe,"rgba(94, 58, 0, 0.65)","rgba(245, 158, 11, 0.45)","#fcd34d");const Te=ua(z);c.font="bold 16px system-ui, -apple-system, sans-serif",c.fillStyle="#64748b",c.textAlign="right",c.fillText((e.subtotal||"SUBTOTAL").replace(":","").toUpperCase(),w-24,M+48),c.font="bold 26px ui-monospace, SFMono-Regular, monospace",c.fillStyle="#e2e8f0",c.fillText(yt(Te.totalSeconds),w-24,M+84),M+=136}),o>0){sn(c,y,M,w-y,68,20),c.fillStyle="#1e293b",c.fill(),c.lineWidth=2,c.strokeStyle="#334155",c.stroke(),c.font="bold 24px system-ui, -apple-system, sans-serif",c.fillStyle="#34d399",c.textAlign="center";const z=o===1?e.cardMoreOne||"+1 ejercicio más en la rutina completa...":(e.cardMoreMany||"+{n} ejercicios más en la rutina completa...").replace("{n}",String(o));c.fillText(z,(y+w)/2,M+42),M+=84}return c.font="21px system-ui, -apple-system, sans-serif",c.fillStyle="#64748b",c.textAlign="center",c.fillText(e.cardFooter||`${ft} • Abre el archivo .wkt adjunto en la App o en ${fd}`,Nr/2,M+26),new Promise(z=>{u.toBlob(G=>z(G),"image/png",1)})}const Vr=1440,$a=Vr*60,Fr=99;function S0(i){const e=[];(!i.name||!i.name.trim())&&e.push({field:"routine.name",message:"La rutina debe tener un nombre."}),(isNaN(i.routineCycles)||i.routineCycles<1||i.routineCycles>Fr)&&e.push({field:"routine.routineCycles",message:`Los ciclos globales deben estar entre 1 y ${Fr}.`});const t=i.restBetweenRoutinesSeconds??0;return(isNaN(t)||t<0||t>$a)&&e.push({field:"routine.restBetweenRoutinesSeconds",message:`El descanso entre ciclos debe estar entre 0s y ${Vr} minutos.`}),isNaN(i.prepareDurationSeconds)||i.prepareDurationSeconds<0?e.push({field:"routine.prepareDurationSeconds",message:"El tiempo de preparación debe ser un número válido mayor o igual a 0."}):i.prepareDurationSeconds>$a&&e.push({field:"routine.prepareDurationSeconds",message:`El tiempo de preparación no puede exceder ${Vr} minutos (24 horas).`}),!i.exercises||i.exercises.length===0?(e.push({field:"routine.exercises",message:"La rutina debe incluir al menos un ejercicio."}),{isValid:!1,errors:e}):(i.exercises.forEach((n,r)=>{const a=n.name?n.name.trim():"";a||e.push({field:"name",exerciseIndex:r,message:`El ejercicio #${r+1} debe tener un nombre.`}),(isNaN(n.roundCount)||n.roundCount<1||n.roundCount>Fr)&&e.push({field:"roundCount",exerciseIndex:r,message:`El ejercicio "${a||"#"+(r+1)}" debe tener entre 1 y ${Fr} rondas.`});const s=[{key:"workDurationSeconds",label:"Tiempo de trabajo",min:1},{key:"restBetweenRoundsSeconds",label:"Pausa entre rondas",min:0},{key:"restAfterExerciseSeconds",label:"Pausa final",min:0}];for(const o of s){const d=n[o.key];isNaN(d)||d<o.min?e.push({field:o.key,exerciseIndex:r,message:`El campo "${o.label}" del ejercicio "${a||"#"+(r+1)}" debe ser un número válido (mínimo ${o.min}s).`}):d>$a&&e.push({field:o.key,exerciseIndex:r,message:`El campo "${o.label}" del ejercicio "${a||"#"+(r+1)}" no puede superar ${Vr} minutos (24 horas).`})}}),{isValid:e.length===0,errors:e})}const y0=({metrics:i,t:e=Qn.es})=>p.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 my-4",children:[p.jsxs("div",{className:"bg-slate-800/80 border border-slate-700/60 rounded-xl p-3 flex items-center space-x-3",children:[p.jsx("div",{className:"p-2.5 rounded-lg bg-slate-700/50 text-white",children:p.jsx(No,{size:22})}),p.jsxs("div",{children:[p.jsx("p",{className:"text-xs text-slate-400 font-medium",children:e.totalTime}),p.jsx("p",{className:"text-xl font-bold text-white",children:yt(i.totalSeconds)})]})]}),p.jsxs("div",{className:"bg-[#0F4D2A]/40 border border-emerald-500/40 rounded-xl p-3 flex items-center space-x-3",children:[p.jsx("div",{className:"p-2.5 rounded-lg bg-emerald-500/20 text-emerald-400",children:p.jsx(pd,{size:22})}),p.jsxs("div",{children:[p.jsx("p",{className:"text-xs text-emerald-300 font-medium",children:e.tut}),p.jsx("p",{className:"text-xl font-bold text-emerald-400",children:yt(i.tutSeconds)})]})]}),p.jsxs("div",{className:"bg-[#7A0D1E]/40 border border-rose-500/40 rounded-xl p-3 flex items-center space-x-3",children:[p.jsx("div",{className:"p-2.5 rounded-lg bg-rose-500/20 text-rose-400",children:p.jsx(No,{size:22})}),p.jsxs("div",{children:[p.jsx("p",{className:"text-xs text-rose-300 font-medium",children:e.rest}),p.jsx("p",{className:"text-xl font-bold text-rose-400",children:yt(i.restSeconds)})]})]}),p.jsxs("div",{className:"bg-slate-800/80 border border-slate-700/60 rounded-xl p-3 flex items-center space-x-3",children:[p.jsx("div",{className:"p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400",children:p.jsx("span",{className:"font-bold text-base",children:"#"})}),p.jsxs("div",{children:[p.jsx("p",{className:"text-xs text-slate-400 font-medium",children:e.exercisesRoundsLabel||"Ejercicios / Rondas"}),p.jsxs("p",{className:"text-xl font-bold text-cyan-400",children:[i.exerciseCount," ",p.jsxs("span",{className:"text-xs text-slate-400",children:["(",i.totalRounds," r)"]})]})]})]})]});var hi={},Zc={},kn={};Object.defineProperty(kn,"__esModule",{value:!0});kn.loop=kn.conditional=kn.parse=void 0;var M0=function i(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:n;if(Array.isArray(t))t.forEach(function(s){return i(e,s,n,r)});else if(typeof t=="function")t(e,n,r,i);else{var a=Object.keys(t)[0];Array.isArray(t[a])?(r[a]={},i(e,t[a],n,r[a])):r[a]=t[a](e,n,r,i)}return n};kn.parse=M0;var w0=function(e,t){return function(n,r,a,s){t(n,r,a)&&s(n,e,r,a)}};kn.conditional=w0;var A0=function(e,t){return function(n,r,a,s){for(var o=[],d=n.pos;t(n,r,a);){var l={};if(s(n,e,r,l),n.pos===d)break;d=n.pos,o.push(l)}return o}};kn.loop=A0;var Rt={};Object.defineProperty(Rt,"__esModule",{value:!0});Rt.readBits=Rt.readArray=Rt.readUnsigned=Rt.readString=Rt.peekBytes=Rt.readBytes=Rt.peekByte=Rt.readByte=Rt.buildStream=void 0;var E0=function(e){return{data:e,pos:0}};Rt.buildStream=E0;var Jc=function(){return function(e){return e.data[e.pos++]}};Rt.readByte=Jc;var T0=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return function(t){return t.data[t.pos+e]}};Rt.peekByte=T0;var ha=function(e){return function(t){return t.data.subarray(t.pos,t.pos+=e)}};Rt.readBytes=ha;var R0=function(e){return function(t){return t.data.subarray(t.pos,t.pos+e)}};Rt.peekBytes=R0;var C0=function(e){return function(t){return Array.from(ha(e)(t)).map(function(n){return String.fromCharCode(n)}).join("")}};Rt.readString=C0;var P0=function(e){return function(t){var n=ha(2)(t);return e?(n[1]<<8)+n[0]:(n[0]<<8)+n[1]}};Rt.readUnsigned=P0;var N0=function(e,t){return function(n,r,a){for(var s=typeof t=="function"?t(n,r,a):t,o=ha(e),d=new Array(s),l=0;l<s;l++)d[l]=o(n);return d}};Rt.readArray=N0;var I0=function(e,t,n){for(var r=0,a=0;a<n;a++)r+=e[t+a]&&Math.pow(2,n-a-1);return r},D0=function(e){return function(t){for(var n=Jc()(t),r=new Array(8),a=0;a<8;a++)r[7-a]=!!(n&1<<a);return Object.keys(e).reduce(function(s,o){var d=e[o];return d.length?s[o]=I0(r,d.index,d.length):s[o]=r[d.index],s},{})}};Rt.readBits=D0;(function(i){Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var e=kn,t=Rt,n={blocks:function(h){for(var f=0,x=[],v=h.data.length,m=0,g=(0,t.readByte)()(h);g!==f&&g;g=(0,t.readByte)()(h)){if(h.pos+g>=v){var y=v-h.pos;x.push((0,t.readBytes)(y)(h)),m+=y;break}x.push((0,t.readBytes)(g)(h)),m+=g}for(var w=new Uint8Array(m),M=0,T=0;T<x.length;T++)w.set(x[T],M),M+=x[T].length;return w}},r=(0,e.conditional)({gce:[{codes:(0,t.readBytes)(2)},{byteSize:(0,t.readByte)()},{extras:(0,t.readBits)({future:{index:0,length:3},disposal:{index:3,length:3},userInput:{index:6},transparentColorGiven:{index:7}})},{delay:(0,t.readUnsigned)(!0)},{transparentColorIndex:(0,t.readByte)()},{terminator:(0,t.readByte)()}]},function(c){var h=(0,t.peekBytes)(2)(c);return h[0]===33&&h[1]===249}),a=(0,e.conditional)({image:[{code:(0,t.readByte)()},{descriptor:[{left:(0,t.readUnsigned)(!0)},{top:(0,t.readUnsigned)(!0)},{width:(0,t.readUnsigned)(!0)},{height:(0,t.readUnsigned)(!0)},{lct:(0,t.readBits)({exists:{index:0},interlaced:{index:1},sort:{index:2},future:{index:3,length:2},size:{index:5,length:3}})}]},(0,e.conditional)({lct:(0,t.readArray)(3,function(c,h,f){return Math.pow(2,f.descriptor.lct.size+1)})},function(c,h,f){return f.descriptor.lct.exists}),{data:[{minCodeSize:(0,t.readByte)()},n]}]},function(c){return(0,t.peekByte)()(c)===44}),s=(0,e.conditional)({text:[{codes:(0,t.readBytes)(2)},{blockSize:(0,t.readByte)()},{preData:function(h,f,x){return(0,t.readBytes)(x.text.blockSize)(h)}},n]},function(c){var h=(0,t.peekBytes)(2)(c);return h[0]===33&&h[1]===1}),o=(0,e.conditional)({application:[{codes:(0,t.readBytes)(2)},{blockSize:(0,t.readByte)()},{id:function(h,f,x){return(0,t.readString)(x.blockSize)(h)}},n]},function(c){var h=(0,t.peekBytes)(2)(c);return h[0]===33&&h[1]===255}),d=(0,e.conditional)({comment:[{codes:(0,t.readBytes)(2)},n]},function(c){var h=(0,t.peekBytes)(2)(c);return h[0]===33&&h[1]===254}),l=[{header:[{signature:(0,t.readString)(3)},{version:(0,t.readString)(3)}]},{lsd:[{width:(0,t.readUnsigned)(!0)},{height:(0,t.readUnsigned)(!0)},{gct:(0,t.readBits)({exists:{index:0},resolution:{index:1,length:3},sort:{index:4},size:{index:5,length:3}})},{backgroundColorIndex:(0,t.readByte)()},{pixelAspectRatio:(0,t.readByte)()}]},(0,e.conditional)({gct:(0,t.readArray)(3,function(c,h){return Math.pow(2,h.lsd.gct.size+1)})},function(c,h){return h.lsd.gct.exists}),{frames:(0,e.loop)([r,o,d,a,s],function(c){var h=(0,t.peekByte)()(c);return h===33||h===44})}],u=l;i.default=u})(Zc);var fa={};Object.defineProperty(fa,"__esModule",{value:!0});fa.deinterlace=void 0;var F0=function(e,t){for(var n=new Array(e.length),r=e.length/t,a=function(h,f){var x=e.slice(f*t,(f+1)*t);n.splice.apply(n,[h*t,t].concat(x))},s=[0,4,2,1],o=[8,8,4,2],d=0,l=0;l<4;l++)for(var u=s[l];u<r;u+=o[l])a(u,d),d++;return n};fa.deinterlace=F0;var pa={};Object.defineProperty(pa,"__esModule",{value:!0});pa.lzw=void 0;var L0=function(e,t,n){var r=4096,a=-1,s=n,o,d,l,u,c,h,f,R,x,v,T,m,_,A,N,I,g=new Array(n),y=new Array(r),w=new Array(r),M=new Array(r+1);for(m=e,d=1<<m,c=d+1,o=d+2,f=a,u=m+1,l=(1<<u)-1,x=0;x<d;x++)y[x]=0,w[x]=x;var T,R,_,A,I,N;for(T=R=_=A=I=N=0,v=0;v<s;){if(A===0){if(R<u){T+=t[N]<<R,R+=8,N++;continue}if(x=T&l,T>>=u,R-=u,x>o||x==c)break;if(x==d){u=m+1,l=(1<<u)-1,o=d+2,f=a;continue}if(f==a){M[A++]=w[x],f=x,_=x;continue}for(h=x,x==o&&(M[A++]=_,x=f);x>d;)M[A++]=w[x],x=y[x];_=w[x]&255,M[A++]=_,o<r&&(y[o]=f,w[o]=_,o++,!(o&l)&&o<r&&(u++,l+=o)),f=h}A--,g[I++]=M[A],v++}for(v=I;v<s;v++)g[v]=0;return g};pa.lzw=L0;Object.defineProperty(hi,"__esModule",{value:!0});var Qc=hi.decompressFrames=hi.decompressFrame=ed=hi.parseGIF=void 0,U0=G0(Zc),O0=kn,B0=Rt,k0=fa,z0=pa;function G0(i){return i&&i.__esModule?i:{default:i}}var H0=function(e){var t=new Uint8Array(e);return(0,O0.parse)((0,B0.buildStream)(t),U0.default)},ed=hi.parseGIF=H0,V0=function(e){for(var t=e.pixels.length,n=new Uint8ClampedArray(t*4),r=0;r<t;r++){var a=r*4,s=e.pixels[r],o=e.colorTable[s]||[0,0,0];n[a]=o[0],n[a+1]=o[1],n[a+2]=o[2],n[a+3]=s!==e.transparentIndex?255:0}return n},td=function(e,t,n){if(!e.image){console.warn("gif frame does not have associated image.");return}var r=e.image,a=r.descriptor.width*r.descriptor.height,s=(0,z0.lzw)(r.data.minCodeSize,r.data.blocks,a);r.descriptor.lct.interlaced&&(s=(0,k0.deinterlace)(s,r.descriptor.width));var o={pixels:s,dims:{top:e.image.descriptor.top,left:e.image.descriptor.left,width:e.image.descriptor.width,height:e.image.descriptor.height}};return r.descriptor.lct&&r.descriptor.lct.exists?o.colorTable=r.lct:o.colorTable=t,e.gce&&(o.delay=(e.gce.delay||10)*10,o.disposalType=e.gce.extras.disposal,e.gce.extras.transparentColorGiven&&(o.transparentIndex=e.gce.transparentColorIndex)),n&&(o.patch=V0(o)),o};hi.decompressFrame=td;var W0=function(e,t){return e.frames.filter(function(n){return n.image}).map(function(n){return td(n,e.gct,t)})};Qc=hi.decompressFrames=W0;const j0=240,q0=220,Dl=180,Fl=85,X0=240*1024,K0=280*1024,Za=60;function Y0(i){if(i.length<6)return!1;const e=String.fromCharCode(i[0],i[1],i[2],i[3],i[4],i[5]);return e==="GIF87a"||e==="GIF89a"}function $0(i){const t=[];for(let n=0;n<i.length;n+=32768){const r=i.subarray(n,n+32768);t.push(String.fromCharCode(...r))}return btoa(t.join(""))}function nd(i,e,t){if(i<=0||e<=0)return{width:t,height:t};if(i<=t&&e<=t)return{width:i,height:e};const n=Math.min(t/i,t/e);return{width:Math.max(1,Math.round(i*n)),height:Math.max(1,Math.round(e*n))}}function Z0(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e;const r=n.getContext("2d",{willReadFrequently:!0});if(!r)return[];const a=document.createElement("canvas"),s=a.getContext("2d");if(!s)return[];const o=[];let d=0;for(let h=0;h<t.length;h++){const f=t[h].delay&&t[h].delay>0?t[h].delay:100,x=Math.max(f,20);h===0?(o.push({frameIdx:0,delayMs:x}),d=0):(d+=x,(d>=Fl||h===t.length-1)&&(o.push({frameIdx:h,delayMs:d}),d=0))}let l;if(o.length>Za){l=new Map;const h=o.length/Za;for(let f=0;f<Za;f++){const x=Math.floor(f*h),v=Math.min(o.length,Math.floor((f+1)*h));let m=0;for(let g=x;g<v;g++)m+=o[g].delayMs;l.set(o[x].frameIdx,Math.max(Fl,m))}}else l=new Map(o.map(h=>[h.frameIdx,h.delayMs]));const u=[];let c=null;for(let h=0;h<t.length;h++){const f=t[h],{width:x,height:v,left:m,top:g}=f.dims;if(f.disposalType===3&&(c=r.getImageData(0,0,i,e)),x>0&&v>0&&f.patch&&f.patch.length===x*v*4){a.width=x,a.height=v;const w=new ImageData(new Uint8ClampedArray(f.patch),x,v);s.putImageData(w,0,0),r.drawImage(a,m,g)}const y=l.get(h);if(y!==void 0){const w=document.createElement("canvas");w.width=i,w.height=e;const M=w.getContext("2d");M&&(M.fillStyle="#0F172A",M.fillRect(0,0,i,e),M.drawImage(n,0,0),u.push({canvas:w,delayMs:y}))}f.disposalType===2?r.clearRect(m,g,x,v):f.disposalType===3&&c&&(r.putImageData(c,0,0),c=null)}return u}function Ja(i,e,t,n,r,a){const{width:s,height:o}=nd(e,t,n),d=document.createElement("canvas");d.width=s,d.height=o;const l=d.getContext("2d",{willReadFrequently:!0});if(!l)return null;const u=po();let c=0;for(let h=0;h<i.length;h+=a){const f=i[h];let x=f.delayMs;if(a>1)for(let y=h+1;y<Math.min(h+a,i.length);y++)x+=i[y].delayMs;l.fillStyle="#0F172A",l.fillRect(0,0,s,o),l.drawImage(f.canvas,0,0,s,o);const v=l.getImageData(0,0,s,o).data,m=ho(v,r,{format:"rgb565"}),g=fo(v,m,"rgb565");u.writeFrame(g,s,o,{palette:m,delay:x,repeat:c===0?0:void 0}),c++}return c===0?null:(u.finish(),u.bytes())}async function J0(i){const e=URL.createObjectURL(i);try{const t=await new Promise((u,c)=>{const h=new Image;h.onload=()=>u(h),h.onerror=()=>c(new Error("No se pudo decodificar la imagen.")),h.src=e}),{width:n,height:r}=nd(t.naturalWidth||t.width,t.naturalHeight||t.height,j0),a=document.createElement("canvas");a.width=n,a.height=r;const s=a.getContext("2d");if(!s)throw new Error("Canvas no disponible.");s.fillStyle="#0F172A",s.fillRect(0,0,n,r),s.drawImage(t,0,0,n,r);let o=a.toDataURL("image/webp",.8);o.startsWith("data:image/webp")||(o=a.toDataURL("image/jpeg",.82));const d=o.slice(o.indexOf("base64,")+7).length,l=Math.max(1,Math.round(d*3/4/1024));return{mediaData:o,sizeKb:l,isAnimated:!1}}finally{URL.revokeObjectURL(e)}}async function Q0(i){const e=await i.arrayBuffer(),t=new Uint8Array(e);if(Y0(t)||i.type==="image/gif")try{const r=ed(e),a=Qc(r,!0);if(a.length>1){const s=r.lsd.width||a[0].dims.width,o=r.lsd.height||a[0].dims.height,d=Z0(s,o,a);if(d.length>1){let l=Ja(d,s,o,q0,64,1);if(l&&l.length>X0&&(l=Ja(d,s,o,Dl,32,1)),l&&l.length>K0&&(l=Ja(d,s,o,Dl,32,2)),l&&l.length>0){const u=`data:image/gif;base64,${$0(l)}`,c=Math.max(1,Math.round(l.length/1024));return{mediaData:u,sizeKb:c,isAnimated:!0}}}}}catch(r){console.warn("Fallo al re-codificar GIF en navegador, usando modo estático:",r)}return J0(i)}const ra="gemini_user_api_key",Ll="https://aistudio.google.com/apikey",ex="https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",tx="https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent",Ul=220,id=550;class Ot extends Error{constructor(e,t,n,r){super(t),this.name="GeminiGeneratorError",this.code=e,this.httpStatus=n,this.detail=r}}function Qa(){try{return(localStorage.getItem(ra)||"").trim()}catch{return""}}function Ol(i){const e=i.trim();try{e?localStorage.setItem(ra,e):localStorage.removeItem(ra)}catch{}return e}function nx(){try{localStorage.removeItem(ra)}catch{}}function ix(i,e){var a,s;const t=((a=e==null?void 0:e.error)==null?void 0:a.message)||"",n=(((s=e==null?void 0:e.error)==null?void 0:s.status)||"").toUpperCase(),r=t.toLowerCase();return i===401||i===403||n==="PERMISSION_DENIED"||n==="UNAUTHENTICATED"||r.includes("api key not valid")||r.includes("api_key_invalid")||r.includes("invalid api key")?new Ot("INVALID_API_KEY","Invalid or unauthorized Gemini API Key.",i,t):i===429||n==="RESOURCE_EXHAUSTED"||r.includes("quota")||r.includes("rate limit")?new Ot("QUOTA_EXCEEDED","Gemini API quota exceeded (429).",i,t):r.includes("safety")||r.includes("blocked")||r.includes("prohibited")?new Ot("SAFETY_BLOCKED","Request blocked by Gemini safety filters.",i,t):new Ot("API_ERROR",t||`Gemini API HTTP ${i}`,i,t)}function rx(i){var n,r,a;const e=(n=i.promptFeedback)==null?void 0:n.blockReason;if(e&&e!=="BLOCK_REASON_UNSPECIFIED")throw new Ot("SAFETY_BLOCKED",`Blocked by safety filter: ${e}`,void 0,e);const t=(a=(r=i.candidates)==null?void 0:r[0])==null?void 0:a.finishReason;if(t==="SAFETY"||t==="IMAGE_SAFETY"||t==="PROHIBITED_CONTENT"||t==="BLOCKLIST"||t==="SPII")throw new Ot("SAFETY_BLOCKED",`Generation stopped by safety filter: ${t}`,void 0,t)}async function rd(i,e){let t;try{t=await fetch(i,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)})}catch(r){throw new Ot("NETWORK_ERROR",r instanceof Error?r.message:"Network error contacting Gemini API.")}let n=null;try{n=await t.json()}catch{n=null}if(!t.ok)throw ix(t.status,n);if(!n)throw new Ot("API_ERROR","Empty response from Gemini API.",t.status);return rx(n),n}async function ax(i,e){var d,l,u;const t=e.trim();if(!t)throw new Ot("EMPTY_API_KEY","Gemini API Key is empty.");const n=i.trim();if(!n)throw new Ot("EMPTY_DESCRIPTION","Exercise description is empty.");const r=`${ex}?key=${encodeURIComponent(t)}`,a=["You are an expert biomechanics and fitness illustration director.","Translate the following exercise description into clear English and expand it with strict anatomical and biomechanical precision for a 2-step side-by-side fitness vector illustration.","Explicitly specify:","1) Exact support/contact points (hands, forearms, knees, feet, bench, mat, floor, bar, or cable).","2) Exact joint angles and limb positions for the LEFT frame (starting/bottom position) and the RIGHT frame (peak/top contracted position).","3) Exact unilateral left/right side if applicable, plus clear side-profile camera perspective so the movement is unmistakable.","4) Equipment position remaining completely stationary between both frames.","Output ONLY the concise English description (2 to 4 plain sentences). No markdown, no bullet points, no headings, no quotes.",`User exercise description: ${n}`].join(`
`),o=(((u=(l=(d=(await rd(r,{contents:[{parts:[{text:a}]}],generationConfig:{temperature:.3,maxOutputTokens:280}})).candidates)==null?void 0:d[0])==null?void 0:l.content)==null?void 0:u.parts)||[]).map(c=>c.text||"").join(" ").replace(/\s+/g," ").trim();if(!o)throw new Ot("API_ERROR","Gemini did not return an optimized prompt.");return o}async function sx(i,e){var u,c,h,f,x,v,m;const t=e.trim();if(!t)throw new Ot("EMPTY_API_KEY","Gemini API Key is empty.");const n=`Clean flat vector fitness illustration on a pure solid white background (#FFFFFF). Side-by-side 2-step sequence (left frame: starting/bottom position, right frame: peak/top position) of the exact same athletic person wearing dark blue t-shirt and grey shorts performing: ${i}. Strict biomechanical accuracy, identical character proportions, clothing, and equipment position in both halves, no text, no arrows, no watermarks.`,r=`${tx}?key=${encodeURIComponent(t)}`,s=((h=(c=(u=(await rd(r,{contents:[{parts:[{text:n}]}],generationConfig:{responseModalities:["IMAGE"],imageConfig:{aspectRatio:"16:9"}}})).candidates)==null?void 0:u[0])==null?void 0:c.content)==null?void 0:h.parts)||[],o=s.find(g=>{var y,w;return((y=g.inlineData)==null?void 0:y.data)||((w=g.inline_data)==null?void 0:w.data)}),d=((f=o==null?void 0:o.inlineData)==null?void 0:f.data)||((x=o==null?void 0:o.inline_data)==null?void 0:x.data),l=((v=o==null?void 0:o.inlineData)==null?void 0:v.mimeType)||((m=o==null?void 0:o.inline_data)==null?void 0:m.mime_type)||"image/png";if(!d){const g=s.map(y=>y.text||"").join(" ").trim();throw new Ot("NO_IMAGE_RETURNED",g||"Gemini did not return an image.",void 0,g||void 0)}return{base64:d,mimeType:l}}function ox(i){return new Promise((e,t)=>{const n=new Image;n.onload=()=>e(n),n.onerror=()=>t(new Ot("NO_IMAGE_RETURNED","Could not decode returned image.")),n.src=i})}function Bl(i,e,t,n,r){const a=document.createElement("canvas");a.width=r,a.height=r;const s=a.getContext("2d",{willReadFrequently:!0});if(!s)throw new Ot("API_ERROR","Canvas 2D context unavailable.");s.fillStyle="#FFFFFF",s.fillRect(0,0,r,r);const d=r-4*2,l=Math.min(d/Math.max(1,t),d/Math.max(1,n)),u=Math.max(1,Math.round(t*l)),c=Math.max(1,Math.round(n*l)),h=Math.round((r-u)/2),f=Math.round((r-c)/2);return s.imageSmoothingEnabled=!0,s.imageSmoothingQuality="high",s.drawImage(i,e,0,t,n,h,f,u,c),a}async function lx(i,e="image/png"){const t=`data:${e};base64,${i}`,n=await ox(t),r=n.naturalWidth||n.width,a=n.naturalHeight||n.height;if(r<2||a<2)throw new Ot("NO_IMAGE_RETURNED","Generated sprite sheet has invalid dimensions.");const s=Math.floor(r/2),o=r-s,d=Bl(n,0,s,a,Ul),l=Bl(n,s,o,a,Ul);return{leftCanvas:d,rightCanvas:l,leftDataUrl:d.toDataURL("image/png"),rightDataUrl:l.toDataURL("image/png"),spriteSheetDataUrl:t}}function cx(i){const t=[];for(let n=0;n<i.length;n+=32768){const r=i.subarray(n,n+32768);t.push(String.fromCharCode(...r))}return btoa(t.join(""))}function ad(i,e){const t=Math.max(200,Math.min(1500,Math.round((e==null?void 0:e.delayMs)??id))),n=e!=null&&e.swapOrder?[i.rightCanvas,i.leftCanvas]:[i.leftCanvas,i.rightCanvas],r=po();for(let u=0;u<n.length;u++){const c=n[u],h=c.getContext("2d",{willReadFrequently:!0});if(!h)throw new Ot("API_ERROR","Canvas 2D context unavailable.");const x=h.getImageData(0,0,c.width,c.height).data,v=ho(x,96),m=fo(x,v);r.writeFrame(m,c.width,c.height,{palette:v,delay:t,repeat:u===0?0:void 0})}r.finish();const a=r.bytes(),o=`data:image/gif;base64,${cx(a)}`,d=Math.max(1,Math.round(a.length/1024)),l=new Blob([new Uint8Array(a)],{type:"image/gif"});return{mediaData:o,blob:l,sizeKb:d}}async function dx(i){const{description:e,apiKey:t,delayMs:n=id,onStageChange:r}=i;r==null||r("optimizing");const a=await ax(e,t);r==null||r("drawing");const s=await sx(a,t);r==null||r("creating_gif");const o=await lx(s.base64,s.mimeType),d=ad(o,{delayMs:n,swapOrder:!1});return{englishPrompt:a,frames:o,gif:d}}function es(i,e){if(i instanceof Ot)switch(i.code){case"EMPTY_API_KEY":return e.geminiErrEmptyKey||"Ingresa y guarda tu Gemini API Key antes de generar.";case"EMPTY_DESCRIPTION":return e.geminiErrEmptyDesc||"Escribe una descripción del ejercicio antes de generar.";case"INVALID_API_KEY":return e.geminiErrInvalidKey||"API Key inválida o sin permisos. Verifica tu clave en Google AI Studio.";case"QUOTA_EXCEEDED":return e.geminiErrQuota||"Cuota de Gemini excedida (429). Espera unos segundos o revisa tus límites en Google AI Studio.";case"SAFETY_BLOCKED":return e.geminiErrSafety||"La solicitud fue bloqueada por el filtro de seguridad de Gemini. Reformula la postura en términos deportivos.";case"NO_IMAGE_RETURNED":return e.geminiErrNoImage||"Gemini no devolvió ninguna imagen para esta descripción. Intenta detallar mejor la posición inicial y final.";case"NETWORK_ERROR":return e.geminiErrNetwork||"Error de red al conectar con la API de Google Gemini. Verifica tu conexión a internet.";default:{const t=e.geminiErrGeneric||"Error de la API de Google Gemini";return i.detail?`${t}: ${i.detail}`:`${t}: ${i.message}`}}return i instanceof Error&&i.message?i.message:e.geminiErrGeneric||"Error inesperado al generar el GIF con Gemini."}const ux=({initialExerciseName:i,initialSaveAsName:e,standalone:t=!1,t:n=Qn.es,onApplyGif:r})=>{const a=ce.useRef(null),[s,o]=ce.useState(()=>Qa()),[d,l]=ce.useState(()=>Qa()),[u,c]=ce.useState(()=>!Qa()),[h,f]=ce.useState(null),[x,v]=ce.useState(i.trim()||""),[m,g]=ce.useState((e??i).trim()||""),[y,w]=ce.useState("idle"),[M,T]=ce.useState(null),[R,_]=ce.useState(null),[A,I]=ce.useState(null),[N,F]=ce.useState(""),[L,V]=ce.useState(null),[P,W]=ce.useState(550),[j,z]=ce.useState(!1);ce.useEffect(()=>{const me=i.trim();me&&(v(me),g((e??me).trim()))},[i,e]);const G=ce.useMemo(()=>[n.geminiEx1,n.geminiEx2,n.geminiEx3,n.geminiEx4].filter(me=>!!(me&&me.trim())),[n]),C=y!=="idle",k=()=>{var $;const me=d.trim();if(!me){T(n.geminiErrEmptyKey||"Ingresa y guarda tu Gemini API Key antes de generar."),($=a.current)==null||$.focus();return}const Ge=Ol(me);o(Ge),l(Ge),c(!1),T(null),f(n.geminiKeySavedNotice||"✅ API Key guardada en este navegador."),window.setTimeout(()=>f(null),3e3)},K=()=>{nx(),o(""),l(""),c(!0),f(null)},ie=()=>{const me=m.trim();if(me)return me;const Ge=x.trim().slice(0,48);return Ge||i.trim()||"Ejercicio IA"},ae=async me=>{const Ge=x.trim(),$=(s||d).trim();if(!$){c(!0),T(n.geminiErrEmptyKey||"Ingresa y guarda tu Gemini API Key antes de generar."),window.setTimeout(()=>{var de;return(de=a.current)==null?void 0:de.focus()},40);return}if($!==s&&(Ol($),o($),c(!1)),!Ge){T(n.geminiErrEmptyDesc||"Escribe una descripción del ejercicio antes de generar.");return}m.trim()||g(Ge.slice(0,48)),T(null),_(null);try{const de=await dx({description:Ge,apiKey:$,delayMs:P,onStageChange:we=>w(we)});I(de.frames),F(de.englishPrompt),z(!1),V(de.gif),_(`${n.geminiGeneratedNotice||"✅ GIF generado con Gemini"} (${de.gif.sizeKb} KB)`)}catch(de){T(es(de,n))}finally{w("idle")}},H=(me,Ge)=>{if(A)try{const $=ad(A,{delayMs:me,swapOrder:Ge});V($)}catch($){T(es($,n))}},se=me=>{W(me),H(me,j)},oe=()=>{const me=!j;z(me),H(P,me)},Te=()=>{if(!L)return;const me=ie();Yi({label:me,category:"Gemini IA",mediaData:L.mediaData,sourceQuery:x.trim()||me}),_(`✅ "${me}" (${L.sizeKb} KB)`),r(L.mediaData,me,x.trim()||me)},le=async()=>{if(!L)return;const me=ie();try{Yi({label:me,category:"Gemini IA",mediaData:L.mediaData,sourceQuery:x.trim()||me});const Ge=await js(L.blob,me);Ge&&_(`${n.gifSavedNotice||"💾 GIF guardado"}: "${Ge}" (${L.sizeKb} KB)`)}catch(Ge){T(es(Ge,n))}},Ue=(()=>{switch(y){case"optimizing":return`⏳ ${n.geminiStageOptimizing||"Optimizando postura..."}`;case"drawing":return`🎨 ${n.geminiStageDrawing||"Dibujando ejercicio..."}`;case"creating_gif":return`🎞️ ${n.geminiStageCreatingGif||"Creando GIF..."}`;default:return n.geminiGenerateBtn||"✨ Generar GIF con Gemini"}})(),$e=A?j?A.rightDataUrl:A.leftDataUrl:null,Me=A?j?A.leftDataUrl:A.rightDataUrl:null;return p.jsxs("div",{className:"space-y-3.5",children:[p.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-xl p-3 space-y-2",children:[!u&&s?p.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-xs",children:[p.jsxs("div",{className:"flex items-center gap-2 min-w-0",children:[p.jsx("span",{className:"font-bold text-emerald-300",children:n.geminiKeySavedBadge||"🟢 API Key de Gemini guardada localmente"}),p.jsxs("span",{className:"text-[11px] font-mono text-slate-500 hidden sm:inline",children:["••••",s.slice(-4)]})]}),p.jsxs("div",{className:"flex items-center gap-1.5",children:[p.jsx("a",{href:Ll,target:"_blank",rel:"noopener noreferrer",className:"text-[11px] text-cyan-400 hover:text-cyan-300 underline underline-offset-2 mr-1",children:"Google AI Studio ↗"}),p.jsx("button",{type:"button",onClick:()=>{l(s),c(!0)},className:"px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-bold text-slate-200 transition cursor-pointer",children:n.geminiKeyChangeBtn||"Cambiar"}),p.jsx("button",{type:"button",onClick:K,className:"px-2 py-1 rounded-lg bg-slate-900 hover:bg-rose-500/20 border border-slate-700 hover:border-rose-500/40 text-[11px] font-bold text-rose-300 transition cursor-pointer",children:n.geminiKeyClearBtn||"Quitar"})]})]}):p.jsxs("div",{className:"space-y-2",children:[p.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[p.jsx("label",{htmlFor:"gemini-api-key-input",className:"text-[11px] font-extrabold uppercase tracking-wider text-emerald-400",children:n.geminiKeyTitle||"🔑 Tu Gemini API Key (BYOK)"}),p.jsx("a",{href:Ll,target:"_blank",rel:"noopener noreferrer",className:"text-[11px] font-bold text-cyan-400 hover:text-cyan-300 underline underline-offset-2",children:n.geminiKeyFreeLink||"Obtener API Key gratis en Google AI Studio ↗"})]}),p.jsxs("div",{className:"flex gap-1.5",children:[p.jsx("input",{ref:a,id:"gemini-api-key-input",type:"password",autoComplete:"off",value:d,onChange:me=>l(me.target.value),onKeyDown:me=>{me.key==="Enter"&&(me.preventDefault(),k())},placeholder:n.geminiKeyPlaceholder||"Pega aquí tu API Key de Google Gemini (AIza...)",className:"flex-1 bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 font-mono"}),p.jsx("button",{type:"button",onClick:k,className:"px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition shrink-0 cursor-pointer",children:n.geminiKeySaveBtn||"Guardar"})]}),p.jsx("p",{className:"text-[11px] text-slate-400",children:n.geminiKeyFreeHint||"Es gratis y se guarda solo en tu navegador (localStorage)."})]}),h&&p.jsx("p",{className:"text-[11px] text-emerald-300 font-semibold",children:h})]}),p.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-xl p-3 space-y-2.5",children:[p.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-[1.6fr_1fr] gap-2.5",children:[p.jsxs("div",{children:[p.jsx("label",{htmlFor:"gemini-exercise-desc",className:"block text-[11px] font-extrabold uppercase tracking-wider text-emerald-400 mb-1",children:n.geminiDescLabel||"✨ Describe la postura y movimiento del ejercicio"}),p.jsx("textarea",{id:"gemini-exercise-desc",rows:2,value:x,onChange:me=>v(me.target.value),placeholder:n.geminiDescPlaceholder||"Ej. Con los antebrazos apoyados en el banco, pierna derecha a 90 grados subiendo el talón al techo...",className:"w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 resize-none"})]}),p.jsxs("div",{className:"flex flex-col justify-between gap-2",children:[p.jsxs("div",{children:[p.jsx("label",{htmlFor:"gemini-save-name",className:"block text-[11px] font-extrabold uppercase tracking-wider text-cyan-400 mb-1",children:n.geminiSaveNameLabel||"🏷️ Guardar GIF con el nombre:"}),p.jsx("input",{id:"gemini-save-name",type:"text",value:m,onChange:me=>g(me.target.value),placeholder:n.geminiSaveNamePlaceholder||"Ej. Patada de glúteo en banco",className:"w-full bg-slate-900 border border-cyan-500/40 rounded-lg px-2.5 py-2 text-xs text-cyan-100 font-semibold placeholder-slate-500 focus:outline-none focus:border-cyan-400"})]}),p.jsx("button",{type:"button",disabled:C,onClick:()=>void ae(),className:"w-full py-2 px-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:opacity-70 text-slate-950 font-black text-xs transition cursor-pointer flex items-center justify-center gap-1.5",children:p.jsx("span",{children:Ue})})]})]}),G.length>0&&p.jsx("div",{className:"flex flex-wrap gap-1.5",children:G.map((me,Ge)=>p.jsx("button",{type:"button",disabled:C,onClick:()=>{v(me),m.trim()||g(me.slice(0,42))},className:"px-2 py-0.5 rounded-md bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-[10px] font-semibold text-slate-300 transition cursor-pointer text-left",children:me.length>68?`${me.slice(0,68)}…`:me},Ge))}),M&&p.jsxs("div",{role:"alert",className:"rounded-xl bg-rose-500/15 border border-rose-500/40 px-3 py-2 text-xs text-rose-200 font-semibold flex items-start gap-2",children:[p.jsx("span",{className:"shrink-0",children:"⚠️"}),p.jsx("span",{children:M})]})]}),p.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-[268px_1fr] gap-3.5 items-start",children:[p.jsx("div",{className:"flex flex-col items-center gap-2",children:p.jsx("div",{className:"w-[260px] h-[260px] rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 relative shadow-inner flex items-center justify-center",children:L?p.jsxs(p.Fragment,{children:[p.jsx("img",{src:L.mediaData,alt:ie(),className:"w-full h-full object-contain bg-white"}),p.jsxs("span",{className:"absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-slate-950/85 text-[10px] font-mono font-bold text-emerald-300 border border-emerald-500/40",children:["GIF · ",L.sizeKb," KB"]})]}):p.jsxs("div",{className:"p-5 text-center space-y-2",children:[p.jsx("span",{className:"text-3xl block",children:C?"⏳":"✨"}),p.jsx("p",{className:"text-xs text-slate-400 leading-relaxed",children:C?Ue:n.geminiPreviewEmpty||"Describe un ejercicio y pulsa Generar para crear el GIF animado de 2 poses"})]})})}),p.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-3 space-y-3",children:[p.jsxs("div",{className:"grid grid-cols-2 gap-2.5",children:[p.jsxs("div",{className:"rounded-xl border border-slate-800 bg-slate-900/70 p-2 flex flex-col items-center gap-1.5",children:[p.jsx("span",{className:"text-[10px] font-extrabold uppercase tracking-wider text-emerald-400",children:n.geminiPoseStartLabel||"Pose 1 (Inicio)"}),p.jsx("div",{className:"w-28 h-28 rounded-lg overflow-hidden border border-slate-700 bg-white/95 flex items-center justify-center",children:$e?p.jsx("img",{src:$e,alt:n.geminiPoseStartLabel||"Pose 1",className:"w-full h-full object-contain"}):p.jsx("span",{className:"text-xs font-bold text-slate-400",children:"1"})})]}),p.jsxs("div",{className:"rounded-xl border border-slate-800 bg-slate-900/70 p-2 flex flex-col items-center gap-1.5",children:[p.jsx("span",{className:"text-[10px] font-extrabold uppercase tracking-wider text-cyan-400",children:n.geminiPoseEndLabel||"Pose 2 (Final)"}),p.jsx("div",{className:"w-28 h-28 rounded-lg overflow-hidden border border-slate-700 bg-white/95 flex items-center justify-center",children:Me?p.jsx("img",{src:Me,alt:n.geminiPoseEndLabel||"Pose 2",className:"w-full h-full object-contain"}):p.jsx("span",{className:"text-xs font-bold text-slate-400",children:"2"})})]})]}),p.jsxs("div",{className:"space-y-2 pt-1 border-t border-slate-800/80",children:[p.jsxs("div",{className:"flex items-center gap-2 text-[11px]",children:[p.jsx("span",{className:"w-28 text-slate-300 font-semibold truncate",children:n.geminiSpeedLabel||"Velocidad GIF"}),p.jsx("input",{type:"range",min:250,max:1200,step:50,value:P,disabled:!A||C,onChange:me=>se(Number(me.target.value)),className:"flex-1 accent-emerald-500 cursor-pointer h-1.5 disabled:opacity-40"}),p.jsxs("span",{className:"w-14 text-right font-mono text-emerald-300 font-bold",children:[P,"ms"]})]}),p.jsx("div",{className:"flex flex-wrap items-center justify-between gap-2",children:p.jsx("button",{type:"button",disabled:!A||C,onClick:oe,className:"px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-[11px] font-bold text-cyan-300 transition cursor-pointer",children:n.geminiSwapPosesBtn||"⇄ Invertir poses (A ↔ B)"})}),N&&p.jsxs("details",{className:"text-[11px] text-slate-400",children:[p.jsx("summary",{className:"cursor-pointer font-semibold text-slate-300 hover:text-emerald-300",children:n.geminiPromptToggleLabel||"Ver prompt biomecánico optimizado (EN)"}),p.jsx("p",{className:"mt-1.5 p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 leading-relaxed",children:N})]})]})]})]}),p.jsxs("div",{className:"flex flex-wrap items-center gap-2 pt-1",children:[p.jsx("button",{type:"button",disabled:!L||C,onClick:Te,className:"flex-1 py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-black text-xs sm:text-sm transition cursor-pointer",children:t?`${n.saveToGalleryBtn||"⭐ Guardar en mi galería"} ("${ie()}")`:`${n.geminiApplyGifBtn||"✨ Guardar y aplicar GIF"} ("${ie()}")`}),p.jsx("button",{type:"button",disabled:!L||C,onClick:()=>void le(),className:"py-2.5 px-3.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 disabled:opacity-50 text-cyan-200 font-bold text-xs border border-cyan-500/40 transition cursor-pointer",title:n.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:n.saveGifBtn||"💾 Guardar GIF"})]}),R&&p.jsx("p",{className:"text-xs text-emerald-300 font-semibold",children:R})]})},hx=[{id:"standing",label:"De pie"},{id:"plank",label:"Plancha"},{id:"side_plank",label:"Plancha lateral"},{id:"seated_row",label:"Sentado remo"},{id:"seated_bench",label:"Sentado banco"},{id:"kneeling",label:"De rodillas"},{id:"supine",label:"Boca arriba"},{id:"prone",label:"Boca abajo"},{id:"quadruped",label:"4 apoyos"},{id:"hanging",label:"Colgado"}],fx=[{id:"none",label:"Sin equipo"},{id:"mat",label:"Colchoneta"},{id:"cable_low",label:"Polea baja"},{id:"cable_mid",label:"Polea media"},{id:"cable_high",label:"Polea alta"},{id:"bench",label:"Banco"},{id:"dumbbells",label:"Mancuernas"},{id:"barbell",label:"Barra"},{id:"kettlebell",label:"Kettlebell"},{id:"pullup_bar",label:"Barra dominadas"},{id:"ab_wheel",label:"Rueda abd."},{id:"box",label:"Cajón"},{id:"gloves",label:"Guantes"}],px=[{id:"three_quarter",label:"3/4"},{id:"front",label:"Frontal"},{id:"side",label:"Lateral"},{id:"low_side",label:"Suelo"},{id:"overhead",label:"Arriba"}],mx=[{label:"Estirados al frente",patch:{leftArmLift:80,rightArmLift:80,leftArmOut:8,rightArmOut:8,leftArmRot:20,rightArmRot:20,leftElbowFlex:10,rightElbowFlex:10}},{label:"Tirón de remo",patch:{leftArmLift:-18,rightArmLift:-18,leftArmOut:12,rightArmOut:12,leftArmRot:26,rightArmRot:26,leftElbowFlex:104,rightElbowFlex:104}},{label:"Arriba (Techo)",patch:{leftArmLift:170,rightArmLift:170,leftArmOut:18,rightArmOut:18,leftArmRot:0,rightArmRot:0,leftElbowFlex:10,rightElbowFlex:10}},{label:"Jalón al pecho",patch:{leftArmLift:58,rightArmLift:58,leftArmOut:62,rightArmOut:62,leftArmRot:-15,rightArmRot:-15,leftElbowFlex:118,rightElbowFlex:118}},{label:"Apoyo antebrazo izq.",patch:{leftArmLift:0,leftArmOut:80,leftArmRot:0,leftElbowFlex:90,rightArmLift:0,rightArmOut:90,rightArmRot:0,rightElbowFlex:8}},{label:"Manos en cadera",patch:{leftArmLift:8,rightArmLift:8,leftArmOut:42,rightArmOut:42,leftArmRot:48,rightArmRot:48,leftElbowFlex:105,rightElbowFlex:105}},{label:"Guardia boxeo",patch:{leftArmLift:72,rightArmLift:65,leftArmOut:12,rightArmOut:14,leftArmRot:25,rightArmRot:25,leftElbowFlex:110,rightElbowFlex:115}},{label:"Relajados",patch:{leftArmLift:8,rightArmLift:8,leftArmOut:8,rightArmOut:8,leftArmRot:0,rightArmRot:0,leftElbowFlex:12,rightElbowFlex:12}}],gx=[{label:"Rectas / Neutras",patch:{leftHipFlex:0,rightHipFlex:0,leftHipOut:4,rightHipOut:4,leftKneeFlex:4,rightKneeFlex:4}},{label:"Sentadilla 90°",patch:{pelvisOffsetY:-.32,leftHipFlex:82,rightHipFlex:82,leftHipOut:12,rightHipOut:12,leftKneeFlex:95,rightKneeFlex:95}},{label:"Sentado remo",patch:{leftHipFlex:88,rightHipFlex:88,leftHipOut:6,rightHipOut:6,leftKneeFlex:18,rightKneeFlex:18}},{label:"Sentado banco 90°",patch:{leftHipFlex:88,rightHipFlex:88,leftHipOut:12,rightHipOut:12,leftKneeFlex:90,rightKneeFlex:90}},{label:"Abiertas (Sumo)",patch:{leftHipFlex:10,rightHipFlex:10,leftHipOut:32,rightHipOut:32,leftKneeFlex:12,rightKneeFlex:12}},{label:"Abducción der. (Estrella)",patch:{leftHipFlex:0,rightHipFlex:0,leftHipOut:2,rightHipOut:46,leftKneeFlex:4,rightKneeFlex:4}}],St=({label:i,value:e,min:t,max:n,step:r=1,unit:a="°",onChange:s})=>p.jsxs("div",{className:"flex items-center gap-2 text-[11px]",children:[p.jsx("span",{className:"w-32 text-slate-300 font-medium truncate",title:i,children:i}),p.jsx("input",{type:"range",min:t,max:n,step:r,value:e,onChange:o=>s(Number(o.target.value)),className:"flex-1 accent-emerald-500 cursor-pointer h-1.5"}),p.jsxs("span",{className:"w-12 text-right font-mono text-emerald-300 font-bold",children:[r<1?e.toFixed(2):Math.round(e),a]})]}),xx=35,sd=({initialExerciseName:i,initialSaveAsName:e,editingSourceLabel:t,standalone:n=!1,t:r=Qn.es,onApplyGif:a})=>{const[s,o]=ce.useState(()=>t?"3d":"ai"),d=ce.useRef(null),l=ce.useRef(null),[u,c]=ce.useState(i.trim()||""),[h,f]=ce.useState((e??i).trim()||""),[x,v]=ce.useState(()=>i.trim()?ji(i).spec:Fd("standing")),[m,g]=ce.useState([]),[y,w]=ce.useState([]),[M,T]=ce.useState(()=>i.trim()?ji(i).matchedNotes:["Elige una plantilla rápida, describe el ejercicio o ajusta las poses"]),[R,_]=ce.useState("play"),[A,I]=ce.useState(.5),[N,F]=ce.useState("B"),[L,V]=ce.useState(!1),[P,W]=ce.useState(!1),[j,z]=ce.useState(!1),[G,C]=ce.useState("arms"),[k,K]=ce.useState(!1),[ie,ae]=ce.useState(null),[H,se]=ce.useState(null),oe=ce.useRef({active:!1,lastX:0,lastY:0}),Te=ce.useRef(x);Te.current=x;const le=ce.useRef(R);le.current=R;const Ue=ce.useRef(A);Ue.current=A;const $e=ce.useMemo(()=>{const b=new Map;for(const S of Od){const U=b.get(S.family)||[];U.push(S),b.set(S.family,U)}return Array.from(b.entries())},[]),Me=ce.useCallback(b=>{v(S=>{const U=typeof b=="function"?b(S):b;return g(ne=>[...ne.slice(-34),S]),w([]),U})},[]),me=ce.useCallback(()=>{g(b=>{if(b.length===0)return b;const S=b[b.length-1];return w(U=>[Te.current,...U.slice(0,xx-1)]),v(S),b.slice(0,-1)})},[]),Ge=ce.useCallback(()=>{w(b=>{if(b.length===0)return b;const[S,...U]=b;return g(ne=>[...ne.slice(-34),Te.current]),v(S),U})},[]);ce.useEffect(()=>{const b=i.trim();if(!b)return;c(b),f((e??b).trim());const S=ji(b);v(S.spec),g([]),w([]),T(S.matchedNotes)},[i,e]),ce.useEffect(()=>{if(s!=="3d")return;const b=d.current;if(!b)return;let S=0;const U=performance.now();se(null);try{const ne=new Mn(b,340);l.current=ne;const ee=he=>{const fe=Te.current,Q=le.current;if(Q==="A"||Q==="B")ne.applyStaticPose(fe,Q);else if(Q==="scrub")ne.applySpecAtProgress(fe,Ue.current*.5);else{const te=Math.max(900,(fe.frameDelayMs||80)*18),ge=(he-U)%te/te;ne.applySpecAtProgress(fe,ge)}S=requestAnimationFrame(ee)};return S=requestAnimationFrame(ee),()=>{cancelAnimationFrame(S),ne.dispose(),l.current=null}}catch(ne){se(ne instanceof Error?ne.message:"No se pudo iniciar WebGL 3D en este navegador.")}},[s]);const $=b=>{b.stopPropagation(),b.currentTarget.setPointerCapture(b.pointerId),oe.current={active:!0,lastX:b.clientX,lastY:b.clientY}},de=b=>{if(!oe.current.active)return;b.stopPropagation();const S=b.clientX-oe.current.lastX,U=b.clientY-oe.current.lastY;oe.current.lastX=b.clientX,oe.current.lastY=b.clientY,v(ne=>{const ee=Mn.getPresetOrbit(ne.camera,ne.posture),he=(ne.orbitYaw??ee.yaw)-S*.012,fe=Math.max(-.02,Math.min(1.35,(ne.orbitPitch??ee.pitch)+U*.01));return{...ne,orbitYaw:he,orbitPitch:fe,orbitDistance:ne.orbitDistance??ee.distance}})},we=b=>{if(oe.current.active){oe.current.active=!1;try{b.currentTarget.releasePointerCapture(b.pointerId)}catch{}}},Le=b=>{b.preventDefault(),b.stopPropagation();const S=b.deltaY>0?.18:-.18;v(U=>{const ne=Mn.getPresetOrbit(U.camera,U.posture),ee=Math.max(1.7,Math.min(5,(U.orbitDistance??ne.distance)+S));return{...U,orbitYaw:U.orbitYaw??ne.yaw,orbitPitch:U.orbitPitch??ne.pitch,orbitDistance:ee}})},Pe=()=>{Me(b=>{const{orbitYaw:S,orbitPitch:U,orbitDistance:ne,...ee}=b;return ee})},qe=b=>{const S=(b??u).trim();if(!S)return;b!==void 0?(c(b),f(b)):h.trim()||f(S);const U=ji(S);Me(U.spec),T(U.matchedNotes),_("play"),ae(null)},De=N==="A"?x.poseA:x.poseB,We=b=>{Me(S=>{const ne={...N==="A"?S.poseA:S.poseB,...b};return N==="A"?{...S,poseA:ne}:{...S,poseB:ne}})},ct=b=>{const S=Fe(b);Me(U=>({...U,posture:b,prop:Xs(b),camera:Ks(b),orbitYaw:void 0,orbitPitch:void 0,orbitDistance:void 0,poseA:L?{...U.poseA,pelvisOffsetY:0,pelvisOffsetZ:0,pelvisPitch:0,pelvisRoll:0}:{...S},poseB:L?{...U.poseB,pelvisOffsetY:0,pelvisOffsetZ:0,pelvisPitch:0,pelvisRoll:0}:{...S}}))},pt=()=>{Me(b=>({...b,poseB:{...b.poseA}})),F("B"),_("B")},B=()=>{Me(b=>({...b,poseA:{...b.poseB},poseB:{...b.poseA}}))};function Et(b){return b&&b.replace(/\bderecha\b/g,"__TEMP_LEFT_LOWER__").replace(/\bDerecha\b/g,"__TEMP_LEFT_CAP__").replace(/\bDERECHA\b/g,"__TEMP_LEFT_UPPER__").replace(/\bizquierda\b/g,"derecha").replace(/\bIzquierda\b/g,"Derecha").replace(/\bIZQUIERDA\b/g,"DERECHA").replace(/__TEMP_LEFT_LOWER__/g,"izquierda").replace(/__TEMP_LEFT_CAP__/g,"Izquierda").replace(/__TEMP_LEFT_UPPER__/g,"IZQUIERDA").replace(/\bderecho\b/g,"__TEMP_MALE_LOWER__").replace(/\bDerecho\b/g,"__TEMP_MALE_CAP__").replace(/\bDERECHO\b/g,"__TEMP_MALE_UPPER__").replace(/\bizquierdo\b/g,"derecho").replace(/\bIzquierdo\b/g,"Derecho").replace(/\bIZQUIERDO\b/g,"DERECHO").replace(/__TEMP_MALE_LOWER__/g,"izquierdo").replace(/__TEMP_MALE_CAP__/g,"Izquierdo").replace(/__TEMP_MALE_UPPER__/g,"IZQUIERDO").replace(/\bder\b/g,"__TEMP_SHORT_LOWER__").replace(/\bDer\b/g,"__TEMP_SHORT_CAP__").replace(/\bDER\b/g,"__TEMP_SHORT_UPPER__").replace(/\bizq\b/g,"der").replace(/\bIzq\b/g,"Der").replace(/\bIZQ\b/g,"DER").replace(/__TEMP_SHORT_LOWER__/g,"izq").replace(/__TEMP_SHORT_CAP__/g,"Izq").replace(/__TEMP_SHORT_UPPER__/g,"IZQ")}const mt=()=>{Me(b=>N==="A"?{...b,poseA:Ni(b.poseA)}:{...b,poseB:Ni(b.poseB)})},gt=()=>{Me(b=>({...b,orbitYaw:typeof b.orbitYaw=="number"?-b.orbitYaw:b.orbitYaw,poseA:Ni(b.poseA),poseB:Ni(b.poseB)})),f(b=>Et(b)),c(b=>Et(b))},ve=()=>h.trim()||u.trim()||i.trim()||"Ejercicio 3D",Tt=async()=>{const b=l.current;if(!b)return;const S=ve();K(!0),ae("Renderizando 18 cuadros 3D...");try{const U=await b.exportGifDataUri(x);Yi({label:S,category:"Mi Catálogo",mediaData:U.mediaData,sourceQuery:u.trim()||S}),ae(`✅ GIF guardado como "${S}" (${U.sizeKb} KB)`),a(U.mediaData,S,u.trim()||S)}catch(U){ae(U instanceof Error?`⚠️ ${U.message}`:"⚠️ Error al generar GIF")}finally{K(!1)}},He=async()=>{const b=l.current;if(!b)return;const S=ve();K(!0),ae(r.creatingGifBtn||"⏳ Generando GIF...");try{const U=await b.exportGifDataUri(x);Yi({label:S,category:"Mi Catálogo",mediaData:U.mediaData,sourceQuery:u.trim()||S});const ne=await js(U.blob,S);ae(ne?`${r.gifSavedNotice||"💾 GIF guardado"}: "${ne}" (${U.sizeKb} KB)`:"Guardado cancelado.")}catch(U){ae(U instanceof Error?`⚠️ ${U.message}`:"⚠️ Error al exportar GIF")}finally{K(!1)}},je=x.orbitYaw!==void 0||x.orbitPitch!==void 0||x.orbitDistance!==void 0;return p.jsxs("div",{className:"space-y-3.5",onMouseDown:b=>b.stopPropagation(),onClick:b=>b.stopPropagation(),children:[p.jsxs("div",{className:"grid grid-cols-2 gap-1.5 bg-slate-950/90 border border-slate-800 rounded-xl p-1",children:[p.jsx("button",{type:"button",onClick:()=>o("ai"),className:`py-2 px-3 rounded-lg text-xs font-extrabold transition cursor-pointer ${s==="ai"?"bg-emerald-500 text-slate-950 shadow-sm":"text-slate-300 hover:text-white hover:bg-slate-800/80"}`,children:r.gifEngineAiTab||"✨ Generador IA (Gemini)"}),p.jsx("button",{type:"button",onClick:()=>o("3d"),className:`py-2 px-3 rounded-lg text-xs font-extrabold transition cursor-pointer ${s==="3d"?"bg-cyan-500 text-slate-950 shadow-sm":"text-slate-300 hover:text-white hover:bg-slate-800/80"}`,children:r.gifEngine3dTab||"🤖 Maniquí 3D (Manual)"})]}),s==="ai"?p.jsx(ux,{initialExerciseName:i,initialSaveAsName:e,standalone:n,t:r,onApplyGif:a}):p.jsxs(p.Fragment,{children:[t&&p.jsxs("div",{className:"bg-amber-500/15 border border-amber-500/40 rounded-xl px-3.5 py-2 flex items-center justify-between gap-2 text-xs text-amber-200",children:[p.jsxs("span",{children:["✏️ ",p.jsx("strong",{children:"Editando GIF del catálogo:"})," ",t]}),p.jsx("span",{className:"text-[11px] text-amber-300/90",children:"Modifica la pose y guárdalo con otro nombre"})]}),p.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-xl p-3 space-y-2.5",children:[p.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-2.5",children:[p.jsxs("div",{children:[p.jsx("label",{className:"block text-[11px] font-extrabold uppercase tracking-wider text-amber-400 mb-1",children:"⚡ Plantillas listas por familia"}),p.jsxs("select",{value:"",onChange:b=>{b.target.value&&qe(b.target.value)},className:"w-full bg-slate-900 border border-amber-500/40 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 font-semibold focus:outline-none focus:border-amber-400 cursor-pointer",children:[p.jsx("option",{value:"",children:"Elegir plantilla base (Planchas, Poleas, Banco)..."}),$e.map(([b,S])=>p.jsx("optgroup",{label:b,children:S.map(U=>p.jsx("option",{value:U.query,children:U.label},U.id))},b))]})]}),p.jsxs("div",{children:[p.jsx("label",{className:"block text-[11px] font-extrabold uppercase tracking-wider text-emerald-400 mb-1",children:r.describeExerciseLabel||"✨ Describe cualquier ejercicio"}),p.jsxs("div",{className:"flex gap-1.5",children:[p.jsx("input",{type:"text",value:u,onChange:b=>c(b.target.value),onMouseDown:b=>b.stopPropagation(),onClick:b=>b.stopPropagation(),onKeyDown:b=>{b.key==="Enter"&&(b.preventDefault(),qe())},placeholder:r.describePlaceholder||"Ej. Plancha lateral, remo bajo con polea...",className:"flex-1 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"}),p.jsx("button",{type:"button",onClick:()=>qe(),className:"px-2.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition shrink-0 cursor-pointer",children:r.generatePoseBtn||"Generar"})]})]}),p.jsxs("div",{children:[p.jsx("label",{className:"block text-[11px] font-extrabold uppercase tracking-wider text-cyan-400 mb-1",children:"🏷️ Guardar GIF con el nombre:"}),p.jsx("input",{type:"text",value:h,onChange:b=>f(b.target.value),onMouseDown:b=>b.stopPropagation(),onClick:b=>b.stopPropagation(),placeholder:"Ej. Remo Bajo Gironda (Personalizado)",className:"w-full bg-slate-900 border border-cyan-500/40 rounded-lg px-2.5 py-1.5 text-xs text-cyan-100 font-semibold placeholder-slate-500 focus:outline-none focus:border-cyan-400"})]})]}),p.jsx("div",{className:"flex flex-wrap gap-1.5",children:Ud.map(b=>p.jsx("button",{type:"button",onClick:()=>qe(b),className:"px-2 py-0.5 rounded-md bg-slate-800 hover:bg-slate-700 text-[10px] font-semibold text-slate-300 transition cursor-pointer",children:b},b))}),M.length>0&&p.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400",children:[p.jsxs("span",{children:["🎯 ",M.join(" · ")]}),p.jsxs("div",{className:"flex items-center gap-1.5",children:[p.jsx("button",{type:"button",disabled:m.length===0,onClick:me,title:"Deshacer último cambio",className:"px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-35 text-[10px] font-bold text-slate-200 cursor-pointer",children:"↶ Deshacer"}),p.jsx("button",{type:"button",disabled:y.length===0,onClick:Ge,title:"Rehacer cambio",className:"px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-35 text-[10px] font-bold text-slate-200 cursor-pointer",children:"↷ Rehacer"})]})]})]}),p.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-[268px_1fr] gap-3.5 items-start",children:[p.jsxs("div",{className:"flex flex-col items-center gap-2",children:[p.jsxs("div",{className:"w-[260px] h-[260px] rounded-2xl overflow-hidden border border-slate-700 bg-[#101827] relative shadow-inner group",children:[p.jsx("canvas",{ref:d,width:340,height:340,onPointerDown:$,onPointerMove:de,onPointerUp:we,onPointerCancel:we,onWheel:Le,title:"Arrastra para girar la cámara 3D · Usa la rueda para acercar/alejar",className:"w-full h-full block cursor-grab active:cursor-grabbing touch-none"}),p.jsx("span",{className:"pointer-events-none absolute top-2 left-2 px-2 py-0.5 rounded-md bg-slate-950/75 text-[9px] font-bold text-slate-300 border border-slate-800",children:"🖱️ Arrastra para rotar · Rueda = Zoom"}),je&&p.jsx("button",{type:"button",onClick:Pe,className:"absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-slate-900/90 hover:bg-slate-800 text-[10px] font-bold text-cyan-300 border border-cyan-500/40 cursor-pointer",children:"🎯 Centrar cámara"}),H&&p.jsx("div",{className:"absolute inset-0 bg-slate-950/90 p-3 flex items-center justify-center text-center text-xs text-rose-400",children:H})]}),p.jsx("div",{className:"grid grid-cols-3 gap-1 w-[260px]",children:[["play",r.animPreview||"▶ Animación"],["A",r.poseABtn||"Pose A (0%)"],["B",r.poseBBtn||"Pose B (100%)"]].map(([b,S])=>p.jsx("button",{type:"button",onClick:()=>{_(b),(b==="A"||b==="B")&&F(b)},className:`py-1 rounded-lg text-[10px] font-bold border transition cursor-pointer ${R===b?"bg-emerald-500/20 border-emerald-400 text-emerald-300":"bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200"}`,children:S},b))}),p.jsxs("div",{className:"w-[260px] flex items-center gap-2 px-1",children:[p.jsx("span",{className:"text-[10px] font-bold text-slate-400",children:"Cuadro:"}),p.jsx("input",{type:"range",min:0,max:1,step:.02,value:R==="A"?0:R==="B"?1:A,onChange:b=>{I(Number(b.target.value)),_("scrub")},className:"flex-1 accent-cyan-400 cursor-pointer h-1.5"}),p.jsxs("span",{className:"text-[10px] font-mono text-cyan-300 w-8 text-right",children:[Math.round((R==="A"?0:R==="B"?1:A)*100),"%"]})]})]}),p.jsxs("div",{className:"space-y-2.5",children:[p.jsxs("div",{children:[p.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 mb-1",children:[p.jsx("span",{className:"text-[10px] font-bold uppercase text-slate-400",children:r.basePostureLabel||"Postura base (10 anatómicas)"}),p.jsxs("label",{className:"flex items-center gap-1.5 text-[10px] text-slate-300 cursor-pointer",children:[p.jsx("input",{type:"checkbox",checked:L,onChange:b=>V(b.target.checked),className:"accent-emerald-500"}),p.jsx("span",{children:"Conservar ángulos al cambiar postura"})]})]}),p.jsx("div",{className:"flex flex-wrap gap-1",children:hx.map(b=>p.jsx("button",{type:"button",onClick:()=>ct(b.id),className:`px-2 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${x.posture===b.id?"bg-emerald-500/20 border-emerald-400 text-emerald-300":"bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600"}`,children:b.label},b.id))})]}),p.jsxs("div",{children:[p.jsx("span",{className:"block text-[10px] font-bold uppercase text-slate-400 mb-1",children:r.propLabel||"Equipo / Poleas dinámicas / Banco"}),p.jsx("div",{className:"flex flex-wrap gap-1",children:fx.map(b=>p.jsx("button",{type:"button",onClick:()=>Me(S=>({...S,prop:b.id})),className:`px-2 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${x.prop===b.id?"bg-cyan-500/20 border-cyan-400 text-cyan-300":"bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600"}`,children:b.label},b.id))})]}),p.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[p.jsxs("div",{children:[p.jsx("span",{className:"block text-[10px] font-bold uppercase text-slate-400 mb-1",children:r.cameraLabel||"Ángulo rápido de cámara"}),p.jsx("div",{className:"flex flex-wrap gap-1",children:px.map(b=>p.jsx("button",{type:"button",onClick:()=>Me(S=>({...S,camera:b.id,orbitYaw:void 0,orbitPitch:void 0,orbitDistance:void 0})),className:`px-2 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${x.camera===b.id&&!je?"bg-indigo-500/20 border-indigo-400 text-indigo-300":"bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600"}`,children:b.label},b.id))})]}),p.jsxs("label",{className:"flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-semibold text-emerald-300 cursor-pointer",children:[p.jsx("input",{type:"checkbox",checked:x.autoGround!==!1,onChange:b=>Me(S=>({...S,autoGround:b.target.checked})),className:"accent-emerald-500"}),p.jsx("span",{children:"🧲 Auto-apoyo en suelo"})]})]}),p.jsx(St,{label:r.speedLabel||"Velocidad ciclo",value:x.frameDelayMs,min:55,max:130,step:5,unit:"ms",onChange:b=>v(S=>({...S,frameDelayMs:b}))})]})]}),p.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-3 space-y-2.5",children:[p.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[p.jsx("div",{className:"flex items-center gap-1",children:["A","B"].map(b=>p.jsxs("button",{type:"button",onClick:()=>{F(b),_(b)},className:`px-2.5 py-1 rounded-lg text-xs font-extrabold border transition cursor-pointer ${N===b?"bg-emerald-500 text-slate-950 border-emerald-400":"bg-slate-900 text-slate-300 border-slate-700"}`,children:[r.editingPoseLabel||"Editando Pose"," ",b," ",b==="A"?r.startWord||"(Inicio)":r.endWord||"(Fin)"]},b))}),p.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[p.jsxs("button",{type:"button",onClick:mt,title:`Invertir izquierda y derecha en Pose ${N}`,className:"px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-cyan-300 cursor-pointer",children:["⇄ Espejar Pose ",N]}),p.jsx("button",{type:"button",onClick:gt,title:"Cambiar todo el ejercicio de lado izquierdo a derecho",className:"px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-amber-300 cursor-pointer",children:"⇄ Cambiar Lado (A+B)"}),p.jsx("button",{type:"button",onClick:pt,className:"px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-slate-300 cursor-pointer",children:r.copyAToB||"Copiar A → B"}),p.jsx("button",{type:"button",onClick:B,className:"px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-slate-300 cursor-pointer",children:"A ↔ B"})]})]}),p.jsx("div",{className:"grid grid-cols-3 gap-1",children:[["torso",r.torsoHeightTab||"Cadera y Torso"],["arms",r.armsTab||"Brazos y Agarre"],["legs",r.legsTab||"Piernas"]].map(([b,S])=>p.jsx("button",{type:"button",onClick:()=>C(b),className:`py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${G===b?"bg-slate-800 text-emerald-300 border border-emerald-500/40":"bg-slate-900/60 text-slate-400 hover:text-slate-200"}`,children:S},b))}),G==="torso"&&p.jsxs("div",{className:"space-y-1.5",children:[p.jsx(St,{label:"Altura cadera (Y)",value:De.pelvisOffsetY,min:-.55,max:.4,step:.02,unit:"m",onChange:b=>We({pelvisOffsetY:b})}),p.jsx(St,{label:"Desplazar (Z)",value:De.pelvisOffsetZ??0,min:-.45,max:.45,step:.02,unit:"m",onChange:b=>We({pelvisOffsetZ:b})}),p.jsx(St,{label:"Inclinar pelvis",value:De.pelvisPitch??0,min:-60,max:60,onChange:b=>We({pelvisPitch:b})}),p.jsx(St,{label:"Giro lateral pelvis",value:De.pelvisRoll??0,min:-90,max:90,onChange:b=>We({pelvisRoll:b})}),p.jsx(St,{label:"Inclinar torso",value:De.torsoPitch,min:-75,max:75,onChange:b=>We({torsoPitch:b})}),p.jsx(St,{label:"Giro torso",value:De.torsoTwist,min:-70,max:70,onChange:b=>We({torsoTwist:b})}),p.jsx(St,{label:"Ladeo lateral torso",value:De.torsoRoll,min:-50,max:50,onChange:b=>We({torsoRoll:b})}),p.jsx(St,{label:"Cabeza",value:De.headPitch,min:-40,max:40,onChange:b=>We({headPitch:b})})]}),G==="arms"&&p.jsxs("div",{className:"space-y-2",children:[p.jsxs("div",{className:"flex flex-wrap items-center gap-1 pb-1 border-b border-slate-800/80",children:[p.jsx("span",{className:"text-[10px] font-bold text-slate-400 mr-1",children:"Poses rápidas:"}),mx.map(b=>p.jsx("button",{type:"button",onClick:()=>We(b.patch),className:"px-2 py-0.5 rounded-md bg-slate-900 hover:bg-emerald-500/20 border border-slate-700 hover:border-emerald-500/40 text-[10px] font-semibold text-slate-200 transition cursor-pointer",children:b.label},b.label))]}),p.jsxs("label",{className:"flex items-center gap-2 text-[11px] text-slate-300 cursor-pointer",children:[p.jsx("input",{type:"checkbox",checked:P,onChange:b=>W(b.target.checked),className:"accent-emerald-500"}),p.jsx("span",{children:r.symmetricArmsLabel||"Mover ambos brazos iguales (simétrico)"})]}),p.jsxs("div",{className:"space-y-1.5",children:[p.jsx(St,{label:P?"Brazos adelante":"Brazo Izq. adelante",value:De.leftArmLift,min:-55,max:180,onChange:b=>We(P?{leftArmLift:b,rightArmLift:b}:{leftArmLift:b})}),!P&&p.jsx(St,{label:"Brazo Der. adelante",value:De.rightArmLift,min:-55,max:180,onChange:b=>We({rightArmLift:b})}),p.jsx(St,{label:P?"Abrir brazos":"Abrir brazo Izq.",value:De.leftArmOut,min:-30,max:165,onChange:b=>We(P?{leftArmOut:b,rightArmOut:b}:{leftArmOut:b})}),!P&&p.jsx(St,{label:"Abrir brazo Der.",value:De.rightArmOut,min:-30,max:165,onChange:b=>We({rightArmOut:b})}),p.jsx(St,{label:P?"Rotación hombros":"Rotación hombro Izq.",value:De.leftArmRot??0,min:-90,max:90,onChange:b=>We(P?{leftArmRot:b,rightArmRot:b}:{leftArmRot:b})}),!P&&p.jsx(St,{label:"Rotación hombro Der.",value:De.rightArmRot??0,min:-90,max:90,onChange:b=>We({rightArmRot:b})}),p.jsx(St,{label:P?"Flexión codos":"Codo Izq.",value:De.leftElbowFlex,min:0,max:145,onChange:b=>We(P?{leftElbowFlex:b,rightElbowFlex:b}:{leftElbowFlex:b})}),!P&&p.jsx(St,{label:"Codo Der.",value:De.rightElbowFlex,min:0,max:145,onChange:b=>We({rightElbowFlex:b})})]})]}),G==="legs"&&p.jsxs("div",{className:"space-y-2",children:[p.jsxs("div",{className:"flex flex-wrap items-center gap-1 pb-1 border-b border-slate-800/80",children:[p.jsx("span",{className:"text-[10px] font-bold text-slate-400 mr-1",children:"Poses rápidas:"}),gx.map(b=>p.jsx("button",{type:"button",onClick:()=>We(b.patch),className:"px-2 py-0.5 rounded-md bg-slate-900 hover:bg-emerald-500/20 border border-slate-700 hover:border-emerald-500/40 text-[10px] font-semibold text-slate-200 transition cursor-pointer",children:b.label},b.label))]}),p.jsxs("label",{className:"flex items-center gap-2 text-[11px] text-slate-300 cursor-pointer",children:[p.jsx("input",{type:"checkbox",checked:j,onChange:b=>z(b.target.checked),className:"accent-emerald-500"}),p.jsx("span",{children:r.symmetricLegsLabel||"Mover ambas piernas iguales (simétrico)"})]}),p.jsxs("div",{className:"space-y-1.5",children:[p.jsx(St,{label:j?"Subir piernas":"Pierna Izq.",value:De.leftHipFlex,min:-55,max:135,onChange:b=>We(j?{leftHipFlex:b,rightHipFlex:b}:{leftHipFlex:b})}),!j&&p.jsx(St,{label:"Pierna Der.",value:De.rightHipFlex,min:-55,max:135,onChange:b=>We({rightHipFlex:b})}),p.jsx(St,{label:j?"Abrir piernas":"Abrir Izq.",value:De.leftHipOut,min:-30,max:70,onChange:b=>We(j?{leftHipOut:b,rightHipOut:b}:{leftHipOut:b})}),!j&&p.jsx(St,{label:"Abrir Der.",value:De.rightHipOut,min:-30,max:70,onChange:b=>We({rightHipOut:b})}),p.jsx(St,{label:j?"Flexión rodillas":"Rodilla Izq.",value:De.leftKneeFlex,min:0,max:145,onChange:b=>We(j?{leftKneeFlex:b,rightKneeFlex:b}:{leftKneeFlex:b})}),!j&&p.jsx(St,{label:"Rodilla Der.",value:De.rightKneeFlex,min:0,max:145,onChange:b=>We({rightKneeFlex:b})})]})]})]}),p.jsxs("div",{className:"flex flex-wrap items-center gap-2 pt-1",children:[p.jsx("button",{type:"button",disabled:k||!!H,onClick:Tt,className:"flex-1 py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-slate-950 font-black text-xs sm:text-sm transition cursor-pointer",children:k?r.creatingGifBtn||"⏳ Generando GIF...":n?`${r.saveToGalleryBtn||"⭐ Guardar en mi galería"} ("${ve()}")`:`🎨 Guardar como "${ve()}" y aplicar`}),p.jsx("button",{type:"button",disabled:k||!!H,onClick:He,className:"py-2.5 px-3.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 disabled:opacity-60 text-cyan-200 font-bold text-xs border border-cyan-500/40 transition cursor-pointer",title:r.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:r.saveGifBtn||"💾 Guardar GIF"})]}),ie&&p.jsx("p",{className:"text-xs text-emerald-300 font-semibold",children:ie})]})]})};function ci(i){const e=i.trim();return e?/^(Ejercicio|Exercise|Exercício|Exercice|Übung|Esercizio)\s+\d+$/i.test(e):!0}const bx=({exercise:i,index:e,total:t,t:n=Qn.es,onChange:r,onDuplicate:a,onDelete:s,onMoveUp:o,onMoveDown:d})=>{const l=ua(i),[u,c]=ce.useState(!1),[h,f]=ce.useState("catalog"),[x,v]=ce.useState(""),[m,g]=ce.useState("all"),[y,w]=ce.useState(!1),[M,T]=ce.useState(null),[R,_]=ce.useState(null),[A,I]=ce.useState(()=>wn()),[N,F]=ce.useState(""),[L,V]=ce.useState(""),[P,W]=ce.useState(null),j=ce.useRef(null),z=ce.useRef(!1),G=qs(i),C=sa(i.mediaRef||i.mediaId),k=Dd(i.mediaData);ce.useEffect(()=>{u&&I(wn())},[u]);const K=$=>{_($),setTimeout(()=>_(null),3500)},ie=ce.useMemo(()=>{const $=x.trim().toLowerCase();return Sn.filter(de=>m!=="all"&&de.discipline!==m?!1:$?de.label.toLowerCase().includes($)||de.category.toLowerCase().includes($)||de.key.toLowerCase().includes($)||Xr(de.discipline,n).toLowerCase().includes($)||Kr(de.muscleGroup,n).toLowerCase().includes($)||Yr(de.equipment,n).toLowerCase().includes($):!0)},[x,m,n]),ae=ce.useMemo(()=>{const $=x.trim().toLowerCase();return $?A.filter(de=>de.label.toLowerCase().includes($)||de.category.toLowerCase().includes($)):A},[A,x]),H=($,de)=>{r({...i,[$]:typeof de=="string"?de:Math.max(0,Number(de)||0)})},se=$=>{const{mediaData:de,mediaId:we,...Le}=i,Pe=ci(i.name)?$.label:i.name;r({...Le,name:Pe,mediaRef:$.mediaRef}),T(null),c(!1)},oe=$=>{const{mediaRef:de,mediaId:we,...Le}=i;r({...Le,name:$.label,mediaData:$.mediaData}),T(null),c(!1)},Te=$=>{F($.label),V(`${$.label} (Personalizado)`),W($.label),f("creator3d"),c(!0)},le=$=>{F($.sourceQuery||$.label),V(`${$.label} (Variante)`),W($.label),f("creator3d"),c(!0)},Ue=()=>{if(C)F(C.label),V(i.name.trim()&&i.name.trim().toLowerCase()!==C.label.toLowerCase()?i.name.trim():`${C.label} (Personalizado)`),W(C.label);else{const $=i.name.trim()&&!ci(i.name)?i.name.trim():"Sentadillas";F($),V(G?`${$} (Modificado)`:$),W(G?$:null)}f("creator3d"),c(!0)},$e=async($,de)=>{const we=$||G;if(!we)return;const Le=de||(ci(i.name)?C==null?void 0:C.label:i.name.trim())||"ejercicio";try{const Pe=await Kl(we,Le);Pe&&K(`${n.gifSavedNotice||"💾 GIF guardado"}: ${Pe}`)}catch{K("⚠️ No se pudo guardar el archivo GIF.")}},Me=()=>{const{mediaData:$,mediaRef:de,mediaId:we,...Le}=i;r(Le),T(null),c(!1)},me=($,de,we)=>{const{mediaRef:Le,mediaId:Pe,...qe}=i,De=de&&de.trim()?de.trim():i.name;r({...qe,name:De,mediaData:$}),I(wn()),T(null),c(!1),K(`✅ GIF "${De}" aplicado al ejercicio`)},Ge=async $=>{var we;const de=(we=$.target.files)==null?void 0:we[0];if($.target.value="",!!de){w(!0),T(null);try{const Le=await Q0(de),Pe=de.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," "),qe=ci(i.name)&&Pe?Pe:i.name;Yi({label:qe||Pe||"GIF Subido",category:"Subido de PC",mediaData:Le.mediaData,sourceQuery:qe||Pe}),I(wn());const{mediaRef:De,mediaId:We,...ct}=i;r({...ct,name:qe,mediaData:Le.mediaData}),c(!1)}catch(Le){T(Le instanceof Error?Le.message:"No se pudo procesar la imagen o GIF seleccionado.")}finally{w(!1)}}};return p.jsxs("div",{className:"bg-slate-800/90 border border-slate-700/80 rounded-2xl p-4 shadow-sm hover:border-slate-600 transition",children:[R&&p.jsx("div",{className:"mb-3 px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center justify-between",children:p.jsx("span",{children:R})}),p.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-start justify-between gap-3.5 mb-3.5",children:[p.jsxs("div",{className:"flex items-start gap-3.5 flex-1 min-w-0",children:[p.jsxs("div",{className:"relative shrink-0",children:[p.jsx("button",{type:"button",onClick:()=>{T(null),W(null),f("catalog"),c(!0)},title:G?n.changeGifTitle||"Cambiar o editar GIF del ejercicio":n.addGifTitle||"Elegir o crear GIF animado 3D",className:`w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-2 overflow-hidden flex flex-col items-center justify-center transition cursor-pointer shadow-md ${G?"border-emerald-500/70 bg-slate-950 hover:border-emerald-400":"border-dashed border-slate-600 bg-slate-900/80 hover:border-emerald-500/60 text-slate-400 hover:text-emerald-400"}`,children:G?p.jsxs(p.Fragment,{children:[p.jsx("img",{src:G,alt:i.name||n.exerciseDefaultName||"Ejercicio",className:"w-full h-full object-contain bg-[#101827]"}),C?p.jsx("span",{className:"absolute bottom-0 left-0 right-0 bg-slate-950/85 text-[9px] font-extrabold text-emerald-400 text-center leading-tight py-0.5 truncate px-1",children:C.label}):k!==null?p.jsxs("span",{className:"absolute bottom-0 left-0 right-0 bg-slate-950/85 text-[9px] font-mono font-bold text-cyan-300 text-center leading-tight py-0.5",children:["GIF 3D · ",k,"KB"]}):null]}):p.jsxs("div",{className:"flex flex-col items-center justify-center p-2 text-center",children:[p.jsx("span",{className:"text-xl mb-1",children:"🎬"}),p.jsx("span",{className:"text-[11px] font-extrabold tracking-tight leading-tight",children:"Elegir / Crear GIF"})]})}),G&&p.jsx("button",{type:"button",onClick:Me,title:n.removeGifTitle||"Quitar GIF / imagen",className:"absolute -top-2 -right-2 w-6 h-6 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs font-black flex items-center justify-center shadow-lg cursor-pointer",children:"×"})]}),p.jsxs("div",{className:"flex-1 min-w-0 space-y-2",children:[p.jsxs("div",{className:"flex items-center gap-2",children:[p.jsx("span",{className:"flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-xs shrink-0",children:e+1}),p.jsx("input",{type:"text",value:i.name,onChange:$=>H("name",$.target.value),placeholder:n.exerciseNamePlaceholder||"Nombre del ejercicio",className:"flex-1 bg-slate-900/70 border border-slate-700 rounded-xl px-3 py-2 text-sm sm:text-base font-bold text-slate-100 focus:outline-none focus:border-emerald-500"})]}),p.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[p.jsxs("button",{type:"button",onClick:()=>{T(null),W(null),f("catalog"),c(!0)},className:"px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] font-bold transition cursor-pointer",children:["📚 ",G?"Cambiar GIF":"Catálogo GIFs"]}),p.jsxs("button",{type:"button",onClick:Ue,className:"px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/40 text-[11px] font-bold transition cursor-pointer",title:"Modificar este GIF en el editor 3D y guardarlo con otro nombre",children:["✏️ ",G?"Editar GIF 3D / Renombrar":"Crear GIF 3D"]}),G&&p.jsx("button",{type:"button",onClick:()=>void $e(),className:"px-2.5 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/40 text-[11px] font-bold transition cursor-pointer",title:n.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:n.saveGifBtn||"💾 Guardar GIF"})]})]})]}),p.jsxs("div",{className:"flex items-center space-x-1 self-end sm:self-start shrink-0",children:[p.jsx("button",{type:"button",onClick:o,disabled:e===0,className:"p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-700/60 disabled:opacity-30 disabled:cursor-not-allowed",title:n.moveUpTitle||"Mover arriba",children:p.jsx(md,{size:16})}),p.jsx("button",{type:"button",onClick:d,disabled:e===t-1,className:"p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-700/60 disabled:opacity-30 disabled:cursor-not-allowed",title:n.moveDownTitle||"Mover abajo",children:p.jsx(gd,{size:16})}),p.jsx("button",{type:"button",onClick:a,className:"p-1.5 rounded-lg text-slate-400 hover:text-indigo-400 hover:bg-slate-700/60",title:n.duplicateTitle||"Duplicar",children:p.jsx(xd,{size:16})}),p.jsx("button",{type:"button",onClick:s,className:"p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-700/60",title:n.deleteTitle||"Eliminar",children:p.jsx(bd,{size:16})})]})]}),p.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2.5",children:[p.jsxs("div",{children:[p.jsx("label",{className:"block text-[11px] font-bold text-cyan-400 mb-1",children:n.rounds}),p.jsx("input",{type:"number",min:1,value:i.roundCount,onChange:$=>H("roundCount",parseInt($.target.value)||1),className:"w-full bg-slate-900/80 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm text-cyan-300 font-mono font-bold focus:outline-none focus:border-cyan-400"})]}),p.jsxs("div",{children:[p.jsx("label",{className:"block text-[11px] font-bold text-emerald-400 mb-1",children:n.work}),p.jsx("input",{type:"number",min:1,value:i.workDurationSeconds,onChange:$=>H("workDurationSeconds",parseInt($.target.value)||0),className:"w-full bg-[#0F4D2A]/40 border border-emerald-500/40 rounded-lg px-2.5 py-1.5 text-sm text-emerald-300 font-mono font-bold focus:outline-none focus:border-emerald-400"})]}),p.jsxs("div",{children:[p.jsx("label",{className:"block text-[11px] font-bold text-rose-400 mb-1",children:n.restBetween}),p.jsx("input",{type:"number",min:0,value:i.restBetweenRoundsSeconds,onChange:$=>H("restBetweenRoundsSeconds",parseInt($.target.value)||0),className:"w-full bg-[#7A0D1E]/40 border border-rose-500/40 rounded-lg px-2.5 py-1.5 text-sm text-rose-300 font-mono font-bold focus:outline-none focus:border-rose-400"})]}),p.jsxs("div",{children:[p.jsx("label",{className:"block text-[11px] font-bold text-amber-400 mb-1",children:n.restAfter}),p.jsx("input",{type:"number",min:0,value:i.restAfterExerciseSeconds,onChange:$=>H("restAfterExerciseSeconds",parseInt($.target.value)||0),className:"w-full bg-[#5E3A00]/40 border border-amber-500/40 rounded-lg px-2.5 py-1.5 text-sm text-amber-300 font-mono font-bold focus:outline-none focus:border-amber-400"})]})]}),p.jsxs("div",{className:"mt-2.5 pt-2 border-t border-slate-700/50 flex justify-between items-center text-xs text-slate-400",children:[p.jsx("span",{children:n.estimatedDuration||"Duración estimada del ejercicio:"}),p.jsx("span",{className:"font-semibold text-slate-300 font-mono",children:yt(l.totalSeconds)})]}),u&&p.jsx("div",{className:"fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4",onMouseDown:$=>{z.current=$.target===$.currentTarget},onClick:$=>{const de=z.current&&$.target===$.currentTarget;z.current=!1,de&&!y&&h!=="creator3d"&&c(!1)},children:p.jsxs("div",{className:`bg-slate-900 border border-slate-700 rounded-2xl w-full ${h==="creator3d"?"max-w-4xl":"max-w-2xl"} max-h-[92vh] flex flex-col shadow-2xl overflow-hidden transition-all`,onMouseDown:$=>$.stopPropagation(),onClick:$=>$.stopPropagation(),children:[p.jsxs("div",{className:"flex items-center justify-between px-5 py-3.5 border-b border-slate-800",children:[p.jsxs("div",{children:[p.jsx("h3",{className:"text-base font-black text-white",children:n.mediaModalTitle||"Animación GIF del ejercicio"}),p.jsx("p",{className:"text-xs text-slate-400",children:"Elige del catálogo, edita cualquier GIF para guardarlo con otro nombre o guárdalo en tu PC"})]}),p.jsx("button",{type:"button",onClick:()=>!y&&c(!1),className:"w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold flex items-center justify-center cursor-pointer",children:"×"})]}),p.jsxs("div",{className:"grid grid-cols-2 gap-1.5 px-4 pt-3 pb-2 bg-slate-950/60 border-b border-slate-800/80",children:[p.jsxs("button",{type:"button",onClick:()=>f("catalog"),className:`py-2 px-3 rounded-xl text-xs font-extrabold border transition cursor-pointer ${h==="catalog"?"bg-emerald-500/15 border-emerald-400 text-emerald-300":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:["📚 ",n.tabCatalog||"Catálogo"," (",Sn.length+A.length,") /"," ",n.tabUploadShort||"Cargar de PC"]}),p.jsx("button",{type:"button",onClick:()=>{if(!N){const $=(C==null?void 0:C.label)||(ci(i.name)?"":i.name.trim())||x.trim();F($),V(C?`${C.label} (Personalizado)`:$)}f("creator3d")},className:`py-2 px-3 rounded-xl text-xs font-extrabold border transition cursor-pointer ${h==="creator3d"?"bg-emerald-500/15 border-emerald-400 text-emerald-300":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:n.gifCreatorDualTab||"✨ Editor de GIF (IA / 3D)"})]}),p.jsx("div",{className:"p-4 space-y-4 overflow-y-auto flex-1",children:h==="creator3d"?p.jsx(sd,{initialExerciseName:N||(C==null?void 0:C.label)||(ci(i.name)?"":i.name.trim())||x.trim(),initialSaveAsName:L||(C?`${C.label} (Personalizado)`:ci(i.name)?"":i.name.trim()),editingSourceLabel:P,t:n,onApplyGif:me}):p.jsxs(p.Fragment,{children:[p.jsxs("div",{children:[p.jsx("input",{ref:j,type:"file",accept:"image/gif,image/png,image/jpeg,image/webp",onChange:Ge,className:"hidden"}),p.jsx("button",{type:"button",disabled:y,onClick:()=>{var $;return($=j.current)==null?void 0:$.click()},className:"w-full py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-slate-950 font-extrabold text-sm transition flex items-center justify-center gap-2 cursor-pointer",children:y?p.jsx("span",{children:n.optimizingGifBtn||"⏳ Optimizando GIF / imagen (220×220)..."}):p.jsx("span",{children:"📂 Cargar GIF desde una carpeta de mi PC (se añade a tu catálogo)"})}),M&&p.jsxs("p",{className:"mt-2 text-xs text-rose-400 font-medium",children:["⚠️ ",M]})]}),p.jsx("input",{type:"text",value:x,onChange:$=>v($.target.value),placeholder:n.searchExercisePlaceholder||"Buscar ejercicio (ej. burpees, boxeo, plancha)...",className:"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"}),p.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[p.jsxs("button",{type:"button",onClick:()=>g("all"),className:`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${m==="all"?"bg-emerald-500 text-slate-950":"bg-slate-800/90 text-slate-300 hover:bg-slate-700 border border-slate-700/70"}`,children:[n.allDisciplinesLabel||"Todos"," (",Sn.length,")"]}),ql.map($=>{const de=Sn.filter(Le=>Le.discipline===$).length,we=m===$;return p.jsxs("button",{type:"button",onClick:()=>g($),className:`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${we?"bg-emerald-500 text-slate-950":"bg-slate-800/90 text-slate-300 hover:bg-slate-700 border border-slate-700/70"}`,children:[Xr($,n)," (",de,")"]},$)})]}),ae.length>0&&p.jsxs("div",{className:"space-y-2",children:[p.jsxs("div",{className:"flex items-center justify-between",children:[p.jsxs("span",{className:"text-xs font-extrabold uppercase tracking-wider text-cyan-400",children:["⭐ Mi Catálogo Personal (",ae.length,")"]}),p.jsx("span",{className:"text-[11px] text-slate-400",children:"GIFs creados o editados por ti"})]}),p.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-3",children:ae.map($=>p.jsxs("div",{className:"rounded-xl p-2.5 border border-cyan-500/40 bg-slate-950/90 flex flex-col items-center gap-2 relative",children:[p.jsx("button",{type:"button",onClick:()=>{I(Xl($.id))},title:"Eliminar de Mi Catálogo",className:"absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white text-xs font-bold flex items-center justify-center cursor-pointer",children:"×"}),p.jsxs("button",{type:"button",onClick:()=>oe($),className:"flex flex-col items-center gap-1.5 w-full cursor-pointer",children:[p.jsx("img",{src:$.mediaData,alt:$.label,className:"w-24 h-24 rounded-xl object-contain bg-[#101827] border border-slate-800"}),p.jsx("span",{className:"text-xs font-bold text-cyan-200 leading-tight line-clamp-2 text-center",children:$.label})]}),p.jsxs("div",{className:"grid grid-cols-2 gap-1 w-full",children:[p.jsx("button",{type:"button",onClick:()=>le($),className:"py-1 px-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 text-[10px] font-bold transition cursor-pointer",children:"✏️ Editar"}),p.jsx("button",{type:"button",onClick:()=>void $e($.mediaData,$.label),className:"py-1 px-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 text-[10px] font-bold transition cursor-pointer",title:n.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:n.saveGifShortBtn||"💾 Guardar"})]})]},$.id))})]}),p.jsxs("div",{children:[p.jsxs("div",{className:"flex items-center justify-between mb-2",children:[p.jsxs("span",{className:"text-xs font-extrabold uppercase tracking-wider text-slate-400",children:[n.integratedCatalog||"Catálogo integrado"," (",ie.length,")"]}),G&&p.jsx("button",{type:"button",onClick:Me,className:"text-xs font-bold text-rose-400 hover:text-rose-300 cursor-pointer",children:n.clearCurrent||"Quitar actual"})]}),ie.length===0?p.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 text-center space-y-2.5",children:[p.jsxs("p",{className:"text-xs text-slate-400",children:[n.noPresetFound||"No hay ningún preset llamado"," ",p.jsxs("span",{className:"text-slate-200 font-semibold",children:['"',x.trim(),'"']})," ",n.inPresetsWord||"en los"," ",Sn.length," ",n.presetsWord||"predefinidos."]}),p.jsxs("button",{type:"button",onClick:()=>{F(x.trim()),V(x.trim()),W(null),f("creator3d")},className:"px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black transition cursor-pointer",children:["🎨 ",n.createIn3dBtn||"Crear en el Creador 3D"," (",x.trim(),")"]})]}):p.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-3",children:ie.map($=>{const de=(C==null?void 0:C.key)===$.key;return p.jsxs("div",{className:`rounded-xl p-2.5 border text-center transition flex flex-col items-center justify-between gap-2 ${de?"border-emerald-400 bg-emerald-500/15":"border-slate-800 bg-slate-950/80 hover:border-slate-600"}`,children:[p.jsxs("button",{type:"button",onClick:()=>se($),className:"flex flex-col items-center gap-1.5 w-full cursor-pointer",children:[p.jsx("img",{src:$.url,alt:$.label,className:"w-24 h-24 rounded-xl object-contain bg-[#101827] border border-slate-800/80"}),p.jsx("span",{className:"text-xs font-bold text-slate-100 leading-tight line-clamp-2",children:$.label}),p.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-1",children:[p.jsx("span",{className:"text-[9px] font-semibold px-1.5 py-0.5 rounded bg-slate-800 text-emerald-300",children:Kr($.muscleGroup,n)}),p.jsx("span",{className:"text-[9px] font-medium px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800",children:Yr($.equipment,n)})]})]}),p.jsxs("div",{className:"grid grid-cols-2 gap-1 w-full pt-1 border-t border-slate-800/80",children:[p.jsx("button",{type:"button",onClick:()=>Te($),className:"py-1 px-1.5 rounded-lg bg-slate-800 hover:bg-emerald-500/20 text-emerald-300 text-[10px] font-bold transition cursor-pointer",title:`Modificar "${$.label}" en 3D y guardarlo con otro nombre`,children:"✏️ Editar 3D"}),p.jsx("button",{type:"button",onClick:()=>void $e($.url,$.label),className:"py-1 px-1.5 rounded-lg bg-slate-800 hover:bg-cyan-500/20 text-cyan-300 text-[10px] font-bold transition cursor-pointer",title:n.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:n.saveGifShortBtn||"💾 Guardar"})]})]},$.key)})})]})]})})]})})]})},vx=({initialWorkout:i,activeRoutineIndex:e=0,onSelectRoutineIndex:t,t:n=Qn.es,onWorkoutChange:r,onSaveFile:a,onOpenFile:s,onPreviewRoutine:o,onShareWhatsApp:d})=>{const[l,u]=ce.useState(i),[c,h]=ce.useState(null),[f,x]=ce.useState(null),v=vd.useRef(null);ce.useEffect(()=>{u(G=>G===i?G:i),x(null)},[i]),ce.useEffect(()=>{r==null||r(l)},[l,r]);const m=e>=0&&e<l.routines.length?e:0,g=l.routines[m],y=g.category??l.category??"Fitness",w=g.sport??l.sport??"Fitness",M=tr(g),T=G=>{h(G),setTimeout(()=>h(null),3500)},R=()=>{var C,k;const G=S0(g);if(!G.isValid){const K=G.errors[0];if(K.field==="routine.name"){const ie=n.errRoutineNameEmpty||"⚠️ Debes ingresar un nombre para la rutina antes de guardar (ej: HIIT / Tabata).";x(ie),T(ie),(C=v.current)==null||C.focus(),(k=v.current)==null||k.scrollIntoView({behavior:"smooth",block:"center"})}else T(`⚠️ ${K.message}`);return!1}return x(null),!0},_=(G,C)=>{u(k=>{const K=[...k.routines];return K[m]={...K[m],[G]:C},{...k,...m===0?{[G]:C}:{},routines:K}})},A=(G,C)=>{G==="name"&&typeof C=="string"&&C.trim()&&x(null),u(k=>{const K=[...k.routines];let ie=C;if(typeof C!="string"){const ae=Number(C);G==="routineCycles"?ie=Math.min(99,Math.max(1,isNaN(ae)?1:Math.floor(ae))):ie=Math.min(86400,Math.max(0,isNaN(ae)?0:Math.floor(ae)))}return K[m]={...K[m],[G]:ie},{...k,routines:K}})},I=(G,C)=>{u(k=>{const K=[...k.routines],ie=[...K[m].exercises];return ie[G]=C,K[m]={...K[m],exercises:ie},{...k,routines:K}})},N=()=>{u(G=>{const C=[...G.routines],k=C[m].exercises,K=n.exerciseDefaultName||"Ejercicio",ie=new Set(k.map(oe=>oe.name.trim().toLowerCase()));let ae=k.length+1,H=`${K} ${ae}`;for(;ie.has(H.toLowerCase());)ae++,H=`${K} ${ae}`;const se={...Wl,id:"ex-"+Date.now(),name:H};return C[m]={...C[m],exercises:[...k,se]},{...G,routines:C}})},F=G=>{u(C=>{const k=[...C.routines],ie={...k[m].exercises[G],id:"ex-"+Date.now()+"-"+Math.random().toString(36).slice(2,5)},ae=[...k[m].exercises];return ae.splice(G+1,0,ie),k[m]={...k[m],exercises:ae},{...C,routines:k}})},L=G=>{if(g.exercises.length<=1){alert(n.minOneExerciseAlert||"La rutina debe tener al menos un ejercicio.");return}u(C=>{const k=[...C.routines],K=k[m].exercises.filter((ie,ae)=>ae!==G);return k[m]={...k[m],exercises:K},{...C,routines:k}})},V=(G,C)=>{const k=C==="up"?G-1:G+1;k<0||k>=g.exercises.length||u(K=>{const ie=[...K.routines],ae=[...ie[m].exercises],H=ae[G];return ae[G]=ae[k],ae[k]=H,ie[m]={...ie[m],exercises:ae},{...K,routines:ie}})},P=async()=>{if(!R())return;if(d){await d(l);return}const G=g.name.toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"rutina",C=JSON.stringify(l,null,2),k=new File([C],`${G}.wkt`,{type:"application/octet-stream"}),K=Kc(l,Hl,!0),ie=`🔥 ¡${g.name}! • ⏱️ ${yt(M.totalSeconds)} • 💪 ${g.exercises.length} ${n.exercisesWord||"ejercicios"}
📎 Toca la tarjeta o este enlace para abrir la rutina y descargar el archivo .wkt:
${K}`,ae=await $c(l,n);if(ae){const H=new File([ae],`${G}_card.png`,{type:"image/png"});if(typeof navigator.canShare=="function"&&navigator.canShare({files:[H,k]}))try{await navigator.share({title:g.name,text:ie,files:[H,k]});return}catch(se){if((se==null?void 0:se.name)==="AbortError")return}}window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(ie)}`,"_blank")},W=()=>{if(!R())return;const G=Yc(l);window.location.href=G,T(n.openingApp||"Abriendo aplicación en el móvil...")},j=()=>{R()&&(o==null||o())},z=async()=>{if(!R())return;if(a){await a(l)!==!1&&T(`💾 ${n.savedAs||"Guardado"}: ${g.name.trim()}.wkt`);return}const G=new Blob([JSON.stringify(l,null,2)],{type:"application/octet-stream"}),C=URL.createObjectURL(G),k=document.createElement("a");k.href=C,k.download=`${g.name.trim().toLowerCase().replace(/\s+/g,"_")}.wkt`,k.click(),URL.revokeObjectURL(C),T("Archivo .wkt descargado.")};return p.jsxs("div",{className:"max-w-4xl mx-auto px-4 py-8",children:[c&&p.jsx("div",{className:`fixed bottom-6 right-6 z-50 font-semibold px-4 py-3 rounded-xl shadow-lg border animate-bounce ${c.startsWith("⚠️")?"bg-rose-600 text-white border-rose-400":"bg-emerald-500 text-slate-950 border-emerald-400"}`,children:c}),p.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-800",children:[p.jsxs("div",{className:"flex items-center space-x-3",children:[p.jsx(Wr,{className:"w-10 h-10 shrink-0 shadow-md rounded-xl"}),p.jsxs("div",{children:[p.jsx("h1",{className:"text-2xl font-black text-slate-100 tracking-tight",children:n.appTitle}),p.jsx("p",{className:"text-xs text-slate-400",children:n.subtitle})]})]}),p.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[o&&p.jsx("button",{type:"button",onClick:j,className:"flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/30 rounded-lg text-xs font-bold transition cursor-pointer",children:p.jsx("span",{children:n.previewModeBtn||"👁️ Vista Previa"})}),s&&p.jsxs("button",{type:"button",onClick:s,className:"flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold transition cursor-pointer",title:n.openWktBtn||"Abrir archivo .wkt",children:[p.jsx(zl,{size:16}),p.jsx("span",{children:n.openFileBtn||"Abrir Archivo"})]}),p.jsxs("button",{type:"button",onClick:z,className:"flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold transition cursor-pointer",title:n.saveAs||"Elegir dónde guardar el archivo .wkt",children:[p.jsx(Gl,{size:16}),p.jsx("span",{children:n.saveLocalBtn||"Guardar Local"})]}),p.jsxs("button",{type:"button",onClick:P,className:"flex items-center space-x-1.5 px-3.5 py-1.5 bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 rounded-lg text-xs font-bold transition shadow-sm cursor-pointer",children:[p.jsx(jr,{className:"w-4 h-4 shrink-0"}),p.jsx("span",{children:n.shareWhatsApp})]}),p.jsxs("button",{type:"button",onClick:W,className:"flex items-center space-x-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition cursor-pointer",children:[p.jsx(_d,{size:16}),p.jsx("span",{children:n.openInApp})]})]})]}),l.routines.length>1&&p.jsxs("div",{className:"bg-slate-900/90 border border-slate-700/80 rounded-2xl p-3.5 mb-4",children:[p.jsx("div",{className:"flex items-center justify-between mb-2",children:p.jsxs("span",{className:"text-[11px] font-bold uppercase tracking-wider text-slate-400",children:["📚 ",n.routinesInFile||"Rutinas en archivo"," (",l.routines.length,")"]})}),p.jsx("div",{className:"flex flex-wrap gap-2",children:l.routines.map((G,C)=>{const k=C===m;return p.jsxs("button",{type:"button",onClick:()=>t==null?void 0:t(C),className:`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${k?"bg-emerald-500/20 border-emerald-500 text-emerald-300":"bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:[C+1,". ",G.name||`Rutina ${C+1}`]},C)})})]}),p.jsxs("div",{className:"bg-slate-800/60 border border-slate-700/70 rounded-2xl p-5 mb-4",children:[p.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 mb-4",children:[p.jsxs("div",{children:[p.jsxs("label",{className:"block text-xs font-semibold text-slate-300 mb-1",children:[n.routineName," ",p.jsx("span",{className:"text-rose-400",children:"*"})]}),p.jsx("input",{ref:v,type:"text",value:g.name,onChange:G=>A("name",G.target.value),placeholder:"Por ejemplo: HIIT / Tabata",className:`w-full bg-slate-900 border rounded-xl px-3 py-2 text-slate-100 font-semibold placeholder-slate-500 focus:outline-none transition ${f?"border-rose-500 ring-2 ring-rose-500/30 focus:border-rose-400":"border-slate-700 focus:border-emerald-500"}`}),f&&p.jsx("p",{className:"mt-1.5 text-xs font-bold text-rose-400",children:f})]}),p.jsxs("div",{children:[p.jsx("label",{className:"block text-xs font-semibold text-slate-300 mb-1",children:n.author}),p.jsx("input",{type:"text",value:g.author,onChange:G=>A("author",G.target.value),placeholder:"",className:"w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"})]})]}),p.jsxs("div",{className:`grid grid-cols-2 ${g.routineCycles>1?"sm:grid-cols-5":"sm:grid-cols-4"} gap-3`,children:[p.jsxs("div",{children:[p.jsx("label",{className:"block text-[11px] font-medium text-slate-400 mb-1",children:n.category}),p.jsx("input",{type:"text",value:y,onChange:G=>_("category",G.target.value),placeholder:"Fitness...",className:"w-full bg-slate-900/90 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm text-slate-200"})]}),p.jsxs("div",{children:[p.jsx("label",{className:"block text-[11px] font-medium text-slate-400 mb-1",children:n.sport}),p.jsx("input",{type:"text",value:w,onChange:G=>_("sport",G.target.value),placeholder:"HIIT...",className:"w-full bg-slate-900/90 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm text-slate-200"})]}),p.jsxs("div",{children:[p.jsx("label",{className:"block text-[11px] font-bold text-cyan-400 mb-1",children:n.cycles}),p.jsx("input",{type:"number",min:1,max:99,value:g.routineCycles,onChange:G=>A("routineCycles",G.target.value===""?1:parseInt(G.target.value,10)),className:"w-full bg-slate-900/90 border border-cyan-500/30 rounded-lg px-2.5 py-1.5 text-sm text-cyan-300 font-mono font-bold"})]}),g.routineCycles>1&&p.jsxs("div",{children:[p.jsx("label",{className:"block text-[11px] font-bold text-rose-400 mb-1",children:n.restBetweenCycles||"Pausa entre Ciclos (seg)"}),p.jsx("input",{type:"number",min:0,max:86400,value:g.restBetweenRoutinesSeconds??0,onChange:G=>A("restBetweenRoutinesSeconds",G.target.value===""?0:parseInt(G.target.value,10)),className:"w-full bg-[#7A0D1E]/35 border border-rose-500/40 rounded-lg px-2.5 py-1.5 text-sm text-rose-300 font-mono font-bold"})]}),p.jsxs("div",{children:[p.jsx("label",{className:"block text-[11px] font-bold text-amber-400 mb-1",children:n.prepareShort||"Preparación (seg)"}),p.jsx("input",{type:"number",min:0,max:86400,value:g.prepareDurationSeconds,onChange:G=>A("prepareDurationSeconds",G.target.value===""?0:parseInt(G.target.value,10)),className:"w-full bg-[#5E3A00]/35 border border-amber-500/40 rounded-lg px-2.5 py-1.5 text-sm text-amber-300 font-mono font-bold"})]})]})]}),p.jsx(y0,{metrics:M,t:n}),p.jsxs("div",{className:"my-6",children:[p.jsxs("div",{className:"flex items-center justify-between mb-3",children:[p.jsxs("h2",{className:"text-lg font-bold text-slate-200",children:[n.exercisesHeading||"Ejercicios"," (",g.exercises.length,")"]}),p.jsxs("button",{type:"button",onClick:N,className:"flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg text-xs transition cursor-pointer",children:[p.jsx(Io,{size:16}),p.jsx("span",{children:n.addExercise})]})]}),p.jsx("div",{className:"space-y-3",children:g.exercises.map((G,C)=>p.jsx(bx,{exercise:G,index:C,total:g.exercises.length,t:n,onChange:k=>I(C,k),onDuplicate:()=>F(C),onDelete:()=>L(C),onMoveUp:()=>V(C,"up"),onMoveDown:()=>V(C,"down")},G.id||C))}),p.jsxs("button",{type:"button",onClick:N,className:"mt-4 w-full py-3 border-2 border-dashed border-slate-700 hover:border-emerald-500/60 rounded-xl flex items-center justify-center space-x-2 text-slate-400 hover:text-emerald-400 transition cursor-pointer",children:[p.jsx(Io,{size:18}),p.jsx("span",{className:"text-sm font-semibold",children:n.addAnotherExercise})]})]})]})},_x=({workout:i,t:e,activeRoutineIndex:t=0,onSelectRoutineIndex:n,onOpenInApp:r,onEditInWeb:a,onDownloadWkt:s,onShareWhatsApp:o,onGoHome:d})=>{const l=t>=0&&t<i.routines.length?t:0,u=i.routines[l],c=u.category||i.category,h=u.sport||i.sport,f=tr(u),x=f.totalSeconds>0?Math.round(f.tutSeconds/f.totalSeconds*100):50,v=Math.max(0,100-x);return p.jsxs("div",{className:"max-w-2xl mx-auto px-4 py-6",children:[d&&p.jsx("div",{className:"mb-3 flex justify-between items-center",children:p.jsx("button",{type:"button",onClick:d,className:"px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer",children:p.jsx("span",{children:e.homeBtn||"🏠 Inicio"})})}),i.routines.length>1&&p.jsxs("div",{className:"mb-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-3",children:[p.jsxs("span",{className:"block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2",children:["📚 ",e.routinesInFile||"Rutinas en archivo"," (",i.routines.length,")"]}),p.jsx("div",{className:"flex flex-wrap gap-2",children:i.routines.map((m,g)=>{const y=g===l;return p.jsxs("button",{type:"button",onClick:()=>n==null?void 0:n(g),className:`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${y?"bg-emerald-500/20 border-emerald-500 text-emerald-300":"bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:[g+1,". ",m.name||`Rutina ${g+1}`]},g)})})]}),p.jsxs("div",{className:"bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border border-emerald-500/30 rounded-3xl p-6 shadow-2xl relative overflow-hidden",children:[p.jsx("div",{className:"absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"}),p.jsxs("div",{className:"flex flex-wrap items-center gap-2 mb-3",children:[p.jsx("span",{className:"px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",children:e.previewBadge||"✨ Rutina Compartida"}),c&&p.jsxs("span",{className:"px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700",children:["🏷️ ",c]}),h&&p.jsxs("span",{className:"px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-800 text-cyan-300 border border-slate-700",children:["🏅 ",h]}),u.routineCycles>1&&p.jsxs("span",{className:"px-2.5 py-1 rounded-full text-xs font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30",children:["🔄 ",u.routineCycles,"x ",e.cycles||e.cyclesLabel]}),u.routineCycles>1&&(u.restBetweenRoutinesSeconds??0)>0&&p.jsxs("span",{className:"px-2.5 py-1 rounded-full text-xs font-bold bg-rose-500/15 text-rose-300 border border-rose-500/30",children:["💨 ",e.restBetweenCyclesBadge||"Pausa entre ciclos",": ",yt(u.restBetweenRoutinesSeconds??0)]})]}),p.jsx("h1",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight",children:u.name}),u.author&&p.jsxs("p",{className:"text-xs sm:text-sm text-slate-400 mt-1.5 flex items-center gap-1.5",children:[p.jsxs("span",{children:["👤 ",e.sharedBy||"Compartida por",":"]}),p.jsx("strong",{className:"text-slate-200",children:u.author})]}),p.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-6",children:[p.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5 text-center",children:[p.jsx("span",{className:"block text-[10px] font-bold text-slate-400 uppercase tracking-wider",children:e.totalTime}),p.jsx("span",{className:"text-xl sm:text-2xl font-black text-white font-mono mt-1 block",children:yt(f.totalSeconds)})]}),p.jsxs("div",{className:"bg-[#0F4D2A]/40 border border-emerald-500/40 rounded-2xl p-3.5 text-center",children:[p.jsx("span",{className:"block text-[10px] font-bold text-emerald-300 uppercase tracking-wider",children:e.tut}),p.jsx("span",{className:"text-xl sm:text-2xl font-black text-emerald-400 font-mono mt-1 block",children:yt(f.tutSeconds)})]}),p.jsxs("div",{className:"bg-[#7A0D1E]/40 border border-rose-500/40 rounded-2xl p-3.5 text-center",children:[p.jsx("span",{className:"block text-[10px] font-bold text-rose-300 uppercase tracking-wider",children:e.rest}),p.jsx("span",{className:"text-xl sm:text-2xl font-black text-rose-400 font-mono mt-1 block",children:yt(f.restSeconds)})]}),p.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5 text-center",children:[p.jsx("span",{className:"block text-[10px] font-bold text-slate-400 uppercase tracking-wider",children:e.totalRounds}),p.jsxs("span",{className:"text-xl sm:text-2xl font-black text-cyan-400 font-mono mt-1 block",children:[f.totalRounds," ",p.jsxs("span",{className:"text-xs font-normal text-slate-500",children:["(",f.exerciseCount,")"]})]})]})]}),p.jsxs("div",{className:"mb-6",children:[p.jsxs("div",{className:"flex justify-between text-[11px] font-semibold text-slate-400 mb-1.5",children:[p.jsx("span",{children:e.workVsRestRatio||"Distribución Trabajo vs Descanso"}),p.jsxs("span",{children:[p.jsxs("strong",{className:"text-emerald-400",children:[x,"%"]})," /"," ",p.jsxs("strong",{className:"text-rose-400",children:[v,"%"]})]})]}),p.jsxs("div",{className:"w-full h-2.5 bg-slate-950 rounded-full overflow-hidden flex border border-slate-800",children:[p.jsx("div",{style:{width:`${x}%`},className:"bg-emerald-500 h-full transition-all"}),p.jsx("div",{style:{width:`${v}%`},className:"bg-rose-500 h-full transition-all"})]})]}),p.jsxs("div",{className:"space-y-2.5 mb-6",children:[p.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2.5",children:[p.jsx("button",{type:"button",onClick:r,className:"w-full py-3.5 px-5 bg-emerald-500 hover:bg-emerald-400 active:scale-[0.99] text-slate-950 font-black rounded-2xl text-base shadow-lg shadow-emerald-500/20 transition flex items-center justify-center gap-2 cursor-pointer",children:p.jsx("span",{children:e.openInApp})}),p.jsxs("a",{href:`./${qr}`,download:qr,className:"w-full py-3.5 px-5 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.99] text-white font-black rounded-2xl text-sm sm:text-base shadow-lg shadow-indigo-500/20 transition flex items-center justify-center gap-2 cursor-pointer text-center",children:[p.jsx(Wr,{className:"w-6 h-6 shrink-0"}),p.jsx("span",{children:e.downloadApkBtn||"Descargar App Android (.apk)"})]})]}),p.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-2",children:[p.jsx("button",{type:"button",onClick:a,className:"py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold rounded-xl text-xs border border-slate-700 transition cursor-pointer",children:e.editRoutineBtn||"✏️ Editar en Web"}),p.jsx("button",{type:"button",onClick:s,className:"py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold rounded-xl text-xs border border-slate-700 transition cursor-pointer",children:e.downloadWktBtn||"📥 Descargar (.wkt)"}),p.jsxs("button",{type:"button",onClick:o,className:"py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-emerald-300 font-bold rounded-xl text-xs border border-slate-700 transition cursor-pointer flex items-center justify-center gap-1.5",children:[p.jsx(jr,{className:"w-4 h-4 text-[#25D366] shrink-0"}),p.jsx("span",{children:e.shareWhatsApp})]})]})]}),p.jsxs("div",{children:[p.jsxs("div",{className:"flex items-center justify-between mb-3",children:[p.jsxs("h2",{className:"text-sm font-extrabold text-slate-300 uppercase tracking-wider",children:[e.exercisesList," (",u.exercises.length,")"]}),u.prepareDurationSeconds>0&&p.jsxs("span",{className:"text-xs font-mono text-amber-300 bg-[#5E3A00]/50 border border-amber-500/40 px-2.5 py-0.5 rounded-lg font-bold",children:["⏱️ ",e.prepareBadge||"Preparación",": ",yt(u.prepareDurationSeconds)]})]}),p.jsx("div",{className:"space-y-2.5",children:u.exercises.map((m,g)=>{const y=ua(m),w=qs(m);return p.jsxs("div",{className:"bg-slate-950/80 border border-slate-800/90 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",children:[p.jsxs("div",{className:"flex items-center gap-3",children:[p.jsx("span",{className:"w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-black text-xs flex items-center justify-center shrink-0",children:g+1}),w&&p.jsx("img",{src:w,alt:m.name,className:"w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-contain border border-slate-700 bg-[#101827] shrink-0"}),p.jsxs("div",{children:[p.jsx("h3",{className:"font-bold text-slate-100 text-sm sm:text-base",children:m.name}),p.jsxs("div",{className:"flex flex-wrap items-center gap-2 mt-1 text-[11px] font-mono",children:[p.jsxs("span",{className:"px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-cyan-300 font-semibold",children:["🔄 ",m.roundCount," ",e.rounds]}),p.jsxs("span",{className:"px-2 py-0.5 rounded bg-[#0F4D2A]/60 border border-emerald-500/40 text-emerald-300 font-bold",children:["⚡ ",yt(m.workDurationSeconds)]}),m.restBetweenRoundsSeconds>0&&p.jsxs("span",{className:"px-2 py-0.5 rounded bg-[#7A0D1E]/60 border border-rose-500/40 text-rose-300 font-bold",children:["💨 ",yt(m.restBetweenRoundsSeconds)]}),m.restAfterExerciseSeconds>0&&p.jsxs("span",{className:"px-2 py-0.5 rounded bg-[#5E3A00]/60 border border-amber-500/40 text-amber-300 font-bold",children:["🛑 ",yt(m.restAfterExerciseSeconds)]})]})]})]}),p.jsxs("div",{className:"text-right sm:border-l sm:border-slate-800 sm:pl-4 flex sm:flex-col justify-between items-center sm:items-end",children:[p.jsx("span",{className:"text-[10px] uppercase text-slate-500 font-semibold",children:e.subtotal}),p.jsx("span",{className:"text-sm font-mono font-bold text-slate-200",children:yt(y.totalSeconds)})]})]},m.id||g)})})]})]})]})},kl={es:{langCode:"es",title:"Manual de Instrucciones",subtitle:`Guía completa paso a paso de ${ft} (Web) y App Android`,printBtn:"Imprimir / PDF",printBtnShort:"PDF",printTitle:"Imprimir o guardar el manual completo como PDF",webTab:"Manual App Web",androidTab:"Manual App Android",sectionsWord:"secciones",searchPlaceholder:"🔍 Buscar en el manual (ej. GIF 3D, guardar en PC, WhatsApp, voz, tiempos)...",noResults:i=>`No se encontraron secciones para "${i}".`,tipLabel:"Consejo:",footerText:`${ft} & App Android • Compatible con archivos`,footerCompat:"y GIFs 3D",understoodBtn:"Entendido",printWebHeading:`Parte 1 · Manual de la Aplicación Web (${ft})`,printAndroidHeading:"Parte 2 · Manual de la Aplicación Android",printFooterNote:`${ft} — ${rn}`,webSections:[{id:"web-inicio",badge:"Paso 1",icon:"🚀",title:"Pantalla de Inicio y Primeros Pasos",summary:"Crea una rutina desde cero, abre un archivo .wkt de tu PC, explora ejemplos o descarga la App Android.",steps:["Pulsa «+ Nueva Rutina» para abrir el editor con una plantilla en blanco lista para configurar.","Pulsa «Abrir archivo .wkt» para cargar una rutina que hayas guardado previamente en cualquier carpeta de tu computadora o recibido por WhatsApp.","Pulsa «Descargar App Android (.apk)» si deseas instalar la aplicación nativa en tu teléfono o tablet Android.","En la parte inferior de la portada puedes pulsar sobre cualquiera de las rutinas de ejemplo (Tabata Clásico, Rondas de Boxeo o HIIT Full Body) para ver su vista previa o editarlas."],tip:"En la esquina superior derecha siempre tienes el selector de Idioma con las banderas de cada país y el botón «📖 Manual»."},{id:"web-rutina",badge:"Paso 2",icon:"📋",title:"Configurar Datos de la Rutina y Validación de Nombre",summary:"Define el nombre obligatorio, autor, categoría, deporte, ciclos globales y tiempo de preparación.",steps:["Nombre de la Rutina (* Obligatorio): Al crear una nueva rutina el campo comienza en blanco con la sugerencia «Por ejemplo: HIIT / Tabata».","Validación antes de guardar: Si intentas guardar, previsualizar o compartir sin haber escrito el nombre de la rutina, el campo se resaltará en rojo y hará foco automáticamente para recordarte completarlo.","Autor / Entrenador, Categoría y Deporte: Te permiten clasificar tus entrenamientos (ej. Fitness, HIIT, Boxeo, Fuerza) para filtrarlos luego en la App Android.","Ciclos Globales y Pausa entre Ciclos: Define cuántas veces completas se repetirá todo el circuito de ejercicios y, si eliges más de 1 ciclo, configura el descanso entre un ciclo y el siguiente.","Preparación (seg): Cuenta regresiva inicial en color ámbar antes de comenzar el primer ejercicio (por defecto 5 segundos, o 0 si deseas empezar sin espera).","Archivos con múltiples rutinas: Si abres un archivo .wkt exportado desde Android con varias rutinas, aparecerá un selector superior para alternar entre ellas conservándolas todas al guardar.","Barra de Métricas: Muestra en vivo el Tiempo Total, el Trabajo neto (TUT), el Descanso acumulado y las Rondas Totales."]},{id:"web-ejercicios",badge:"Paso 3",icon:"💪",title:"Lista de Ejercicios, Rondas y Tiempos",summary:"Configura cada ejercicio con su miniatura GIF grande, rondas, trabajo y pausas.",steps:["Cada tarjeta muestra a la izquierda una miniatura GIF grande (96×96 / 112×112 px) donde puedes apreciar claramente la animación 3D del ejercicio.","Rondas: Cantidad de series que harás de ese ejercicio antes de pasar al siguiente.","Trabajo (seg): Duración activa de cada serie (en verde).","Pausa Rondas (seg): Descanso entre una serie y la siguiente del mismo ejercicio (en rojo).","Pausa Final (seg): Descanso al terminar todas las rondas de este ejercicio antes de pasar al siguiente ejercicio (en ámbar).","Usa los botones de arriba a la derecha de cada tarjeta para mover el ejercicio arriba (↑) o abajo (↓), duplicarlo (📋) o eliminarlo (🗑️). Puedes repetir ejercicios con el mismo nombre."]},{id:"web-catalogo-3d",badge:"Paso 4",icon:"🎨",title:"Catálogo de 40 GIFs, Editor GIF 3D y Guardar con Otro Nombre",summary:"Elige entre 40 animaciones 3D, modifica cualquier GIF del catálogo guardándolo con otro nombre o crea cualquier ejercicio desde cero.",steps:["Elegir del Catálogo (40 ejercicios): Haz clic en la miniatura del ejercicio o en «📚 Catálogo GIFs». Busca por nombre o categoría y haz clic en cualquier tarjeta para asignarla.","Editar un GIF del Catálogo y guardarlo con otro nombre: Pulsa «✏️ Editar GIF 3D / Renombrar» en el ejercicio (o «✏️ Editar 3D» debajo de cualquier tarjeta del catálogo). Se abrirá el Editor 3D con la animación cargada.","En el campo «🏷️ Guardar GIF / Ejercicio con el nombre:» escribe el nuevo nombre que quieras darle (ej. «Sentadilla con Salto» o «Flexiones Diamante»).","Personaliza la Postura base (De pie, Boca arriba, Boca abajo, Plancha, 4 apoyos, Sentado), el Equipo (Mancuernas, Barra, Kettlebell, Cajón, Guantes, Colchoneta), el Ángulo de Cámara, la Velocidad y los ángulos del Torso, Brazos y Piernas en Pose A (Inicio) y Pose B (Fin).","Crear cualquier ejercicio nuevo por texto: Escribe cualquier ejercicio en «✨ Movimiento base / Descripción» (ej. «Bicho muerto alternado», «Puente a una pierna») y pulsa «Generar pose».","Al pulsar «🎨 Guardar como ... y aplicar», el GIF se aplica al ejercicio con su nuevo nombre y queda guardado en «⭐ Mi Catálogo Personal» dentro de la pestaña Catálogo."],tip:"Activa las casillas «Mover ambos brazos iguales (simétrico)» o «Mover ambas piernas iguales» para editar ejercicios bilaterales en la mitad de tiempo."},{id:"web-guardar-gif-pc",badge:"Paso 5",icon:"💾",title:"Guardar GIFs en tu PC para Armar tu Propio Catálogo",summary:"Elige en qué carpeta de tu computadora guardar cada archivo .gif y vuelve a cargarlos cuando quieras.",steps:["En cualquier ejercicio que tenga un GIF asignado, pulsa el botón «💾 Guardar GIF en PC...» (también disponible como «💾 En PC» en cada tarjeta del catálogo o «💾 Guardar .gif en PC (elegir carpeta)...» dentro del Editor 3D).","Se abrirá la ventana nativa de tu sistema operativo («Guardar como...») para que elijas libremente la carpeta de tu PC y el nombre del archivo .gif.","Así puedes organizar en tu disco duro tus propias carpetas de GIFs por grupo muscular o tipo de entrenamiento.","Para usar un GIF guardado en tu PC en cualquier rutina, abre el selector de GIF y pulsa el botón verde «📂 Cargar GIF desde una carpeta de mi PC»."]},{id:"web-guardar-whatsapp",badge:"Paso 6",icon:"📲",title:"Guardar Rutina (.wkt), Vista Previa y Compartir por WhatsApp",summary:"Guarda tus archivos .wkt en la carpeta que elijas y compártelos por WhatsApp con tarjeta visual e iconos.",steps:["Guardar Local (.wkt): Pulsa «Guardar Local» en la barra superior del editor (o «Descargar (.wkt)» en la Vista Previa). Se abrirá el cuadro «Guardar como...» para elegir la carpeta donde guardar el archivo .wkt.","Vista Previa (👁️): Muestra la tarjeta resumen con el gráfico de porcentaje Trabajo vs. Descanso y la lista completa de ejercicios con sus miniaturas GIF grandes.","Compartir por WhatsApp desde PC: Al pulsar el botón verde «Compartir WhatsApp», se genera automáticamente la Tarjeta Visual (.png) con las miniaturas 3D y se copia a tu portapapeles.","En la ventana de WhatsApp puedes: 1) Pegar la tarjeta visual en el chat con Ctrl + V (o guardarla como .png), 2) Guardar el archivo .wkt para adjuntarlo al chat, y 3) Pulsar «Abrir WhatsApp con el mensaje» para enviar el resumen con todos sus iconos y enlace interactivo."]}],androidSections:[{id:"and-lista",badge:"App Android · 1",icon:"📱",title:"Pantalla Principal de Rutinas y Filtros",summary:"Organiza, busca, marca favoritas e inicia tus rutinas con un solo toque.",steps:["Usa la barra de búsqueda superior para encontrar cualquier rutina por nombre, categoría, deporte o autor.","Toca los filtros horizontales (Todas, Favoritas ⭐, HIIT, Tabata, Boxeo, Fuerza) para ver solo las rutinas de esa categoría.","En cada tarjeta de rutina puedes tocar «▶ Comenzar» para iniciar el cronómetro, «⭐» para fijarla en favoritas, «✏️» para editarla, «📋» para duplicarla, «📤» para compartirla o «🗑️» para eliminarla.","Toca la insignia de racha («🔥 Xd») arriba a la derecha para ver tus estadísticas e historial de entrenamientos completados."]},{id:"and-menu",badge:"App Android · 2",icon:"⚙️",title:"Menú General (⋮ Esquina Superior Derecha)",summary:"Accede a Estadísticas, Importar/Exportar .wkt, Estudio Web, Apariencia, Idioma/Voz y este Manual.",steps:["🔥 Estadísticas y Racha: Revisa tus días consecutivos de entrenamiento y el historial de sesiones finalizadas.","📥 Importar rutina (.wkt): Carga en la App cualquier archivo .wkt creado en la Web o recibido por WhatsApp.","📤 Exportar rutina (.wkt): Permite seleccionar una o varias rutinas a la vez para exportarlas o hacer copia de seguridad.",`🌐 Abrir Estudio Web: Abre ${rn} directamente en el navegador.`,"🎨 Apariencia y Colores: Elige entre los temas Clásico, Cyberpunk, Fuego y Hielo o Alto Contraste, personaliza el color de cada fase y elige entre Modo Acentos (AMOLED) o Pantalla Completa Inmersiva.","🗣️ Idioma y Asistente de Voz: Cambia entre los 7 idiomas con sus banderas y pulsa «🔊 Probar» para escuchar la voz del entrenador.","📖 Manual de Instrucciones: Abre esta guía completa paso a paso dentro de la aplicación Android en tu idioma seleccionado."]},{id:"and-editor",badge:"App Android · 3",icon:"✏️",title:"Editor de Rutinas en el Celular y Rueda de Tiempo",summary:"Ajusta tiempos con el tambor circular, atajos rápidos y catálogo de GIFs 3D.",steps:["Toca el botón flotante «+» en la pantalla principal para crear una nueva rutina o el icono «✏️» en una existente.","Selector Circular de Tiempo (TimeWheelPicker): Desliza horas, minutos y segundos, o toca los chips rápidos inferiores (0s, 10s, 15s, 30s, 45s, 1m) para configurar en un instante.","Botón «Sin descanso»: Tócalo (o desliza horizontalmente la tarjeta de descanso) para dejar la pausa en 00:00.","Miniatura GIF del Ejercicio: Toca el recuadro de imagen a la izquierda del nombre del ejercicio para elegir cualquiera de los 40 GIFs 3D del catálogo o subir un GIF/imagen de la galería de tu teléfono."]},{id:"and-timer",badge:"App Android · 4",icon:"⏱️",title:"Temporizador Activo, Voz, Música y Segundo Plano",summary:"Entrena con alertas por voz, código de colores por fase, control de música y servicio continuo.",steps:["Código de colores automático (tema Clásico): Ámbar en Preparación, Verde en Trabajo activo («¡A ENTRENAR!») y Rojo en Descanso (personalizables en Apariencia).","Animación inteligente: Durante Trabajo activo el GIF 3D se anima dentro del anillo; durante Preparación, Descansos o Pausa queda congelado en la Posición A (postura inicial) para que te prepares con claridad.","Controles en vivo: Pausa/Reanuda (⏯), Salta al siguiente intervalo (⏭), Reinicia (🔄) o activa/silencia los pitidos (🔊) y el asistente de voz (🗣️) sin detener la rutina.","Control Multimedia y TV Cast: Controla tu música (anterior, play/pausa, siguiente y volumen deslizando verticalmente) o envía la pantalla a tu Smart TV con audio continuo sin cortes.","Funcionamiento con pantalla bloqueada: Gracias al Servicio en Segundo Plano, el temporizador y las indicaciones por voz nunca se detienen aunque apagues la pantalla o cambies de aplicación."]},{id:"and-compartir",badge:"App Android · 5",icon:"🔄",title:"Compartir e Importar entre Web, WhatsApp y Celular",summary:"Envía rutinas completas con tarjeta visual + archivo .wkt adjunto.",steps:["Desde la App Android a WhatsApp: Toca el icono de compartir en cualquier rutina y elige «Compartir tarjeta y .wkt (WhatsApp)». Se enviará en un solo paso la tarjeta visual PNG con las miniaturas 3D + el archivo .wkt + el texto resumen con iconos.","Recibir un archivo .wkt en el celular: Simplemente toca el archivo .wkt en WhatsApp o en tu carpeta de Descargas (o usa «⋮ → Importar rutina (.wkt)») y se importará con todos sus tiempos y animaciones GIF."]}]},en:{langCode:"en",title:"User Manual",subtitle:`Complete step-by-step guide for ${ft} (Web) and Android App`,printBtn:"Print / PDF",printBtnShort:"PDF",printTitle:"Print or save the complete manual as PDF",webTab:"Web App Manual",androidTab:"Android App Manual",sectionsWord:"sections",searchPlaceholder:"🔍 Search manual (e.g. 3D GIF, save to PC, WhatsApp, voice, timers)...",noResults:i=>`No sections found for "${i}".`,tipLabel:"Tip:",footerText:`${ft} & Android App • Compatible with`,footerCompat:"files and 3D GIFs",understoodBtn:"Got it",printWebHeading:`Part 1 · Web Application Manual (${ft})`,printAndroidHeading:"Part 2 · Android Application Manual",printFooterNote:`${ft} — ${rn}`,webSections:[{id:"web-inicio",badge:"Step 1",icon:"🚀",title:"Home Screen and Getting Started",summary:"Create a routine from scratch, open a .wkt file from your PC, explore examples, or download the Android App.",steps:["Click «+ New Routine» to open the editor with a blank template ready to configure.","Click «Open .wkt file» to load a routine previously saved anywhere on your computer or received via WhatsApp.","Click «Download Android App (.apk)» if you want to install the native app on your Android phone or tablet.","At the bottom of the home screen, click any sample routine (Classic Tabata, Boxing Rounds, or Full Body HIIT) to preview or edit it."],tip:"In the top-right corner you always have the Language selector with country flags and the «📖 Manual» button."},{id:"web-rutina",badge:"Step 2",icon:"📋",title:"Routine Settings and Name Validation",summary:"Configure the required name, author, category, sport, global cycles, and preparation countdown.",steps:["Routine Name (* Required): When creating a new routine, the field starts blank with the hint «e.g. HIIT / Tabata».","Validation before saving: If you try to save, preview, or share without a routine name, the field highlights in red and focuses automatically.","Author / Coach, Category, and Sport: Classify your workouts (e.g. Fitness, HIIT, Boxing, Strength) so you can filter them later in the Android App.","Global Cycles & Rest Between Cycles: Define how many times the entire circuit repeats and, when using more than 1 cycle, set the rest interval between cycles.","Preparation (sec): Initial amber countdown before starting the first exercise (5 seconds by default, or 0 to start immediately).","Multi-routine files: When opening a .wkt file exported from Android containing multiple routines, a top selector lets you switch between them while preserving all routines on save.","Live Metrics Bar: Displays Total Time, net Work Time (TUT), cumulative Rest, and Total Rounds in real time."]},{id:"web-ejercicios",badge:"Step 3",icon:"💪",title:"Exercise List, Rounds, and Intervals",summary:"Configure each exercise with its large GIF thumbnail, rounds, work duration, and rest periods.",steps:["Each card shows a large GIF thumbnail (96×96 / 112×112 px) on the left so you can clearly see the 3D exercise animation.","Rounds: Number of sets to perform for that exercise before moving to the next one.","Work (sec): Active work duration for each set (green).","Round Rest (sec): Rest between consecutive sets of the same exercise (red).","Final Rest (sec): Rest after completing all rounds of this exercise before starting the next exercise (amber).","Use the top-right buttons on each card to move up (↑), move down (↓), duplicate (📋), or delete (🗑️). Repeating exercise names is supported."]},{id:"web-catalogo-3d",badge:"Step 4",icon:"🎨",title:"40-GIF Catalog, 3D GIF Editor, and Save As New Name",summary:"Pick from 40 3D animations, customize any catalog GIF under a new name, or generate any exercise from scratch.",steps:["Pick from Catalog (40 exercises): Click the exercise thumbnail or «📚 GIF Catalog». Search by name or category and click any card to assign it.","Edit a Catalog GIF and save with a new name: Click «✏️ Edit 3D GIF / Rename» on the exercise (or «✏️ Edit 3D» under any catalog card) to open the 3D Editor preloaded with that animation.","In «🏷️ Save GIF / Exercise as:», enter the new name you want to assign (e.g. «Jump Squat» or «Diamond Push-ups»).","Customize Base Posture (Standing, Supine, Prone, Plank, Quadruped, Seated), Equipment (Dumbbells, Barbell, Kettlebell, Box, Gloves, Mat), Camera Angle, Speed, and Torso/Arms/Legs angles in Pose A (Start) and Pose B (End).","Generate any new exercise from text: Type any exercise in «✨ Base movement / Description» (e.g. «Alternating dead bug», «Single-leg glute bridge») and click «Generate pose».","Click «🎨 Save as ... and apply» to apply the GIF to the exercise and save it in «⭐ My Personal Catalog» inside the Catalog tab."],tip:"Enable «Move both arms identically (symmetric)» or «Move both legs identically» to edit bilateral movements in half the time."},{id:"web-guardar-gif-pc",badge:"Step 5",icon:"💾",title:"Save GIFs to Your PC to Build Your Own Catalog",summary:"Choose any folder on your computer to save each .gif file and reload them whenever you need.",steps:["On any exercise with an assigned GIF, click «💾 Save GIF to PC...» (also available as «💾 To PC» on catalog cards or inside the 3D Editor).","Your operating system's native «Save As...» dialog opens so you can freely choose the destination folder and .gif filename.","This lets you organize your own GIF folders on disk by muscle group or workout style.","To reuse a saved GIF from your PC in any routine, open the GIF selector and click the green «📂 Load GIF from a PC folder» button."]},{id:"web-guardar-whatsapp",badge:"Step 6",icon:"📲",title:"Save Routine (.wkt), Preview, and Share on WhatsApp",summary:"Save .wkt files to any folder and share them on WhatsApp with a visual card and icons.",steps:["Save Local (.wkt): Click «Save Local» in the editor top bar (or «Download (.wkt)» in Preview). The native «Save As...» dialog lets you pick the exact folder.","Preview (👁️): Shows the summary card with the Work vs. Rest ratio chart and the full exercise list with large GIF thumbnails.","Share via WhatsApp from PC: Clicking the green «Share WhatsApp» button automatically generates the Visual Card (.png) with 3D thumbnails and copies it to your clipboard.","In the WhatsApp modal you can: 1) Paste the visual card in chat with Ctrl + V (or save it as .png), 2) Save the .wkt file to attach to the chat, and 3) Click «Open WhatsApp with message» to send the summary with all icons and interactive link."]}],androidSections:[{id:"and-lista",badge:"Android App · 1",icon:"📱",title:"Main Routines Screen and Filters",summary:"Organize, search, favorite, and start your routines with a single tap.",steps:["Use the top search bar to find any routine by name, category, sport, or author.","Tap the horizontal filters (All, Favorites ⭐, HIIT, Tabata, Boxing, Strength) to narrow your routine list.","On each routine card, tap «▶ Start» to launch the timer, «⭐» to favorite, «✏️» to edit, «📋» to duplicate, «📤» to share, or «🗑️» to delete.","Tap the streak badge («🔥 Xd») in the top-right corner to view your workout stats and completed history."]},{id:"and-menu",badge:"Android App · 2",icon:"⚙️",title:"General Menu (⋮ Top-Right Corner)",summary:"Access Statistics, Import/Export .wkt, Web Studio, Appearance, Language/Voice, and this Manual.",steps:["🔥 Stats & Streak: Review your consecutive training days and history of completed sessions.","📥 Import routine (.wkt): Load any .wkt file created in the Web Studio or received on WhatsApp.","📤 Export routine (.wkt): Select one or multiple routines at once to export or back up.",`🌐 Open Web Studio: Launches ${rn} directly in your browser.`,"🎨 Appearance & Colors: Pick from Classic, Cyberpunk, Fire & Ice, or High Contrast themes, customize each phase color, and switch between Accent (AMOLED) or Full-Screen Immersive mode.","🗣️ Language & Voice Coach: Switch between all 7 languages with country flags and tap «🔊 Test» to preview the coach's voice.","📖 User Manual: Opens this complete step-by-step guide inside the Android app in your selected language."]},{id:"and-editor",badge:"Android App · 3",icon:"✏️",title:"Mobile Routine Editor and Time Wheel",summary:"Adjust intervals with the circular wheel picker, quick chips, and 3D GIF catalog.",steps:["Tap the floating «+» button on the main screen to create a new routine or «✏️» on an existing one.","Circular Time Picker (TimeWheelPicker): Scroll hours, minutes, and seconds, or tap the quick preset chips (0s, 10s, 15s, 30s, 45s, 1m) for instant setup.","«No rest» button: Tap it (or swipe the rest card horizontally) to set rest time to 00:00.","Exercise GIF Thumbnail: Tap the image box next to the exercise name to pick any of the 40 3D catalog GIFs or upload a GIF/image from your phone gallery."]},{id:"and-timer",badge:"Android App · 4",icon:"⏱️",title:"Active Timer, Voice, Music, and Background Mode",summary:"Train with voice cues, phase color coding, music controls, and uninterrupted background execution.",steps:["Automatic phase color coding (Classic theme): Amber for Prepare, Green for Active Work, and Red for Rest (fully customizable in Appearance).","Smart animation: During active Work the 3D GIF animates inside the timer ring; during Prepare, Rest, or Pause it freezes on Pose A (starting posture) so you can get ready clearly.","Live controls: Pause/Resume (⏯), Skip to next interval (⏭), Restart (🔄), or toggle beeps (🔊) and voice cues (🗣️) without stopping the workout.","Media Controls & TV Cast: Control your music player (previous, play/pause, next, and vertical volume slider) or cast your screen to a Smart TV with smooth, glitch-free audio.","Screen-off background service: Thanks to the Foreground Service, the timer and voice cues keep running accurately even if you lock the screen or switch apps."]},{id:"and-compartir",badge:"Android App · 5",icon:"🔄",title:"Share and Import Across Web, WhatsApp, and Phone",summary:"Send complete routines with a visual PNG card + attached .wkt file.",steps:["From Android App to WhatsApp: Tap Share on any routine card and select «Share card & .wkt (WhatsApp)». In one step it sends the visual PNG card with 3D thumbnails + the .wkt file + formatted text summary.","Receive a .wkt file on your phone: Tap the .wkt file in WhatsApp or your Downloads folder (or use «⋮ → Import routine (.wkt)») to import all intervals and GIF animations automatically."]}]},pt:{langCode:"pt",title:"Manual de Instruções",subtitle:`Guia completo passo a passo do ${ft} (Web) e App Android`,printBtn:"Imprimir / PDF",printBtnShort:"PDF",printTitle:"Imprimir ou salvar o manual completo em PDF",webTab:"Manual App Web",androidTab:"Manual App Android",sectionsWord:"seções",searchPlaceholder:"🔍 Buscar no manual (ex. GIF 3D, salvar no PC, WhatsApp, voz, tempos)...",noResults:i=>`Nenhuma seção encontrada para "${i}".`,tipLabel:"Dica:",footerText:`${ft} & App Android • Compatível com arquivos`,footerCompat:"e GIFs 3D",understoodBtn:"Entendido",printWebHeading:`Parte 1 · Manual do Aplicativo Web (${ft})`,printAndroidHeading:"Parte 2 · Manual do Aplicativo Android",printFooterNote:`${ft} — ${rn}`,webSections:[{id:"web-inicio",badge:"Passo 1",icon:"🚀",title:"Tela Inicial e Primeiros Passos",summary:"Crie uma rotina do zero, abra um arquivo .wkt do seu PC, explore exemplos ou baixe o App Android.",steps:["Clique em «+ Nova Rotina» para abrir o editor com um modelo em branco pronto para configurar.","Clique em «Abrir arquivo .wkt» para carregar uma rotina salva anteriormente no seu computador ou recebida pelo WhatsApp.","Clique em «Baixar App Android (.apk)» para instalar o aplicativo nativo no seu celular ou tablet Android.","Na parte inferior da tela inicial, clique em qualquer rotina de exemplo (Tabata Clássico, Rounds de Boxe ou HIIT Full Body) para visualizar ou editar."],tip:"No canto superior direito você sempre encontra o seletor de Idioma com bandeiras e o botão «📖 Manual»."},{id:"web-rutina",badge:"Passo 2",icon:"📋",title:"Configurar Dados da Rotina e Validação de Nome",summary:"Defina o nome obrigatório, autor, categoria, esporte, ciclos globais e tempo de preparação.",steps:["Nome da Rotina (* Obrigatório): Ao criar uma nova rotina, o campo começa em branco com a sugestão «Ex: HIIT / Tabata».","Validação antes de salvar: Se tentar salvar, visualizar ou compartilhar sem informar o nome da rotina, o campo ficará destacado em vermelho automaticamente.","Autor / Treinador, Categoria e Esporte: Permitem classificar seus treinos (ex. Fitness, HIIT, Boxe, Força) para filtrá-los depois no App Android.","Ciclos Globais e Pausa entre Ciclos: Defina quantas vezes o circuito inteiro se repetirá e, com mais de 1 ciclo, ajuste o descanso entre cada ciclo.","Preparação (seg): Contagem regressiva inicial em âmbar antes do primeiro exercício (5 segundos por padrão, ou 0 para iniciar imediatamente).","Arquivos com várias rotinas: Ao abrir um arquivo .wkt exportado do Android com várias rotinas, um seletor superior permite alternar entre elas mantendo todas ao salvar.","Barra de Métricas: Exibe em tempo real o Tempo Total, Trabalho líquido (TUT), Descanso acumulado e Total de Séries."]},{id:"web-ejercicios",badge:"Passo 3",icon:"💪",title:"Lista de Exercícios, Séries e Tempos",summary:"Configure cada exercício com miniatura GIF grande, séries, trabalho e descansos.",steps:["Cada cartão exibe à esquerda uma miniatura GIF grande (96×96 / 112×112 px) para visualizar claramente a animação 3D do exercício.","Séries: Quantidade de rounds desse exercício antes de avançar para o próximo.","Trabalho (seg): Duração ativa de cada série (verde).","Pausa Séries (seg): Descanso entre séries consecutivas do mesmo exercício (vermelho).","Pausa Final (seg): Descanso ao concluir todas as séries antes do próximo exercício (âmbar).","Use os botões no canto superior direito do cartão para mover acima (↑), abaixo (↓), duplicar (📋) ou excluir (🗑️). É permitido repetir nomes de exercícios."]},{id:"web-catalogo-3d",badge:"Passo 4",icon:"🎨",title:"Catálogo de 40 GIFs, Editor GIF 3D e Salvar com Outro Nome",summary:"Escolha entre 40 animações 3D, personalize qualquer GIF do catálogo com outro nome ou crie qualquer exercício do zero.",steps:["Escolher do Catálogo (40 exercícios): Clique na miniatura do exercício ou em «📚 Catálogo GIFs». Busque por nome ou categoria e clique no cartão desejado.","Editar um GIF do Catálogo e salvar com outro nome: Clique em «✏️ Editar GIF 3D / Renomear» no exercício (ou «✏️ Editar 3D» no catálogo) para abrir o Editor 3D já carregado.","No campo «🏷️ Salvar GIF / Exercício com o nome:», digite o novo nome desejado (ex. «Agachamento com Salto» ou «Flexão Diamante»).","Personalize Postura base (Em pé, Deitado, Prancha, 4 apoios, Sentado), Equipamento (Halteres, Barra, Kettlebell, Caixa, Luvas, Colchonete), Ângulo da Câmera, Velocidade e ângulos na Pose A (Início) e Pose B (Fim).","Criar exercício por texto: Digite qualquer descrição em «✨ Movimento base / Descrição» e clique em «Gerar pose».","Clique em «🎨 Salvar como ... e aplicar» para aplicar o GIF ao exercício e salvá-lo em «⭐ Meu Catálogo Pessoal»."],tip:"Ative «Mover ambos os braços iguais (simétrico)» ou «Mover ambas as pernas iguais» para editar exercícios bilaterais na metade do tempo."},{id:"web-guardar-gif-pc",badge:"Passo 5",icon:"💾",title:"Salvar GIFs no PC para Montar seu Próprio Catálogo",summary:"Escolha em qual pasta do computador salvar cada arquivo .gif e carregue-os quando quiser.",steps:["Em qualquer exercício com GIF, clique em «💾 Salvar GIF no PC...» (também disponível nos cartões do catálogo e dentro do Editor 3D).","A janela nativa «Salvar como...» do sistema será aberta para você escolher livremente a pasta e o nome do arquivo .gif.","Assim você pode organizar suas próprias pastas de GIFs no computador por grupo muscular ou treino.","Para reutilizar um GIF salvo no PC em qualquer rotina, abra o seletor de GIF e clique no botão verde «📂 Carregar GIF de uma pasta do PC»."]},{id:"web-guardar-whatsapp",badge:"Passo 6",icon:"📲",title:"Salvar Rotina (.wkt), Pré-visualização e WhatsApp",summary:"Salve arquivos .wkt na pasta desejada e compartilhe no WhatsApp com cartão visual e ícones.",steps:["Salvar Local (.wkt): Clique em «Salvar Local» na barra superior (ou «Baixar (.wkt)» na Pré-visualização) e escolha a pasta no diálogo «Salvar como...».","Pré-visualização (👁️): Mostra o cartão resumo com o gráfico Trabalho vs. Descanso e a lista completa de exercícios com miniaturas GIF grandes.","Compartilhar pelo WhatsApp no PC: Ao clicar em «Compartilhar WhatsApp», o Cartão Visual (.png) com miniaturas 3D é gerado e copiado automaticamente para a área de transferência.","Na janela do WhatsApp você pode: 1) Colar o cartão no chat com Ctrl + V (ou salvar como .png), 2) Salvar o arquivo .wkt para anexar, e 3) Clicar em «Abrir WhatsApp com a mensagem» para enviar o resumo com ícones e link interativo."]}],androidSections:[{id:"and-lista",badge:"App Android · 1",icon:"📱",title:"Tela Principal de Rotinas e Filtros",summary:"Organize, busque, marque favoritas e inicie suas rotinas com um toque.",steps:["Use a barra de busca superior para encontrar qualquer rotina por nome, categoria, esporte ou autor.","Toque nos filtros horizontais (Todas, Favoritas ⭐, HIIT, Tabata, Boxe, Força) para filtrar a lista.","Em cada cartão toque em «▶ Iniciar» para começar o timer, «⭐» para favoritar, «✏️» para editar, «📋» para duplicar, «📤» para compartilhar ou «🗑️» para excluir.","Toque no selo de sequência («🔥 Xd») no canto superior direito para ver suas estatísticas e histórico."]},{id:"and-menu",badge:"App Android · 2",icon:"⚙️",title:"Menu Geral (⋮ Canto Superior Direito)",summary:"Acesse Estatísticas, Importar/Exportar .wkt, Estúdio Web, Aparência, Idioma/Voz e este Manual.",steps:["🔥 Estatísticas e Sequência: Veja seus dias consecutivos de treino e o histórico de sessões concluídas.","📥 Importar rotina (.wkt): Carregue no App qualquer arquivo .wkt criado na Web ou recebido no WhatsApp.","📤 Exportar rotina (.wkt): Selecione uma ou várias rotinas para exportar ou fazer backup.",`🌐 Abrir Estúdio Web: Abre ${rn} diretamente no navegador.`,"🎨 Aparência e Cores: Escolha entre Clássico, Cyberpunk, Fogo e Gelo ou Alto Contraste, personalize as cores de cada fase e alterne entre Modo Acentos (AMOLED) ou Tela Cheia Imersiva.","🗣️ Idioma e Assistente de Voz: Alterne entre os 7 idiomas com bandeiras e toque em «🔊 Testar» para ouvir a voz do treinador.","📖 Manual de Instruções: Abre este guia completo passo a passo dentro do aplicativo no idioma selecionado."]},{id:"and-editor",badge:"App Android · 3",icon:"✏️",title:"Editor de Rotinas no Celular e Roda de Tempo",summary:"Ajuste tempos com o seletor circular, atalhos rápidos e catálogo de GIFs 3D.",steps:["Toque no botão flutuante «+» para criar uma nova rotina ou no ícone «✏️» para editar uma existente.","Seletor Circular de Tempo: Deslize horas, minutos e segundos, ou toque nos chips rápidos (0s, 10s, 15s, 30s, 45s, 1m) para configurar em um instante.","Botão «Sem descanso»: Toque nele (ou deslize o cartão de descanso) para definir a pausa em 00:00.","Miniatura GIF do Exercício: Toque no quadro de imagem à esquerda do nome para escolher um dos 40 GIFs 3D ou enviar um GIF/imagem da galeria do celular."]},{id:"and-timer",badge:"App Android · 4",icon:"⏱️",title:"Temporizador Ativo, Voz, Música e Segundo Plano",summary:"Treine com avisos de voz, cores por fase, controle de música e execução contínua.",steps:["Código de cores automático (tema Clássico): Âmbar em Preparação, Verde em Trabalho ativo e Vermelho em Descanso (personalizáveis em Aparência).","Animação inteligente: Durante o Trabalho ativo o GIF 3D fica animado no anel; durante Preparação, Descansos ou Pausa ele congela na Posição A (postura inicial) para você se preparar.","Controles ao vivo: Pausar/Retomar (⏯), Pular intervalo (⏭), Reiniciar (🔄) ou ativar/silenciar bipes (🔊) e voz (🗣️) sem parar o treino.","Controle de Mídia e TV Cast: Controle sua música (anterior, play/pausa, próxima e volume vertical) ou transmita a tela para a Smart TV com áudio limpo e sem cortes.","Segundo plano com tela bloqueada: O Serviço em Segundo Plano mantém o cronômetro e as instruções por voz funcionando com precisão mesmo com a tela apagada."]},{id:"and-compartir",badge:"App Android · 5",icon:"🔄",title:"Compartilhar e Importar entre Web, WhatsApp e Celular",summary:"Envie rotinas completas com cartão visual PNG + arquivo .wkt anexo.",steps:["Do App Android para o WhatsApp: Toque em Compartilhar em qualquer rotina e escolha «Compartilhar cartão e .wkt (WhatsApp)». Envia de uma só vez a imagem PNG com miniaturas 3D + o arquivo .wkt + texto formatado.","Receber um arquivo .wkt no celular: Toque no arquivo .wkt no WhatsApp ou na pasta Downloads (ou use «⋮ → Importar rotina (.wkt)») para importar todos os tempos e animações GIF."]}]},fr:{langCode:"fr",title:"Manuel d'Utilisation",subtitle:`Guide complet étape par étape pour ${ft} (Web) et l'App Android`,printBtn:"Imprimer / PDF",printBtnShort:"PDF",printTitle:"Imprimer ou enregistrer le manuel complet en PDF",webTab:"Manuel App Web",androidTab:"Manuel App Android",sectionsWord:"sections",searchPlaceholder:"🔍 Rechercher dans le manuel (ex. GIF 3D, enregistrer sur PC, WhatsApp, voix)...",noResults:i=>`Aucune section trouvée pour « ${i} ».`,tipLabel:"Astuce :",footerText:`${ft} & App Android • Compatible avec les fichiers`,footerCompat:"et les GIFs 3D",understoodBtn:"Compris",printWebHeading:`Partie 1 · Manuel de l'Application Web (${ft})`,printAndroidHeading:"Partie 2 · Manuel de l'Application Android",printFooterNote:`${ft} — ${rn}`,webSections:[{id:"web-inicio",badge:"Étape 1",icon:"🚀",title:"Écran d'Accueil et Premiers Pas",summary:"Créez une routine de zéro, ouvrez un fichier .wkt depuis votre PC, explorez les exemples ou téléchargez l'App Android.",steps:["Cliquez sur « + Nouvelle Routine » pour ouvrir l'éditeur avec un modèle vierge prêt à être configuré.","Cliquez sur « Ouvrir un fichier .wkt » pour charger une routine enregistrée sur votre ordinateur ou reçue sur WhatsApp.","Cliquez sur « Télécharger l'App Android (.apk) » pour installer l'application native sur votre téléphone ou tablette Android.","En bas de l'accueil, cliquez sur l'une des routines d'exemple (Tabata Classique, Rounds de Boxe ou HIIT Full Body) pour la prévisualiser ou la modifier."],tip:"En haut à droite, le sélecteur de Langue avec drapeaux et le bouton « 📖 Manuel » restent toujours accessibles."},{id:"web-rutina",badge:"Étape 2",icon:"📋",title:"Paramètres de la Routine et Validation du Nom",summary:"Définissez le nom obligatoire, l'auteur, la catégorie, le sport, les cycles globaux et le temps de préparation.",steps:["Nom de la Routine (* Obligatoire) : Lors de la création, le champ est vide avec la suggestion « Ex. : HIIT / Tabata ».","Validation avant enregistrement : Si vous tentez d'enregistrer, prévisualiser ou partager sans nom, le champ s'encadre en rouge automatiquement.","Auteur / Coach, Catégorie et Sport : Classez vos séances (ex. Fitness, HIIT, Boxe, Force) pour les filtrer ensuite dans l'App Android.","Cycles Globaux et Repos entre Cycles : Définissez le nombre de répétitions du circuit complet et, au-delà de 1 cycle, le temps de repos entre les cycles.","Préparation (sec) : Compte à rebours initial en ambre avant le premier exercice (5 secondes par défaut, ou 0 pour démarrer immédiatement).","Fichiers multi-routines : Lors de l'ouverture d'un .wkt contenant plusieurs routines exportées d'Android, un sélecteur en haut permet de naviguer entre elles sans en perdre aucune.","Barre de Métriques : Affiche en direct le Temps Total, le Travail net (TUT), le Repos cumulé et le Total des Séries."]},{id:"web-ejercicios",badge:"Étape 3",icon:"💪",title:"Liste des Exercices, Séries et Durées",summary:"Configurez chaque exercice avec sa grande miniature GIF, ses séries, son travail et ses repos.",steps:["Chaque carte affiche à gauche une grande miniature GIF (96×96 / 112×112 px) montrant clairement l'animation 3D.","Séries : Nombre de répétitions de l'exercice avant de passer au suivant.","Travail (sec) : Durée active de chaque série (vert).","Repos Séries (sec) : Pause entre deux séries consécutives du même exercice (rouge).","Repos Final (sec) : Pause après toutes les séries avant l'exercice suivant (ambre).","Utilisez les boutons en haut à droite de chaque carte pour monter (↑), descendre (↓), dupliquer (📋) ou supprimer (🗑️). Les noms d'exercices répétés sont autorisés."]},{id:"web-catalogo-3d",badge:"Étape 4",icon:"🎨",title:"Catalogue de 40 GIFs, Éditeur GIF 3D et Enregistrer Sous",summary:"Choisissez parmi 40 animations 3D, modifiez n'importe quel GIF du catalogue sous un nouveau nom ou créez un exercice de zéro.",steps:["Choisir dans le Catalogue (40 exercices) : Cliquez sur la miniature ou sur « 📚 Catalogue GIFs », cherchez par nom ou catégorie et cliquez sur une carte.","Modifier un GIF du Catalogue sous un autre nom : Cliquez sur « ✏️ Éditer GIF 3D / Renommer » (ou « ✏️ Éditer 3D » dans le catalogue) pour ouvrir l'Éditeur 3D préchargé.","Dans « 🏷️ Enregistrer le GIF / Exercice sous le nom : », saisissez le nouveau nom souhaité (ex. « Squat Sauté » ou « Pompes Diamant »).","Personnalisez la Posture de base (Debout, Sur le dos, Sur le ventre, Planche, 4 appuis, Assis), l'Équipement (Haltères, Barre, Kettlebell, Box, Gants, Tapis), la Caméra, la Vitesse et les angles Pose A / Pose B.","Créer un exercice à partir d'un texte : Saisissez une description dans « ✨ Mouvement de base / Description » puis cliquez sur « Générer pose ».","Cliquez sur « 🎨 Enregistrer sous ... et appliquer » pour l'appliquer à l'exercice et l'ajouter à « ⭐ Mon Catalogue Personnel »."],tip:"Activez « Bouger les deux bras à l'identique (symétrique) » ou « Bouger les deux jambes à l'identique » pour éditer deux fois plus vite."},{id:"web-guardar-gif-pc",badge:"Étape 5",icon:"💾",title:"Enregistrer les GIFs sur votre PC pour Créer votre Catalogue",summary:"Choisissez le dossier sur votre ordinateur pour sauvegarder chaque fichier .gif et les recharger à volonté.",steps:["Sur tout exercice ayant un GIF, cliquez sur « 💾 Enregistrer le GIF sur PC... » (également disponible dans le catalogue et l'Éditeur 3D).","La fenêtre native « Enregistrer sous... » s'ouvre pour choisir librement le dossier et le nom du fichier .gif.","Organisez ainsi vos propres dossiers de GIFs par groupe musculaire ou type d'entraînement.","Pour réutiliser un GIF stocké sur votre PC, ouvrez le sélecteur de GIF et cliquez sur « 📂 Charger un GIF depuis un dossier du PC »."]},{id:"web-guardar-whatsapp",badge:"Étape 6",icon:"📲",title:"Enregistrer (.wkt), Aperçu et Partage WhatsApp",summary:"Enregistrez vos fichiers .wkt dans le dossier choisi et partagez-les sur WhatsApp avec carte visuelle et icônes.",steps:["Enregistrer localement (.wkt) : Cliquez sur « Enregistrer Local » (ou « Télécharger (.wkt) » dans l'Aperçu) et choisissez le dossier de destination.","Aperçu (👁️) : Affiche la carte récapitulative avec le ratio Travail vs. Repos et la liste complète des exercices avec grandes miniatures GIF.","Partager par WhatsApp depuis le PC : Cliquez sur « Partager WhatsApp » pour générer la Carte Visuelle (.png) avec miniatures 3D et la copier dans le presse-papiers.","Dans la fenêtre WhatsApp : 1) Collez la carte avec Ctrl + V (ou sauvegardez-la en .png), 2) Enregistrez le fichier .wkt pour le joindre, et 3) Cliquez sur « Ouvrir WhatsApp avec le message » pour envoyer le résumé complet."]}],androidSections:[{id:"and-lista",badge:"App Android · 1",icon:"📱",title:"Écran Principal des Routines et Filtres",summary:"Organisez, recherchez, mettez en favori et démarrez vos routines en un geste.",steps:["Utilisez la barre de recherche en haut pour trouver une routine par nom, catégorie, sport ou auteur.","Touchez les filtres horizontaux (Toutes, Favoris ⭐, HIIT, Tabata, Boxe, Force) pour filtrer votre liste.","Sur chaque carte, touchez « ▶ Démarrer » pour lancer le chrono, « ⭐ » pour les favoris, « ✏️ » pour modifier, « 📋 » pour dupliquer, « 📤 » pour partager ou « 🗑️ » pour supprimer.","Touchez le badge de série (« 🔥 Xj ») en haut à droite pour consulter vos statistiques et votre historique."]},{id:"and-menu",badge:"App Android · 2",icon:"⚙️",title:"Menu Général (⋮ En Haut à Droite)",summary:"Accédez aux Statistiques, Importer/Exporter .wkt, Studio Web, Apparence, Langue/Voix et ce Manuel.",steps:["🔥 Statistiques et Série : Consultez vos jours consécutifs d'entraînement et l'historique des séances terminées.","📥 Importer routine (.wkt) : Chargez dans l'App tout fichier .wkt créé sur le Web ou reçu sur WhatsApp.","📤 Exporter routine (.wkt) : Sélectionnez une ou plusieurs routines pour les exporter ou sauvegarder.",`🌐 Ouvrir le Studio Web : Ouvre ${rn} directement dans le navigateur.`,"🎨 Apparence et Couleurs : Choisissez entre Classique, Cyberpunk, Feu et Glace ou Contraste Élevé, personnalisez chaque phase et passez du Mode Accents (AMOLED) au Plein Écran Immersif.","🗣️ Langue et Coach Vocal : Choisissez parmi les 7 langues avec drapeaux et appuyez sur « 🔊 Tester » pour écouter la voix.","📖 Manuel d'Utilisation : Ouvre ce guide complet étape par étape dans la langue sélectionnée."]},{id:"and-editor",badge:"App Android · 3",icon:"✏️",title:"Éditeur Mobile et Molette de Temps",summary:"Réglez les durées avec la molette circulaire, les raccourcis rapides et le catalogue de GIFs 3D.",steps:["Appuyez sur le bouton flottant « + » pour créer une routine ou sur « ✏️ » pour en modifier une.","Sélecteur Circulaire (TimeWheelPicker) : Faites défiler heures, minutes et secondes, ou touchez les puces rapides (0s, 10s, 15s, 30s, 45s, 1m).","Bouton « Sans repos » : Touchez-le (ou balayez la carte de repos) pour mettre la pause à 00:00.","Miniature GIF de l'Exercice : Touchez le cadre d'image à gauche du nom pour choisir parmi les 40 GIFs 3D ou importer un GIF/image depuis votre galerie."]},{id:"and-timer",badge:"App Android · 4",icon:"⏱️",title:"Chronomètre Actif, Voix, Musique et Arrière-Plan",summary:"Entraînez-vous avec annonces vocales, couleurs par phase, contrôle musical et service continu.",steps:["Code couleur automatique (thème Classique) : Ambre en Préparation, Vert en Travail actif et Rouge en Repos (personnalisable dans Apparence).","Animation intelligente : Pendant le Travail actif, le GIF 3D s'anime dans l'anneau ; en Préparation, Repos ou Pause, il reste figé en Position A (posture de départ).","Contrôles en direct : Pause/Reprendre (⏯), Intervalle suivant (⏭), Redémarrer (🔄), activer/couper les bips (🔊) et la voix (🗣️) en direct.","Contrôle Média et Cast TV : Pilotez votre musique (précédent, lecture/pause, suivant et volume vertical) ou diffusez sur votre Smart TV avec un audio fluide sans coupures.","Fonctionnement écran verrouillé : Le Service en Arrière-Plan maintient le chrono et la voix actifs avec précision même écran éteint."]},{id:"and-compartir",badge:"App Android · 5",icon:"🔄",title:"Partager et Importer entre Web, WhatsApp et Mobile",summary:"Envoyez des routines complètes avec carte visuelle PNG + fichier .wkt joint.",steps:["Depuis l'App Android vers WhatsApp : Touchez Partager sur une routine et choisissez « Partager carte et .wkt (WhatsApp) » pour envoyer en une fois l'image PNG 3D + le fichier .wkt + le résumé.","Recevoir un fichier .wkt sur mobile : Touchez simplement le fichier .wkt dans WhatsApp ou Téléchargements (ou via « ⋮ → Importer routine (.wkt) ») pour tout importer automatiquement."]}]},de:{langCode:"de",title:"Benutzerhandbuch",subtitle:`Vollständige Schritt-für-Schritt-Anleitung für ${ft} (Web) & Android-App`,printBtn:"Drucken / PDF",printBtnShort:"PDF",printTitle:"Vollständiges Handbuch drucken oder als PDF speichern",webTab:"Web-App Handbuch",androidTab:"Android-App Handbuch",sectionsWord:"Abschnitte",searchPlaceholder:"🔍 Im Handbuch suchen (z. B. 3D-GIF, auf PC speichern, WhatsApp, Stimme)...",noResults:i=>`Keine Abschnitte für „${i}“ gefunden.`,tipLabel:"Tipp:",footerText:`${ft} & Android-App • Kompatibel mit`,footerCompat:"Dateien & 3D-GIFs",understoodBtn:"Verstanden",printWebHeading:`Teil 1 · Handbuch der Web-App (${ft})`,printAndroidHeading:"Teil 2 · Handbuch der Android-App",printFooterNote:`${ft} — ${rn}`,webSections:[{id:"web-inicio",badge:"Schritt 1",icon:"🚀",title:"Startseite und Erste Schritte",summary:"Erstelle eine Routine von Grund auf, öffne eine .wkt-Datei vom PC, teste Beispiele oder lade die Android-App herunter.",steps:["Klicke auf «+ Neue Routine», um den Editor mit einer leeren Vorlage zu öffnen.","Klicke auf «.wkt-Datei öffnen», um eine zuvor gespeicherte oder per WhatsApp erhaltene Routine zu laden.","Klicke auf «Android-App herunterladen (.apk)», um die native App auf deinem Android-Smartphone oder -Tablet zu installieren.","Unten auf der Startseite kannst du Beispielroutinen (Klassisches Tabata, Boxrunden, Full-Body HIIT) direkt ansehen oder bearbeiten."],tip:"Oben rechts findest du jederzeit die Sprachauswahl mit Länderflaggen sowie die Schaltfläche «📖 Anleitung»."},{id:"web-rutina",badge:"Schritt 2",icon:"📋",title:"Routinedaten und Namensprüfung",summary:"Lege den Pflichtnamen, Autor, Kategorie, Sportart, globale Zyklen und Vorbereitungszeit fest.",steps:["Routinename (* Pflichtfeld): Beim Erstellen einer neuen Routine ist das Feld leer mit dem Hinweis «z. B. HIIT / Tabata».","Prüfung vor dem Speichern: Fehlt der Routinename beim Speichern, Vorschau oder Teilen, wird das Feld rot hervorgehoben und fokussiert.","Autor / Trainer, Kategorie & Sportart: Ordne deine Workouts (z. B. Fitness, HIIT, Boxen, Kraft), um sie später in der Android-App zu filtern.","Globale Zyklen & Zykluspause: Bestimme, wie oft der gesamte Zirkel wiederholt wird, und stelle bei mehr als 1 Zyklus die Pause dazwischen ein.","Vorbereitung (Sek): Bernsteinfarbener Start-Countdown vor der ersten Übung (Standard 5 Sekunden oder 0 für Sofortstart).","Dateien mit mehreren Routinen: Öffnest du eine aus Android exportierte .wkt-Datei mit mehreren Routinen, erlaubt eine Auswahlleiste oben den Wechsel, ohne andere Routinen zu verlieren.","Live-Metrikleiste: Zeigt Gesamtzeit, reine Trainingszeit (TUT), Gesamtpause und Gesamtrunden in Echtzeit."]},{id:"web-ejercicios",badge:"Schritt 3",icon:"💪",title:"Übungsliste, Runden und Zeiten",summary:"Konfiguriere jede Übung mit großer GIF-Vorschau, Runden, Trainings- und Pausenzeiten.",steps:["Jede Karte zeigt links eine große GIF-Miniatur (96×96 / 112×112 px), in der die 3D-Animation klar erkennbar ist.","Runden: Anzahl der Sätze dieser Übung vor dem Wechsel zur nächsten.","Training (Sek): Aktive Belastungszeit pro Satz (grün).","Rundenpause (Sek): Pause zwischen zwei Sätzen derselben Übung (rot).","Endpause (Sek): Pause nach allen Runden vor Beginn der nächsten Übung (bernstein).","Über die Buttons oben rechts auf jeder Karte kannst du Übungen nach oben (↑), unten (↓) verschieben, duplizieren (📋) oder löschen (🗑️). Doppelte Übungsnamen sind erlaubt."]},{id:"web-catalogo-3d",badge:"Schritt 4",icon:"🎨",title:"40-GIF-Katalog, 3D-GIF-Editor und Unter Neuem Namen Speichern",summary:"Wähle aus 40 3D-Animationen, passe Katalog-GIFs unter neuem Namen an oder erstelle Übungen per Text.",steps:["Aus Katalog wählen (40 Übungen): Klicke auf die Miniatur oder «📚 GIF-Katalog», suche nach Name oder Kategorie und wähle eine Karte.","Katalog-GIF bearbeiten und umbenennen: Klicke auf «✏️ 3D-GIF bearbeiten / Umbenennen» (oder «✏️ 3D bearbeiten» im Katalog), um den 3D-Editor mit der Animation zu öffnen.","Gib unter «🏷️ GIF / Übung speichern als:» den neuen Namen ein (z. B. «Sprungkniebeuge» oder «Diamant-Liegestütze»).","Passe Grundhaltung (Stehend, Rückenlage, Bauchlage, Plank, Vierfüßler, Sitzend), Ausrüstung (Kurzhanteln, Langhantel, Kettlebell, Box, Handschuhe, Matte), Kamerawinkel, Geschwindigkeit sowie Pose A und Pose B an.","Neue Übung per Text erstellen: Gib eine Beschreibung unter «✨ Basisbewegung / Beschreibung» ein und klicke auf «Pose generieren».","Klicke auf «🎨 Speichern als ... und anwenden», um das GIF zuzuweisen und in «⭐ Mein persönlicher Katalog» zu sichern."],tip:"Aktiviere «Beide Arme symmetrisch bewegen» oder «Beide Beine symmetrisch bewegen», um bilaterale Übungen doppelt so schnell zu bearbeiten."},{id:"web-guardar-gif-pc",badge:"Schritt 5",icon:"💾",title:"GIFs auf dem PC Speichern für Deinen Eigenen Katalog",summary:"Wähle einen beliebigen Ordner auf deinem PC zum Speichern jeder .gif-Datei und lade sie jederzeit wieder.",steps:["Klicke bei einer Übung mit GIF auf «💾 GIF auf PC speichern...» (auch im Katalog und im 3D-Editor verfügbar).","Der native «Speichern unter...»-Dialog öffnet sich, damit du Ordner und Dateinamen frei wählen kannst.","So kannst du eigene GIF-Ordner nach Muskelgruppe oder Trainingsart auf deiner Festplatte verwalten.","Um ein gespeichertes GIF wiederzuverwenden, öffne die GIF-Auswahl und klicke auf «📂 GIF aus PC-Ordner laden»."]},{id:"web-guardar-whatsapp",badge:"Schritt 6",icon:"📲",title:"Routine (.wkt) Speichern, Vorschau und WhatsApp-Teilen",summary:"Speichere .wkt-Dateien im Wunschordner und teile sie per WhatsApp mit Bildkarte und Symbolen.",steps:["Lokal speichern (.wkt): Klicke auf «Lokal speichern» (oder «Herunterladen (.wkt)» in der Vorschau) und wähle den Zielordner.","Vorschau (👁️): Zeigt die Übersichtskarte mit dem Verhältnis Training vs. Pause sowie alle Übungen mit großen GIF-Vorschauen.","Per WhatsApp vom PC teilen: Ein Klick auf «WhatsApp teilen» erzeugt automatisch die Bildkarte (.png) mit 3D-Miniaturen und kopiert sie in die Zwischenablage.","Im WhatsApp-Fenster kannst du: 1) Die Karte mit Strg + V in den Chat einfügen (oder als .png speichern), 2) die .wkt-Datei zum Anhängen speichern und 3) «WhatsApp mit Nachricht öffnen» klicken."]}],androidSections:[{id:"and-lista",badge:"Android-App · 1",icon:"📱",title:"Hauptbildschirm der Routinen und Filter",summary:"Organisiere, suche, favorisiere und starte deine Routinen mit einem Tipp.",steps:["Nutze die Suchleiste oben, um Routinen nach Name, Kategorie, Sportart oder Autor zu finden.","Tippe auf die horizontalen Filter (Alle, Favoriten ⭐, HIIT, Tabata, Boxen, Kraft), um gezielt zu filtern.","Tippe auf jeder Karte auf «▶ Starten» für den Timer, «⭐» für Favoriten, «✏️» zum Bearbeiten, «📋» zum Duplizieren, «📤» zum Teilen oder «🗑️» zum Löschen.","Tippe oben rechts auf das Serien-Abzeichen («🔥 Xd»), um Statistiken und Trainingsverlauf anzusehen."]},{id:"and-menu",badge:"Android-App · 2",icon:"⚙️",title:"Hauptmenü (⋮ Oben Rechts)",summary:"Zugriff auf Statistiken, .wkt Import/Export, Web-Studio, Design, Sprache/Stimme und dieses Handbuch.",steps:["🔥 Statistiken & Serie: Prüfe deine aufeinanderfolgenden Trainingstage und abgeschlossene Einheiten.","📥 Routine importieren (.wkt): Lade jede im Web erstellte oder über WhatsApp empfangene .wkt-Datei.","📤 Routine exportieren (.wkt): Wähle eine oder mehrere Routinen gleichzeitig zum Export oder Backup.",`🌐 Web-Studio öffnen: Öffnet ${rn} direkt im Browser.`,"🎨 Design & Farben: Wähle zwischen Klassisch, Cyberpunk, Feuer & Eis oder Hoher Kontrast, passe Phasenfarben an und wechsle zwischen Akzent- (AMOLED) und Vollbildmodus.","🗣️ Sprache & Sprachcoach: Wechsle zwischen allen 7 Sprachen mit Flaggen und tippe auf «🔊 Testen» für eine Hörprobe.","📖 Benutzerhandbuch: Öffnet diese komplette Anleitung direkt in der App in deiner gewählten Sprache."]},{id:"and-editor",badge:"Android-App · 3",icon:"✏️",title:"Mobiler Routinen-Editor und Zeitrad",summary:"Stelle Zeiten mit dem runden Zeitrad, Schnell-Chips und dem 3D-GIF-Katalog ein.",steps:["Tippe auf «+» zum Erstellen einer neuen Routine oder auf «✏️» bei einer vorhandenen.","Kreis-Zeitauswahl (TimeWheelPicker): Scrolle Stunden, Minuten und Sekunden oder tippe auf Schnellwerte (0s, 10s, 15s, 30s, 45s, 1m).","Button «Keine Pause»: Tippe darauf (oder wische die Pausenkarte), um die Pause auf 00:00 zu setzen.","Übungs-GIF: Tippe auf das Bildfeld links neben dem Namen, um eines der 40 3D-GIFs zu wählen oder ein GIF/Bild aus deiner Galerie hochzuladen."]},{id:"and-timer",badge:"Android-App · 4",icon:"⏱️",title:"Aktiver Timer, Stimme, Musik und Hintergrundbetrieb",summary:"Trainiere mit Sprachansagen, Phasenfarben, Musiksteuerung und stabilem Hintergrunddienst.",steps:["Automatische Phasenfarben (Klassisch): Bernstein für Vorbereitung, Grün für aktives Training und Rot für Pause (anpassbar unter Design).","Intelligente Animation: Während aktivem Training läuft das 3D-GIF im Ring; bei Vorbereitung, Pause oder Stopp friert es sauber in Position A (Ausgangshaltung) ein.","Live-Steuerung: Pause/Fortsetzen (⏯), Nächstes Intervall (⏭), Neustart (🔄) sowie Signaltöne (🔊) und Sprache (🗣️) jederzeit umschalten.","Mediensteuerung & TV-Cast: Steuere deine Musik (Zurück, Play/Pause, Weiter, vertikale Lautstärke) oder übertrage den Bildschirm ruckelfrei mit klarem Ton auf deinen Smart-TV.","Betrieb bei gesperrtem Bildschirm: Dank Vordergrunddienst laufen Timer und Sprachansagen auch bei ausgeschaltetem Display präzise weiter."]},{id:"and-compartir",badge:"Android-App · 5",icon:"🔄",title:"Teilen und Importieren zwischen Web, WhatsApp & Handy",summary:"Sende komplette Routinen mit PNG-Übersichtskarte + angehängter .wkt-Datei.",steps:["Von Android zu WhatsApp: Tippe auf Teilen und wähle «Karte & .wkt teilen (WhatsApp)». In einem Schritt werden PNG-Karte mit 3D-Miniaturen + .wkt-Datei + Text gesendet.","Eine .wkt-Datei empfangen: Tippe einfach in WhatsApp oder Downloads auf die .wkt-Datei (oder nutze «⋮ → Routine importieren (.wkt)»), um alle Zeiten und GIFs automatisch zu importieren."]}]},it:{langCode:"it",title:"Manuale di Istruzioni",subtitle:`Guida completa passo dopo passo per ${ft} (Web) e App Android`,printBtn:"Stampa / PDF",printBtnShort:"PDF",printTitle:"Stampa o salva il manuale completo in PDF",webTab:"Manuale App Web",androidTab:"Manuale App Android",sectionsWord:"sezioni",searchPlaceholder:"🔍 Cerca nel manuale (es. GIF 3D, salva su PC, WhatsApp, voce, tempi)...",noResults:i=>`Nessuna sezione trovata per "${i}".`,tipLabel:"Consiglio:",footerText:`${ft} & App Android • Compatibile con file`,footerCompat:"e GIF 3D",understoodBtn:"Capito",printWebHeading:`Parte 1 · Manuale dell'Applicazione Web (${ft})`,printAndroidHeading:"Parte 2 · Manuale dell'Applicazione Android",printFooterNote:`${ft} — ${rn}`,webSections:[{id:"web-inicio",badge:"Passo 1",icon:"🚀",title:"Schermata Iniziale e Primi Passi",summary:"Crea una routine da zero, apri un file .wkt dal PC, esplora gli esempi o scarica l'App Android.",steps:["Clicca su «+ Nuova Routine» per aprire l'editor con un modello vuoto pronto da configurare.","Clicca su «Apri file .wkt» per caricare una routine salvata sul computer o ricevuta su WhatsApp.","Clicca su «Scarica App Android (.apk)» per installare l'app nativa sul tuo telefono o tablet Android.","In basso nella schermata iniziale puoi cliccare su qualsiasi routine di esempio (Tabata Classico, Round di Boxe o HIIT Full Body) per visualizzarla o modificarla."],tip:"In alto a destra trovi sempre il selettore della Lingua con le bandiere e il pulsante «📖 Manuale»."},{id:"web-rutina",badge:"Passo 2",icon:"📋",title:"Dati della Routine e Validazione del Nome",summary:"Imposta il nome obbligatorio, autore, categoria, sport, cicli globali e conto alla rovescia iniziale.",steps:["Nome della Routine (* Obbligatorio): Creando una nuova routine, il campo parte vuoto con il suggerimento «Es: HIIT / Tabata».","Validazione prima del salvataggio: Se provi a salvare, visualizzare o condividere senza nome, il campo si evidenzia in rosso automaticamente.","Autore / Coach, Categoria e Sport: Classifica i tuoi allenamenti (es. Fitness, HIIT, Boxe, Forza) per filtrarli facilmente nell'App Android.","Cicli Globali e Pausa tra Cicli: Imposta quante volte ripetere l'intero circuito e, con più di 1 ciclo, definisci il recupero tra un ciclo e il successivo.","Preparazione (sec): Conto alla rovescia iniziale ambra prima del primo esercizio (5 secondi di default, oppure 0 per iniziare subito).","File multi-routine: Aprendo un file .wkt esportato da Android con più routine, un selettore in alto consente di passare dall'una all'altra conservandole tutte al salvataggio.","Barra delle Metriche: Mostra in tempo reale Tempo Totale, Lavoro netto (TUT), Recupero totale e Round Totali."]},{id:"web-ejercicios",badge:"Passo 3",icon:"💪",title:"Elenco Esercizi, Round e Tempi",summary:"Configura ogni esercizio con miniatura GIF grande, round, lavoro e recuperi.",steps:["Ogni scheda mostra a sinistra una miniatura GIF grande (96×96 / 112×112 px) per vedere chiaramente l'animazione 3D.","Round: Numero di serie per quell'esercizio prima di passare al successivo.","Lavoro (sec): Durata attiva di ogni serie (verde).","Pausa Round (sec): Recupero tra serie consecutive dello stesso esercizio (rosso).","Pausa Finale (sec): Recupero al termine di tutti i round prima dell'esercizio successivo (ambra).","Usa i pulsanti in alto a destra su ogni scheda per spostare su (↑), giù (↓), duplicare (📋) o eliminare (🗑️). I nomi ripetuti sono consentiti."]},{id:"web-catalogo-3d",badge:"Passo 4",icon:"🎨",title:"Catalogo di 40 GIF, Editor GIF 3D e Salva con Nuovo Nome",summary:"Scegli tra 40 animazioni 3D, modifica qualsiasi GIF del catalogo salvandola con un altro nome o crea esercizi da testo.",steps:["Scegli dal Catalogo (40 esercizi): Clicca sulla miniatura o su «📚 Catalogo GIF», cerca per nome o categoria e seleziona una scheda.","Modifica una GIF del Catalogo e rinominala: Clicca su «✏️ Modifica GIF 3D / Rinomina» (o «✏️ Modifica 3D» nel catalogo) per aprire l'Editor 3D precaricato.","Nel campo «🏷️ Salva GIF / Esercizio con il nome:» digita il nuovo nome desiderato (es. «Jump Squat» o «Piegamenti Diamante»).","Personalizza Postura base (In piedi, Supino, Prono, Plank, Quadrupedia, Seduto), Attrezzatura (Manubri, Bilanciere, Kettlebell, Box, Guantoni, Tappetino), Angolo Camera, Velocità e angoli in Posa A e Posa B.","Crea qualsiasi esercizio da testo: Scrivi una descrizione in «✨ Movimento base / Descrizione» e clicca su «Genera posa».","Clicca su «🎨 Salva come ... e applica» per applicare la GIF all'esercizio e aggiungerla a «⭐ Il Mio Catalogo Personale»."],tip:"Attiva «Muovi entrambe le braccia uguali (simmetrico)» o «Muovi entrambe le gambe uguali» per dimezzare i tempi di modifica."},{id:"web-guardar-gif-pc",badge:"Passo 5",icon:"💾",title:"Salva le GIF sul PC per Creare il Tuo Catalogo",summary:"Scegli la cartella del computer dove salvare ogni file .gif e ricaricali quando vuoi.",steps:["Su qualsiasi esercizio con GIF, clicca su «💾 Salva GIF su PC...» (disponibile anche nel catalogo e dentro l'Editor 3D).","Si aprirà la finestra nativa «Salva con nome...» per scegliere liberamente cartella e nome del file .gif.","Potrai così organizzare sul disco le tue cartelle di GIF per gruppo muscolare o tipo di allenamento.","Per riutilizzare una GIF salvata sul PC, apri il selettore GIF e clicca sul pulsante verde «📂 Carica GIF da una cartella del PC»."]},{id:"web-guardar-whatsapp",badge:"Passo 6",icon:"📲",title:"Salva Routine (.wkt), Anteprima e Condivisione WhatsApp",summary:"Salva i file .wkt nella cartella desiderata e condividili su WhatsApp con scheda visiva e icone.",steps:["Salva in locale (.wkt): Clicca su «Salva Locale» nella barra in alto (o «Scarica (.wkt)» in Anteprima) e scegli la cartella di destinazione.","Anteprima (👁️): Mostra la scheda riepilogativa con il grafico Lavoro vs. Recupero e l'elenco completo degli esercizi con miniature GIF grandi.","Condividi su WhatsApp da PC: Cliccando su «Condividi WhatsApp», viene generata la Scheda Visiva (.png) con miniature 3D e copiata negli appunti.","Nella finestra WhatsApp puoi: 1) Incollare la scheda in chat con Ctrl + V (o salvarla in .png), 2) Salvare il file .wkt da allegare e 3) Cliccare su «Apri WhatsApp con il messaggio»."]}],androidSections:[{id:"and-lista",badge:"App Android · 1",icon:"📱",title:"Schermata Principale delle Routine e Filtri",summary:"Organizza, cerca, aggiungi ai preferiti e avvia le tue routine con un solo tocco.",steps:["Usa la barra di ricerca in alto per trovare una routine per nome, categoria, sport o autore.","Tocca i filtri orizzontali (Tutte, Preferiti ⭐, HIIT, Tabata, Boxe, Forza) per filtrare l'elenco.","Su ogni scheda tocca «▶ Avvia» per partire, «⭐» per i preferiti, «✏️» per modificare, «📋» per duplicare, «📤» per condividere o «🗑️» per eliminare.","Tocca il badge della serie («🔥 Xg») in alto a destra per consultare statistiche e cronologia."]},{id:"and-menu",badge:"App Android · 2",icon:"⚙️",title:"Menu Generale (⋮ In Alto a Destra)",summary:"Accedi a Statistiche, Importa/Esporta .wkt, Studio Web, Aspetto, Lingua/Voce e questo Manuale.",steps:["🔥 Statistiche e Serie: Controlla i giorni consecutivi di allenamento e lo storico delle sessioni completate.","📥 Importa routine (.wkt): Carica nell'App qualsiasi file .wkt creato sul Web o ricevuto su WhatsApp.","📤 Esporta routine (.wkt): Seleziona una o più routine contemporaneamente per esportarle o fare un backup.",`🌐 Apri Studio Web: Apre ${rn} direttamente nel browser.`,"🎨 Aspetto e Colori: Scegli tra Classico, Cyberpunk, Fuoco e Ghiaccio o Alto Contrasto, personalizza i colori di ogni fase e alterna tra Modalità Accenti (AMOLED) e Schermo Intero Immersivo.","🗣️ Lingua e Assistente Vocale: Cambia tra le 7 lingue con bandiere e tocca «🔊 Prova» per ascoltare la voce.","📖 Manuale di Istruzioni: Apre questa guida completa passo dopo passo nella lingua selezionata."]},{id:"and-editor",badge:"App Android · 3",icon:"✏️",title:"Editor Routine su Smartphone e Ruota del Tempo",summary:"Regola i tempi con il selettore circolare, i tasti rapidi e il catalogo di GIF 3D.",steps:["Tocca il pulsante flottante «+» per creare una nuova routine o «✏️» su una esistente.","Selettore Circolare del Tempo (TimeWheelPicker): Scorri ore, minuti e secondi oppure tocca i chip rapidi (0s, 10s, 15s, 30s, 45s, 1m).","Pulsante «Nessuna pausa»: Toccalo (o scorri la scheda pausa) per impostare il recupero su 00:00.","Miniatura GIF dell'Esercizio: Tocca il riquadro a sinistra del nome per scegliere una delle 40 GIF 3D o caricare una GIF/immagine dalla galleria."]},{id:"and-timer",badge:"App Android · 4",icon:"⏱️",title:"Timer Attivo, Voce, Musica e Background",summary:"Allenati con guida vocale, colori per fase, controlli musicali e funzionamento continuo.",steps:["Codice colore automatico (tema Classico): Ambra in Preparazione, Verde in Lavoro attivo e Rosso in Pausa (personalizzabili in Aspetto).","Animazione intelligente: Durante il Lavoro attivo la GIF 3D si anima nell'anello; durante Preparazione, Recupero o Pausa resta ferma in Posizione A (postura iniziale).","Controlli live: Pausa/Riprendi (⏯), Salta intervallo (⏭), Riavvia (🔄), attiva/disattiva segnali acustici (🔊) e voce (🗣️) in tempo reale.","Controlli Media e TV Cast: Gestisci la tua musica (precedente, play/pausa, successiva e volume verticale) o trasmetti lo schermo alla Smart TV con audio fluido e senza interruzioni.","Funzionamento a schermo spento: Grazie al Servizio in Background, timer e voce continuano con precisione anche bloccando il telefono."]},{id:"and-compartir",badge:"App Android · 5",icon:"🔄",title:"Condividi e Importa tra Web, WhatsApp e Smartphone",summary:"Invia routine complete con scheda visiva PNG + file .wkt allegato.",steps:["Dall'App Android a WhatsApp: Tocca Condividi su una routine e scegli «Condividi scheda e .wkt (WhatsApp)» per inviare in un solo passo immagine PNG 3D + file .wkt + riepilogo.","Ricevere un file .wkt sul telefono: Tocca il file .wkt in WhatsApp o in Download (oppure usa «⋮ → Importa routine (.wkt)») per importare tempi e animazioni GIF automaticamente."]}]}};function Sx(i){const e=(i||"es").split("-")[0].toLowerCase();return kl[e]||kl.es}function $t(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function yx(i,e,t){const n=i.steps.map((a,s)=>`<li><span class="step-num">${s+1}</span><span>${$t(a)}</span></li>`).join(""),r=i.tip?`<div class="tip"><strong>💡 ${$t(t)}</strong> ${$t(i.tip)}</div>`:"";return`
    <article class="card card-${e}">
      <div class="card-head">
        <span class="card-icon">${$t(i.icon)}</span>
        <div class="card-titles">
          <span class="badge badge-${e}">${$t(i.badge)}</span>
          <h3>${$t(i.title)}</h3>
          <p class="summary">${$t(i.summary)}</p>
        </div>
      </div>
      <ol class="steps">${n}</ol>
      ${r}
    </article>
  `}function Mx(i,e){const t=e==="web",n=t?i.webSections:i.androidSections,r=t?i.webTab:i.androidTab,a=t?"💻":"📱",s=t?"#059669":"#0284c7",o=n.map(d=>yx(d,e,i.tipLabel)).join("");return`<!DOCTYPE html>
<html lang="${$t(i.langCode)}">
<head>
  <meta charset="UTF-8" />
  <title>${$t(r)} — ${$t(ft)}</title>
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
    <h1>${a} ${$t(r)}</h1>
    <p>${$t(i.title)} · ${$t(i.subtitle)}</p>
  </header>

  <section>
    ${o}
  </section>

  <footer class="doc-footer">
    ${$t(i.printFooterNote)}
  </footer>
</body>
</html>`}const wx=({open:i,onClose:e,langKey:t})=>{const[n,r]=ce.useState("web"),[a,s]=ce.useState(""),[o,d]=ce.useState({}),l=ce.useMemo(()=>Sx(t),[t]),u=n==="web"?l.webSections:l.androidSections,c=ce.useMemo(()=>{const v=a.trim().toLowerCase();return v?u.filter(m=>m.title.toLowerCase().includes(v)||m.summary.toLowerCase().includes(v)||m.steps.some(g=>g.toLowerCase().includes(v))||m.tip&&m.tip.toLowerCase().includes(v)):u},[u,a]);if(!i)return null;const h=v=>{d(m=>({...m,[v]:m[v]===!1}))},f=()=>{var M;const v=Mx(l,n),m=document.createElement("iframe");m.style.position="fixed",m.style.right="0",m.style.bottom="0",m.style.width="0",m.style.height="0",m.style.border="0",m.setAttribute("aria-hidden","true"),document.body.appendChild(m);const g=()=>{m.parentNode&&m.parentNode.removeChild(m)},y=m.contentDocument||((M=m.contentWindow)==null?void 0:M.document),w=m.contentWindow;y&&w?(y.open(),y.write(v),y.close(),w.addEventListener("afterprint",g,{once:!0}),window.setTimeout(()=>{try{w.focus(),w.print()}catch{window.print()}finally{window.setTimeout(g,6e4)}},150)):(g(),window.print())},x=n==="web"?l.webTab:l.androidTab;return p.jsx("div",{className:"manual-print-overlay fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5",onClick:e,children:p.jsxs("div",{className:"manual-print-dialog bg-slate-900 border border-slate-700 rounded-3xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden",onClick:v=>v.stopPropagation(),children:[p.jsxs("div",{className:"flex items-center justify-between px-5 py-4 border-b border-slate-800 bg-slate-950/60",children:[p.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[p.jsx("span",{className:"w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shrink-0",children:p.jsx(Vl,{size:20})}),p.jsxs("div",{className:"min-w-0",children:[p.jsx("h2",{className:"text-lg sm:text-xl font-black text-white tracking-tight truncate",children:l.title}),p.jsx("p",{className:"text-xs text-slate-400 truncate sm:whitespace-normal",children:l.subtitle})]})]}),p.jsxs("div",{className:"flex items-center gap-2 shrink-0 no-print",children:[p.jsxs("button",{type:"button",onClick:f,className:"flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition cursor-pointer",title:`${l.printBtn} — ${x}`,children:[p.jsx("span",{children:"🖨️"}),p.jsx("span",{className:"hidden sm:inline",children:l.printBtn}),p.jsx("span",{className:"sm:hidden",children:l.printBtnShort})]}),p.jsx("button",{type:"button",onClick:e,className:"w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold flex items-center justify-center cursor-pointer",children:"×"})]})]}),p.jsxs("div",{className:"no-print px-5 pt-3.5 pb-3 bg-slate-950/80 border-b border-slate-800 space-y-3",children:[p.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[p.jsxs("button",{type:"button",onClick:()=>r("web"),className:`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold border transition flex items-center justify-center gap-2 cursor-pointer ${n==="web"?"bg-emerald-500/15 border-emerald-400 text-emerald-300 shadow-sm":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:[p.jsxs("span",{children:["💻 ",l.webTab]}),p.jsxs("span",{className:"text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300",children:[l.webSections.length," ",l.sectionsWord]})]}),p.jsxs("button",{type:"button",onClick:()=>r("android"),className:`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold border transition flex items-center justify-center gap-2 cursor-pointer ${n==="android"?"bg-cyan-500/15 border-cyan-400 text-cyan-300 shadow-sm":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:[p.jsxs("span",{children:["📱 ",l.androidTab]}),p.jsxs("span",{className:"text-[10px] px-1.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300",children:[l.androidSections.length," ",l.sectionsWord]})]})]}),p.jsx("input",{type:"text",value:a,onChange:v=>s(v.target.value),placeholder:l.searchPlaceholder,className:"w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"})]}),p.jsx("div",{className:"manual-print-body p-5 overflow-y-auto flex-1 space-y-3",children:c.length===0?p.jsx("div",{className:"text-center py-8 text-slate-400 text-sm",children:l.noResults(a)}):c.map(v=>{const m=o[v.id]!==!1;return p.jsxs("div",{className:"manual-print-card bg-slate-950/90 border border-slate-800 rounded-2xl overflow-hidden transition",children:[p.jsxs("button",{type:"button",onClick:()=>h(v.id),className:"w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-slate-900/80 transition cursor-pointer",children:[p.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[p.jsx("span",{className:"text-2xl shrink-0",children:v.icon}),p.jsxs("div",{className:"min-w-0",children:[p.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[p.jsx("span",{className:`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border ${n==="web"?"bg-emerald-500/15 text-emerald-400 border-emerald-500/30":"bg-cyan-500/15 text-cyan-300 border-cyan-500/30"}`,children:v.badge}),p.jsx("h3",{className:"text-sm sm:text-base font-black text-white",children:v.title})]}),p.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:v.summary})]})]}),p.jsx("span",{className:"no-print text-slate-400 text-xs font-bold shrink-0",children:m?"▴":"▾"})]}),m&&p.jsxs("div",{className:"px-4 pb-4 pt-1 border-t border-slate-800/80 space-y-2.5",children:[p.jsx("ol",{className:"space-y-2 text-xs sm:text-sm text-slate-200 list-decimal list-inside",children:v.steps.map((g,y)=>p.jsx("li",{className:"leading-relaxed bg-slate-900/70 border border-slate-800/90 rounded-xl px-3 py-2",children:g},y))}),v.tip&&p.jsxs("div",{className:"bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-3.5 py-2.5 text-xs text-emerald-300 font-medium",children:["💡 ",p.jsx("strong",{children:l.tipLabel})," ",v.tip]})]})]},v.id)})}),p.jsxs("div",{className:"no-print px-5 py-3 border-t border-slate-800 bg-slate-950/70 flex items-center justify-between gap-2",children:[p.jsxs("span",{className:"text-[11px] text-slate-400",children:[l.footerText," ",p.jsx("code",{className:"text-emerald-400 font-mono",children:".wkt"})," ",l.footerCompat]}),p.jsx("button",{type:"button",onClick:e,className:"px-4 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black transition cursor-pointer shrink-0",children:l.understoodBtn})]})]})})},Ax=({open:i,initialTab:e,t=Qn.es,onClose:n})=>{const[r,a]=ce.useState(e),[s,o]=ce.useState(""),[d,l]=ce.useState("all"),[u,c]=ce.useState(null),[h,f]=ce.useState(()=>wn()),x=ce.useRef(!1);ce.useEffect(()=>{i&&(a(e),f(wn()))},[i,e]);const v=ce.useMemo(()=>{const w=s.trim().toLowerCase();return Sn.filter(M=>d!=="all"&&M.discipline!==d?!1:w?M.label.toLowerCase().includes(w)||M.category.toLowerCase().includes(w)||M.key.toLowerCase().includes(w)||Xr(M.discipline,t).toLowerCase().includes(w)||Kr(M.muscleGroup,t).toLowerCase().includes(w)||Yr(M.equipment,t).toLowerCase().includes(w):!0)},[s,d,t]),m=ce.useMemo(()=>{const w=s.trim().toLowerCase();return w?h.filter(M=>M.label.toLowerCase().includes(w)||M.category.toLowerCase().includes(w)):h},[h,s]);if(!i)return null;const g=w=>{c(w),setTimeout(()=>c(null),3500)},y=async(w,M)=>{try{const T=await Kl(w,M);T&&g(`${t.gifSavedNotice||"💾 GIF guardado"}: ${T}`)}catch(T){console.error(T)}};return p.jsx("div",{className:"fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4",onMouseDown:w=>{x.current=w.target===w.currentTarget},onClick:w=>{x.current&&w.target===w.currentTarget&&n(),x.current=!1},children:p.jsxs("div",{className:"bg-slate-900 border border-slate-700 rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden",onClick:w=>w.stopPropagation(),children:[p.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-b border-slate-800",children:[p.jsxs("div",{className:"flex items-center gap-2",children:[p.jsx("button",{type:"button",onClick:()=>{f(wn()),a("gallery")},className:`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${r==="gallery"?"bg-cyan-500/20 text-cyan-300 border border-cyan-500/40":"bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-700/60"}`,children:t.gifGalleryBtn||"🖼️ Galería de GIF"}),p.jsx("button",{type:"button",onClick:()=>a("creator3d"),className:`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${r==="creator3d"?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/40":"bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-700/60"}`,children:t.gifCreatorDualTab||t.gifEditorBtn||"✨ Editor de GIF (IA / 3D)"})]}),p.jsx("button",{type:"button",onClick:n,className:"w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-bold flex items-center justify-center transition cursor-pointer","aria-label":"Cerrar",children:"✕"})]}),p.jsxs("div",{className:"flex-1 overflow-y-auto p-4 sm:p-5 space-y-4",children:[u&&p.jsx("div",{className:"px-3.5 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold",children:u}),r==="creator3d"?p.jsx(sd,{initialExerciseName:"",t,standalone:!0,onApplyGif:()=>{f(wn())}}):p.jsxs(p.Fragment,{children:[p.jsx("input",{type:"text",value:s,onChange:w=>o(w.target.value),placeholder:t.searchExercisePlaceholder||"Buscar ejercicio (ej. burpees, boxeo, plancha)...",className:"w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"}),p.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[p.jsxs("button",{type:"button",onClick:()=>l("all"),className:`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${d==="all"?"bg-cyan-500 text-slate-950":"bg-slate-800/90 text-slate-300 hover:bg-slate-700 border border-slate-700/70"}`,children:[t.allDisciplinesLabel||"Todos"," (",Sn.length,")"]}),ql.map(w=>{const M=Sn.filter(R=>R.discipline===w).length,T=d===w;return p.jsxs("button",{type:"button",onClick:()=>l(w),className:`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${T?"bg-cyan-500 text-slate-950":"bg-slate-800/90 text-slate-300 hover:bg-slate-700 border border-slate-700/70"}`,children:[Xr(w,t)," (",M,")"]},w)})]}),m.length>0&&p.jsxs("div",{className:"space-y-2",children:[p.jsx("div",{className:"flex items-center justify-between",children:p.jsxs("span",{className:"text-xs font-extrabold uppercase tracking-wider text-cyan-400",children:["⭐ ",t.myCatalogTitle||"Mi Catálogo Personal"," (",m.length,")"]})}),p.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3",children:m.map(w=>p.jsxs("div",{className:"rounded-xl p-2.5 border border-cyan-500/40 bg-slate-950/90 flex flex-col items-center gap-2 relative",children:[p.jsx("button",{type:"button",onClick:()=>{f(Xl(w.id))},title:t.deleteFromCatalogTitle||"Eliminar de Mi Catálogo",className:"absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white text-xs font-bold flex items-center justify-center cursor-pointer",children:"×"}),p.jsx("img",{src:w.mediaData,alt:w.label,className:"w-24 h-24 rounded-xl object-contain bg-[#101827] border border-slate-800"}),p.jsx("span",{className:"text-xs font-bold text-cyan-200 leading-tight line-clamp-2 text-center",children:w.label}),p.jsx("button",{type:"button",onClick:()=>void y(w.mediaData,w.label),className:"w-full py-1.5 px-2 rounded-lg bg-slate-800 hover:bg-cyan-500/20 text-cyan-300 text-[11px] font-bold transition cursor-pointer",title:t.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:t.saveGifBtn||"💾 Guardar GIF"})]},w.id))})]}),p.jsxs("div",{children:[p.jsx("div",{className:"flex items-center justify-between mb-2",children:p.jsxs("span",{className:"text-xs font-extrabold uppercase tracking-wider text-slate-400",children:[t.integratedCatalog||"Catálogo integrado"," (",v.length,")"]})}),v.length===0?p.jsx("p",{className:"text-xs text-slate-500 text-center py-6",children:t.noSearchResults||"No se encontraron resultados."}):p.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3",children:v.map(w=>p.jsxs("div",{className:"rounded-xl p-2.5 border border-slate-800 hover:border-slate-700 bg-slate-950/90 flex flex-col items-center gap-2 transition",children:[p.jsx("img",{src:w.url,alt:w.label,loading:"lazy",className:"w-24 h-24 rounded-xl object-contain bg-[#101827] border border-slate-800"}),p.jsxs("div",{className:"text-center space-y-1",children:[p.jsx("span",{className:"block text-xs font-bold text-slate-100 leading-tight line-clamp-2",children:w.label}),p.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-1",children:[p.jsx("span",{className:"text-[9px] font-semibold px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300",children:Kr(w.muscleGroup,t)}),p.jsx("span",{className:"text-[9px] font-medium px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800",children:Yr(w.equipment,t)})]})]}),p.jsx("button",{type:"button",onClick:()=>void y(w.url,w.label),className:"w-full py-1.5 px-2 rounded-lg bg-slate-800 hover:bg-cyan-500/20 text-cyan-300 text-[11px] font-bold transition cursor-pointer",title:t.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:t.saveGifBtn||"💾 Guardar GIF"})]},w.key))})]})]})]})]})})},Ex=()=>{const[i,e]=ce.useState(()=>Do()),[t,n]=ce.useState(0),[r,a]=ce.useState(!1),[s,o]=ce.useState(null),[d,l]=ce.useState("welcome"),[u,c]=ce.useState(()=>localStorage.getItem("timer_lang_tag")||"SYSTEM"),[h,f]=ce.useState(null),[x,v]=ce.useState(!1),[m,g]=ce.useState(null),y=ce.useRef(null),w=ce.useRef("preview"),M=ce.useMemo(()=>Sd(u),[u]),T=Qn[M]||Qn.es,R=C=>{localStorage.setItem("timer_lang_tag",C),c(C)},_=C=>{var se;const K=(((se=C.routines[0])==null?void 0:se.name)||"rutina").toLowerCase().replace(/\s+/g,"_")||"rutina",ie=new Blob([JSON.stringify(C,null,2)],{type:"application/octet-stream"}),ae=URL.createObjectURL(ie),H=document.createElement("a");H.href=ae,H.download=`${K}.wkt`,H.click(),URL.revokeObjectURL(ae)},A=async C=>{var se;const ie=`${(((se=C.routines[0])==null?void 0:se.name)||"rutina").trim().toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"rutina"}.wkt`,ae=JSON.stringify(C,null,2),H=window;if(typeof H.showSaveFilePicker=="function")try{const oe=await H.showSaveFilePicker({suggestedName:ie,types:[{description:"Rutina de entrenamiento (.wkt)",accept:{"application/json":[".wkt"],"application/octet-stream":[".wkt"]}}]}),Te=await oe.createWritable();return await Te.write(ae),await Te.close(),h&&f(le=>le?{...le,wktSavedName:oe.name}:null),!0}catch(oe){if((oe==null?void 0:oe.name)==="AbortError")return!1}return _(C),h&&f(oe=>oe?{...oe,wktSavedName:ie}:null),!0},I=()=>{h!=null&&h.cardObjectUrl&&URL.revokeObjectURL(h.cardObjectUrl),f(null)};ce.useEffect(()=>{const C=new URLSearchParams(window.location.search),k=C.get("wkt"),K=C.get("mode"),ie=C.get("dl");if(k){const ae=b0(k);ae&&(e(ae),n(0),a(!0),l(K==="edit"?"editor":"preview"),x0(ae).then(H=>{e(H),ie==="1"&&setTimeout(()=>_(H),350)}))}},[]);const N=C=>{var k;w.current=C,o(null),(k=y.current)==null||k.click()},F=async C=>{var K;const k=(K=C.target.files)==null?void 0:K[0];if(C.target.value="",!!k){if(!k.name.toLowerCase().endsWith(".wkt")){o(T.invalidWktErr||"El archivo seleccionado no tiene un formato .wkt válido.");return}try{const ie=await k.text(),ae=JSON.parse(ie);if(!qc(ae)){o(T.invalidWktErr||"El archivo seleccionado no tiene un formato .wkt válido.");return}const H=Ws(ae);e(H),n(0),a(!1),o(null),l(w.current)}catch{o(T.readWktErr||"No se pudo leer el archivo .wkt seleccionado.")}}},L=()=>{window.location.href=Yc(i)},V=()=>{A(i)},P=(C,k=0)=>{const K=k>=0&&k<C.routines.length?k:0,ie=C.routines[K],ae=tr(ie),H=v0(ae.totalSeconds),se=ie.exercises.length,oe=T.exercisesWord||"ejercicios",Te=T.waShareLine||"📎 Toca la tarjeta o este enlace para abrir la rutina y descargar el archivo .wkt:",le=Kc(C,Hl,!0);return`🔥 ¡${ie.name}! • ⏱️ ${H} • 💪 ${se} ${oe}
${Te}
${le}`},W=async(C=i)=>{const k=t>=0&&t<C.routines.length?t:0,K=C.routines[k],ie=K.name.toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"rutina",ae=JSON.stringify(C,null,2),H=new File([ae],`${ie}.wkt`,{type:"application/octet-stream"}),se=P(C,k),oe=await $c(C,T,k);if(/Android|iPhone|iPad|iPod/i.test(navigator.userAgent||"")&&oe&&typeof navigator.canShare=="function"){const $e=new File([oe],`${ie}_card.png`,{type:"image/png"});if(navigator.canShare({files:[$e,H]}))try{await navigator.share({title:K.name,text:se,files:[$e,H]});return}catch(Me){if((Me==null?void 0:Me.name)==="AbortError")return}}let le=!1;if(oe&&navigator.clipboard&&typeof ClipboardItem<"u")try{await navigator.clipboard.write([new ClipboardItem({"image/png":oe})]),le=!0}catch{le=!1}h!=null&&h.cardObjectUrl&&URL.revokeObjectURL(h.cardObjectUrl);const Ue=oe?URL.createObjectURL(oe):null;f({workout:C,safeName:ie,messageText:se,cardBlob:oe,cardObjectUrl:Ue,copiedToClipboard:le,wktSavedName:null})},j=async()=>{if(!(!(h!=null&&h.cardBlob)||!navigator.clipboard||typeof ClipboardItem>"u"))try{await navigator.clipboard.write([new ClipboardItem({"image/png":h.cardBlob})]),f(C=>C?{...C,copiedToClipboard:!0}:null)}catch{}},z=async()=>{if(!(h!=null&&h.cardBlob))return;const C=`${h.safeName}_card.png`,k=window;if(typeof k.showSaveFilePicker=="function")try{const H=await(await k.showSaveFilePicker({suggestedName:C,types:[{description:"Imagen PNG (.png)",accept:{"image/png":[".png"]}}]})).createWritable();await H.write(h.cardBlob),await H.close();return}catch(ae){if((ae==null?void 0:ae.name)==="AbortError")return}const K=URL.createObjectURL(h.cardBlob),ie=document.createElement("a");ie.href=K,ie.download=C,ie.click(),URL.revokeObjectURL(K)},G=()=>{if(!h)return;const C=`https://api.whatsapp.com/send?text=${encodeURIComponent(h.messageText)}`;window.open(C,"_blank")};return p.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950",children:[p.jsx("input",{ref:y,type:"file",accept:".wkt",onChange:F,className:"hidden"}),p.jsxs("header",{className:"max-w-4xl mx-auto w-full px-4 pt-3 flex items-center justify-between gap-2",children:[p.jsx("div",{children:d==="editor"&&p.jsx("button",{type:"button",onClick:()=>l("welcome"),className:"px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/80 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer",children:p.jsx("span",{children:T.homeBtn||"🏠 Inicio"})})}),p.jsxs("div",{className:"flex items-center gap-2",children:[p.jsxs("button",{type:"button",onClick:()=>v(!0),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-emerald-500/50 text-slate-200 text-xs font-bold shadow-sm transition cursor-pointer",title:T.manualBtn||"Manual",children:[p.jsx(Vl,{size:15,className:"text-emerald-400 shrink-0"}),p.jsx("span",{children:T.manualBtn||"Manual"})]}),p.jsx(yd,{langTag:u,resolvedLangKey:M,label:T.languageLabel||"Idioma",systemLanguageName:T.systemLanguage,systemLanguageDesc:T.systemLanguageDesc,onChangeLang:R})]})]}),p.jsx(wx,{open:x,onClose:()=>v(!1),langKey:M}),p.jsx(Ax,{open:m!==null,initialTab:m||"gallery",t:T,onClose:()=>g(null)}),r&&p.jsxs("div",{className:"bg-emerald-500/10 border-b border-emerald-500/20 text-emerald-400 py-2 px-4 mt-2 flex items-center justify-center gap-3 text-xs font-medium",children:[p.jsx("span",{children:T.sharedBanner||"✨ Rutina cargada desde enlace compartido."}),p.jsx("button",{type:"button",onClick:()=>l(d==="preview"?"editor":"preview"),className:"px-2.5 py-0.5 rounded-md bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-bold transition cursor-pointer",children:d==="preview"?T.editRoutineBtn:T.previewModeBtn})]}),p.jsx("main",{className:"flex-1",children:d==="welcome"?p.jsx("div",{className:"max-w-2xl mx-auto px-4 py-8",children:p.jsxs("div",{className:"bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-center",children:[p.jsx("div",{className:"flex justify-center mb-4",children:p.jsx(Wr,{className:"w-20 h-20 shadow-xl rounded-2xl"})}),p.jsx("h1",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight",children:T.appTitle}),p.jsx("p",{className:"text-sm sm:text-base text-slate-400 mt-2 max-w-md mx-auto",children:T.welcomeDesc||"Diseña, personaliza y comparte tus rutinas de entrenamiento cronometradas (.wkt)"}),p.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3 mt-7",children:[p.jsx("button",{type:"button",onClick:()=>{e(Do()),n(0),o(null),l("editor")},className:"w-full py-4 px-5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-2xl text-base shadow-lg shadow-emerald-500/20 transition cursor-pointer",children:T.newRoutineBtn||"+ Nueva Rutina"}),p.jsxs("button",{type:"button",onClick:()=>N("preview"),className:"w-full py-4 px-5 bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 font-bold rounded-2xl text-base transition flex items-center justify-center gap-2 cursor-pointer",children:[p.jsx(zl,{size:20}),p.jsx("span",{children:T.openWktBtn||"Abrir archivo .wkt"})]})]}),p.jsxs("a",{href:`./${qr}`,download:qr,className:"mt-3 w-full py-3.5 px-5 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.99] text-white font-black rounded-2xl text-sm sm:text-base shadow-lg shadow-indigo-500/20 transition flex items-center justify-center gap-2 cursor-pointer text-center",children:[p.jsx(Wr,{className:"w-6 h-6 shrink-0"}),p.jsx("span",{children:T.downloadApkBtn||"Descargar App Android (.apk)"})]}),p.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3",children:[p.jsx("button",{type:"button",onClick:()=>g("gallery"),className:"w-full py-2.5 px-4 bg-slate-900/90 hover:bg-slate-800 text-cyan-300 border border-slate-700/80 hover:border-cyan-500/50 font-bold rounded-xl text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer",children:p.jsx("span",{children:T.gifGalleryBtn||"🖼️ Galería de GIF"})}),p.jsx("button",{type:"button",onClick:()=>g("creator3d"),className:"w-full py-2.5 px-4 bg-slate-900/90 hover:bg-slate-800 text-emerald-300 border border-slate-700/80 hover:border-emerald-500/50 font-bold rounded-xl text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer",children:p.jsx("span",{children:T.gifCreatorDualTab||T.gifEditorBtn||"✨ Editor de GIF (IA / 3D)"})})]}),s&&p.jsxs("p",{className:"mt-3 text-xs text-rose-400 font-semibold",children:["⚠️ ",s]}),p.jsxs("div",{className:"mt-8 pt-6 border-t border-slate-800/90 text-left",children:[p.jsx("h2",{className:"text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3",children:T.examplesTitle||"⚡ O explora una rutina de ejemplo:"}),p.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:wd.map(C=>{const k=C.workout.routines[0],K=tr(k);return p.jsxs("button",{type:"button",onClick:()=>{e(Ws(JSON.parse(JSON.stringify(C.workout)))),n(0),l("preview")},className:"text-left bg-slate-950/90 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-4 transition cursor-pointer",children:[p.jsxs("span",{className:"text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",children:[C.badgeIcon," ",C.workout.category]}),p.jsx("h3",{className:"text-base font-black text-white mt-1.5",children:k.name}),p.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:["⏱️ ",yt(K.totalSeconds)," • 💪"," ",k.exercises.length," ",T.exercisesWord||"ejercicios"]})]},C.id)})})]})]})}):d==="preview"?p.jsx(_x,{workout:i,t:T,activeRoutineIndex:t,onSelectRoutineIndex:n,onOpenInApp:L,onEditInWeb:()=>l("editor"),onDownloadWkt:V,onShareWhatsApp:()=>void W(i),onGoHome:()=>l("welcome")}):p.jsx(vx,{initialWorkout:i,activeRoutineIndex:t,onSelectRoutineIndex:n,t:T,onWorkoutChange:e,onSaveFile:A,onOpenFile:()=>N("editor"),onPreviewRoutine:()=>l("preview"),onShareWhatsApp:W})}),h&&p.jsx("div",{className:"fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4",onClick:I,children:p.jsxs("div",{className:"bg-slate-900 border border-slate-700 rounded-3xl max-w-xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden",onClick:C=>C.stopPropagation(),children:[p.jsxs("div",{className:"flex items-center justify-between px-5 py-4 border-b border-slate-800",children:[p.jsxs("div",{className:"flex items-center gap-2.5",children:[p.jsx("span",{className:"w-8 h-8 rounded-xl bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] flex items-center justify-center",children:p.jsx(jr,{className:"w-4 h-4"})}),p.jsxs("div",{children:[p.jsx("h3",{className:"text-base font-black text-white",children:T.shareWhatsApp}),p.jsx("p",{className:"text-xs text-slate-400",children:T.waCardSubtitle||"Tarjeta visual + archivo .wkt + mensaje con iconos"})]})]}),p.jsx("button",{type:"button",onClick:I,className:"w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold flex items-center justify-center cursor-pointer",children:"×"})]}),p.jsxs("div",{className:"p-5 space-y-4 overflow-y-auto flex-1",children:[h.cardObjectUrl&&p.jsxs("div",{className:"space-y-2",children:[p.jsxs("div",{className:"flex items-center justify-between",children:[p.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-emerald-400",children:T.waStep1||"1. Tarjeta visual de la rutina"}),h.copiedToClipboard&&p.jsx("span",{className:"text-[11px] font-bold text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 rounded-full",children:T.waCopiedBadge||"✓ Copiada al portapapeles (Ctrl + V en WhatsApp)"})]}),p.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-2.5 flex justify-center max-h-64 overflow-y-auto",children:p.jsx("img",{src:h.cardObjectUrl,alt:"Tarjeta de rutina",className:"max-w-full h-auto rounded-xl border border-slate-800"})}),p.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[p.jsx("button",{type:"button",onClick:j,className:"py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition cursor-pointer",children:T.waCopyBtn||"📋 Copiar imagen al portapapeles"}),p.jsx("button",{type:"button",onClick:z,className:"py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition cursor-pointer",children:T.waSavePngBtn||"🖼️ Guardar tarjeta (.png)..."})]})]}),p.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5 space-y-2",children:[p.jsxs("div",{className:"flex items-center justify-between",children:[p.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-cyan-400",children:T.waStep2||"2. Archivo de rutina (.wkt) para adjuntar"}),h.wktSavedName&&p.jsxs("span",{className:"text-[11px] font-bold text-cyan-300",children:["✓ ",T.savedAs||"Guardado",": ",h.wktSavedName]})]}),p.jsxs("button",{type:"button",onClick:()=>void A(h.workout),className:"w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold text-xs border border-cyan-500/30 transition flex items-center justify-center gap-2 cursor-pointer",children:[p.jsx(Gl,{size:15}),p.jsxs("span",{children:[T.waSaveWktBtn||"Elegir dónde guardar",' "',h.safeName,'.wkt"...']})]})]}),p.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5 space-y-2",children:[p.jsx("span",{className:"block text-xs font-extrabold uppercase tracking-wider text-slate-400",children:T.waStep3||"3. Mensaje para WhatsApp (con iconos)"}),p.jsx("pre",{className:"text-xs text-slate-200 whitespace-pre-wrap font-sans bg-slate-900/90 border border-slate-800 rounded-xl p-3 leading-relaxed",children:h.messageText})]}),p.jsxs("button",{type:"button",onClick:G,className:"w-full py-3.5 px-5 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 font-black text-sm shadow-lg shadow-[#25D366]/20 transition flex items-center justify-center gap-2 cursor-pointer",children:[p.jsx(jr,{className:"w-5 h-5"}),p.jsx("span",{children:T.waOpenBtn||"Abrir WhatsApp con este mensaje"})]})]})]})}),p.jsxs("footer",{className:"border-t border-slate-900 py-4 text-center text-xs text-slate-500",children:[T.appTitle," • ",T.subtitle]})]})};document.title=ft;Md(document.getElementById("root")).render(p.jsx(ce.StrictMode,{children:p.jsx(Ex,{})}));
