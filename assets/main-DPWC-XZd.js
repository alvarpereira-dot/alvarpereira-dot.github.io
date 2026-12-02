var zd=Object.defineProperty;var Gd=(i,e,t)=>e in i?zd(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var ot=(i,e,t)=>Gd(i,typeof e!="symbol"?e+"":e,t);import{B as Hd,a as Pt,S as Wd,j as g,C as Yo,T as Ci,F as Vd,r as fe,A as jd,b as qd,c as Xd,d as Kd,R as Yd,e as ma,f as lc,g as cc,W as ga,D as $d,P as $o,h as dc,i as xa,k as pn,l as uc,m as Zd,L as Jd,n as Qd}from"./LanguageSelector-DxFgJELa.js";const hc={id:"",name:"Ejercicio 1",workDurationSeconds:30,roundCount:3,restBetweenRoundsSeconds:15,restAfterExerciseSeconds:30};function Zo(){return{format:"wkt",version:1,category:"Fitness",sport:"Fitness",routines:[{name:"",author:"",category:"Fitness",sport:"Fitness",routineCycles:1,restBetweenRoutinesSeconds:0,prepareDurationSeconds:5,exercises:[{...hc,id:"ex-"+Date.now()}]}]}}const eu=[{id:"tabata-clasico",badgeIcon:"⚡",workout:{format:"wkt",version:1,category:"Tabata",sport:"HIIT",routines:[{name:"Tabata Clásico (20/10)",author:"",routineCycles:1,restBetweenRoutinesSeconds:0,prepareDurationSeconds:10,exercises:[{id:"ex-tab-1",name:"Flexiones",workDurationSeconds:20,roundCount:4,restBetweenRoundsSeconds:10,restAfterExerciseSeconds:15,mediaRef:"preset:pushups"},{id:"ex-tab-2",name:"Sentadillas",workDurationSeconds:20,roundCount:4,restBetweenRoundsSeconds:10,restAfterExerciseSeconds:0,mediaRef:"preset:squats"}]}]}},{id:"rondas-boxeo",badgeIcon:"🥊",workout:{format:"wkt",version:1,category:"Combate",sport:"Boxeo",routines:[{name:"Rondas de Boxeo",author:"",routineCycles:1,restBetweenRoutinesSeconds:0,prepareDurationSeconds:10,exercises:[{id:"ex-box-1",name:"Sombra de Boxeo",workDurationSeconds:180,roundCount:2,restBetweenRoundsSeconds:60,restAfterExerciseSeconds:60,mediaRef:"preset:shadow_boxing"},{id:"ex-box-2",name:"Saco Pesado",workDurationSeconds:180,roundCount:2,restBetweenRoundsSeconds:60,restAfterExerciseSeconds:0,mediaRef:"preset:heavy_bag"}]}]}},{id:"hiit-full-body",badgeIcon:"🔥",workout:{format:"wkt",version:1,category:"Cardio / HIIT",sport:"Fitness",routines:[{name:"HIIT Full Body",author:"",routineCycles:1,restBetweenRoutinesSeconds:0,prepareDurationSeconds:10,exercises:[{id:"ex-hiit-1",name:"Burpees",workDurationSeconds:30,roundCount:3,restBetweenRoundsSeconds:15,restAfterExerciseSeconds:30,mediaRef:"preset:burpees"},{id:"ex-hiit-2",name:"Zancadas",workDurationSeconds:30,roundCount:3,restBetweenRoundsSeconds:15,restAfterExerciseSeconds:30,mediaRef:"preset:lunges"},{id:"ex-hiit-3",name:"Plancha Isométrica",workDurationSeconds:30,roundCount:3,restBetweenRoundsSeconds:15,restAfterExerciseSeconds:0,mediaRef:"preset:plank"}]}]}}],fc="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$";function tu(i){return i===null||i===""?"":ru(i,6,t=>fc.charAt(t))}function nu(i){return i===null||i===""?null:(i=i.replace(/ /g,"+"),au(i.length,32,e=>iu(fc,i.charAt(e))))}function iu(i,e){return i.indexOf(e)}function ru(i,e,t){let n,r;const a={},s={};let o="",d="",c="",h=2,l=3,u=2,p="",b=0,_=0;for(let m=0;m<i.length;m+=1)if(o=i.charAt(m),Object.prototype.hasOwnProperty.call(a,o)||(a[o]=l++,s[o]=!0),d=c+o,Object.prototype.hasOwnProperty.call(a,d))c=d;else{if(Object.prototype.hasOwnProperty.call(s,c)){if(c.charCodeAt(0)<256){for(n=0;n<u;n++)b=b<<1,_===e-1?(_=0,p+=t(b),b=0):_++;for(r=c.charCodeAt(0),n=0;n<8;n++)b=b<<1|r&1,_===e-1?(_=0,p+=t(b),b=0):_++,r=r>>1}else{for(r=1,n=0;n<u;n++)b=b<<1|r,_===e-1?(_=0,p+=t(b),b=0):_++,r=0;for(r=c.charCodeAt(0),n=0;n<16;n++)b=b<<1|r&1,_===e-1?(_=0,p+=t(b),b=0):_++,r=r>>1}h--,h===0&&(h=Math.pow(2,u),u++),delete s[c]}else for(r=a[c],n=0;n<u;n++)b=b<<1|r&1,_===e-1?(_=0,p+=t(b),b=0):_++,r=r>>1;h--,h===0&&(h=Math.pow(2,u),u++),a[d]=l++,c=String(o)}if(c!==""){if(Object.prototype.hasOwnProperty.call(s,c)){if(c.charCodeAt(0)<256){for(n=0;n<u;n++)b=b<<1,_===e-1?(_=0,p+=t(b),b=0):_++;for(r=c.charCodeAt(0),n=0;n<8;n++)b=b<<1|r&1,_===e-1?(_=0,p+=t(b),b=0):_++,r=r>>1}else{for(r=1,n=0;n<u;n++)b=b<<1|r,_===e-1?(_=0,p+=t(b),b=0):_++,r=0;for(r=c.charCodeAt(0),n=0;n<16;n++)b=b<<1|r&1,_===e-1?(_=0,p+=t(b),b=0):_++,r=r>>1}h--,h===0&&(h=Math.pow(2,u),u++),delete s[c]}else for(r=a[c],n=0;n<u;n++)b=b<<1|r&1,_===e-1?(_=0,p+=t(b),b=0):_++,r=r>>1;h--,h===0&&(h=Math.pow(2,u),u++)}for(r=2,n=0;n<u;n++)b=b<<1|r&1,_===e-1?(_=0,p+=t(b),b=0):_++,r=r>>1;for(;;)if(b=b<<1,_===e-1){p+=t(b);break}else _++;return p}function au(i,e,t){const n=[];let r=4,a=4,s=3,o="";const d=[];let c,h=0,l=0,u=Math.pow(2,2),p=1,b="";const _={val:t(0),position:e,index:1};for(let m=0;m<3;m+=1)n[m]=String(m);for(;p!==u;)l=_.val&_.position,_.position>>=1,_.position===0&&(_.position=e,_.val=t(_.index++)),h|=(l>0?1:0)*p,p<<=1;switch(h){case 0:for(h=0,u=Math.pow(2,8),p=1;p!==u;)l=_.val&_.position,_.position>>=1,_.position===0&&(_.position=e,_.val=t(_.index++)),h|=(l>0?1:0)*p,p<<=1;b=String.fromCharCode(h);break;case 1:for(h=0,u=Math.pow(2,16),p=1;p!==u;)l=_.val&_.position,_.position>>=1,_.position===0&&(_.position=e,_.val=t(_.index++)),h|=(l>0?1:0)*p,p<<=1;b=String.fromCharCode(h);break;case 2:return""}for(n[3]=b,c=b,d.push(b);;){if(_.index>i)return"";for(h=0,u=Math.pow(2,s),p=1;p!==u;)l=_.val&_.position,_.position>>=1,_.position===0&&(_.position=e,_.val=t(_.index++)),h|=(l>0?1:0)*p,p<<=1;let m;switch(m=h){case 0:for(h=0,u=Math.pow(2,8),p=1;p!==u;)l=_.val&_.position,_.position>>=1,_.position===0&&(_.position=e,_.val=t(_.index++)),h|=(l>0?1:0)*p,p<<=1;n[a++]=String.fromCharCode(h),m=a-1,r--;break;case 1:for(h=0,u=Math.pow(2,16),p=1;p!==u;)l=_.val&_.position,_.position>>=1,_.position===0&&(_.position=e,_.val=t(_.index++)),h|=(l>0?1:0)*p,p<<=1;n[a++]=String.fromCharCode(h),m=a-1,r--;break;case 2:return d.join("")}if(r===0&&(r=Math.pow(2,s),s++),n[m])o=n[m];else if(m===a)o=c+c.charAt(0);else return null;d.push(o),n[a++]=c+o.charAt(0),r--,c=o,r===0&&(r=Math.pow(2,s),s++)}}const pc=["fuerza","calistenia","cardio","hiit","combate","movilidad"];function ba(i,e){const t={fuerza:"Fuerza",calistenia:"Calistenia",cardio:"Cardio",hiit:"HIIT",combate:"Combate",movilidad:"Movilidad"};return(e==null?void 0:e[`disc_${i}`])||t[i]}function va(i,e){const t={pecho:"Pecho",espalda:"Espalda",hombros:"Hombros",brazos:"Brazos",piernas:"Piernas",gluteos:"Glúteos",core:"Core",cuerpo_completo:"Cuerpo Completo"};return(e==null?void 0:e[`muscle_${i}`])||t[i]}function _a(i,e){const t={sin_equipo:"Sin equipo",mancuernas:"Mancuernas",barra:"Barra",kettlebell:"Kettlebell",soga:"Soga",saco:"Saco",cajon:"Cajón",banda:"Banda"};return(e==null?void 0:e[`equip_${i}`])||t[i]}const ya="timer_custom_gifs_v1";function bn(){try{const i=localStorage.getItem(ya);if(!i)return[];const e=JSON.parse(i);return Array.isArray(e)?e.filter(t=>!!t&&typeof t.id=="string"&&typeof t.label=="string"&&typeof t.mediaData=="string"&&t.mediaData.startsWith("data:image/")):[]}catch{return[]}}function br(i){var s,o;const e=i.label.trim()||"Ejercicio Personalizado",t=bn(),n=t.findIndex(d=>d.label.toLowerCase()===e.toLowerCase()),r={id:n>=0?t[n].id:`custom-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,label:e,category:((s=i.category)==null?void 0:s.trim())||"Personalizado",mediaData:i.mediaData,sourceQuery:((o=i.sourceQuery)==null?void 0:o.trim())||e,spec3D:i.spec3D,createdAt:Date.now()},a=n>=0?t.map((d,c)=>c===n?r:d):[r,...t].slice(0,30);try{localStorage.setItem(ya,JSON.stringify(a))}catch{try{localStorage.setItem(ya,JSON.stringify(a.slice(0,10)))}catch{}}return a}function mc(i){const e=bn().filter(t=>t.id!==i);try{localStorage.setItem(ya,JSON.stringify(e))}catch{}return e}function su(i){return i.trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9_-]+/g,"_").replace(/^_+|_+$/g,"")||"ejercicio_gif"}async function gc(i,e){const t=su(e),n=t.endsWith(".gif")?t:`${t}.gif`,r=window;if(typeof r.showSaveFilePicker=="function")try{const o=await r.showSaveFilePicker({suggestedName:n,types:[{description:"Animación GIF (.gif)",accept:{"image/gif":[".gif"]}}]}),d=await o.createWritable();return await d.write(i),await d.close(),o.name||n}catch(o){if((o==null?void 0:o.name)==="AbortError")return null}const a=URL.createObjectURL(i),s=document.createElement("a");return s.href=a,s.download=n,document.body.appendChild(s),s.click(),document.body.removeChild(s),URL.revokeObjectURL(a),n}async function xc(i,e){const n=await(await fetch(i)).blob();return gc(n,e)}const ou=[["jumping_jacks","Jumping Jacks","Cardio",!0,"cardio","cuerpo_completo","sin_equipo"],["burpees","Burpees","HIIT",!0,"hiit","cuerpo_completo","sin_equipo"],["pushups","Flexiones","Fuerza",!0,"calistenia","pecho","sin_equipo"],["squats","Sentadillas","Fuerza",!0,"calistenia","piernas","sin_equipo"],["lunges","Zancadas","Fuerza",!0,"calistenia","piernas","sin_equipo"],["plank","Plancha","Core",!0,"calistenia","core","sin_equipo"],["mountain_climbers","Escaladores","HIIT",!0,"hiit","core","sin_equipo"],["high_knees","Rodillas Arriba","Cardio",!0,"cardio","piernas","sin_equipo"],["crunches","Abdominales","Core",!0,"calistenia","core","sin_equipo"],["bicycle_crunches","Bicicleta Abd.","Core",!0,"calistenia","core","sin_equipo"],["russian_twists","Giros Rusos","Core",!0,"calistenia","core","sin_equipo"],["leg_raises","Elev. Piernas","Core",!0,"calistenia","core","sin_equipo"],["jumping_rope","Saltar Soga","Cardio",!0,"cardio","cuerpo_completo","soga"],["box_jumps","Saltos Cajón","HIIT",!0,"hiit","piernas","cajon"],["kettlebell_swing","Kettlebell Swing","Fuerza",!0,"fuerza","gluteos","kettlebell"],["dumbbell_curl","Curl Bíceps","Fuerza",!0,"fuerza","brazos","mancuernas"],["shoulder_press","Press Hombros","Fuerza",!0,"fuerza","hombros","mancuernas"],["tricep_dips","Fondos Tríceps","Fuerza",!0,"calistenia","brazos","sin_equipo"],["pullups","Dominadas","Fuerza",!0,"calistenia","espalda","barra"],["deadlift","Peso Muerto","Fuerza",!0,"fuerza","espalda","barra"],["bench_press","Press Banca","Fuerza",!0,"fuerza","pecho","barra"],["shadow_boxing","Sombra Boxeo","Boxeo",!0,"combate","cuerpo_completo","sin_equipo"],["heavy_bag","Saco Boxeo","Boxeo",!0,"combate","cuerpo_completo","saco"],["stretch_cool","Estiramiento","Movilidad",!0,"movilidad","cuerpo_completo","sin_equipo"],["calf_raises","Elev. Talones","Fuerza",!1,"calistenia","piernas","sin_equipo"],["glute_bridge","Puente Glúteos","Fuerza",!1,"calistenia","gluteos","sin_equipo"],["side_plank","Plancha Lateral","Core",!1,"calistenia","core","sin_equipo"],["superman","Superman","Core",!1,"calistenia","espalda","sin_equipo"],["wall_sit","Sentadilla Pared","Fuerza",!1,"calistenia","piernas","sin_equipo"],["sumo_squat","Sentadilla Sumo","Fuerza",!1,"fuerza","piernas","kettlebell"],["bent_over_row","Remo Barra","Fuerza",!1,"fuerza","espalda","barra"],["lateral_raises","Elev. Laterales","Fuerza",!1,"fuerza","hombros","mancuernas"],["tricep_kickback","Patada Tríceps","Fuerza",!1,"fuerza","brazos","mancuernas"],["arnold_press","Press Arnold","Fuerza",!1,"fuerza","hombros","mancuernas"],["front_kick","Patada Frontal","Boxeo",!1,"combate","piernas","sin_equipo"],["uppercut_hook","Uppercut y Gancho","Boxeo",!1,"combate","brazos","sin_equipo"],["skater_jumps","Saltos Patinador","Cardio",!1,"cardio","piernas","sin_equipo"],["butt_kicks","Talones al Glúteo","Cardio",!1,"cardio","piernas","sin_equipo"],["flutter_kicks","Patadas Tijera","Core",!1,"calistenia","core","sin_equipo"],["cat_cow","Gato - Vaca","Movilidad",!1,"movilidad","espalda","sin_equipo"],["child_pose","Postura del Niño","Movilidad",!1,"movilidad","espalda","sin_equipo"],["cobra_stretch","Estiramiento Cobra","Movilidad",!1,"movilidad","core","sin_equipo"],["hip_opener","Apertura de Cadera","Movilidad",!1,"movilidad","piernas","sin_equipo"],["jump_squats","Sentadilla con Salto","HIIT",!1,"hiit","piernas","sin_equipo"],["plank_jacks","Plank Jacks","HIIT",!1,"hiit","core","sin_equipo"],["tuck_jumps","Saltos Rodillas al Pecho","HIIT",!1,"hiit","piernas","sin_equipo"],["roundhouse_kick","Patada Circular","Combate",!1,"combate","piernas","sin_equipo"],["knee_strike","Rodillazo Muay Thai","Combate",!1,"combate","cuerpo_completo","sin_equipo"],["slip_weave","Esquive de Boxeo","Combate",!1,"combate","core","sin_equipo"],["sprint_in_place","Sprint en el Lugar","Cardio",!1,"cardio","cuerpo_completo","sin_equipo"],["goblet_squat","Sentadilla Goblet","Fuerza",!1,"fuerza","piernas","kettlebell"],["romanian_deadlift","Peso Muerto Rumano","Fuerza",!1,"fuerza","gluteos","mancuernas"]],Un=ou.map(([i,e,t,n,r,a,s])=>({key:i,label:e,category:t,discipline:r,muscleGroup:a,equipment:s,mediaRef:`preset:${i}`,url:`./exercises/${i}.gif`,bundled:n}));function Fa(i){if(!i)return;const e=i.startsWith("preset:")?i.slice(7):i;return Un.find(t=>t.key.toLowerCase()===e.toLowerCase())}function lu(i){const e={...i},t=e.mediaRef||e.mediaId;if(delete e.mediaId,typeof e.mediaData=="string"&&e.mediaData.startsWith("data:image/")?e.mediaData=e.mediaData:delete e.mediaData,t&&typeof t=="string"){const n=Fa(t);n?e.mediaRef=n.mediaRef:t.startsWith("preset:")?e.mediaRef=t:delete e.mediaRef}else delete e.mediaRef;return e}function _o(i){if(!i)return null;if(typeof i.mediaData=="string"&&i.mediaData.startsWith("data:image/"))return i.mediaData;const e=Fa(i.mediaRef||i.mediaId);return e?e.url:null}function cu(i){if(!i||!i.includes("base64,"))return null;const e=i.slice(i.indexOf("base64,")+7);if(!e)return null;const t=e.endsWith("==")?2:e.endsWith("=")?1:0,n=Math.max(0,Math.floor(e.length*3/4)-t);return Math.max(1,Math.round(n/1024))}const _i={x:0,y:0,z:0,yawDeg:0},Fn={pelvisOffsetX:0,pelvisOffsetY:0,pelvisOffsetZ:0,pelvisPitch:0,pelvisRoll:0,torsoPitch:0,torsoTwist:0,torsoRoll:0,headPitch:0,leftArmLift:8,rightArmLift:8,leftArmOut:8,rightArmOut:8,leftArmRot:0,rightArmRot:0,leftElbowFlex:12,rightElbowFlex:12,leftWristRot:0,rightWristRot:0,leftHipFlex:0,rightHipFlex:0,leftHipOut:4,rightHipOut:4,leftHipRot:0,rightHipRot:0,leftKneeFlex:4,rightKneeFlex:4,leftAnkleFlex:0,rightAnkleFlex:0};function bc(i){return i==="supine"||i==="prone"||i==="plank"||i==="quadruped"||i==="kneeling"}function yo(i){return i?i==="hands"?"hands_front":i==="back"?"full_back":i:"none"}function er(i,e){const t=yo(e);if(t!=="none")return{orientation:["upper_back","forearms","hands_front","hands_behind","rear_foot","both_feet","hips_prone","step_top"].includes(t)?"transverse":"longitudinal",inclineDeg:0,support:t};switch(i){case"supine":return{orientation:"longitudinal",inclineDeg:0,support:"full_back"};case"prone":return{orientation:"longitudinal",inclineDeg:30,support:"chest_prone"};case"plank":return{orientation:"transverse",inclineDeg:0,support:"hands_front"};case"quadruped":case"kneeling":return{orientation:"transverse",inclineDeg:0,support:"forearms"};case"seated_bench":case"seated":return{orientation:"longitudinal",inclineDeg:0,support:"seat"};case"standing":default:return{orientation:"transverse",inclineDeg:0,support:"rear_foot"}}}function Ei(i,e){return e!=="none"?e:i!=="none"?i:"none"}function In(i){var l,u,p,b,_,m,f,S;const e=i.prop||"none",t=i.benchSupport!==void 0&&i.benchSupport!=="none";let n=i.station??"none";i.station===void 0&&(e==="bench"||i.posture==="seated_bench"||t?n="bench":e==="box"?n="box":e==="pullup_bar"||i.posture==="hanging"?n="pullup_bar":(e==="mat"||e==="ab_wheel"||i.posture==="supine"||i.posture==="prone"||i.posture==="plank"||i.posture==="side_plank"||i.posture==="quadruped"||i.posture==="kneeling"||i.posture==="seated_row"||i.posture==="seated")&&(n="mat"));let r=i.load??"none";i.load===void 0&&(["dumbbells","barbell","kettlebell","plate","jump_rope","cable_low","cable_mid","cable_high","ab_wheel","gloves"].includes(e)?r=e:e==="bench"&&i.posture==="supine"&&!t&&(i.poseB.leftArmLift+i.poseB.rightArmLift)*.5>55&&(r="barbell"));const a=er(i.posture,((l=i.benchConfig)==null?void 0:l.support)??i.benchSupport),s={orientation:((u=i.benchConfig)==null?void 0:u.orientation)??a.orientation,inclineDeg:((p=i.benchConfig)==null?void 0:p.inclineDeg)??a.inclineDeg,support:yo(((b=i.benchConfig)==null?void 0:b.support)??i.benchSupport??a.support)},o={x:((_=i.stationOffset)==null?void 0:_.x)??0,y:((m=i.stationOffset)==null?void 0:m.y)??0,z:((f=i.stationOffset)==null?void 0:f.z)??0,yawDeg:((S=i.stationOffset)==null?void 0:S.yawDeg)??0},d=i.weightSize??"medium",c=i.loadPlacement??"both_hands",h=i.extraProp??"none";return{station:n,benchConfig:s,stationOffset:o,load:r,weightSize:d,loadPlacement:c,extraProp:h}}function Zi(i){return{...i,pelvisOffsetX:-(i.pelvisOffsetX??0),pelvisRoll:-i.pelvisRoll,torsoTwist:-i.torsoTwist,torsoRoll:-i.torsoRoll,leftArmLift:i.rightArmLift,rightArmLift:i.leftArmLift,leftArmOut:i.rightArmOut,rightArmOut:i.leftArmOut,leftArmRot:i.rightArmRot,rightArmRot:i.leftArmRot,leftElbowFlex:i.rightElbowFlex,rightElbowFlex:i.leftElbowFlex,leftWristRot:i.rightWristRot??0,rightWristRot:i.leftWristRot??0,leftHipFlex:i.rightHipFlex,rightHipFlex:i.leftHipFlex,leftHipOut:i.rightHipOut,rightHipOut:i.leftHipOut,leftHipRot:i.rightHipRot??0,rightHipRot:i.leftHipRot??0,leftKneeFlex:i.rightKneeFlex,rightKneeFlex:i.leftKneeFlex,leftAnkleFlex:i.rightAnkleFlex??0,rightAnkleFlex:i.leftAnkleFlex??0}}function du(i,e){const t=e==="supine"||e==="prone"||e==="plank"||e==="side_plank"||e==="quadruped"||e==="kneeling"||e==="seated_row"||e==="seated";switch(i){case"front":return 0;case"side":return t?.12:Math.PI/2-.05;case"low_side":return .72;case"overhead":return .24;case"three_quarter":default:return .56}}function mi(i,e=!1){if(!i)return i;const t=[[/\bderecha\b/g,"izquierda",/\bizquierda\b/g,"derecha"],[/\bDerecha\b/g,"Izquierda",/\bIzquierda\b/g,"Derecha"],[/\bDERECHA\b/g,"IZQUIERDA",/\bIZQUIERDA\b/g,"DERECHA"],[/\bderecho\b/g,"izquierdo",/\bizquierdo\b/g,"derecho"],[/\bDerecho\b/g,"Izquierdo",/\bIzquierdo\b/g,"Derecho"],[/\bDERECHO\b/g,"IZQUIERDO",/\bIZQUIERDO\b/g,"DERECHO"],[/\bder\./g,"izq.",/\bizq\./g,"der."],[/\bDer\./g,"Izq.",/\bIzq\./g,"Der."],[/\bder\b/g,"izq",/\bizq\b/g,"der"],[/\bDer\b/g,"Izq",/\bIzq\b/g,"Der"],[/\bDER\b/g,"IZQ",/\bIZQ\b/g,"DER"],[/\bright\b/g,"left",/\bleft\b/g,"right"],[/\bRight\b/g,"Left",/\bLeft\b/g,"Right"],[/\bRIGHT\b/g,"LEFT",/\bLEFT\b/g,"RIGHT"],[/\bdireita\b/g,"esquerda",/\besquerda\b/g,"direita"],[/\bDireita\b/g,"Esquerda",/\bEsquerda\b/g,"Direita"],[/\bdireito\b/g,"esquerdo",/\besquerdo\b/g,"direito"],[/\bDireito\b/g,"Esquerdo",/\bEsquerdo\b/g,"Direito"],[/\bdroite\b/g,"gauche",/\bgauche\b/g,"droite"],[/\bDroite\b/g,"Gauche",/\bGauche\b/g,"Droite"],[/\brechts\b/g,"links",/\blinks\b/g,"rechts"],[/\bRechts\b/g,"Links",/\bLinks\b/g,"Rechts"],[/\bdestra\b/g,"sinistra",/\bsinistra\b/g,"destra"],[/\bDestra\b/g,"Sinistra",/\bSinistra\b/g,"Destra"]];let n=i,r=!1;return t.forEach(([a,s,o,d],c)=>{const h=`__SWAP_LR_${c}__`;n=n.replace(a,()=>(r=!0,h)).replace(o,()=>(r=!0,d)).split(h).join(s)}),!r&&e?/\s*\(Espejo\)$/i.test(n)?n.replace(/\s*\(Espejo\)$/i,"").trim():`${n.trim()} (Espejo)`:n}function Da(i){const e=i.loadPlacement==="left_hand"?"right_hand":i.loadPlacement==="right_hand"?"left_hand":i.loadPlacement,t=i.orbitYaw??du(i.camera,i.posture),r=bc(i.posture)?Math.PI-t:-t,a=i.stationOffset?{...i.stationOffset,x:-i.stationOffset.x,yawDeg:-i.stationOffset.yawDeg}:void 0;return{...i,title:mi(i.title),loadPlacement:e,stationOffset:a,orbitYaw:r,poseA:Zi(i.poseA),poseM:i.poseM?Zi(i.poseM):void 0,poseB:Zi(i.poseB)}}function Xe(i){switch(i){case"supine":return{...Fn,headPitch:15,leftArmLift:0,rightArmLift:0,leftArmOut:12,rightArmOut:12,leftHipFlex:10,rightHipFlex:10,leftKneeFlex:10,rightKneeFlex:10};case"prone":return{...Fn,headPitch:-22,leftArmLift:165,rightArmLift:165,leftArmOut:8,rightArmOut:8,leftHipFlex:-5,rightHipFlex:-5};case"plank":return{...Fn,headPitch:-15,leftArmLift:88,rightArmLift:88,leftElbowFlex:6,rightElbowFlex:6,leftHipFlex:0,rightHipFlex:0,leftAnkleFlex:-15,rightAnkleFlex:-15};case"side_plank":return{...Fn,headPitch:0,leftArmLift:0,leftArmOut:80,leftArmRot:0,leftElbowFlex:90,rightArmLift:4,rightArmOut:8,rightArmRot:0,rightElbowFlex:12,leftHipOut:2,rightHipOut:4,leftKneeFlex:4,rightKneeFlex:4};case"quadruped":return{...Fn,headPitch:-18,leftArmLift:88,rightArmLift:88,leftElbowFlex:4,rightElbowFlex:4,leftHipFlex:88,rightHipFlex:88,leftKneeFlex:90,rightKneeFlex:90};case"kneeling":return{...Fn,torsoPitch:4,leftArmLift:20,rightArmLift:20,leftElbowFlex:25,rightElbowFlex:25,leftHipFlex:4,rightHipFlex:4,leftKneeFlex:92,rightKneeFlex:92};case"seated_row":case"seated":return{...Fn,torsoPitch:4,leftArmLift:68,rightArmLift:68,leftArmRot:18,rightArmRot:18,leftElbowFlex:18,rightElbowFlex:18,leftHipFlex:88,rightHipFlex:88,leftHipOut:6,rightHipOut:6,leftKneeFlex:18,rightKneeFlex:18};case"seated_bench":return{...Fn,torsoPitch:0,leftArmLift:22,rightArmLift:22,leftElbowFlex:55,rightElbowFlex:55,leftHipFlex:88,rightHipFlex:88,leftHipOut:12,rightHipOut:12,leftKneeFlex:90,rightKneeFlex:90};case"hanging":return{...Fn,leftArmLift:174,rightArmLift:174,leftArmOut:22,rightArmOut:22,leftElbowFlex:8,rightElbowFlex:8,leftWristRot:80,rightWristRot:80,leftHipFlex:6,rightHipFlex:6,leftKneeFlex:18,rightKneeFlex:18,leftAnkleFlex:20,rightAnkleFlex:20};case"standing":default:return{...Fn}}}function vc(i){switch(i){case"seated_bench":return"bench";case"hanging":return"pullup_bar";case"supine":case"prone":case"plank":case"side_plank":case"quadruped":case"kneeling":case"seated_row":case"seated":return"mat";case"standing":default:return"none"}}function _c(i){switch(i){case"side_plank":case"hanging":return"front";case"supine":case"prone":case"plank":case"quadruped":case"kneeling":return"low_side";case"seated_row":case"seated_bench":case"seated":case"standing":default:return"three_quarter"}}function yc(i,e="Ejercicio personalizado"){const t=Xe(i),n=vc(i),r=i==="seated_row"?"cable_low":"none";return{title:e,posture:i,prop:Ei(n,r),station:n,benchConfig:n==="bench"?er(i):void 0,load:r,weightSize:"medium",loadPlacement:"both_hands",extraProp:"none",camera:_c(i),frameDelayMs:80,isometricPulse:!1,autoGround:i!=="hanging",poseA:{...t},poseB:{...t}}}function uu(i){return i.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim()}function ne(i,e){return e.some(t=>i.includes(t))}const Jo=[{id:"hip_thrust_barbell",family:"Banco (Longitudinal y Transversal)",label:"Hip thrust transversal con barra y banda",query:"Hip thrust transversal en banco con barra pesada y banda"},{id:"bench_press_flat",family:"Banco (Longitudinal y Transversal)",label:"Press banca plano con barra",query:"Press banca plano con barra"},{id:"incline_db_press",family:"Banco (Longitudinal y Transversal)",label:"Press inclinado 35° con mancuernas",query:"Press inclinado en banco con mancuernas"},{id:"incline_db_fly",family:"Banco (Longitudinal y Transversal)",label:"Aperturas con mancuernas en banco",query:"Aperturas en banco con mancuernas"},{id:"pullover_transverse",family:"Banco (Longitudinal y Transversal)",label:"Pull-over transversal en banco con mancuerna",query:"Pull-over transversal en banco con mancuerna"},{id:"db_bench_row_3pt",family:"Banco (Longitudinal y Transversal)",label:"Remo unilateral en banco (mano + rodilla)",query:"Remo unilateral con mancuerna apoyando mano y rodilla en banco"},{id:"chest_supported_row",family:"Banco (Longitudinal y Transversal)",label:"Remo pecho apoyado en banco inclinado",query:"Remo con mancuernas pecho apoyado en banco inclinado"},{id:"incline_rear_delt",family:"Banco (Longitudinal y Transversal)",label:"Pájaros pecho apoyado en banco inclinado",query:"Pájaros con mancuernas pecho apoyado en banco inclinado"},{id:"seated_shoulder_press_backrest",family:"Banco (Longitudinal y Transversal)",label:"Press militar sentado con respaldo 80°",query:"Press militar sentado en banco con respaldo y mancuernas"},{id:"concentration_curl",family:"Banco (Longitudinal y Transversal)",label:"Curl concentrado sentado transversal",query:"Curl concentrado sentado en banco con mancuerna derecha"},{id:"incline_bicep_curl",family:"Banco (Longitudinal y Transversal)",label:"Curl de bíceps en banco inclinado",query:"Curl de bíceps en banco inclinado con mancuernas"},{id:"preacher_curl",family:"Banco (Longitudinal y Transversal)",label:"Curl predicador apoyando brazos en banco",query:"Curl predicador en banco con barra"},{id:"skullcrusher_bench",family:"Banco (Longitudinal y Transversal)",label:"Press francés (Skullcrusher) en banco",query:"Press francés tumbado en banco con barra"},{id:"bench_dips",family:"Banco (Longitudinal y Transversal)",label:"Fondos de tríceps en banco (Bench Dips)",query:"Fondos de tríceps apoyando manos atrás en banco"},{id:"bench_glute_kickback",family:"Banco (Longitudinal y Transversal)",label:"Patada de glúteo con antebrazos en banco",query:"Patada de glúteo pierna derecha con antebrazos en banco"},{id:"incline_pushup_bench",family:"Banco (Longitudinal y Transversal)",label:"Flexiones inclinadas manos en banco",query:"Flexiones inclinadas apoyando manos en banco"},{id:"decline_pushup_bench",family:"Banco (Longitudinal y Transversal)",label:"Flexiones declinadas pies en banco",query:"Flexiones declinadas con pies elevados en banco"},{id:"reverse_hyper_bench",family:"Banco (Longitudinal y Transversal)",label:"Reverse Hyper / Lumbar cadera en banco",query:"Reverse hyper apoyando cadera en banco"},{id:"barbell_back_squat",family:"Piernas, Glúteos y Cajón",label:"Sentadilla trasera con barra olímpica",query:"Sentadilla trasera con barra pesada"},{id:"goblet_squat_kb",family:"Piernas, Glúteos y Cajón",label:"Sentadilla Goblet con kettlebell",query:"Sentadilla goblet con kettlebell"},{id:"bulgarian_split_db",family:"Piernas, Glúteos y Cajón",label:"Sentadilla búlgara con mancuernas",query:"Sentadilla búlgara pierna izquierda con mancuernas"},{id:"db_lunges",family:"Piernas, Glúteos y Cajón",label:"Zancada / Estocada con mancuernas",query:"Zancada pierna derecha con mancuernas"},{id:"side_lunge",family:"Piernas, Glúteos y Cajón",label:"Zancada lateral (Cossack / Side lunge)",query:"Zancada lateral derecha"},{id:"box_step_up",family:"Piernas, Glúteos y Cajón",label:"Subida al cajón (Step-up) con mancuernas",query:"Subida al cajón pierna derecha con mancuernas"},{id:"box_jump",family:"Piernas, Glúteos y Cajón",label:"Salto pliométrico al cajón (Box jump)",query:"Salto al cajón"},{id:"deadlift_heavy",family:"Piernas, Glúteos y Cajón",label:"Peso muerto convencional con barra XL",query:"Peso muerto con barra olímpica muy pesada"},{id:"rdl_dumbbells",family:"Piernas, Glúteos y Cajón",label:"Peso muerto rumano con mancuernas",query:"Peso muerto rumano con mancuernas"},{id:"single_leg_rdl",family:"Piernas, Glúteos y Cajón",label:"Peso muerto unilateral a 1 pierna con kettlebell",query:"Peso muerto unilateral a una pierna con kettlebell"},{id:"glute_bridge_band",family:"Piernas, Glúteos y Cajón",label:"Puente de glúteo con banda en rodillas",query:"Puente de glúteo con banda elástica"},{id:"clamshell_band",family:"Piernas, Glúteos y Cajón",label:"Clamshell (Almeja) lateral con banda",query:"Clamshell almeja lateral con banda"},{id:"standing_calf_raise",family:"Piernas, Glúteos y Cajón",label:"Elevación de gemelos de pie con mancuernas",query:"Elevación de talones gemelos con mancuernas"},{id:"seated_calf_raise",family:"Piernas, Glúteos y Cajón",label:"Elevación de gemelos sentado en banco",query:"Elevación de gemelos sentado en banco con barra"},{id:"lat_pulldown_bench",family:"Poleas, Barra y Tren Superior",label:"Jalón al pecho sentado en banco (Polea alta)",query:"Jalón al pecho en polea alta sentado en banco"},{id:"seated_cable_row",family:"Poleas, Barra y Tren Superior",label:"Remo bajo con polea (Gironda)",query:"Remo bajo con polea"},{id:"straight_arm_pulldown",family:"Poleas, Barra y Tren Superior",label:"Pull-over en polea alta brazos rectos",query:"Pullover en polea alta con brazos rectos"},{id:"tricep_pushdown",family:"Poleas, Barra y Tren Superior",label:"Extensión de tríceps en polea alta",query:"Extensión de tríceps en polea alta"},{id:"face_pull",family:"Poleas, Barra y Tren Superior",label:"Face pull en polea media",query:"Face pull en polea"},{id:"cable_glute_kickback",family:"Poleas, Barra y Tren Superior",label:"Patada de glúteo en polea baja",query:"Patada de glúteo en polea baja pierna derecha"},{id:"pullups_pronated",family:"Poleas, Barra y Tren Superior",label:"Dominadas pronas en barra",query:"Dominadas en barra"},{id:"arnold_press",family:"Poleas, Barra y Tren Superior",label:"Press Arnold con giro de muñecas",query:"Press Arnold con mancuernas"},{id:"lateral_raises",family:"Poleas, Barra y Tren Superior",label:"Elevaciones laterales con mancuernas",query:"Elevaciones laterales con mancuernas livianas"},{id:"hammer_curl",family:"Poleas, Barra y Tren Superior",label:"Curl martillo alternado",query:"Curl martillo con mancuernas"},{id:"side_plank_dips",family:"Planchas, Core y Movilidad",label:"Plancha lateral con elevación de cadera",query:"Plancha lateral con elevación de cadera"},{id:"side_plank_star",family:"Planchas, Core y Movilidad",label:"Plancha lateral estrella (abducción)",query:"Plancha lateral estrella con abducción de pierna"},{id:"ab_wheel",family:"Planchas, Core y Movilidad",label:"Rueda abdominal de rodillas",query:"Rueda abdominal de rodillas"},{id:"russian_twist_plate",family:"Planchas, Core y Movilidad",label:"Giro ruso sentado con disco",query:"Giro ruso sentado con disco"},{id:"dead_bug",family:"Planchas, Core y Movilidad",label:"Bicho muerto alternado (Dead bug)",query:"Bicho muerto alternado"},{id:"bird_dog",family:"Planchas, Core y Movilidad",label:"Bird dog en cuatro apoyos",query:"Bird dog perro de caza"},{id:"pallof_press",family:"Planchas, Core y Movilidad",label:"Press Pallof / Giro leñador en polea",query:"Press Pallof en polea media"},{id:"hanging_leg_raise",family:"Planchas, Core y Movilidad",label:"Elevación de piernas colgado en barra",query:"Elevación de piernas colgado en barra"},{id:"jump_rope_basic",family:"Soga, Cardio, HIIT y Combate",label:"Saltar la soga básico",query:"Saltar la soga"},{id:"jump_rope_boxer",family:"Soga, Cardio, HIIT y Combate",label:"Saltar la soga paso boxeador alternado",query:"Saltar la soga alternado boxeador"},{id:"kettlebell_swing",family:"Soga, Cardio, HIIT y Combate",label:"Kettlebell Swing potente",query:"Kettlebell swing"},{id:"db_thruster",family:"Soga, Cardio, HIIT y Combate",label:"Thruster (Sentadilla + Press) 3 fases",query:"Thruster sentadilla y press con mancuernas"},{id:"burpee_3phase",family:"Soga, Cardio, HIIT y Combate",label:"Burpee completo (3 tiempos)",query:"Burpees"},{id:"shadow_boxing",family:"Soga, Cardio, HIIT y Combate",label:"Boxeo Jab-Cross con guantes",query:"Sombra boxeo con guantes"}];function We(i){var a;const e=i.station??"none",t=i.load??"none",n=i.prop??Ei(e,t),r=((a=i.benchConfig)==null?void 0:a.support)??i.benchSupport??"none";return{...i,prop:n,station:e,benchSupport:r,weightSize:i.weightSize??"medium",loadPlacement:i.loadPlacement??"both_hands",extraProp:i.extraProp??"none"}}function $i(i){const e=i.trim()||"Ejercicio personalizado",t=uu(e),n=[],r=ne(t,["izquierd","left"," izq"])&&!ne(t,["derech","right"," der"]),a=ne(t,["derech","right"," der"])&&!ne(t,["izquierd","left"," izq"]),s=ne(t,["una pierna","un brazo","una mano","unilateral","single leg","single arm","concentrad","izquierd","derech","left","right"]),o=ne(t,["alternad","alterno","alterna","boxeador"]),d=ne(t,["isometric","mantener","hold","estatic","aguantar","pared","wall sit"]);let c="medium";ne(t,["muy pesad","olimpic","maximo","xl","extra pesad"])?(c="xl",n.push("Carga XL olímpica")):ne(t,["pesad","grande","heavy","alta carga"])?(c="heavy",n.push("Pesas grandes (L)")):ne(t,["livian","pequen","chica","liger","light","2kg","3kg"])&&(c="light",n.push("Pesas livianas (S)"));let h="none";ne(t,["miniband","banda","liga","elastica"])&&(h=ne(t,["tobillo","ankle"])?"miniband_ankles":"miniband_knees",n.push(h==="miniband_ankles"?"Banda en tobillos":"Banda en rodillas"));let l=null;ne(t,["soga","cuerda de saltar","jump rope","jumping rope","saltar cuerda","comba","double under"])?l="jump_rope":ne(t,["rueda abdominal","ab wheel","ab rollout","rodillo abdominal"])?l="ab_wheel":ne(t,["polea alta","jalon","pulldown","pushdown"])?l="cable_high":ne(t,["polea media","pallof","lenador","woodchop","face pull","facepull"])?l="cable_mid":ne(t,["polea baja","polea","cable","gironda"])?l="cable_low":ne(t,["mancuerna","dumbbell","pesa ","pesas"])?l="dumbbells":ne(t,["kettlebell","pesa rusa"])?l="kettlebell":ne(t,["disco","plate"])?l="plate":ne(t,["barra","barbell"])&&!ne(t,["dominada","pullup","pull-up","chin-up","colgado","barra fija"])?l="barbell":ne(t,["guante","boxeo","jab","cross","gancho","hook","uppercut","sombra"])&&(l="gloves");const u=ne(t,["banco","bench","predicador","banca"]),p=ne(t,["cajon","box","step","escalon","silla"]),b=ne(t,["transversal","cruzad","perpendicular","horcajadas"]),_=ne(t,["longitudinal","a lo largo"]);let m=null;ne(t,["declinad","decline"])?m=-15:ne(t,["respaldo","80 grados","vertical"])?m=80:ne(t,["45 grados","45°"])?m=45:ne(t,["inclinad","incline","30 grados","35 grados"])?m=35:ne(t,["plano","flat"])&&(m=0);const f=(v,y="neutral")=>{let x={...v,title:e,weightSize:c!=="medium"?c:v.weightSize??"medium",extraProp:h!=="none"?h:v.extraProp??"none"};return l&&x.load!==l&&(x.load=l,l==="kettlebell"&&x.loadPlacement==="both_hands"&&x.posture==="standing"&&ne(t,["goblet","copa","pecho"])&&(x.loadPlacement="goblet")),u&&x.station!=="bench"?(x.station="bench",x.benchConfig=x.benchConfig??er(x.posture)):p&&x.station!=="box"&&(x.station="box"),x.station==="bench"&&x.benchConfig&&(x.benchConfig={...x.benchConfig,orientation:b?"transverse":_?"longitudinal":x.benchConfig.orientation,inclineDeg:m!==null?m:x.benchConfig.inclineDeg},x.benchSupport=x.benchConfig.support),x.prop=Ei(x.station??"none",x.load??"none"),y==="right"&&r||y==="left"&&a?(x=Da(x),x.title=e,n.push(r?"Lado izquierdo activo":"Lado derecho activo")):y!=="neutral"&&(a?n.push("Lado derecho activo"):r&&n.push("Lado izquierdo activo")),{spec:x,matchedNotes:n,confidence:"high"}};if(l==="jump_rope"){const v=ne(t,["doble","double","rapido"]);n.push("Soga de saltar 3D animada",o?"Paso alternado de boxeador":"Salto reactivo sobre puntas");const y=Xe("standing");return f(We({title:e,posture:"standing",station:"none",load:"jump_rope",camera:"three_quarter",frameDelayMs:v?58:68,isometricPulse:!1,autoGround:!1,poseA:{...y,pelvisOffsetY:-.03,leftArmLift:8,rightArmLift:8,leftArmOut:22,rightArmOut:22,leftElbowFlex:78,rightElbowFlex:78,leftHipFlex:o?18:6,rightHipFlex:6,leftKneeFlex:o?28:16,rightKneeFlex:16,leftAnkleFlex:18,rightAnkleFlex:18},poseB:{...y,pelvisOffsetY:v?.16:.1,leftArmLift:12,rightArmLift:12,leftArmOut:26,rightArmOut:26,leftElbowFlex:86,rightElbowFlex:86,leftHipFlex:o?4:8,rightHipFlex:o?20:8,leftKneeFlex:o?10:12,rightKneeFlex:o?32:12,leftAnkleFlex:38,rightAnkleFlex:38}}))}if(ne(t,["clamshell","almeja"])){n.push("Tumbado lateral","Apertura externa de cadera (Clamshell)");const v=Xe("side_plank");return f(We({title:e,posture:"side_plank",station:"mat",load:"none",extraProp:h!=="none"?h:"miniband_knees",camera:"front",frameDelayMs:82,isometricPulse:!1,autoGround:!0,poseA:{...v,pelvisOffsetY:-.18,leftArmLift:0,leftArmOut:78,leftElbowFlex:95,rightArmLift:25,rightElbowFlex:95,leftHipFlex:48,rightHipFlex:48,leftKneeFlex:92,rightKneeFlex:92,rightHipOut:4,rightHipRot:0},poseB:{...v,pelvisOffsetY:-.18,leftArmLift:0,leftArmOut:78,leftElbowFlex:95,rightArmLift:25,rightElbowFlex:95,leftHipFlex:48,rightHipFlex:46,leftKneeFlex:92,rightKneeFlex:92,rightHipOut:36,rightHipRot:45}}),"right")}if(ne(t,["plancha","plank"])&&ne(t,["lateral","side","estrella","star"])||ne(t,["hip dip"])){const v=ne(t,["cadera","hip dip","subir","bajar","elevacion","dinamic"])&&!ne(t,["pierna","estrella","star","abduccion"]),y=ne(t,["estrella","star","pierna","abduccion"]),x=ne(t,["rotacion","giro","twist","aguja","thread"]);n.push("Plancha lateral 90°",v?"Elevación de cadera":y?"Abducción estrella":x?"Rotación torácica":"Isométrico sobre antebrazo");const w=Xe("side_plank");let F={...w,rightArmLift:0,rightArmOut:90,rightElbowFlex:6},P={...F,pelvisOffsetY:.025,rightArmOut:94};return v?(F={...w,rightArmOut:22,rightElbowFlex:95,pelvisOffsetY:-.14,pelvisRoll:-10,torsoRoll:12},P={...F,pelvisOffsetY:.08,pelvisRoll:8,torsoRoll:-8}):y?(F={...w,rightArmOut:95,rightElbowFlex:10,rightHipOut:8},P={...w,pelvisOffsetY:.03,rightArmOut:162,rightElbowFlex:6,rightHipOut:48}):x&&(F={...w,rightArmOut:155,rightArmLift:12,rightElbowFlex:8,torsoTwist:-15},P={...w,torsoTwist:52,torsoPitch:18,rightArmLift:75,rightArmOut:-15,rightArmRot:45,rightElbowFlex:35}),f(We({title:e,posture:"side_plank",station:"mat",load:"none",camera:"front",frameDelayMs:v||y||x?80:95,isometricPulse:!v&&!y&&!x,autoGround:!0,poseA:F,poseB:P}),"left")}if(ne(t,["hip thrust","puente","glute bridge","elevacion de cadera"])){const v=ne(t,["hip thrust","banco","bench"])&&!ne(t,["pies en banco","pies elevados"]),y=ne(t,["pies en banco","pies elevados"]),x=l??(ne(t,["hip thrust"])?"barbell":"none");n.push(v?"Banco transversal bajo escápulas":y?"Talones elevados sobre banco":"Puente de glúteo en colchoneta");const w=Xe("supine");return f(We({title:e,posture:"supine",station:v||y?"bench":"mat",benchConfig:v?{orientation:"transverse",inclineDeg:0,support:"upper_back"}:y?{orientation:"transverse",inclineDeg:0,support:"both_feet"}:void 0,load:x,loadPlacement:x!=="none"?"hips":"both_hands",weightSize:x==="barbell"?"heavy":"medium",camera:"low_side",frameDelayMs:84,isometricPulse:d,autoGround:!v,poseA:{...w,pelvisOffsetY:v?.07:0,pelvisPitch:v?18:0,torsoPitch:v?24:0,leftHipFlex:y?78:62,rightHipFlex:s?92:y?78:62,leftKneeFlex:y?88:112,rightKneeFlex:s?25:y?88:112,leftArmLift:x!=="none"?32:0,rightArmLift:x!=="none"?32:0,leftArmOut:v&&x==="none"?58:18,rightArmOut:v&&x==="none"?58:18,leftElbowFlex:x!=="none"?35:10,rightElbowFlex:x!=="none"?35:10},poseB:{...w,pelvisOffsetY:v?.31:y?.28:.22,pelvisPitch:0,torsoPitch:v?6:20,headPitch:18,leftHipFlex:y?22:2,rightHipFlex:s?65:y?22:2,leftKneeFlex:y?85:92,rightKneeFlex:s?20:y?85:92,leftArmLift:x!=="none"?24:-10,rightArmLift:x!=="none"?24:-10,leftArmOut:v&&x==="none"?58:18,rightArmOut:v&&x==="none"?58:18,leftElbowFlex:x!=="none"?28:10,rightElbowFlex:x!=="none"?28:10}}),s?"left":"neutral")}if(ne(t,["pullover","pull-over","pull over"])){if(l==="cable_high"||ne(t,["polea","cable","brazos rectos"])){n.push("De pie frente a polea alta","Pull-over con brazos extendidos");const y=Xe("standing");return f(We({title:e,posture:"standing",station:"none",load:"cable_high",camera:"side",frameDelayMs:82,isometricPulse:!1,autoGround:!0,poseA:{...y,torsoPitch:24,leftHipFlex:26,rightHipFlex:26,leftKneeFlex:16,rightKneeFlex:16,leftArmLift:135,rightArmLift:135,leftElbowFlex:14,rightElbowFlex:14},poseB:{...y,torsoPitch:28,leftHipFlex:28,rightHipFlex:28,leftKneeFlex:16,rightKneeFlex:16,leftArmLift:8,rightArmLift:8,leftElbowFlex:12,rightElbowFlex:12}}))}n.push("Escápulas en banco transversal","Pull-over con mancuerna");const v=Xe("supine");return f(We({title:e,posture:"supine",station:"bench",benchConfig:{orientation:_?"longitudinal":"transverse",inclineDeg:0,support:_?"full_back":"upper_back"},load:l??"dumbbells",loadPlacement:"goblet",camera:"side",frameDelayMs:86,isometricPulse:!1,autoGround:!1,poseA:{...v,pelvisOffsetY:.28,leftHipFlex:12,rightHipFlex:12,leftKneeFlex:92,rightKneeFlex:92,leftArmLift:92,rightArmLift:92,leftElbowFlex:18,rightElbowFlex:18},poseB:{...v,pelvisOffsetY:.26,leftHipFlex:14,rightHipFlex:14,leftKneeFlex:92,rightKneeFlex:92,leftArmLift:172,rightArmLift:172,leftElbowFlex:26,rightElbowFlex:26}}))}if(ne(t,["pecho apoyado","chest supported","seal row","curl arana","spider curl"])||ne(t,["pajaro","posterior"])&&u){const v=ne(t,["pajaro","posterior","vuelo"]),y=ne(t,["curl","arana","spider"]);n.push("Pecho apoyado sobre banco inclinado 35°");const x=Xe("prone");return f(We({title:e,posture:"prone",station:"bench",benchConfig:{orientation:"longitudinal",inclineDeg:m??35,support:"chest_prone"},load:l??"dumbbells",loadPlacement:"both_hands",camera:"three_quarter",frameDelayMs:82,isometricPulse:!1,autoGround:!1,poseA:{...x,pelvisOffsetY:.34,torsoPitch:-28,headPitch:-12,leftHipFlex:22,rightHipFlex:22,leftKneeFlex:25,rightKneeFlex:25,leftArmLift:78,rightArmLift:78,leftArmOut:12,rightArmOut:12,leftElbowFlex:12,rightElbowFlex:12,leftWristRot:y?-80:0,rightWristRot:y?-80:0},poseB:{...x,pelvisOffsetY:.34,torsoPitch:-30,headPitch:-14,leftHipFlex:22,rightHipFlex:22,leftKneeFlex:25,rightKneeFlex:25,leftArmLift:y?82:v?65:-12,rightArmLift:y?82:v?65:-12,leftArmOut:v?86:22,rightArmOut:v?86:22,leftElbowFlex:y?128:v?18:102,rightElbowFlex:y?128:v?18:102,leftWristRot:y?-80:0,rightWristRot:y?-80:0}}))}if(ne(t,["remo","row"])&&u&&!ne(t,["polea","cable"])){n.push("Banco longitudinal (mano + rodilla de apoyo)","1 mancuerna en mano activa");const v=Xe("standing");return f(We({title:e,posture:"standing",station:"bench",benchConfig:{orientation:"longitudinal",inclineDeg:0,support:"hand_and_knee"},load:l??"dumbbells",loadPlacement:"right_hand",camera:"side",orbitYaw:-1.25,orbitPitch:.18,frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:{...v,pelvisOffsetY:-.08,torsoPitch:68,headPitch:-26,leftHipFlex:68,leftKneeFlex:86,rightHipFlex:22,rightKneeFlex:16,leftArmLift:74,leftElbowFlex:8,rightArmLift:74,rightElbowFlex:10},poseB:{...v,pelvisOffsetY:-.08,torsoPitch:68,torsoTwist:-14,headPitch:-26,leftHipFlex:68,leftKneeFlex:86,rightHipFlex:22,rightKneeFlex:16,leftArmLift:74,leftElbowFlex:8,rightArmLift:-20,rightArmOut:14,rightElbowFlex:106}}),"right")}if(ne(t,["reverse hyper","hiperextension","lumbar en banco"])){const v=ne(t,["reverse","piernas"]);n.push("Cadera apoyada sobre banco transversal",v?"Elevación posterior de piernas":"Extensión lumbar");const y=Xe("prone");return f(We({title:e,posture:"prone",station:"bench",benchConfig:{orientation:"transverse",inclineDeg:0,support:"hips_prone"},load:"none",camera:"side",frameDelayMs:86,isometricPulse:!1,autoGround:!1,poseA:{...y,pelvisOffsetY:.34,torsoPitch:v?5:42,leftArmLift:v?78:130,rightArmLift:v?78:130,leftElbowFlex:v?75:115,rightElbowFlex:v?75:115,leftHipFlex:v?68:8,rightHipFlex:v?68:8,leftKneeFlex:v?18:10,rightKneeFlex:v?18:10},poseB:{...y,pelvisOffsetY:.34,torsoPitch:v?5:-16,headPitch:-22,leftArmLift:v?78:130,rightArmLift:v?78:130,leftElbowFlex:v?75:115,rightElbowFlex:v?75:115,leftHipFlex:v?-18:4,rightHipFlex:v?-18:4,leftKneeFlex:8,rightKneeFlex:8}}))}if(ne(t,["fondo","dip","bench dip"])){n.push("Manos apoyadas atrás sobre banco transversal","Fondos de tríceps");const v=Xe("standing");return f(We({title:e,posture:"standing",station:p?"box":"bench",benchConfig:{orientation:"transverse",inclineDeg:0,support:"hands_behind"},load:l==="plate"?"plate":"none",loadPlacement:"hips",camera:"side",frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:{...v,pelvisOffsetY:-.34,pelvisOffsetZ:.22,leftArmLift:-32,rightArmLift:-32,leftElbowFlex:12,rightElbowFlex:12,leftHipFlex:76,rightHipFlex:76,leftKneeFlex:38,rightKneeFlex:38,leftAnkleFlex:-15,rightAnkleFlex:-15},poseB:{...v,pelvisOffsetY:-.52,pelvisOffsetZ:.24,leftArmLift:-48,rightArmLift:-48,leftElbowFlex:96,rightElbowFlex:96,leftHipFlex:88,rightHipFlex:88,leftKneeFlex:48,rightKneeFlex:48,leftAnkleFlex:-15,rightAnkleFlex:-15}}))}if(ne(t,["press banca","bench press","press inclinado","press declinado","press de pecho","aperturas","press frances","skullcrusher","rompecraneos"])){const v=ne(t,["apertura","fly"]),y=ne(t,["frances","skullcrusher","rompecraneos"]),x=m??(ne(t,["inclinad"])?35:0),w=l??(v||x>0?"dumbbells":"barbell");n.push(x>0?`Banco longitudinal inclinado ${x}°`:x<0?"Banco longitudinal declinado":"Banco plano longitudinal",y?"Extensión de codos (Press francés)":v?"Aperturas pectorales":"Empuje pectoral");const F=Xe("supine"),P=x>0?Math.round(x*.75):x<0?-10:0;return f(We({title:e,posture:"supine",station:"bench",benchConfig:{orientation:"longitudinal",inclineDeg:x,support:"full_back"},load:w,loadPlacement:"both_hands",camera:"three_quarter",frameDelayMs:82,isometricPulse:!1,autoGround:!1,poseA:{...F,pelvisOffsetY:.28,torsoPitch:P,leftHipFlex:28,rightHipFlex:28,leftHipOut:16,rightHipOut:16,leftKneeFlex:95,rightKneeFlex:95,leftArmLift:y?96:v?78:48,rightArmLift:y?96:v?78:48,leftArmOut:y?12:v?82:56,rightArmOut:y?12:v?82:56,leftElbowFlex:y?112:v?20:105,rightElbowFlex:y?112:v?20:105,leftWristRot:v?0:80,rightWristRot:v?0:80},poseB:{...F,pelvisOffsetY:.28,torsoPitch:P,leftHipFlex:28,rightHipFlex:28,leftHipOut:16,rightHipOut:16,leftKneeFlex:95,rightKneeFlex:95,leftArmLift:92,rightArmLift:92,leftArmOut:10,rightArmOut:10,leftElbowFlex:8,rightElbowFlex:8,leftWristRot:v?0:80,rightWristRot:v?0:80}}))}if(ne(t,["curl","bicep","predicador"])){if(ne(t,["concentrad"])){n.push("Sentado transversal en banco","Curl concentrado unilateral");const F=Xe("seated_bench");return f(We({title:e,posture:"seated_bench",station:"bench",benchConfig:{orientation:"transverse",inclineDeg:0,support:"seat"},load:l??"dumbbells",loadPlacement:"right_hand",camera:"three_quarter",frameDelayMs:82,isometricPulse:!1,autoGround:!0,poseA:{...F,torsoPitch:32,torsoTwist:10,leftHipOut:32,rightHipOut:32,leftArmLift:45,leftElbowFlex:65,rightArmLift:58,rightArmOut:-10,rightElbowFlex:16,rightWristRot:-80},poseB:{...F,torsoPitch:32,torsoTwist:10,leftHipOut:32,rightHipOut:32,leftArmLift:45,leftElbowFlex:65,rightArmLift:58,rightArmOut:-10,rightElbowFlex:132,rightWristRot:-80}}),"right")}if(ne(t,["predicador","scott"])){n.push("Brazos apoyados en respaldo inclinado","Curl predicador");const F=Xe("seated_bench");return f(We({title:e,posture:"seated_bench",station:"bench",benchConfig:{orientation:"transverse",inclineDeg:45,support:"forearms"},load:l??"barbell",camera:"side",frameDelayMs:82,isometricPulse:!1,autoGround:!0,poseA:{...F,torsoPitch:22,leftArmLift:68,rightArmLift:68,leftElbowFlex:18,rightElbowFlex:18,leftWristRot:-80,rightWristRot:-80},poseB:{...F,torsoPitch:22,leftArmLift:68,rightArmLift:68,leftElbowFlex:128,rightElbowFlex:128,leftWristRot:-80,rightWristRot:-80}}))}if(u&&ne(t,["inclinad","incline"])){n.push("Recostado en banco inclinado 45°","Estiramiento completo de bíceps");const F=Xe("supine");return f(We({title:e,posture:"supine",station:"bench",benchConfig:{orientation:"longitudinal",inclineDeg:45,support:"full_back"},load:l??"dumbbells",camera:"three_quarter",frameDelayMs:82,isometricPulse:!1,autoGround:!1,poseA:{...F,pelvisOffsetY:.26,torsoPitch:36,leftHipFlex:35,rightHipFlex:35,leftKneeFlex:92,rightKneeFlex:92,leftArmLift:-22,rightArmLift:-22,leftElbowFlex:12,rightElbowFlex:12,leftWristRot:0,rightWristRot:0},poseB:{...F,pelvisOffsetY:.26,torsoPitch:36,leftHipFlex:35,rightHipFlex:35,leftKneeFlex:92,rightKneeFlex:92,leftArmLift:-12,rightArmLift:-12,leftElbowFlex:132,rightElbowFlex:132,leftWristRot:-80,rightWristRot:-80}}))}const v=ne(t,["martillo","hammer","neutro"]),y=l??"dumbbells";n.push(v?"Agarre neutro (Curl martillo)":"Curl de bíceps");const x=Xe(ne(t,["sentado"])?"seated_bench":"standing"),w=ne(t,["sentado"]);return f(We({title:e,posture:w?"seated_bench":"standing",station:w?"bench":"none",benchConfig:w?{orientation:"longitudinal",inclineDeg:80,support:"seat"}:void 0,load:y,loadPlacement:s&&!o?"right_hand":"both_hands",camera:"three_quarter",frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:{...x,leftArmLift:y==="cable_low"?22:8,rightArmLift:y==="cable_low"?22:8,leftElbowFlex:o?128:12,rightElbowFlex:12,leftWristRot:v?0:-80,rightWristRot:v?0:-80},poseB:{...x,leftArmLift:y==="cable_low"?24:12,rightArmLift:y==="cable_low"?24:12,leftElbowFlex:s&&!o||o?12:130,rightElbowFlex:130,leftWristRot:v?0:-80,rightWristRot:v?0:-80}}),s&&!o?"right":"neutral")}if(ne(t,["remo","row","gironda"])&&ne(t,["polea","cable","sentado","seated","bajo","gironda"])){n.push("Remo bajo sentado (Gironda)","Cable dinámico en polea baja");const v=Xe("seated_row");return f(We({title:e,posture:"seated_row",station:"mat",load:"cable_low",camera:"three_quarter",frameDelayMs:80,isometricPulse:d,autoGround:!0,poseA:{...v,pelvisOffsetZ:.07,torsoPitch:18,headPitch:-8,leftArmLift:78,rightArmLift:78,leftArmRot:22,rightArmRot:22,leftElbowFlex:10,rightElbowFlex:10},poseB:{...v,pelvisOffsetZ:-.05,torsoPitch:-8,headPitch:4,leftArmLift:s?76:-18,rightArmLift:-18,leftArmOut:12,rightArmOut:12,leftArmRot:28,rightArmRot:28,leftElbowFlex:s?12:104,rightElbowFlex:104,torsoTwist:s?18:0}}),s?"right":"neutral")}if(ne(t,["jalon","pulldown","polea alta"])&&!ne(t,["tricep","cuerda","pushdown","abdominal","crunch","pullover"])){n.push("Sentado en banco + Polea alta combinados","Tracción dorsal");const v=Xe("seated_bench");return f(We({title:e,posture:"seated_bench",station:"bench",benchConfig:{orientation:"longitudinal",inclineDeg:0,support:"seat"},load:"cable_high",camera:"three_quarter",frameDelayMs:82,isometricPulse:d,autoGround:!0,poseA:{...v,torsoPitch:-4,leftArmLift:162,rightArmLift:162,leftArmOut:32,rightArmOut:32,leftElbowFlex:12,rightElbowFlex:12,leftWristRot:80,rightWristRot:80},poseB:{...v,torsoPitch:-14,headPitch:-10,leftArmLift:58,rightArmLift:58,leftArmOut:62,rightArmOut:62,leftArmRot:-15,rightArmRot:-15,leftElbowFlex:118,rightElbowFlex:118,leftWristRot:80,rightWristRot:80}}))}if(ne(t,["tricep","pushdown","extension en polea"])&&ne(t,["polea","cable","cuerda","pushdown"])){n.push("De pie frente a polea alta","Extensión de tríceps");const v=Xe("standing");return f(We({title:e,posture:"standing",station:"none",load:"cable_high",camera:"three_quarter",frameDelayMs:78,isometricPulse:!1,autoGround:!0,poseA:{...v,torsoPitch:12,leftHipFlex:12,rightHipFlex:12,leftKneeFlex:14,rightKneeFlex:14,leftArmLift:14,rightArmLift:14,leftArmRot:22,rightArmRot:22,leftElbowFlex:118,rightElbowFlex:118},poseB:{...v,torsoPitch:12,leftHipFlex:12,rightHipFlex:12,leftKneeFlex:14,rightKneeFlex:14,leftArmLift:6,rightArmLift:6,leftArmOut:14,rightArmOut:14,leftElbowFlex:8,rightElbowFlex:8}}))}if(ne(t,["face pull","facepull","jalon a la cara"])){n.push("Polea media","Face pull con rotación externa");const v=Xe("standing");return f(We({title:e,posture:"standing",station:"none",load:"cable_mid",camera:"three_quarter",frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:{...v,torsoPitch:-4,leftArmLift:88,rightArmLift:88,leftArmOut:14,rightArmOut:14,leftElbowFlex:12,rightElbowFlex:12},poseB:{...v,torsoPitch:-8,leftArmLift:82,rightArmLift:82,leftArmOut:78,rightArmOut:78,leftArmRot:-55,rightArmRot:-55,leftElbowFlex:108,rightElbowFlex:108}}))}if(ne(t,["pallof","lenador","woodchop"])){const v=ne(t,["lenador","woodchop","giro"]);n.push("Core anti-rotación en polea media");const y=Xe("standing");return f(We({title:e,posture:"standing",station:"none",load:"cable_mid",camera:"three_quarter",frameDelayMs:82,isometricPulse:!1,autoGround:!0,poseA:{...y,leftKneeFlex:18,rightKneeFlex:18,leftHipOut:16,rightHipOut:16,torsoTwist:v?-36:0,leftArmLift:68,rightArmLift:68,leftArmRot:35,rightArmRot:35,leftElbowFlex:v?25:105,rightElbowFlex:v?25:105},poseB:{...y,leftKneeFlex:18,rightKneeFlex:18,leftHipOut:16,rightHipOut:16,torsoTwist:v?38:0,leftArmLift:86,rightArmLift:86,leftArmRot:22,rightArmRot:22,leftElbowFlex:10,rightElbowFlex:10}}))}if(ne(t,["dominada","pullup","pull-up","chin-up"])){const v=ne(t,["supin","chin-up","chinup","bicep"]);n.push("Barra de dominadas",v?"Agarre supino (Chin-up)":"Agarre prono");const y=Xe("hanging");return f(We({title:e,posture:"hanging",station:"pullup_bar",load:"none",camera:"front",frameDelayMs:85,isometricPulse:!1,autoGround:!1,poseA:{...y,pelvisOffsetY:-.04,leftArmLift:172,rightArmLift:172,leftArmOut:v?12:24,rightArmOut:v?12:24,leftElbowFlex:10,rightElbowFlex:10,leftWristRot:v?-80:80,rightWristRot:v?-80:80,leftKneeFlex:32,rightKneeFlex:32},poseB:{...y,pelvisOffsetY:.28,torsoPitch:-8,leftArmLift:122,rightArmLift:122,leftArmOut:v?26:56,rightArmOut:v?26:56,leftElbowFlex:122,rightElbowFlex:122,leftWristRot:v?-80:80,rightWristRot:v?-80:80,leftKneeFlex:42,rightKneeFlex:42}}))}if(ne(t,["gemelo","pantorrilla","calf raise","talon"])&&!ne(t,["toque","gluteo","butt kick"])){const v=ne(t,["sentado","seated"])||u;n.push(v?"Sentado en banco":"De pie","Flexión plantar de tobillos (Gemelos)");const y=Xe(v?"seated_bench":"standing");return f(We({title:e,posture:v?"seated_bench":"standing",station:v?"bench":"none",benchConfig:v?{orientation:"transverse",inclineDeg:0,support:"seat"}:void 0,load:l??(v?"barbell":"dumbbells"),loadPlacement:v?"hips":"both_hands",camera:"side",frameDelayMs:80,isometricPulse:!1,autoGround:!v,poseA:{...y,leftAnkleFlex:-8,rightAnkleFlex:s?25:-8,rightKneeFlex:!v&&s?65:y.rightKneeFlex},poseB:{...y,pelvisOffsetY:v?0:.07,leftAnkleFlex:44,rightAnkleFlex:s?25:44,rightKneeFlex:!v&&s?65:y.rightKneeFlex,leftKneeFlex:v?84:4}}),s?"left":"neutral")}if(ne(t,["patada de gluteo","donkey kick","glute kick","hidrante","cuatro apoyos","cuadrupedia"])){if(u){n.push("Antebrazos apoyados sobre banco transversal","Patada de glúteo a 90°");const x=Xe("standing");return f(We({title:e,posture:"standing",station:"bench",benchConfig:{orientation:"transverse",inclineDeg:0,support:"forearms"},load:"none",camera:"side",orbitYaw:-1.18,orbitPitch:.16,frameDelayMs:82,isometricPulse:!1,autoGround:!0,poseA:{...x,torsoPitch:74,headPitch:-20,leftArmLift:80,rightArmLift:80,leftElbowFlex:90,rightElbowFlex:90,leftHipFlex:10,leftKneeFlex:14,rightHipFlex:38,rightKneeFlex:90,rightAnkleFlex:-15},poseB:{...x,torsoPitch:74,headPitch:-20,leftArmLift:80,rightArmLift:80,leftElbowFlex:90,rightElbowFlex:90,leftHipFlex:10,leftKneeFlex:14,rightHipFlex:-46,rightKneeFlex:90,rightAnkleFlex:-20}}),"right")}if(l==="cable_low"||ne(t,["polea","cable"])){n.push("Frente a polea baja","Extensión posterior de cadera");const x=Xe("standing");return f(We({title:e,posture:"standing",station:"none",load:"cable_low",camera:"side",orbitYaw:-1.2,frameDelayMs:82,isometricPulse:!1,autoGround:!0,poseA:{...x,torsoPitch:28,leftArmLift:72,rightArmLift:72,leftElbowFlex:25,rightElbowFlex:25,leftKneeFlex:12,rightHipFlex:18,rightKneeFlex:14},poseB:{...x,torsoPitch:32,leftArmLift:72,rightArmLift:72,leftElbowFlex:25,rightElbowFlex:25,leftKneeFlex:12,rightHipFlex:-42,rightKneeFlex:10,rightAnkleFlex:20}}),"right")}const v=ne(t,["hidrante","lateral","abduccion"]);n.push("Cuatro apoyos en colchoneta",v?"Abducción lateral (Fire Hydrant)":"Patada al techo");const y=Xe("quadruped");return f(We({title:e,posture:"quadruped",station:"mat",load:"none",camera:"low_side",orbitYaw:.28,orbitPitch:.22,frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:y,poseB:{...y,rightHipFlex:v?85:-32,rightHipOut:v?55:0,rightKneeFlex:88,rightAnkleFlex:-18}}),"right")}if(p||ne(t,["step up","step-up","subida al cajon","box jump","salto al cajon","saltos cajon"])){const v=ne(t,["salto","jump"]);n.push("Cajón pliométrico",v?"Salto explosivo al cajón":"Subida unilateral al cajón");const y=Xe("standing");return v?f(We({title:e,posture:"standing",station:"box",benchConfig:{orientation:"transverse",inclineDeg:0,support:"step_top"},load:"none",camera:"side",frameDelayMs:78,isometricPulse:!1,autoGround:!1,poseA:{...y,pelvisOffsetY:-.26,pelvisOffsetZ:-.32,torsoPitch:36,leftHipFlex:78,rightHipFlex:78,leftKneeFlex:88,rightKneeFlex:88,leftArmLift:-32,rightArmLift:-32,leftElbowFlex:25,rightElbowFlex:25},poseB:{...y,pelvisOffsetY:.34,pelvisOffsetZ:.14,torsoPitch:12,leftHipFlex:36,rightHipFlex:36,leftKneeFlex:44,rightKneeFlex:44,leftArmLift:88,rightArmLift:88,leftElbowFlex:65,rightElbowFlex:65}})):f(We({title:e,posture:"standing",station:"box",benchConfig:{orientation:"transverse",inclineDeg:0,support:"step_top"},load:l??"none",camera:"side",orbitYaw:-1.18,frameDelayMs:84,isometricPulse:!1,autoGround:!1,poseA:{...y,pelvisOffsetZ:-.22,torsoPitch:16,rightHipFlex:78,rightKneeFlex:86,leftHipFlex:4,leftKneeFlex:8},poseB:{...y,pelvisOffsetY:.38,pelvisOffsetZ:.12,torsoPitch:4,rightHipFlex:6,rightKneeFlex:8,leftHipFlex:65,leftKneeFlex:82}}),"right")}if(ne(t,["thruster","clean","cargada","sentadilla y press"])){n.push("Ejercicio compuesto de 3 fases (A → M → B)","Sentadilla profunda + Empuje vertical");const v=Xe("standing");return f(We({title:e,posture:"standing",station:"none",load:l??"dumbbells",camera:"three_quarter",frameDelayMs:74,isometricPulse:!1,autoGround:!0,poseA:{...v,pelvisOffsetY:-.34,torsoPitch:18,leftHipFlex:84,rightHipFlex:84,leftHipOut:14,rightHipOut:14,leftKneeFlex:96,rightKneeFlex:96,leftArmLift:52,rightArmLift:52,leftElbowFlex:118,rightElbowFlex:118},poseM:{...v,pelvisOffsetY:-.04,torsoPitch:4,leftHipFlex:12,rightHipFlex:12,leftKneeFlex:14,rightKneeFlex:14,leftArmLift:68,rightArmLift:68,leftElbowFlex:105,rightElbowFlex:105},poseB:{...v,pelvisOffsetY:.02,torsoPitch:-3,leftArmLift:174,rightArmLift:174,leftArmOut:12,rightArmOut:12,leftElbowFlex:8,rightElbowFlex:8,leftWristRot:80,rightWristRot:80}}))}if(ne(t,["arnold"])){const v=ne(t,["sentado","banco"]);n.push("Press Arnold","Rotación de muñecas de supino a prono");const y=Xe(v?"seated_bench":"standing");return f(We({title:e,posture:v?"seated_bench":"standing",station:v?"bench":"none",benchConfig:v?{orientation:"longitudinal",inclineDeg:80,support:"seat"}:void 0,load:"dumbbells",camera:"three_quarter",frameDelayMs:84,isometricPulse:!1,autoGround:!0,poseA:{...y,leftArmLift:68,rightArmLift:68,leftArmOut:12,rightArmOut:12,leftArmRot:32,rightArmRot:32,leftElbowFlex:118,rightElbowFlex:118,leftWristRot:-85,rightWristRot:-85},poseB:{...y,leftArmLift:172,rightArmLift:172,leftArmOut:14,rightArmOut:14,leftArmRot:0,rightArmRot:0,leftElbowFlex:10,rightElbowFlex:10,leftWristRot:85,rightWristRot:85}}))}if(l==="ab_wheel"||ne(t,["rueda abdominal","ab wheel","rollout"])){n.push("De rodillas en colchoneta","Extensión con rueda abdominal");const v=Xe("kneeling");return f(We({title:e,posture:"kneeling",station:"mat",load:"ab_wheel",camera:"low_side",frameDelayMs:88,isometricPulse:!1,autoGround:!0,poseA:{...v,pelvisOffsetZ:-.15,pelvisPitch:25,torsoPitch:32,leftHipFlex:52,rightHipFlex:52,leftKneeFlex:105,rightKneeFlex:105,leftArmLift:65,rightArmLift:65,leftArmRot:18,rightArmRot:18,leftElbowFlex:12,rightElbowFlex:12},poseB:{...v,pelvisOffsetZ:.24,pelvisOffsetY:-.18,pelvisPitch:56,torsoPitch:22,headPitch:-20,leftHipFlex:12,rightHipFlex:12,leftKneeFlex:98,rightKneeFlex:98,leftArmLift:148,rightArmLift:148,leftArmRot:18,rightArmRot:18,leftElbowFlex:8,rightElbowFlex:8}}))}if(ne(t,["bicho muerto","dead bug","deadbug"])){n.push("Boca arriba en colchoneta","Extensión cruzada Dead bug");const v=Xe("supine");return f(We({title:e,posture:"supine",station:"mat",load:"none",camera:"low_side",frameDelayMs:90,isometricPulse:d,autoGround:!0,poseA:{...v,leftArmLift:165,rightArmLift:90,leftHipFlex:90,rightHipFlex:12,leftKneeFlex:90,rightKneeFlex:10},poseB:{...v,leftArmLift:90,rightArmLift:165,leftHipFlex:12,rightHipFlex:90,leftKneeFlex:10,rightKneeFlex:90}}))}if(ne(t,["bird dog","birddog","perro de caza","perro pajaro"])){n.push("Cuatro apoyos","Extensión cruzada brazo y pierna");const v=Xe("quadruped");return f(We({title:e,posture:"quadruped",station:"mat",load:"none",camera:"low_side",frameDelayMs:90,isometricPulse:!1,autoGround:!0,poseA:{...v,leftArmLift:170,rightArmLift:88,leftHipFlex:88,rightHipFlex:-12,leftKneeFlex:90,rightKneeFlex:8},poseB:{...v,leftArmLift:88,rightArmLift:170,leftHipFlex:-12,rightHipFlex:88,leftKneeFlex:8,rightKneeFlex:90}}))}if(ne(t,["escalador","mountain climber","climber"])){n.push(u?"Plancha inclinada sobre banco":"Plancha dinámica","Rodillas alternadas al pecho");const v=Xe("plank");return f(We({title:e,posture:"plank",station:u?"bench":"mat",benchConfig:u?{orientation:"transverse",inclineDeg:0,support:"hands_front"}:void 0,load:"none",camera:"low_side",frameDelayMs:70,isometricPulse:!1,autoGround:!0,poseA:{...v,leftHipFlex:75,leftKneeFlex:95,rightHipFlex:0,rightKneeFlex:5},poseB:{...v,leftHipFlex:0,leftKneeFlex:5,rightHipFlex:75,rightKneeFlex:95}}))}if(ne(t,["burpee"])){n.push("HIIT Completo (3 tiempos)","Plancha → Agrupado → Salto vertical");const v=Xe("standing");return f(We({title:e,posture:"standing",station:"mat",load:"none",camera:"three_quarter",frameDelayMs:72,isometricPulse:!1,autoGround:!1,poseA:{...v,pelvisOffsetY:-.44,torsoPitch:52,leftHipFlex:108,rightHipFlex:108,leftKneeFlex:118,rightKneeFlex:118,leftArmLift:78,rightArmLift:78},poseM:{...v,pelvisOffsetY:-.22,torsoPitch:24,leftHipFlex:68,rightHipFlex:68,leftKneeFlex:75,rightKneeFlex:75,leftArmLift:45,rightArmLift:45},poseB:{...v,pelvisOffsetY:.2,torsoPitch:-5,leftArmLift:172,rightArmLift:172,leftArmOut:18,rightArmOut:18,leftAnkleFlex:35,rightAnkleFlex:35}}))}if(ne(t,["bicicleta","bicycle"])){n.push("Core","Bicicleta abdominal alternada");const v=Xe("supine");return f(We({title:e,posture:"supine",station:"mat",load:"none",camera:"low_side",frameDelayMs:75,isometricPulse:!1,autoGround:!0,poseA:{...v,torsoPitch:28,torsoTwist:-28,headPitch:20,leftArmLift:85,rightArmLift:85,leftElbowFlex:115,rightElbowFlex:115,leftHipFlex:88,leftKneeFlex:95,rightHipFlex:20,rightKneeFlex:10},poseB:{...v,torsoPitch:28,torsoTwist:28,headPitch:20,leftArmLift:85,rightArmLift:85,leftElbowFlex:115,rightElbowFlex:115,leftHipFlex:20,leftKneeFlex:10,rightHipFlex:88,rightKneeFlex:95}}))}if(ne(t,["patadas tijera","flutter kick","elev. piernas","elevacion de piernas","leg raise"])){if(ne(t,["colgado","barra","hanging"])){n.push("Colgado en barra","Elevación de piernas");const x=Xe("hanging");return f(We({title:e,posture:"hanging",station:"pullup_bar",load:"none",camera:"three_quarter",frameDelayMs:82,isometricPulse:!1,autoGround:!1,poseA:x,poseB:{...x,pelvisPitch:-15,leftHipFlex:92,rightHipFlex:92,leftKneeFlex:12,rightKneeFlex:12}}))}const v=ne(t,["tijera","flutter","altern"]);n.push(u?"Tumbado en banco":"Core inferior en colchoneta",v?"Patadas tijera alternadas":"Elevación de piernas");const y=Xe("supine");return f(We({title:e,posture:"supine",station:u?"bench":"mat",benchConfig:u?{orientation:"longitudinal",inclineDeg:0,support:"full_back"}:void 0,load:"none",camera:"low_side",frameDelayMs:v?70:85,isometricPulse:!1,autoGround:!u,poseA:{...y,pelvisOffsetY:u?.28:0,leftHipFlex:v?55:12,rightHipFlex:12,leftKneeFlex:6,rightKneeFlex:6},poseB:{...y,pelvisOffsetY:u?.28:0,leftHipFlex:v?12:84,rightHipFlex:v?55:84,leftKneeFlex:6,rightKneeFlex:6}}))}if(ne(t,["giro ruso","russian twist"])){const v=l??"plate";n.push("Sentado en V",`Rotación oblicua con ${v==="plate"?"disco":"pesa"}`);const y=Xe("seated_row");return f(We({title:e,posture:"seated_row",station:"mat",load:v,loadPlacement:"goblet",camera:"three_quarter",frameDelayMs:78,isometricPulse:!1,autoGround:!0,poseA:{...y,torsoPitch:-24,torsoTwist:-44,leftHipFlex:105,rightHipFlex:105,leftKneeFlex:68,rightKneeFlex:68,leftArmLift:58,rightArmLift:58,leftArmRot:32,rightArmRot:32,leftElbowFlex:75,rightElbowFlex:75},poseB:{...y,torsoPitch:-24,torsoTwist:44,leftHipFlex:105,rightHipFlex:105,leftKneeFlex:68,rightKneeFlex:68,leftArmLift:58,rightArmLift:58,leftArmRot:32,rightArmRot:32,leftElbowFlex:75,rightElbowFlex:75}}))}if(ne(t,["swing","balanceo"])){n.push("Potencia de cadera","Kettlebell Swing");const v=Xe("standing");return f(We({title:e,posture:"standing",station:"none",load:l??"kettlebell",camera:"side",frameDelayMs:75,isometricPulse:!1,autoGround:!0,poseA:{...v,pelvisOffsetY:-.18,torsoPitch:48,leftHipFlex:65,rightHipFlex:65,leftKneeFlex:38,rightKneeFlex:38,leftArmLift:20,rightArmLift:20,leftHipOut:16,rightHipOut:16},poseB:{...v,pelvisOffsetY:0,torsoPitch:-4,leftArmLift:92,rightArmLift:92,leftHipOut:16,rightHipOut:16}}))}if(ne(t,["gato","vaca","cat cow","cat-cow"])){n.push("Movilidad espinal en cuatro apoyos");const v=Xe("quadruped");return f(We({title:e,posture:"quadruped",station:"mat",load:"none",camera:"low_side",frameDelayMs:90,isometricPulse:!1,autoGround:!0,poseA:{...v,torsoPitch:18,headPitch:25,pelvisOffsetY:.04},poseB:{...v,torsoPitch:-16,headPitch:-28,pelvisOffsetY:-.04}}))}if(ne(t,["superman","espinal"])&&!ne(t,["plancha","plank"])){n.push("Boca abajo","Extensión lumbar Superman");const v=Xe("prone");return f(We({title:e,posture:"prone",station:"mat",load:"none",camera:"low_side",frameDelayMs:85,isometricPulse:!1,autoGround:!1,poseA:v,poseB:{...v,torsoPitch:-24,headPitch:-32,leftArmLift:178,rightArmLift:178,leftHipFlex:-24,rightHipFlex:-24}}))}if(ne(t,["plancha","plank"])){if(ne(t,["toque de hombro","shoulder tap","hombros"])){n.push("Plancha","Toques de hombro alternados");const y=Xe("plank");return f(We({title:e,posture:"plank",station:"mat",load:"none",camera:"three_quarter",frameDelayMs:75,isometricPulse:!1,autoGround:!0,poseA:{...y,leftArmLift:105,leftArmOut:-20,leftArmRot:35,leftElbowFlex:120},poseB:{...y,rightArmLift:105,rightArmOut:-20,rightArmRot:35,rightElbowFlex:120}}))}n.push(u?"Plancha con antebrazos en banco":"Plancha abdominal en antebrazos");const v=Xe("plank");return f(We({title:e,posture:"plank",station:u?"bench":"mat",benchConfig:u?{orientation:"transverse",inclineDeg:0,support:"forearms"}:void 0,load:"none",camera:"low_side",frameDelayMs:95,isometricPulse:!0,autoGround:!0,poseA:{...v,leftArmLift:90,rightArmLift:90,leftArmRot:20,rightArmRot:20,leftElbowFlex:88,rightElbowFlex:88,pelvisOffsetY:u?.08:-.18},poseB:{...v,leftArmLift:90,rightArmLift:90,leftArmRot:20,rightArmRot:20,leftElbowFlex:88,rightElbowFlex:88,pelvisOffsetY:u?.1:-.15,torsoPitch:3}}))}if(ne(t,["sombra boxeo","saco boxeo","shadow boxing","heavy bag","uppercut","gancho","jab","boxeo"])){n.push("Combate / Boxeo","Guardia y golpeo alternado");const v=Xe("standing");return f(We({title:e,posture:"standing",station:"none",load:"gloves",camera:"three_quarter",frameDelayMs:70,isometricPulse:!1,autoGround:!0,poseA:{...v,torsoPitch:8,torsoTwist:-22,leftArmLift:92,leftElbowFlex:12,rightArmLift:65,rightElbowFlex:112,leftHipFlex:18,rightHipFlex:-12,leftKneeFlex:18,rightKneeFlex:18},poseB:{...v,torsoPitch:10,torsoTwist:26,leftArmLift:65,leftElbowFlex:112,rightArmLift:95,rightElbowFlex:14,leftHipFlex:-12,rightHipFlex:18,leftKneeFlex:18,rightKneeFlex:18}}))}if(ne(t,["sentadilla","squat","silla"])){if(ne(t,["bulgara","bulgarian"])){n.push("Banco transversal trasero (Sentadilla búlgara)");const L=Xe("standing"),D=l??"none";return f(We({title:e,posture:"standing",station:"bench",benchConfig:{orientation:"transverse",inclineDeg:0,support:"rear_foot"},load:D,loadPlacement:D==="kettlebell"?"goblet":"both_hands",camera:"side",orbitYaw:1.25,frameDelayMs:82,isometricPulse:d,autoGround:!0,poseA:{...L,leftHipFlex:12,rightHipFlex:-28,rightKneeFlex:64,leftArmLift:D==="none"?25:10,rightArmLift:D==="none"?25:10,leftElbowFlex:D==="kettlebell"?110:14,rightElbowFlex:D==="kettlebell"?110:14},poseB:{...L,pelvisOffsetY:-.28,torsoPitch:14,leftHipFlex:84,leftKneeFlex:92,rightHipFlex:-22,rightKneeFlex:98,leftArmLift:D==="none"?62:D==="kettlebell"?45:12,rightArmLift:D==="none"?62:D==="kettlebell"?45:12,leftElbowFlex:D==="kettlebell"?115:16,rightElbowFlex:D==="kettlebell"?115:16}}),"left")}const v=ne(t,["goblet","copa"])||l==="kettlebell"||l==="plate",y=l==="barbell"||ne(t,["trasera","back squat","olimpic"]),x=ne(t,["sumo","abierta"]),w=y?"barbell":v?l??"kettlebell":l??"none",F=y?"back_rack":v?"goblet":"both_hands";n.push(y?"Sentadilla con barra trasnuca":v?"Sentadilla Goblet al pecho":x?"Sentadilla Sumo amplia":"Sentadilla profunda");const I={...Xe("standing"),...y?{leftArmLift:18,rightArmLift:18,leftArmOut:58,rightArmOut:58,leftArmRot:-45,rightArmRot:-45,leftElbowFlex:122,rightElbowFlex:122,leftWristRot:80,rightWristRot:80}:v?{leftArmLift:52,rightArmLift:52,leftArmRot:28,rightArmRot:28,leftElbowFlex:112,rightElbowFlex:112}:{},leftHipOut:x?30:8,rightHipOut:x?30:8,leftHipRot:x?28:6,rightHipRot:x?28:6},V={...I,pelvisOffsetY:-.34,torsoPitch:18,leftHipFlex:84,rightHipFlex:84,leftHipOut:x?36:12,rightHipOut:x?36:12,leftKneeFlex:96,rightKneeFlex:96,leftAnkleFlex:-12,rightAnkleFlex:-12,...w==="none"?{leftArmLift:68,rightArmLift:68}:{}};return f(We(d?{title:e,posture:"standing",station:"none",load:w,loadPlacement:F,camera:"three_quarter",frameDelayMs:95,isometricPulse:!0,autoGround:!0,poseA:V,poseB:{...V,pelvisOffsetY:-.32}}:{title:e,posture:"standing",station:"none",load:w,loadPlacement:F,camera:x?"front":"three_quarter",frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:I,poseB:V}))}if(ne(t,["zancada","estocada","lunge","cossack","patinador","skater"])){const v=ne(t,["lateral","side","cossack","patinador","skater"]),y=Xe("standing");if(v)return n.push("Desplazamiento lateral de cadera (Side lunge)"),f(We({title:e,posture:"standing",station:"none",load:l??"none",loadPlacement:l==="kettlebell"?"goblet":"both_hands",camera:"front",frameDelayMs:82,isometricPulse:!1,autoGround:!0,poseA:{...y,leftHipOut:18,rightHipOut:18},poseB:{...y,pelvisOffsetX:-.26,pelvisOffsetY:-.24,torsoPitch:20,rightHipFlex:78,rightHipOut:22,rightKneeFlex:92,leftHipOut:38,leftKneeFlex:6,leftArmLift:l?35:68,rightArmLift:l?35:68}}),"right");n.push("Zancada unilateral");const x=l??"none";return f(We({title:e,posture:"standing",station:"none",load:x,loadPlacement:x==="barbell"?"back_rack":"both_hands",camera:"side",orbitYaw:-1.25,frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:y,poseB:{...y,pelvisOffsetY:-.26,torsoPitch:10,rightHipFlex:80,rightKneeFlex:88,leftHipFlex:-24,leftKneeFlex:88,leftAnkleFlex:-20,leftArmLift:x==="none"?52:12,rightArmLift:x==="none"?52:12}}),"right")}if(ne(t,["flexion","pushup","push-up","lagartija"])){const v=ne(t,["declinad","pies en banco","pies elevados"]),y=!v&&(u||p||ne(t,["inclinad"]));n.push(v?"Flexiones declinadas (pies sobre banco)":y?"Flexiones inclinadas (manos sobre banco)":"Flexiones en colchoneta");const x=Xe("plank");return f(We({title:e,posture:"plank",station:v||y?p?"box":"bench":"mat",benchConfig:v?{orientation:"transverse",inclineDeg:0,support:"both_feet"}:y?{orientation:"transverse",inclineDeg:0,support:"hands_front"}:void 0,load:"none",camera:"low_side",frameDelayMs:80,isometricPulse:!1,autoGround:!v,poseA:{...x,pelvisOffsetY:v?.14:y?.12:0},poseB:{...x,pelvisOffsetY:v||y?-.06:-.2,leftArmLift:58,rightArmLift:58,leftArmOut:28,rightArmOut:28,leftElbowFlex:105,rightElbowFlex:105}}))}if(ne(t,["peso muerto","deadlift","buenos dias","good morning","bisagra","rumano"])){const v=l??(ne(t,["rumano"])?"dumbbells":"barbell"),y=s;n.push(y?"Peso muerto rumano a 1 pierna":"Bisagra de cadera (Peso muerto)");const x=Xe("standing");return y?f(We({title:e,posture:"standing",station:"none",load:l??"kettlebell",loadPlacement:"right_hand",camera:"side",orbitYaw:-1.25,frameDelayMs:86,isometricPulse:!1,autoGround:!0,poseA:x,poseB:{...x,torsoPitch:72,headPitch:-24,leftHipFlex:14,leftKneeFlex:16,rightHipFlex:-54,rightKneeFlex:10,rightAnkleFlex:18,rightArmLift:78,leftArmLift:25}}),"right"):f(We({title:e,posture:"standing",station:"none",load:v,weightSize:v==="barbell"&&c==="medium"?"heavy":c,camera:"side",frameDelayMs:84,isometricPulse:!1,autoGround:!0,poseA:{...x,leftWristRot:80,rightWristRot:80},poseB:{...x,pelvisOffsetY:ne(t,["rumano"])?-.05:-.16,torsoPitch:62,headPitch:-28,leftHipFlex:64,rightHipFlex:64,leftKneeFlex:ne(t,["rumano"])?20:48,rightKneeFlex:ne(t,["rumano"])?20:48,leftArmLift:62,rightArmLift:62,leftWristRot:80,rightWristRot:80}}))}if(ne(t,["press","hombro","militar","empuje arriba"])){const v=ne(t,["sentado","seated"])||u,y=l??"dumbbells";n.push(v?"Sentado en banco con respaldo 80°":"De pie","Empuje vertical de hombros");const x=Xe(v?"seated_bench":"standing");return f(We({title:e,posture:v?"seated_bench":"standing",station:v?"bench":"none",benchConfig:v?{orientation:"longitudinal",inclineDeg:80,support:"seat"}:void 0,load:y,loadPlacement:s?"right_hand":"both_hands",camera:"three_quarter",frameDelayMs:82,isometricPulse:!1,autoGround:!0,poseA:{...x,leftArmLift:s?10:42,rightArmLift:42,leftArmOut:s?12:34,rightArmOut:34,leftElbowFlex:s?15:108,rightElbowFlex:108,leftWristRot:80,rightWristRot:80},poseB:{...x,leftArmLift:s?10:172,rightArmLift:172,leftArmOut:12,rightArmOut:12,leftElbowFlex:s?15:8,rightElbowFlex:8,leftWristRot:80,rightWristRot:80}}),s?"right":"neutral")}if(ne(t,["lateral","frontal","vuelo","pajaro","abduccion brazo"])){const v=ne(t,["frontal"]),y=ne(t,["pajaro","posterior"]);n.push(y?"Pájaros inclinados":v?"Elevaciones frontales":"Elevaciones laterales");const x=Xe("standing");return f(We({title:e,posture:"standing",station:"none",load:l??"dumbbells",camera:v||y?"three_quarter":"front",frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:{...x,torsoPitch:y?55:0,leftHipFlex:y?45:0,rightHipFlex:y?45:0,leftKneeFlex:y?24:4,rightKneeFlex:y?24:4,leftArmLift:y?65:8,rightArmLift:y?65:8,leftWristRot:v?80:0,rightWristRot:v?80:0},poseB:{...x,torsoPitch:y?55:0,leftHipFlex:y?45:0,rightHipFlex:y?45:0,leftKneeFlex:y?24:4,rightKneeFlex:y?24:4,leftArmLift:v?92:y?58:10,rightArmLift:v?92:y?58:10,leftArmOut:v?10:88,rightArmOut:v?10:88,leftElbowFlex:16,rightElbowFlex:16,leftWristRot:v?80:0,rightWristRot:v?80:0}}))}if(ne(t,["remo","row"])){const v=l??"barbell";n.push("Remo inclinado a 45°");const y=Xe("standing");return f(We({title:e,posture:"standing",station:"none",load:v,loadPlacement:s?"right_hand":"both_hands",camera:"three_quarter",frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:{...y,pelvisOffsetY:-.06,torsoPitch:44,headPitch:-24,leftHipFlex:44,rightHipFlex:44,leftKneeFlex:24,rightKneeFlex:24,leftArmLift:52,rightArmLift:52,leftWristRot:v==="barbell"?80:0,rightWristRot:v==="barbell"?80:0},poseB:{...y,pelvisOffsetY:-.06,torsoPitch:44,headPitch:-24,leftHipFlex:44,rightHipFlex:44,leftKneeFlex:24,rightKneeFlex:24,leftArmLift:s?52:-14,rightArmLift:-14,leftElbowFlex:s?12:98,rightElbowFlex:98,leftWristRot:v==="barbell"?80:0,rightWristRot:v==="barbell"?80:0}}),s?"right":"neutral")}if(ne(t,["tricep","kickback","trasnuca"])){const v=ne(t,["trasnuca","overhead","copa"]),y=Xe("standing");return v?(n.push("Extensión de tríceps sobre cabeza"),f(We({title:e,posture:"standing",station:"none",load:l??"dumbbells",loadPlacement:"goblet",camera:"three_quarter",frameDelayMs:82,isometricPulse:!1,autoGround:!0,poseA:{...y,leftArmLift:172,rightArmLift:172,leftElbowFlex:128,rightElbowFlex:128},poseB:{...y,leftArmLift:174,rightArmLift:174,leftElbowFlex:10,rightElbowFlex:10}}))):(n.push("Patada de tríceps inclinada"),f(We({title:e,posture:"standing",station:"none",load:l??"dumbbells",camera:"side",frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:{...y,torsoPitch:48,leftHipFlex:46,rightHipFlex:46,leftKneeFlex:24,rightKneeFlex:24,leftArmLift:-22,rightArmLift:-22,leftElbowFlex:112,rightElbowFlex:112},poseB:{...y,torsoPitch:48,leftHipFlex:46,rightHipFlex:46,leftKneeFlex:24,rightKneeFlex:24,leftArmLift:-38,rightArmLift:-38,leftElbowFlex:6,rightElbowFlex:6}})))}if(ne(t,["abdominal","crunch","encogimiento","sit up","v-up"])){const v=ne(t,["v-up","navaja"]);n.push(u?"Crunch sobre banco":"Flexión abdominal en colchoneta");const y=Xe("supine");return f(We({title:e,posture:"supine",station:u?"bench":"mat",benchConfig:u?{orientation:"longitudinal",inclineDeg:0,support:"full_back"}:void 0,load:l??"none",loadPlacement:"goblet",camera:"low_side",frameDelayMs:80,isometricPulse:!1,autoGround:!u,poseA:{...y,pelvisOffsetY:u?.28:0,leftHipFlex:v?12:58,rightHipFlex:v?12:58,leftKneeFlex:v?8:112,rightKneeFlex:v?8:112,leftArmLift:v?168:90,rightArmLift:v?168:90,leftElbowFlex:v?12:110,rightElbowFlex:v?12:110},poseB:{...y,pelvisOffsetY:u?.28:0,torsoPitch:v?48:36,headPitch:25,leftHipFlex:v?78:58,rightHipFlex:v?78:58,leftKneeFlex:v?10:112,rightKneeFlex:v?10:112,leftArmLift:88,rightArmLift:88,leftElbowFlex:v?12:110,rightElbowFlex:v?12:110}}))}if(ne(t,["jumping jack","tijera","salto","skipping","rodillas arriba","high knee","butt kick","talones al gluteo"])){const v=ne(t,["skipping","rodillas arriba","high knee"]),y=ne(t,["butt kick","talones al gluteo"]),x=Xe("standing");return v||y?(n.push(y?"Talones al glúteo":"Skipping rodillas arriba"),f(We({title:e,posture:"standing",station:"none",load:"none",camera:"side",frameDelayMs:68,isometricPulse:!1,autoGround:!1,poseA:{...x,pelvisOffsetY:.05,leftHipFlex:y?8:92,leftKneeFlex:y?132:98,rightHipFlex:-12,rightKneeFlex:14,leftArmLift:-24,rightArmLift:68,leftElbowFlex:92,rightElbowFlex:92},poseB:{...x,pelvisOffsetY:.05,leftHipFlex:-12,leftKneeFlex:14,rightHipFlex:y?8:92,rightKneeFlex:y?132:98,leftArmLift:68,rightArmLift:-24,leftElbowFlex:92,rightElbowFlex:92}}))):(n.push("Jumping Jacks"),f(We({title:e,posture:"standing",station:"none",load:"none",camera:"front",frameDelayMs:72,isometricPulse:!1,autoGround:!1,poseA:x,poseB:{...x,pelvisOffsetY:.14,leftArmOut:152,rightArmOut:152,leftHipOut:28,rightHipOut:28,leftAnkleFlex:28,rightAnkleFlex:28}})))}let S="standing";ne(t,["boca arriba","tumbado","acostado"])?S="supine":ne(t,["boca abajo"])?S="prone":ne(t,["rodillas","arrodillado"])?S="kneeling":ne(t,["sentado","seated"])&&(S="seated_bench");const R=yc(S,e);return R.poseB={...R.poseA,rightArmLift:95,leftArmLift:s?R.poseA.leftArmLift:95},{spec:f(R,s?"right":"neutral").spec,matchedNotes:n.length>0?n:["Postura base sugerida (ajusta equipo, banco o articulaciones)"],confidence:n.length>0?"medium":"low"}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const So="187",hu=0,Qo=1,fu=2,sa=1,Sc=2,hr=3,Pi=0,cn=1,En=2,Ji=0,pr=1,el=2,tl=3,nl=4,pu=5,Ki=100,mu=101,gu=102,xu=103,bu=104,vu=200,_u=201,yu=202,Su=203,Mc=204,Ac=205,Mu=206,Au=207,wu=208,Eu=209,Tu=210,Ru=211,Cu=212,Pu=213,Fu=214,Es=0,Ts=1,Rs=2,vr=3,Cs=4,Ps=5,Fs=6,Ds=7,wc=0,Du=1,Lu=2,Qn=0,Ec=1,Tc=2,Rc=3,Mo=4,Cc=5,Pc=6,Fc=7,Dc=300,tr=301,_r=302,Ga=303,Ha=304,Ls=1e3,Jn=1001,Ns=1002,Zt=1003,Nu=1004,Lr=1005,ln=1006,Wa=1007,hi=1008,fn=1009,Lc=1010,Nc=1011,yr=1012,Ao=1013,Gn=1014,Bn=1015,Hn=1016,wo=1017,Eo=1018,nr=1020,Ic=35902,Oc=35899,Uc=1021,Bc=1022,kn=1023,gi=1026,fi=1027,kc=1028,To=1029,Fi=1030,Ro=1031,Co=1033,oa=33776,la=33777,ca=33778,da=33779,Is=35840,Os=35841,Us=35842,Bs=35843,ks=36196,zs=37492,Gs=37496,Hs=37488,Ws=37489,Sa=37490,Vs=37491,js=37808,qs=37809,Xs=37810,Ks=37811,Ys=37812,$s=37813,Zs=37814,Js=37815,Qs=37816,eo=37817,to=37818,no=37819,io=37820,ro=37821,ao=36492,so=36494,oo=36495,lo=36283,co=36284,Ma=36285,uo=36286,Iu=3200,ho=0,Ou=1,ui="",xn="srgb",Aa="srgb-linear",wa="linear",Tt="srgb",Va=7680,Uu=519,Bu=512,ku=513,zu=514,zc=515,Gu=516,Hu=517,Gc=518,Hc=519,Wu=35044,il="300 es",Cn=2e3,Sr=2001;function Vu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ju(){const i=Ea("canvas");return i.style.display="block",i}const rl={};function al(...i){const e="THREE."+i.shift();console.log(e,...i)}function Wc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qe(...i){i=Wc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Mt(...i){i=Wc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ua(...i){const e=i.join(" ");e in rl||(rl[e]=!0,Qe(...i))}function qu(i,e,t){return new Promise(function(n,r){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const Xu={[Es]:Es,[Rs]:Fs,[Cs]:Cs,[vr]:Ps,[Ts]:Ts,[Fs]:Rs,[Ds]:Ds,[Ps]:vr};class Li{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ja=Math.PI/180,fo=180/Math.PI;function wr(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function Ku(i,e){return(i%e+e)%e}function qa(i,e,t){return(1-t)*i+t*e}function Yu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Po(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $u(i,e){if(e.constructor===Float32Array)return i;const t=Po(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Zu(i,e){if(e.constructor===Float32Array)return i;const t=Po(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Ho=class Ho{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ho.prototype.isVector2=!0;let Ye=Ho;class Ni{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,o){let d=n[r+0],c=n[r+1],h=n[r+2],l=n[r+3],u=a[s+0],p=a[s+1],b=a[s+2],_=a[s+3];if(l!==_||d!==u||c!==p||h!==b){let m=d*u+c*p+h*b+l*_;m<0&&(u=-u,p=-p,b=-b,_=-_,m=-m);let f=1-o;if(m<.9995){const S=Math.acos(m),R=Math.sin(S);f=Math.sin(f*S)/R,o=Math.sin(o*S)/R,d=d*f+u*o,c=c*f+p*o,h=h*f+b*o,l=l*f+_*o}else{d=d*f+u*o,c=c*f+p*o,h=h*f+b*o,l=l*f+_*o;const S=1/Math.sqrt(d*d+c*c+h*h+l*l);d*=S,c*=S,h*=S,l*=S}}e[t]=d,e[t+1]=c,e[t+2]=h,e[t+3]=l}static multiplyQuaternionsFlat(e,t,n,r,a,s){const o=n[r],d=n[r+1],c=n[r+2],h=n[r+3],l=a[s],u=a[s+1],p=a[s+2],b=a[s+3];return e[t]=o*b+h*l+d*p-c*u,e[t+1]=d*b+h*u+c*l-o*p,e[t+2]=c*b+h*p+o*u-d*l,e[t+3]=h*b-o*l-d*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,d=Math.sin,c=o(n/2),h=o(r/2),l=o(a/2),u=d(n/2),p=d(r/2),b=d(a/2);switch(s){case"XYZ":this._x=u*h*l+c*p*b,this._y=c*p*l-u*h*b,this._z=c*h*b+u*p*l,this._w=c*h*l-u*p*b;break;case"YXZ":this._x=u*h*l+c*p*b,this._y=c*p*l-u*h*b,this._z=c*h*b-u*p*l,this._w=c*h*l+u*p*b;break;case"ZXY":this._x=u*h*l-c*p*b,this._y=c*p*l+u*h*b,this._z=c*h*b+u*p*l,this._w=c*h*l-u*p*b;break;case"ZYX":this._x=u*h*l-c*p*b,this._y=c*p*l+u*h*b,this._z=c*h*b-u*p*l,this._w=c*h*l+u*p*b;break;case"YZX":this._x=u*h*l+c*p*b,this._y=c*p*l+u*h*b,this._z=c*h*b-u*p*l,this._w=c*h*l-u*p*b;break;case"XZY":this._x=u*h*l-c*p*b,this._y=c*p*l-u*h*b,this._z=c*h*b+u*p*l,this._w=c*h*l+u*p*b;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],o=t[5],d=t[9],c=t[2],h=t[6],l=t[10],u=n+o+l;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-d)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(n>o&&n>l){const p=2*Math.sqrt(1+n-o-l);this._w=(h-d)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(o>l){const p=2*Math.sqrt(1+o-n-l);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(d+h)/p}else{const p=2*Math.sqrt(1+l-n-o);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(d+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,a=e._z,s=e._w,o=t._x,d=t._y,c=t._z,h=t._w;return this._x=n*h+s*o+r*c-a*d,this._y=r*h+s*d+a*o-n*c,this._z=a*h+s*c+n*d-r*o,this._w=s*h-n*o-r*d-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,a=-a,s=-s,o=-o);let d=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);d=Math.sin(d*c)/h,t=Math.sin(t*c)/h,this._x=this._x*d+n*t,this._y=this._y*d+r*t,this._z=this._z*d+a*t,this._w=this._w*d+s*t,this._onChangeCallback()}else this._x=this._x*d+n*t,this._y=this._y*d+r*t,this._z=this._z*d+a*t,this._w=this._w*d+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Wo=class Wo{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,o=e.z,d=e.w,c=2*(s*r-o*n),h=2*(o*t-a*r),l=2*(a*n-s*t);return this.x=t+d*c+s*l-o*h,this.y=n+d*h+o*c-a*l,this.z=r+d*l+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,a=e.z,s=t.x,o=t.y,d=t.z;return this.x=r*d-a*o,this.y=a*s-n*d,this.z=n*o-r*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xa.copy(this).projectOnVector(e),this.sub(Xa)}reflect(e){return this.sub(Xa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wo.prototype.isVector3=!0;let q=Wo;const Xa=new q,sl=new Ni,Vo=class Vo{constructor(e,t,n,r,a,s,o,d,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,d,c)}set(e,t,n,r,a,s,o,d,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=d,h[6]=n,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[3],d=n[6],c=n[1],h=n[4],l=n[7],u=n[2],p=n[5],b=n[8],_=r[0],m=r[3],f=r[6],S=r[1],R=r[4],M=r[7],v=r[2],y=r[5],x=r[8];return a[0]=s*_+o*S+d*v,a[3]=s*m+o*R+d*y,a[6]=s*f+o*M+d*x,a[1]=c*_+h*S+l*v,a[4]=c*m+h*R+l*y,a[7]=c*f+h*M+l*x,a[2]=u*_+p*S+b*v,a[5]=u*m+p*R+b*y,a[8]=u*f+p*M+b*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],d=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-n*a*h+n*o*d+r*a*c-r*s*d}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],d=e[6],c=e[7],h=e[8],l=h*s-o*c,u=o*d-h*a,p=c*a-s*d,b=t*l+n*u+r*p;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/b;return e[0]=l*_,e[1]=(r*c-h*n)*_,e[2]=(o*n-r*s)*_,e[3]=u*_,e[4]=(h*t-r*d)*_,e[5]=(r*a-o*t)*_,e[6]=p*_,e[7]=(n*d-c*t)*_,e[8]=(s*t-n*a)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,o){const d=Math.cos(a),c=Math.sin(a);return this.set(n*d,n*c,-n*(d*s+c*o)+s+e,-r*c,r*d,-r*(-c*s+d*o)+o+t,0,0,1),this}scale(e,t){return ua("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ka.makeScale(e,t)),this}rotate(e){return ua("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ka.makeRotation(-e)),this}translate(e,t){return ua("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ka.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Vo.prototype.isMatrix3=!0;let et=Vo;const Ka=new et,ol=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ll=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ju(){const i={enabled:!0,workingColorSpace:Aa,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===Tt&&(r.r=ei(r.r),r.g=ei(r.g),r.b=ei(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Tt&&(r.r=Qi(r.r),r.g=Qi(r.g),r.b=Qi(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ui?wa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Aa]:{primaries:e,whitePoint:n,transfer:wa,toXYZ:ol,fromXYZ:ll,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:ol,fromXYZ:ll,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}const ft=Ju();function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Oi;class Qu{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Oi===void 0&&(Oi=Ea("canvas")),Oi.width=e.width,Oi.height=e.height;const r=Oi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Oi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ea("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=ei(a[s]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let eh=0;class Fo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eh++}),this.uuid=wr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Ya(r[s].image)):a.push(Ya(r[s]))}else a=Ya(r);n.url=a}return t||(e.images[this.uuid]=n),n}}function Ya(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}let th=0;const $a=new q;class sn extends Li{constructor(e=sn.DEFAULT_IMAGE,t=sn.DEFAULT_MAPPING,n=Jn,r=Jn,a=ln,s=hi,o=kn,d=fn,c=sn.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:th++}),this.uuid=wr(),this.name="",this.source=new Fo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=d,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($a).x}get height(){return this.source.getSize($a).y}get depth(){return this.source.getSize($a).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ls:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case Ns:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ls:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case Ns:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Dc;sn.DEFAULT_ANISOTROPY=1;const jo=class jo{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a;const d=e.elements,c=d[0],h=d[4],l=d[8],u=d[1],p=d[5],b=d[9],_=d[2],m=d[6],f=d[10];if(Math.abs(h-u)<.01&&Math.abs(l-_)<.01&&Math.abs(b-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(l+_)<.1&&Math.abs(b+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(c+1)/2,M=(p+1)/2,v=(f+1)/2,y=(h+u)/4,x=(l+_)/4,w=(b+m)/4;return R>M&&R>v?R<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(R),r=y/n,a=x/n):M>v?M<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(M),n=y/r,a=w/r):v<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(v),n=x/a,r=w/a),this.set(n,r,a,t),this}let S=Math.sqrt((m-b)*(m-b)+(l-_)*(l-_)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-b)/S,this.y=(l-_)/S,this.z=(u-h)/S,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jo.prototype.isVector4=!0;let Ot=jo;class nh extends Li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=new sn({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Fo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends nh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Vc extends sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ih extends sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Pa=class Pa{constructor(e,t,n,r,a,s,o,d,c,h,l,u,p,b,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,d,c,h,l,u,p,b,_,m)}set(e,t,n,r,a,s,o,d,c,h,l,u,p,b,_,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=a,f[5]=s,f[9]=o,f[13]=d,f[2]=c,f[6]=h,f[10]=l,f[14]=u,f[3]=p,f[7]=b,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pa().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/Ui.setFromMatrixColumn(e,0).length(),a=1/Ui.setFromMatrixColumn(e,1).length(),s=1/Ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),d=Math.cos(r),c=Math.sin(r),h=Math.cos(a),l=Math.sin(a);if(e.order==="XYZ"){const u=s*h,p=s*l,b=o*h,_=o*l;t[0]=d*h,t[4]=-d*l,t[8]=c,t[1]=p+b*c,t[5]=u-_*c,t[9]=-o*d,t[2]=_-u*c,t[6]=b+p*c,t[10]=s*d}else if(e.order==="YXZ"){const u=d*h,p=d*l,b=c*h,_=c*l;t[0]=u+_*o,t[4]=b*o-p,t[8]=s*c,t[1]=s*l,t[5]=s*h,t[9]=-o,t[2]=p*o-b,t[6]=_+u*o,t[10]=s*d}else if(e.order==="ZXY"){const u=d*h,p=d*l,b=c*h,_=c*l;t[0]=u-_*o,t[4]=-s*l,t[8]=b+p*o,t[1]=p+b*o,t[5]=s*h,t[9]=_-u*o,t[2]=-s*c,t[6]=o,t[10]=s*d}else if(e.order==="ZYX"){const u=s*h,p=s*l,b=o*h,_=o*l;t[0]=d*h,t[4]=b*c-p,t[8]=u*c+_,t[1]=d*l,t[5]=_*c+u,t[9]=p*c-b,t[2]=-c,t[6]=o*d,t[10]=s*d}else if(e.order==="YZX"){const u=s*d,p=s*c,b=o*d,_=o*c;t[0]=d*h,t[4]=_-u*l,t[8]=b*l+p,t[1]=l,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*l+b,t[10]=u-_*l}else if(e.order==="XZY"){const u=s*d,p=s*c,b=o*d,_=o*c;t[0]=d*h,t[4]=-l,t[8]=c*h,t[1]=u*l+_,t[5]=s*h,t[9]=p*l-b,t[2]=b*l-p,t[6]=o*h,t[10]=_*l+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rh,e,ah)}lookAt(e,t,n){const r=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),ri.crossVectors(n,un),ri.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),ri.crossVectors(n,un)),ri.normalize(),Nr.crossVectors(un,ri),r[0]=ri.x,r[4]=Nr.x,r[8]=un.x,r[1]=ri.y,r[5]=Nr.y,r[9]=un.y,r[2]=ri.z,r[6]=Nr.z,r[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[4],d=n[8],c=n[12],h=n[1],l=n[5],u=n[9],p=n[13],b=n[2],_=n[6],m=n[10],f=n[14],S=n[3],R=n[7],M=n[11],v=n[15],y=r[0],x=r[4],w=r[8],F=r[12],P=r[1],O=r[5],I=r[9],V=r[13],L=r[2],D=r[6],W=r[10],k=r[14],j=r[3],N=r[7],z=r[11],X=r[15];return a[0]=s*y+o*P+d*L+c*j,a[4]=s*x+o*O+d*D+c*N,a[8]=s*w+o*I+d*W+c*z,a[12]=s*F+o*V+d*k+c*X,a[1]=h*y+l*P+u*L+p*j,a[5]=h*x+l*O+u*D+p*N,a[9]=h*w+l*I+u*W+p*z,a[13]=h*F+l*V+u*k+p*X,a[2]=b*y+_*P+m*L+f*j,a[6]=b*x+_*O+m*D+f*N,a[10]=b*w+_*I+m*W+f*z,a[14]=b*F+_*V+m*k+f*X,a[3]=S*y+R*P+M*L+v*j,a[7]=S*x+R*O+M*D+v*N,a[11]=S*w+R*I+M*W+v*z,a[15]=S*F+R*V+M*k+v*X,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],o=e[5],d=e[9],c=e[13],h=e[2],l=e[6],u=e[10],p=e[14],b=e[3],_=e[7],m=e[11],f=e[15],S=d*p-c*u,R=o*p-c*l,M=o*u-d*l,v=s*p-c*h,y=s*u-d*h,x=s*l-o*h;return t*(_*S-m*R+f*M)-n*(b*S-m*v+f*y)+r*(b*R-_*v+f*x)-a*(b*M-_*y+m*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],s=e[5],o=e[9],d=e[2],c=e[6],h=e[10];return t*(s*h-o*c)-n*(a*h-o*d)+r*(a*c-s*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],d=e[6],c=e[7],h=e[8],l=e[9],u=e[10],p=e[11],b=e[12],_=e[13],m=e[14],f=e[15],S=t*o-n*s,R=t*d-r*s,M=t*c-a*s,v=n*d-r*o,y=n*c-a*o,x=r*c-a*d,w=h*_-l*b,F=h*m-u*b,P=h*f-p*b,O=l*m-u*_,I=l*f-p*_,V=u*f-p*m,L=S*V-R*I+M*O+v*P-y*F+x*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/L;return e[0]=(o*V-d*I+c*O)*D,e[1]=(r*I-n*V-a*O)*D,e[2]=(_*x-m*y+f*v)*D,e[3]=(u*y-l*x-p*v)*D,e[4]=(d*P-s*V-c*F)*D,e[5]=(t*V-r*P+a*F)*D,e[6]=(m*M-b*x-f*R)*D,e[7]=(h*x-u*M+p*R)*D,e[8]=(s*I-o*P+c*w)*D,e[9]=(n*P-t*I-a*w)*D,e[10]=(b*y-_*M+f*S)*D,e[11]=(l*M-h*y-p*S)*D,e[12]=(o*F-s*O-d*w)*D,e[13]=(t*O-n*F+r*w)*D,e[14]=(_*R-b*v-m*S)*D,e[15]=(h*v-l*R+u*S)*D,this}scale(e){const t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,o=e.y,d=e.z,c=a*s,h=a*o;return this.set(c*s+n,c*o-r*d,c*d+r*o,0,c*o+r*d,h*o+n,h*d-r*s,0,c*d-r*o,h*d+r*s,a*d*d+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,a=t._x,s=t._y,o=t._z,d=t._w,c=a+a,h=s+s,l=o+o,u=a*c,p=a*h,b=a*l,_=s*h,m=s*l,f=o*l,S=d*c,R=d*h,M=d*l,v=n.x,y=n.y,x=n.z;return r[0]=(1-(_+f))*v,r[1]=(p+M)*v,r[2]=(b-R)*v,r[3]=0,r[4]=(p-M)*y,r[5]=(1-(u+f))*y,r[6]=(m+S)*y,r[7]=0,r[8]=(b+R)*x,r[9]=(m-S)*x,r[10]=(1-(u+_))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let s=Ui.set(r[0],r[1],r[2]).length();const o=Ui.set(r[4],r[5],r[6]).length(),d=Ui.set(r[8],r[9],r[10]).length();a<0&&(s=-s),yn.copy(this);const c=1/s,h=1/o,l=1/d;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=l,yn.elements[9]*=l,yn.elements[10]*=l,t.setFromRotationMatrix(yn),n.x=s,n.y=o,n.z=d,this}makePerspective(e,t,n,r,a,s,o=Cn,d=!1){const c=this.elements,h=2*a/(t-e),l=2*a/(n-r),u=(t+e)/(t-e),p=(n+r)/(n-r);let b,_;if(d)b=a/(s-a),_=s*a/(s-a);else if(o===Cn)b=-(s+a)/(s-a),_=-2*s*a/(s-a);else if(o===Sr)b=-s/(s-a),_=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=l,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=b,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,a,s,o=Cn,d=!1){const c=this.elements,h=2/(t-e),l=2/(n-r),u=-(t+e)/(t-e),p=-(n+r)/(n-r);let b,_;if(d)b=1/(s-a),_=s/(s-a);else if(o===Cn)b=-2/(s-a),_=-(s+a)/(s-a);else if(o===Sr)b=-1/(s-a),_=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=l,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=b,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Pa.prototype.isMatrix4=!0;let Lt=Pa;const Ui=new q,yn=new Lt,rh=new q(0,0,0),ah=new q(1,1,1),ri=new q,Nr=new q,un=new q,cl=new Lt,dl=new Ni;class xi{constructor(e=0,t=0,n=0,r=xi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,a=r[0],s=r[4],o=r[8],d=r[1],c=r[5],h=r[9],l=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(d,c)):(this._y=Math.atan2(-l,a),this._z=0);break;case"ZXY":this._x=Math.asin(lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-l,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(d,a));break;case"ZYX":this._y=Math.asin(-lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(d,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-l,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-lt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dl.setFromEuler(this),this.setFromQuaternion(dl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xi.DEFAULT_ORDER="XYZ";class jc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let sh=0;const ul=new q,Bi=new Ni,jn=new Lt,Ir=new q,or=new q,oh=new q,lh=new Ni,hl=new q(1,0,0),fl=new q(0,1,0),pl=new q(0,0,1),ml={type:"added"},ch={type:"removed"},ki={type:"childadded",child:null},Za={type:"childremoved",child:null};class Jt extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sh++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Jt.DEFAULT_UP.clone();const e=new q,t=new xi,n=new Ni,r=new q(1,1,1);function a(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Lt},normalMatrix:{value:new et}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=Jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.premultiply(Bi),this}rotateX(e){return this.rotateOnAxis(hl,e)}rotateY(e){return this.rotateOnAxis(fl,e)}rotateZ(e){return this.rotateOnAxis(pl,e)}translateOnAxis(e,t){return ul.copy(e).applyQuaternion(this.quaternion),this.position.add(ul.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hl,e)}translateY(e){return this.translateOnAxis(fl,e)}translateZ(e){return this.translateOnAxis(pl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ir.copy(e):Ir.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(or,Ir,this.up):jn.lookAt(Ir,or,this.up),this.quaternion.setFromRotationMatrix(jn),r&&(jn.extractRotation(r.matrixWorld),Bi.setFromRotationMatrix(jn),this.quaternion.premultiply(Bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ml),ki.child=e,this.dispatchEvent(ki),ki.child=null):Mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ch),Za.child=e,this.dispatchEvent(Za),Za.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ml),ki.child=e,this.dispatchEvent(ki),ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,e,oh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,lh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,d){return o[d.uuid]===void 0&&(o[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const d=o.shapes;if(Array.isArray(d))for(let c=0,h=d.length;c<h;c++){const l=d[c];a(e.shapes,l)}else a(e.shapes,d)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let d=0,c=this.material.length;d<c;d++)o.push(a(e.materials,this.material[d]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const d=this.animations[o];r.animations.push(a(e.animations,d))}}if(t){const o=s(e.geometries),d=s(e.materials),c=s(e.textures),h=s(e.images),l=s(e.shapes),u=s(e.skeletons),p=s(e.animations),b=s(e.nodes);o.length>0&&(n.geometries=o),d.length>0&&(n.materials=d),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),l.length>0&&(n.shapes=l),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),b.length>0&&(n.nodes=b)}return n.object=r,n;function s(o){const d=[];for(const c in o){const h=o[c];delete h.metadata,d.push(h)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Jt.DEFAULT_UP=new q(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class vt extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dh={type:"move"};class Ja{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null;const o=this._targetRay,d=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],l=c.joints["thumb-tip"],u=h.position.distanceTo(l.position),p=.02,b=.005;c.inputState.pinching&&u>p+b?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-b&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dh)))}return o!==null&&(o.visible=r!==null),d!==null&&(d.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const qc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Or={h:0,s:0,l:0};function Qa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class pt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ft.workingColorSpace){if(e=Ku(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=Qa(s,a,e+1/3),this.g=Qa(s,a,e),this.b=Qa(s,a,e-1/3)}return ft.colorSpaceToWorking(this,r),this}setStyle(e,t=xn){function n(a){a!==void 0&&parseFloat(a)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xn){const n=qc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=Qi(e.r),this.g=Qi(e.g),this.b=Qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xn){return ft.workingToColorSpace(nn.copy(this),e),Math.round(lt(nn.r*255,0,255))*65536+Math.round(lt(nn.g*255,0,255))*256+Math.round(lt(nn.b*255,0,255))}getHexString(e=xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(nn.copy(this),t);const n=nn.r,r=nn.g,a=nn.b,s=Math.max(n,r,a),o=Math.min(n,r,a);let d,c;const h=(o+s)/2;if(o===s)d=0,c=0;else{const l=s-o;switch(c=h<=.5?l/(s+o):l/(2-s-o),s){case n:d=(r-a)/l+(r<a?6:0);break;case r:d=(a-n)/l+2;break;case a:d=(n-r)/l+4;break}d/=6}return e.h=d,e.s=c,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=xn){ft.workingToColorSpace(nn.copy(this),e);const t=nn.r,n=nn.g,r=nn.b;return e!==xn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(Or);const n=qa(ai.h,Or.h,t),r=qa(ai.s,Or.s,t),a=qa(ai.l,Or.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new pt;pt.NAMES=qc;class uh extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Sn=new q,qn=new q,es=new q,Xn=new q,zi=new q,Gi=new q,gl=new q,ts=new q,ns=new q,is=new q,rs=new Ot,as=new Ot,ss=new Ot;class Tn{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Sn.subVectors(e,t),r.cross(Sn);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){Sn.subVectors(r,t),qn.subVectors(n,t),es.subVectors(e,t);const s=Sn.dot(Sn),o=Sn.dot(qn),d=Sn.dot(es),c=qn.dot(qn),h=qn.dot(es),l=s*c-o*o;if(l===0)return a.set(0,0,0),null;const u=1/l,p=(c*d-o*h)*u,b=(s*h-o*d)*u;return a.set(1-p-b,b,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,r,a,s,o,d){return this.getBarycoord(e,t,n,r,Xn)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(a,Xn.x),d.addScaledVector(s,Xn.y),d.addScaledVector(o,Xn.z),d)}static getInterpolatedAttribute(e,t,n,r,a,s){return rs.setScalar(0),as.setScalar(0),ss.setScalar(0),rs.fromBufferAttribute(e,t),as.fromBufferAttribute(e,n),ss.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(rs,a.x),s.addScaledVector(as,a.y),s.addScaledVector(ss,a.z),s}static isFrontFacing(e,t,n,r){return Sn.subVectors(n,t),qn.subVectors(e,t),Sn.cross(qn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),Sn.cross(qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Tn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Tn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return Tn.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return Tn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Tn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,a=this.c;let s,o;zi.subVectors(r,n),Gi.subVectors(a,n),ts.subVectors(e,n);const d=zi.dot(ts),c=Gi.dot(ts);if(d<=0&&c<=0)return t.copy(n);ns.subVectors(e,r);const h=zi.dot(ns),l=Gi.dot(ns);if(h>=0&&l<=h)return t.copy(r);const u=d*l-h*c;if(u<=0&&d>=0&&h<=0&&d-h>0)return s=d/(d-h),t.copy(n).addScaledVector(zi,s);is.subVectors(e,a);const p=zi.dot(is),b=Gi.dot(is);if(b>=0&&p<=b)return t.copy(a);const _=p*c-d*b;if(_<=0&&c>=0&&b<=0)return o=c/(c-b),t.copy(n).addScaledVector(Gi,o);const m=h*b-p*l;if(m<=0&&l-h>=0&&p-b>=0)return gl.subVectors(a,r),o=(l-h)/(l-h+(p-b)),t.copy(r).addScaledVector(gl,o);const f=1/(m+_+u);return s=_*f,o=u*f,t.copy(n).addScaledVector(zi,s).addScaledVector(Gi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Er{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Mn):Mn.fromBufferAttribute(a,s),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ur.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(e.matrixWorld),this.union(Ur)}const r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lr),Br.subVectors(this.max,lr),Hi.subVectors(e.a,lr),Wi.subVectors(e.b,lr),Vi.subVectors(e.c,lr),si.subVectors(Wi,Hi),oi.subVectors(Vi,Wi),yi.subVectors(Hi,Vi);let t=[0,-si.z,si.y,0,-oi.z,oi.y,0,-yi.z,yi.y,si.z,0,-si.x,oi.z,0,-oi.x,yi.z,0,-yi.x,-si.y,si.x,0,-oi.y,oi.x,0,-yi.y,yi.x,0];return!os(t,Hi,Wi,Vi,Br)||(t=[1,0,0,0,1,0,0,0,1],!os(t,Hi,Wi,Vi,Br))?!1:(kr.crossVectors(si,oi),t=[kr.x,kr.y,kr.z],os(t,Hi,Wi,Vi,Br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Kn=[new q,new q,new q,new q,new q,new q,new q,new q],Mn=new q,Ur=new Er,Hi=new q,Wi=new q,Vi=new q,si=new q,oi=new q,yi=new q,lr=new q,Br=new q,kr=new q,Si=new q;function os(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){Si.fromArray(i,a);const o=r.x*Math.abs(Si.x)+r.y*Math.abs(Si.y)+r.z*Math.abs(Si.z),d=e.dot(Si),c=t.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(d,c,h),Math.min(d,c,h))>o)return!1}return!0}const Ht=new q,zr=new Ye;let hh=0;class Ti extends Li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wu,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=e!==void 0?Po(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zr.fromBufferAttribute(this,t),zr.applyMatrix3(e),this.setXY(t,zr.x,zr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$u(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zu(e,this.array)}}class Xc extends Ti{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Kc extends Ti{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Et extends Ti{constructor(e,t,n){super(new Float32Array(e),t,n)}}const fh=new Er,cr=new q,ls=new q;class Do{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):fh.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cr.subVectors(e,this.center);const t=cr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(cr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ls.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cr.copy(e.center).add(ls)),this.expandByPoint(cr.copy(e.center).sub(ls))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let ph=0;const mn=new Lt,cs=new Jt,ji=new q,hn=new Er,dr=new Er,Xt=new q;class dn extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ph++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vu(e)?Kc:Xc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new et().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return cs.lookAt(e),cs.updateMatrix(),this.applyMatrix4(cs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,a=e.length;r<a;r++){const s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Et(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Er);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const a=t[n];hn.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Do);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){const o=t[a];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(hn.min,dr.min),hn.expandByPoint(Xt),Xt.addVectors(hn.max,dr.max),hn.expandByPoint(Xt)):(hn.expandByPoint(dr.min),hn.expandByPoint(dr.max))}hn.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)Xt.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(Xt));if(t)for(let a=0,s=t.length;a<s;a++){const o=t[a],d=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xt.fromBufferAttribute(o,c),d&&(ji.fromBufferAttribute(e,c),Xt.add(ji)),r=Math.max(r,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,a=t.uv;let s=this.getAttribute("tangent");(s===void 0||s.count!==n.count)&&(s=new Ti(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));const o=[],d=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new q,d[F]=new q;const h=new q,l=new q,u=new q,p=new Ye,b=new Ye,_=new Ye,m=new q,f=new q;function S(F,P,O){c[F]=c[P]=c[O]=1,h.fromBufferAttribute(n,F),l.fromBufferAttribute(n,P),u.fromBufferAttribute(n,O),p.fromBufferAttribute(a,F),b.fromBufferAttribute(a,P),_.fromBufferAttribute(a,O),l.sub(h),u.sub(h),b.sub(p),_.sub(p);const I=1/(b.x*_.y-_.x*b.y);isFinite(I)&&(m.copy(l).multiplyScalar(_.y).addScaledVector(u,-b.y).multiplyScalar(I),f.copy(u).multiplyScalar(b.x).addScaledVector(l,-_.x).multiplyScalar(I),o[F].add(m),o[P].add(m),o[O].add(m),d[F].add(f),d[P].add(f),d[O].add(f))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let F=0,P=R.length;F<P;++F){const O=R[F],I=O.start,V=O.count;for(let L=I,D=I+V;L<D;L+=3)S(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const M=new q,v=new q,y=new q,x=new q;function w(F){y.fromBufferAttribute(r,F),x.copy(y);const P=o[F];M.copy(P),M.sub(y.multiplyScalar(y.dot(P))).normalize(),v.crossVectors(x,P);const I=v.dot(d[F])<0?-1:1;s.setXYZW(F,M.x,M.y,M.z,I)}for(let F=0,P=n.count;F<P;++F)c[F]&&w(F);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ti(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const r=new q,a=new q,s=new q,o=new q,d=new q,c=new q,h=new q,l=new q;if(e)for(let u=0,p=e.count;u<p;u+=3){const b=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,_),s.fromBufferAttribute(t,m),h.subVectors(s,a),l.subVectors(r,a),h.cross(l),o.fromBufferAttribute(n,b),d.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),d.add(h),c.add(h),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(_,d.x,d.y,d.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),h.subVectors(s,a),l.subVectors(r,a),h.cross(l),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,d){const c=o.array,h=o.itemSize,l=o.normalized,u=new c.constructor(d.length*h);let p=0,b=0;for(let _=0,m=d.length;_<m;_++){o.isInterleavedBufferAttribute?p=d[_]*o.data.stride+o.offset:p=d[_]*h;for(let f=0;f<h;f++)u[b++]=c[p++]}return new Ti(u,h,l)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new dn,n=this.index.array,r=this.attributes;for(const o in r){const d=r[o],c=e(d,n);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const d=[],c=a[o];for(let h=0,l=c.length;h<l;h++){const u=c[h],p=e(u,n);d.push(p)}t.morphAttributes[o]=d}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,d=s.length;o<d;o++){const c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const d=this.parameters;for(const c in d)d[c]!==void 0&&(e[c]=d[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const d in n){const c=n[d];e.data.attributes[d]=c.toJSON(e.data)}const r={};let a=!1;for(const d in this.morphAttributes){const c=this.morphAttributes[d],h=[];for(let l=0,u=c.length;l<u;l++){const p=c[l];h.push(p.toJSON(e.data))}h.length>0&&(r[d]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const a=e.morphAttributes;for(const c in a){const h=[],l=a[c];for(let u=0,p=l.length;u<p;u++)h.push(l[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let c=0,h=s.length;c<h;c++){const l=s[c];this.addGroup(l.start,l.count,l.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ds=new q,mh=new q,gh=new et;class di{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=ds.subVectors(n,t).cross(mh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(ds),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||gh.getNormalMatrix(e),r=this.coplanarPoint(ds).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let xh=0;class Tr extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=wr(),this.name="",this.type="Material",this.blending=pr,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=Ac,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Va,this.stencilZFail=Va,this.stencilZPass=Va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){const s=[];for(const o in a){const d=a[o];delete d.metadata,s.push(d)}return s}if(t){const a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new pt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new di().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Yn=new q,us=new q,Gr=new q,Hr=new q;class bh{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yn.copy(this.origin).addScaledVector(this.direction,t),Yn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){us.copy(e).add(t).multiplyScalar(.5),Gr.copy(t).sub(e).normalize(),Hr.copy(this.origin).sub(us);const a=e.distanceTo(t)*.5,s=-this.direction.dot(Gr),o=Hr.dot(this.direction),d=-Hr.dot(Gr),c=Hr.lengthSq(),h=Math.abs(1-s*s);let l,u,p,b;if(h>0)if(l=s*d-o,u=s*o-d,b=a*h,l>=0)if(u>=-b)if(u<=b){const _=1/h;l*=_,u*=_,p=l*(l+s*u+2*o)+u*(s*l+u+2*d)+c}else u=a,l=Math.max(0,-(s*u+o)),p=-l*l+u*(u+2*d)+c;else u=-a,l=Math.max(0,-(s*u+o)),p=-l*l+u*(u+2*d)+c;else u<=-b?(l=Math.max(0,-(-s*a+o)),u=l>0?-a:Math.min(Math.max(-a,-d),a),p=-l*l+u*(u+2*d)+c):u<=b?(l=0,u=Math.min(Math.max(-a,-d),a),p=u*(u+2*d)+c):(l=Math.max(0,-(s*a+o)),u=l>0?a:Math.min(Math.max(-a,-d),a),p=-l*l+u*(u+2*d)+c);else u=s>0?-a:a,l=Math.max(0,-(s*u+o)),p=-l*l+u*(u+2*d)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,l),r&&r.copy(us).addScaledVector(Gr,u),p}intersectSphere(e,t){if(e.radius<0)return null;Yn.subVectors(e.center,this.origin);const n=Yn.dot(this.direction),r=Yn.dot(Yn)-n*n,a=e.radius*e.radius;if(r>a)return null;const s=Math.sqrt(a-r),o=n-s,d=n+s;return d<0?null:o<0?this.at(d,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,o,d;const c=1/this.direction.x,h=1/this.direction.y,l=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(a=(e.min.y-u.y)*h,s=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,s=(e.min.y-u.y)*h),n>s||a>r||((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),l>=0?(o=(e.min.z-u.z)*l,d=(e.max.z-u.z)*l):(o=(e.max.z-u.z)*l,d=(e.min.z-u.z)*l),n>d||o>r)||((o>n||n!==n)&&(n=o),(d<r||r!==r)&&(r=d),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Yn)!==null}intersectTriangle(e,t,n,r,a){const s=this.origin,o=this.direction,d=o.x,c=o.y,h=o.z,l=e.x-s.x,u=e.y-s.y,p=e.z-s.z,b=t.x-s.x,_=t.y-s.y,m=t.z-s.z,f=n.x-s.x,S=n.y-s.y,R=n.z-s.z,M=Math.abs(d),v=Math.abs(c),y=Math.abs(h);let x,w,F,P,O,I,V,L,D,W,k,j;if(M>=v&&M>=y?(F=d,I=l,D=b,j=f,d>=0?(x=c,w=h,P=u,O=p,V=_,L=m,W=S,k=R):(x=h,w=c,P=p,O=u,V=m,L=_,W=R,k=S)):v>=y?(F=c,I=u,D=_,j=S,c>=0?(x=h,w=d,P=p,O=l,V=m,L=b,W=R,k=f):(x=d,w=h,P=l,O=p,V=b,L=m,W=f,k=R)):(F=h,I=p,D=m,j=R,h>=0?(x=d,w=c,P=l,O=u,V=b,L=_,W=f,k=S):(x=c,w=d,P=u,O=l,V=_,L=b,W=S,k=f)),F===0)return null;const N=x/F,z=w/F,X=1/F,Y=P-N*I,Z=O-z*I,H=V-N*D,re=L-z*D,ue=W-N*j,Ae=k-z*j,se=ue*re-Ae*H,Le=Y*Ae-Z*ue,Ve=H*Z-re*Y;if(r){if(se<0||Le<0||Ve<0)return null}else if((se<0||Le<0||Ve<0)&&(se>0||Le>0||Ve>0))return null;const Oe=se+Le+Ve;if(Oe===0)return null;const Je=X*(se*I+Le*D+Ve*j);return(Oe>0?Je<0:Je>0)?null:this.at(Je/Oe,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class po extends Tr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xl=new Lt,Mi=new bh,Wr=new Do,bl=new q,Vr=new q,jr=new q,qr=new q,hs=new q,Xr=new q,vl=new q,Kr=new q;class Ne extends Jt{constructor(e=new dn,t=new po){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(a&&o){Xr.set(0,0,0);for(let d=0,c=a.length;d<c;d++){const h=o[d],l=a[d];h!==0&&(hs.fromBufferAttribute(l,e),s?Xr.addScaledVector(hs,h):Xr.addScaledVector(hs.sub(t),h))}t.add(Xr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(a),Mi.copy(e.ray).recast(e.near),!(Wr.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(Wr,bl)===null||Mi.origin.distanceToSquared(bl)>(e.far-e.near)**2))&&(xl.copy(a).invert(),Mi.copy(e.ray).applyMatrix4(xl),!(n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Mi)))}_computeIntersections(e,t,n){let r;const a=this.geometry,s=this.material,o=a.index,d=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,l=a.attributes.normal,u=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let b=0,_=u.length;b<_;b++){const m=u[b],f=s[m.materialIndex],S=Math.max(m.start,p.start),R=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=S,v=R;M<v;M+=3){const y=o.getX(M),x=o.getX(M+1),w=o.getX(M+2);r=Yr(this,f,e,n,c,h,l,y,x,w),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const b=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=b,f=_;m<f;m+=3){const S=o.getX(m),R=o.getX(m+1),M=o.getX(m+2);r=Yr(this,s,e,n,c,h,l,S,R,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(d!==void 0)if(Array.isArray(s))for(let b=0,_=u.length;b<_;b++){const m=u[b],f=s[m.materialIndex],S=Math.max(m.start,p.start),R=Math.min(d.count,Math.min(m.start+m.count,p.start+p.count));for(let M=S,v=R;M<v;M+=3){const y=M,x=M+1,w=M+2;r=Yr(this,f,e,n,c,h,l,y,x,w),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const b=Math.max(0,p.start),_=Math.min(d.count,p.start+p.count);for(let m=b,f=_;m<f;m+=3){const S=m,R=m+1,M=m+2;r=Yr(this,s,e,n,c,h,l,S,R,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function vh(i,e,t,n,r,a,s,o){let d;if(e.side===cn?d=n.intersectTriangle(s,a,r,!0,o):d=n.intersectTriangle(r,a,s,e.side===Pi,o),d===null)return null;Kr.copy(o),Kr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Kr);return c<t.near||c>t.far?null:{distance:c,point:Kr.clone(),object:i}}function Yr(i,e,t,n,r,a,s,o,d,c){i.getVertexPosition(o,Vr),i.getVertexPosition(d,jr),i.getVertexPosition(c,qr);const h=vh(i,e,t,n,Vr,jr,qr,vl);if(h){const l=new q;Tn.getBarycoord(vl,Vr,jr,qr,l),r&&(h.uv=Tn.getInterpolatedAttribute(r,o,d,c,l,new Ye)),a&&(h.uv1=Tn.getInterpolatedAttribute(a,o,d,c,l,new Ye)),s&&(h.normal=Tn.getInterpolatedAttribute(s,o,d,c,l,new q),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:d,c,normal:new q,materialIndex:0};Tn.getNormal(Vr,jr,qr,u.normal),h.face=u,h.barycoord=l}return h}class _h extends sn{constructor(e=null,t=1,n=1,r,a,s,o,d,c=Zt,h=Zt,l,u){super(null,s,o,d,c,h,r,a,l,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ai=new Do,yh=new Ye(.5,.5),$r=new q;class Mr{constructor(e=new di,t=new di,n=new di,r=new di,a=new di,s=new di){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn,n=!1){const r=this.planes,a=e.elements,s=a[0],o=a[1],d=a[2],c=a[3],h=a[4],l=a[5],u=a[6],p=a[7],b=a[8],_=a[9],m=a[10],f=a[11],S=a[12],R=a[13],M=a[14],v=a[15];if(r[0].setComponents(c-s,p-h,f-b,v-S).normalize(),r[1].setComponents(c+s,p+h,f+b,v+S).normalize(),r[2].setComponents(c+o,p+l,f+_,v+R).normalize(),r[3].setComponents(c-o,p-l,f-_,v-R).normalize(),n)r[4].setComponents(d,u,m,M).normalize(),r[5].setComponents(c-d,p-u,f-m,v-M).normalize();else if(r[4].setComponents(c-d,p-u,f-m,v-M).normalize(),t===Cn)r[5].setComponents(c+d,p+u,f+m,v+M).normalize();else if(t===Sr)r[5].setComponents(d,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(e){Ai.center.set(0,0,0);const t=yh.distanceTo(e.center);return Ai.radius=.7071067811865476+t,Ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if($r.x=r.normal.x>0?e.max.x:e.min.x,$r.y=r.normal.y>0?e.max.y:e.min.y,$r.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint($r)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const _l=new Lt;class Lo{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const a=t[r];_l.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new Mr),n[r].setFromProjectionMatrix(_l,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Mr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new Lo().copy(this)}}class Yc extends sn{constructor(e=[],t=tr,n,r,a,s,o,d,c,h){super(e,t,n,r,a,s,o,d,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ir extends sn{constructor(e,t,n=Gn,r,a,s,o=Zt,d=Zt,c,h=gi,l=1){if(h!==gi&&h!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:l};super(u,r,a,s,o,d,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class $c extends ir{constructor(e,t=Gn,n=tr,r,a,s=Zt,o=Zt,d,c=gi){const h={width:e,height:e,depth:1},l=[h,h,h,h,h,h];super(e,e,t,n,r,a,s,o,d,c),this.image=l,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Zc extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Wt extends dn{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};const o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);const d=[],c=[],h=[],l=[];let u=0,p=0;b("z","y","x",-1,-1,n,t,e,s,a,0),b("z","y","x",1,-1,n,t,-e,s,a,1),b("x","z","y",1,1,e,n,t,r,s,2),b("x","z","y",1,-1,e,n,-t,r,s,3),b("x","y","z",1,-1,e,t,n,r,a,4),b("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(d),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(l,2));function b(_,m,f,S,R,M,v,y,x,w,F){const P=M/x,O=v/w,I=M/2,V=v/2,L=y/2,D=x+1,W=w+1;let k=0,j=0;const N=new q;for(let z=0;z<W;z++){const X=z*O-V;for(let Y=0;Y<D;Y++){const Z=Y*P-I;N[_]=Z*S,N[m]=X*R,N[f]=L,c.push(N.x,N.y,N.z),N[_]=0,N[m]=0,N[f]=y>0?1:-1,h.push(N.x,N.y,N.z),l.push(Y/x),l.push(1-z/w),k+=1}}for(let z=0;z<w;z++)for(let X=0;X<x;X++){const Y=u+X+D*z,Z=u+X+D*(z+1),H=u+(X+1)+D*(z+1),re=u+(X+1)+D*z;d.push(Y,Z,re),d.push(Z,H,re),j+=6}o.addGroup(p,j,F),p+=j,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ta extends dn{constructor(e=1,t=1,n=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));const s=[],o=[],d=[],c=[],h=t/2,l=Math.PI/2*e,u=t,p=2*l+u,b=n*2+a,_=r+1,m=new q,f=new q;for(let S=0;S<=b;S++){let R=0,M=0,v=0,y=0;if(S<=n){const F=S/n,P=F*Math.PI/2;M=-h-e*Math.cos(P),v=e*Math.sin(P),y=-e*Math.cos(P),R=F*l}else if(S<=n+a){const F=(S-n)/a;M=-h+F*t,v=e,y=0,R=l+F*u}else{const F=(S-n-a)/n,P=F*Math.PI/2;M=h+e*Math.sin(P),v=e*Math.cos(P),y=e*Math.sin(P),R=l+u+F*l}const x=Math.max(0,Math.min(1,R/p));let w=0;S===0?w=.5/r:S===b&&(w=-.5/r);for(let F=0;F<=r;F++){const P=F/r,O=P*Math.PI*2,I=Math.sin(O),V=Math.cos(O);f.x=-v*V,f.y=M,f.z=v*I,o.push(f.x,f.y,f.z),m.set(-v*V,y,v*I),m.normalize(),d.push(m.x,m.y,m.z),c.push(P+w,x)}if(S>0){const F=(S-1)*_;for(let P=0;P<r;P++){const O=F+P,I=F+P+1,V=S*_+P,L=S*_+P+1;s.push(O,I,V),s.push(I,L,V)}}}this.setIndex(s),this.setAttribute("position",new Et(o,3)),this.setAttribute("normal",new Et(d,3)),this.setAttribute("uv",new Et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ta(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class No extends dn{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const a=[],s=[],o=[],d=[],c=new q,h=new Ye;s.push(0,0,0),o.push(0,0,1),d.push(.5,.5);for(let l=0,u=3;l<=t;l++,u+=3){const p=n+l/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[u]/e+1)/2,h.y=(s[u+1]/e+1)/2,d.push(h.x,h.y)}for(let l=1;l<=t;l++)a.push(l,l+1,0);this.setIndex(a),this.setAttribute("position",new Et(s,3)),this.setAttribute("normal",new Et(o,3)),this.setAttribute("uv",new Et(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new No(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Dt extends dn{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,o=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:d};const c=this;r=Math.floor(r),a=Math.floor(a);const h=[],l=[],u=[],p=[];let b=0;const _=[],m=n/2;let f=0;S(),s===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(p,2));function S(){const M=new q,v=new q;let y=0;const x=(t-e)/n;for(let w=0;w<=a;w++){const F=[],P=w/a,O=P*(t-e)+e;for(let I=0;I<=r;I++){const V=I/r,L=V*d+o,D=Math.sin(L),W=Math.cos(L);v.x=O*D,v.y=-P*n+m,v.z=O*W,l.push(v.x,v.y,v.z),M.set(D,x,W).normalize(),u.push(M.x,M.y,M.z),p.push(V,1-P),F.push(b++)}_.push(F)}for(let w=0;w<r;w++)for(let F=0;F<a;F++){const P=_[F][w],O=_[F+1][w],I=_[F+1][w+1],V=_[F][w+1];(e>0||F!==0)&&(h.push(P,O,V),y+=3),(t>0||F!==a-1)&&(h.push(O,I,V),y+=3)}c.addGroup(f,y,0),f+=y}function R(M){const v=b,y=new Ye,x=new q;let w=0;const F=M===!0?e:t,P=M===!0?1:-1;for(let I=1;I<=r;I++)l.push(0,m*P,0),u.push(0,P,0),p.push(.5,.5),b++;const O=b;for(let I=0;I<=r;I++){const L=I/r*d+o,D=Math.cos(L),W=Math.sin(L);x.x=F*W,x.y=m*P,x.z=F*D,l.push(x.x,x.y,x.z),u.push(0,P,0),y.x=D*.5+.5,y.y=W*.5*P+.5,p.push(y.x,y.y),b++}for(let I=0;I<r;I++){const V=v+I,L=O+I;M===!0?h.push(L,L+1,V):h.push(L+1,L,V),w+=3}c.addGroup(f,w,M===!0?1:2),f+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Sh{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const a=n.length;let s;t?s=t:s=e*n[a-1];let o=0,d=a-1,c;for(;o<=d;)if(r=Math.floor(o+(d-o)/2),c=n[r]-s,c<0)o=r+1;else if(c>0)d=r-1;else{d=r;break}if(r=d,n[r]===s)return r/(a-1);const h=n[r],u=n[r+1]-h,p=(s-h)/u;return(r+p)/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);const s=this.getPoint(r),o=this.getPoint(a),d=t||(s.isVector2?new Ye:new q);return d.copy(o).sub(s).normalize(),d}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new q,r=[],a=[],s=[],o=new q,d=new Lt;for(let p=0;p<=e;p++){const b=p/e;r[p]=this.getTangentAt(b,new q)}a[0]=new q,s[0]=new q;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),l=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),l<=c&&(c=l,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();const b=Math.acos(lt(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(d.makeRotationAxis(o,b))}s[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(lt(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(p=-p);for(let b=1;b<=e;b++)a[b].applyMatrix4(d.makeRotationAxis(r[b],p*b)),s[b].crossVectors(r[b],a[b])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}function Io(){let i=0,e=0,t=0,n=0;function r(a,s,o,d){i=a,e=o,t=-3*a+3*s-2*o-d,n=2*a-2*s+o+d}return{initCatmullRom:function(a,s,o,d,c){r(s,o,c*(o-a),c*(d-s))},initNonuniformCatmullRom:function(a,s,o,d,c,h,l){let u=(s-a)/c-(o-a)/(c+h)+(o-s)/h,p=(o-s)/h-(d-s)/(h+l)+(d-o)/l;u*=h,p*=h,r(s,o,u,p)},calc:function(a){const s=a*a,o=s*a;return i+e*a+t*s+n*o}}}const yl=new q,Sl=new q,fs=new Io,ps=new Io,ms=new Io;class Mh extends Sh{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new q){const n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e;let o=Math.floor(s),d=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:d===0&&o===a-1&&(o=a-2,d=1);let c,h;this.closed||o>0?c=r[(o-1)%a]:(Sl.subVectors(r[0],r[1]).add(r[0]),c=Sl);const l=r[o%a],u=r[(o+1)%a];if(this.closed||o+2<a?h=r[(o+2)%a]:(yl.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=yl),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let b=Math.pow(c.distanceToSquared(l),p),_=Math.pow(l.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),b<1e-4&&(b=_),m<1e-4&&(m=_),fs.initNonuniformCatmullRom(c.x,l.x,u.x,h.x,b,_,m),ps.initNonuniformCatmullRom(c.y,l.y,u.y,h.y,b,_,m),ms.initNonuniformCatmullRom(c.z,l.z,u.z,h.z,b,_,m)}else this.curveType==="catmullrom"&&(fs.initCatmullRom(c.x,l.x,u.x,h.x,this.tension),ps.initCatmullRom(c.y,l.y,u.y,h.y,this.tension),ms.initCatmullRom(c.z,l.z,u.z,h.z,this.tension));return n.set(fs.calc(d),ps.calc(d),ms.calc(d)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new q().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class La extends dn{constructor(e=[new Ye(0,-.5),new Ye(.5,0),new Ye(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=lt(r,0,Math.PI*2);const a=[],s=[],o=[],d=[],c=[],h=1/t,l=new q,u=new Ye,p=new q,b=new q,_=new q;let m=0,f=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,f=e[S+1].y-e[S].y,p.x=f*1,p.y=-m,p.z=f*0,_.copy(p),p.normalize(),d.push(p.x,p.y,p.z);break;case e.length-1:_.normalize(),d.push(_.x,_.y,_.z);break;default:m=e[S+1].x-e[S].x,f=e[S+1].y-e[S].y,p.x=f*1,p.y=-m,p.z=f*0,b.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),d.push(p.x,p.y,p.z),_.copy(b)}for(let S=0;S<=t;S++){const R=n+S*h*r,M=Math.sin(R),v=Math.cos(R);for(let y=0;y<=e.length-1;y++){l.x=e[y].x*M,l.y=e[y].y,l.z=e[y].x*v,s.push(l.x,l.y,l.z),u.x=S/t,u.y=y/(e.length-1),o.push(u.x,u.y);const x=d[3*y+0]*M,w=d[3*y+1],F=d[3*y+0]*v;c.push(x,w,F)}}for(let S=0;S<t;S++)for(let R=0;R<e.length-1;R++){const M=R+S*e.length,v=M,y=M+e.length,x=M+e.length+1,w=M+1;a.push(v,y,w),a.push(x,w,y)}this.setIndex(a),this.setAttribute("position",new Et(s,3)),this.setAttribute("uv",new Et(o,2)),this.setAttribute("normal",new Et(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new La(e.points,e.segments,e.phiStart,e.phiLength)}}class Na extends dn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const a=e/2,s=t/2,o=Math.floor(n),d=Math.floor(r),c=o+1,h=d+1,l=e/o,u=t/d,p=[],b=[],_=[],m=[];for(let f=0;f<h;f++){const S=f*u-s;for(let R=0;R<c;R++){const M=R*l-a;b.push(M,-S,0),_.push(0,0,1),m.push(R/o),m.push(1-f/d)}}for(let f=0;f<d;f++)for(let S=0;S<o;S++){const R=S+c*f,M=S+c*(f+1),v=S+1+c*(f+1),y=S+1+c*f;p.push(R,M,y),p.push(M,v,y)}this.setIndex(p),this.setAttribute("position",new Et(b,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Na(e.width,e.height,e.widthSegments,e.heightSegments)}}class mr extends dn{constructor(e=.5,t=1,n=32,r=1,a=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n),r=Math.max(1,r);const o=[],d=[],c=[],h=[];let l=e;const u=(t-e)/r,p=new q,b=new Ye;for(let _=0;_<=r;_++){for(let m=0;m<=n;m++){const f=a+m/n*s;p.x=l*Math.cos(f),p.y=l*Math.sin(f),d.push(p.x,p.y,p.z),c.push(0,0,1),b.x=(p.x/t+1)/2,b.y=(p.y/t+1)/2,h.push(b.x,b.y)}l+=u}for(let _=0;_<r;_++){const m=_*(n+1);for(let f=0;f<n;f++){const S=f+m,R=S,M=S+n+1,v=S+n+2,y=S+1;o.push(R,M,y),o.push(M,v,y)}}this.setIndex(o),this.setAttribute("position",new Et(d,3)),this.setAttribute("normal",new Et(c,3)),this.setAttribute("uv",new Et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Nn extends dn{constructor(e=1,t=32,n=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const d=Math.min(s+o,Math.PI);let c=0;const h=[],l=new q,u=new q,p=[],b=[],_=[],m=[];for(let f=0;f<=n;f++){const S=[],R=f/n,M=s+R*o,v=e*Math.cos(M),y=Math.sqrt(e*e-v*v);let x=0;f===0&&s===0?x=.5/t:f===n&&d===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){const F=w/t,P=r+F*a;l.x=-y*Math.cos(P),l.y=v,l.z=y*Math.sin(P),b.push(l.x,l.y,l.z),u.copy(l).normalize(),_.push(u.x,u.y,u.z),m.push(F+x,1-R),S.push(c++)}h.push(S)}for(let f=0;f<n;f++)for(let S=0;S<t;S++){const R=h[f][S+1],M=h[f][S],v=h[f+1][S],y=h[f+1][S+1];(f!==0||s>0)&&p.push(R,M,y),(f!==n-1||d<Math.PI)&&p.push(M,v,y)}this.setIndex(p),this.setAttribute("position",new Et(b,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Oo extends dn{constructor(e=1,t=.4,n=12,r=48,a=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},n=Math.floor(n),r=Math.floor(r);const d=[],c=[],h=[],l=[],u=new q,p=new q,b=new q;for(let _=0;_<=n;_++){const m=s+_/n*o;for(let f=0;f<=r;f++){const S=f/r*a;p.x=(e+t*Math.cos(m))*Math.cos(S),p.y=(e+t*Math.cos(m))*Math.sin(S),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),u.x=e*Math.cos(S),u.y=e*Math.sin(S),b.subVectors(p,u).normalize(),h.push(b.x,b.y,b.z),l.push(f/r),l.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=r;m++){const f=(r+1)*_+m-1,S=(r+1)*(_-1)+m-1,R=(r+1)*(_-1)+m,M=(r+1)*_+m;d.push(f,S,M),d.push(S,R,M)}this.setIndex(d),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function rr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(Ml(r))r.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Ml(r[0])){const a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function an(i){const e={};for(let t=0;t<i.length;t++){const n=rr(i[t]);for(const r in n)e[r]=n[r]}return e}function Ml(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ah(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const wh={clone:rr,merge:an};var Eh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Th=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Di extends Tr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eh,this.fragmentShader=Th,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rr(e.uniforms),this.uniformsGroups=Ah(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new pt().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ye().fromArray(r.value);break;case"v3":this.uniforms[n].value=new q().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Ot().fromArray(r.value);break;case"m3":this.uniforms[n].value=new et().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Lt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Rh extends Di{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Kt extends Tr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ho,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ch extends Tr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ph extends Tr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Qc extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Fh extends Qc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const gs=new Lt,Al=new q,wl=new q;class Dh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Al.setFromMatrixPosition(e.matrixWorld),t.position.copy(Al),wl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){gs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gs,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,d=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===Sr||e.reversedDepth?t.set(.5*s,0,0,.5*s+d,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+d,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(gs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Zr=new q,Jr=new Ni,Dn=new q;class ed extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zr,Jr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zr,Jr,Dn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Zr,Jr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zr,Jr,Dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const li=new q,El=new Ye,Tl=new Ye;class wn extends ed{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=fo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ja*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fo*2*Math.atan(Math.tan(ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,El,Tl),t.subVectors(Tl,El)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ja*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const d=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/d,t-=s.offsetY*n/c,r*=s.width/d,n*=s.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class td extends ed{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=n-e,s=n+e,o=r+t,d=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,d=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Lh extends Dh{constructor(){super(new td(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class xs extends Qc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new Lh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const qi=-90,Xi=1;class mo extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new wn(qi,Xi,e,t);r.layers=this.layers,this.add(r);const a=new wn(qi,Xi,e,t);a.layers=this.layers,this.add(a);const s=new wn(qi,Xi,e,t);s.layers=this.layers,this.add(s);const o=new wn(qi,Xi,e,t);o.layers=this.layers,this.add(o);const d=new wn(qi,Xi,e,t);d.layers=this.layers,this.add(d);const c=new wn(qi,Xi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,o,d]=t;for(const c of t)this.remove(c);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===Sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,s,o,d,c,h]=this.children,l=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(n,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(l,u,p),e.xr.enabled=b,n.texture.needsPMREMUpdate=!0}}class Nh extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Rl(i,e,t,n){const r=Ih(n);switch(t){case Uc:return i*e;case kc:return i*e/r.components*r.byteLength;case To:return i*e/r.components*r.byteLength;case Fi:return i*e*2/r.components*r.byteLength;case Ro:return i*e*2/r.components*r.byteLength;case Bc:return i*e*3/r.components*r.byteLength;case kn:return i*e*4/r.components*r.byteLength;case Co:return i*e*4/r.components*r.byteLength;case oa:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ca:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Os:case Bs:return Math.max(i,16)*Math.max(e,8)/4;case Is:case Us:return Math.max(i,8)*Math.max(e,8)/2;case ks:case zs:case Hs:case Ws:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gs:case Sa:case Vs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case js:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qs:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xs:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ks:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ys:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $s:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Zs:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Js:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qs:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case eo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case to:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case no:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case io:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ro:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ao:case so:case oo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case lo:case co:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ma:case uo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ih(i){switch(i){case fn:case Lc:return{byteLength:1,components:1};case yr:case Nc:case Hn:return{byteLength:2,components:1};case wo:case Eo:return{byteLength:2,components:4};case Gn:case Ao:case Bn:return{byteLength:4,components:1};case Ic:case Oc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:So}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=So);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function nd(){let i=null,e=!1,t=null,n=null;function r(a,s){n=i.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Oh(i){const e=new WeakMap;function t(o,d){const c=o.array,h=o.usage,l=c.byteLength,u=i.createBuffer();i.bindBuffer(d,u),i.bufferData(d,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:l}}function n(o,d,c){const h=d.array,l=d.updateRanges;if(i.bindBuffer(c,o),l.length===0)i.bufferSubData(c,0,h);else{l.sort((p,b)=>p.start-b.start);let u=0;for(let p=1;p<l.length;p++){const b=l[u],_=l[p];_.start<=b.start+b.count+1?b.count=Math.max(b.count,_.start+_.count-b.start):(++u,l[u]=_)}l.length=u+1;for(let p=0,b=l.length;p<b;p++){const _=l[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}d.clearUpdateRanges()}d.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const d=e.get(o);d&&(i.deleteBuffer(d.buffer),e.delete(o))}function s(o,d){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,d));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,d),c.version=o.version}}return{get:r,remove:a,update:s}}var Uh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bh=`#ifdef USE_ALPHAHASH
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
#endif`,kh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wh=`#ifdef USE_AOMAP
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
#endif`,Vh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jh=`#ifdef USE_BATCHING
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
#endif`,qh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$h=`#ifdef USE_IRIDESCENCE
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
#endif`,Zh=`#ifdef USE_BUMPMAP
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
#endif`,Jh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,of=`#define PI 3.141592653589793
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
} // validated`,lf=`vec3 transformedNormal = objectNormal;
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
#endif`,cf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,df=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ff="gl_FragColor = linearToOutputTexel( gl_FragColor );",pf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xf=`#ifdef USE_ENVMAP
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
#endif`,bf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vf=`#ifdef USE_ENVMAP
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
#endif`,_f=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Af=`#ifdef USE_GRADIENTMAP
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
}`,wf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ef=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Pf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Df=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nf=`PhysicalMaterial material;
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
#endif`,If=`uniform sampler2D dfgLUT;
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
}`,Of=`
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
#endif`,Uf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xf=`#if defined( USE_POINTS_UV )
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
#endif`,Kf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$f=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qf=`#ifdef USE_MORPHTARGETS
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
#endif`,ep=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,np=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sp=`#ifdef USE_NORMALMAP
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
#endif`,op=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,up=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sp=`float getShadowMask() {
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
}`,Mp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ap=`#ifdef USE_SKINNING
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
#endif`,wp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ep=`#ifdef USE_SKINNING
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
#endif`,Tp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fp=`#ifdef USE_TRANSMISSION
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
#endif`,Dp=`#ifdef USE_TRANSMISSION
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bp=`uniform sampler2D t2D;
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
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zp=`uniform float backgroundBlurriness;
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wp=`#include <common>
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
}`,Vp=`#if DEPTH_PACKING == 3200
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
}`,jp=`#define DISTANCE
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
}`,qp=`#define DISTANCE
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yp=`uniform float scale;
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
}`,$p=`uniform vec3 diffuse;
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
}`,Zp=`#include <common>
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Qp=`#define LAMBERT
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
}`,em=`#define LAMBERT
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
}`,tm=`#define MATCAP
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
}`,nm=`#define MATCAP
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
}`,im=`#define NORMAL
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
}`,rm=`#define NORMAL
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
}`,am=`#define PHONG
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
}`,sm=`#define PHONG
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
}`,om=`#define STANDARD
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
}`,lm=`#define STANDARD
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
}`,cm=`#define TOON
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
}`,dm=`#define TOON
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
}`,um=`uniform float size;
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
}`,hm=`uniform vec3 diffuse;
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
}`,fm=`#include <common>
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
}`,pm=`uniform vec3 color;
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
}`,mm=`uniform float rotation;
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
}`,gm=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Uh,alphahash_pars_fragment:Bh,alphamap_fragment:kh,alphamap_pars_fragment:zh,alphatest_fragment:Gh,alphatest_pars_fragment:Hh,aomap_fragment:Wh,aomap_pars_fragment:Vh,batching_pars_vertex:jh,batching_vertex:qh,begin_vertex:Xh,beginnormal_vertex:Kh,bsdfs:Yh,iridescence_fragment:$h,bumpmap_pars_fragment:Zh,clipping_planes_fragment:Jh,clipping_planes_pars_fragment:Qh,clipping_planes_pars_vertex:ef,clipping_planes_vertex:tf,color_fragment:nf,color_pars_fragment:rf,color_pars_vertex:af,color_vertex:sf,common:of,defaultnormal_vertex:lf,displacementmap_pars_vertex:cf,displacementmap_vertex:df,emissivemap_fragment:uf,emissivemap_pars_fragment:hf,colorspace_fragment:ff,colorspace_pars_fragment:pf,envmap_fragment:mf,envmap_common_pars_fragment:gf,envmap_pars_fragment:xf,envmap_pars_vertex:bf,envmap_physical_pars_fragment:Cf,envmap_vertex:vf,fog_vertex:_f,fog_pars_vertex:yf,fog_fragment:Sf,fog_pars_fragment:Mf,gradientmap_pars_fragment:Af,lightmap_pars_fragment:wf,lights_lambert_fragment:Ef,lights_lambert_pars_fragment:Tf,lights_pars_begin:Rf,lights_toon_fragment:Pf,lights_toon_pars_fragment:Ff,lights_phong_fragment:Df,lights_phong_pars_fragment:Lf,lights_physical_fragment:Nf,lights_physical_pars_fragment:If,lights_fragment_begin:Of,lights_fragment_maps:Uf,lights_fragment_end:Bf,lightprobes_pars_fragment:kf,logdepthbuf_fragment:zf,logdepthbuf_pars_fragment:Gf,logdepthbuf_pars_vertex:Hf,logdepthbuf_vertex:Wf,map_fragment:Vf,map_pars_fragment:jf,map_particle_fragment:qf,map_particle_pars_fragment:Xf,metalnessmap_fragment:Kf,metalnessmap_pars_fragment:Yf,morphinstance_vertex:$f,morphcolor_vertex:Zf,morphnormal_vertex:Jf,morphtarget_pars_vertex:Qf,morphtarget_vertex:ep,normal_fragment_begin:tp,normal_fragment_maps:np,normal_pars_fragment:ip,normal_pars_vertex:rp,normal_vertex:ap,normalmap_pars_fragment:sp,clearcoat_normal_fragment_begin:op,clearcoat_normal_fragment_maps:lp,clearcoat_pars_fragment:cp,iridescence_pars_fragment:dp,opaque_fragment:up,packing:hp,premultiplied_alpha_fragment:fp,project_vertex:pp,dithering_fragment:mp,dithering_pars_fragment:gp,roughnessmap_fragment:xp,roughnessmap_pars_fragment:bp,shadowmap_pars_fragment:vp,shadowmap_pars_vertex:_p,shadowmap_vertex:yp,shadowmask_pars_fragment:Sp,skinbase_vertex:Mp,skinning_pars_vertex:Ap,skinning_vertex:wp,skinnormal_vertex:Ep,specularmap_fragment:Tp,specularmap_pars_fragment:Rp,tonemapping_fragment:Cp,tonemapping_pars_fragment:Pp,transmission_fragment:Fp,transmission_pars_fragment:Dp,uv_pars_fragment:Lp,uv_pars_vertex:Np,uv_vertex:Ip,worldpos_vertex:Op,background_vert:Up,background_frag:Bp,backgroundCube_vert:kp,backgroundCube_frag:zp,cube_vert:Gp,cube_frag:Hp,depth_vert:Wp,depth_frag:Vp,distance_vert:jp,distance_frag:qp,equirect_vert:Xp,equirect_frag:Kp,linedashed_vert:Yp,linedashed_frag:$p,meshbasic_vert:Zp,meshbasic_frag:Jp,meshlambert_vert:Qp,meshlambert_frag:em,meshmatcap_vert:tm,meshmatcap_frag:nm,meshnormal_vert:im,meshnormal_frag:rm,meshphong_vert:am,meshphong_frag:sm,meshphysical_vert:om,meshphysical_frag:lm,meshtoon_vert:cm,meshtoon_frag:dm,points_vert:um,points_frag:hm,shadow_vert:fm,shadow_frag:pm,sprite_vert:mm,sprite_frag:gm},Pe={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},On={basic:{uniforms:an([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:an([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new pt(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:an([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:an([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:an([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new pt(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:an([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:an([Pe.points,Pe.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:an([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:an([Pe.common,Pe.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:an([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:an([Pe.sprite,Pe.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:an([Pe.common,Pe.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:an([Pe.lights,Pe.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};On.physical={uniforms:an([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const Qr={r:0,b:0,g:0},xm=new Lt,id=new et;id.set(-1,0,0,0,1,0,0,0,1);function bm(i,e,t,n,r,a){const s=new pt(0);let o=r===!0?0:1,d,c,h=null,l=0,u=null;function p(S){let R=S.isScene===!0?S.background:null;if(R&&R.isTexture){const M=S.backgroundBlurriness>0;R=e.get(R,M)}return R}function b(S){let R=!1;const M=p(S);M===null?m(s,o):M&&M.isColor&&(m(M,1),R=!0);const v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(S,R){const M=p(R);M&&M.isCubeTexture?(c===void 0&&(c=new Ne(new Wt(1,1,1),new Di({name:"BackgroundCubeMaterial",uniforms:rr(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,y,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xm.makeRotationFromEuler(R.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(id),c.material.toneMapped=ft.getTransfer(M.colorSpace)!==Tt,(h!==M||l!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,l=M.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(d===void 0&&(d=new Ne(new Na(2,2),new Di({name:"BackgroundMaterial",uniforms:rr(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(d)),d.material.uniforms.t2D.value=M,d.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,d.material.toneMapped=ft.getTransfer(M.colorSpace)!==Tt,M.matrixAutoUpdate===!0&&M.updateMatrix(),d.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||l!==M.version||u!==i.toneMapping)&&(d.material.needsUpdate=!0,h=M,l=M.version,u=i.toneMapping),d.layers.enableAll(),S.unshift(d,d.geometry,d.material,0,0,null))}function m(S,R){S.getRGB(Qr,Jc(i)),t.buffers.color.setClear(Qr.r,Qr.g,Qr.b,R,a)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return s},setClearColor:function(S,R=1){s.set(S),o=R,m(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,m(s,o)},render:b,addToRenderList:_,dispose:f}}function vm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null);let a=r,s=!1;function o(O,I,V,L,D){let W=!1;const k=l(O,L,V,I);a!==k&&(a=k,c(a.object)),W=p(O,L,V,D),W&&b(O,L,V,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(W||s)&&(s=!1,M(O,I,V,L),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function d(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function l(O,I,V,L){const D=L.wireframe===!0;let W=n[I.id];W===void 0&&(W={},n[I.id]=W);const k=O.isInstancedMesh===!0?O.id:0;let j=W[k];j===void 0&&(j={},W[k]=j);let N=j[V.id];N===void 0&&(N={},j[V.id]=N);let z=N[D];return z===void 0&&(z=u(d()),N[D]=z),z}function u(O){const I=[],V=[],L=[];for(let D=0;D<t;D++)I[D]=0,V[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:V,attributeDivisors:L,object:O,attributes:{},index:null}}function p(O,I,V,L){const D=a.attributes,W=I.attributes;let k=0;const j=V.getAttributes();for(const N in j)if(j[N].location>=0){const X=D[N];let Y=W[N];if(Y===void 0&&(N==="instanceMatrix"&&O.instanceMatrix&&(Y=O.instanceMatrix),N==="instanceColor"&&O.instanceColor&&(Y=O.instanceColor)),X===void 0||X.attribute!==Y||Y&&X.data!==Y.data)return!0;k++}return a.attributesNum!==k||a.index!==L}function b(O,I,V,L){const D={},W=I.attributes;let k=0;const j=V.getAttributes();for(const N in j)if(j[N].location>=0){let X=W[N];X===void 0&&(N==="instanceMatrix"&&O.instanceMatrix&&(X=O.instanceMatrix),N==="instanceColor"&&O.instanceColor&&(X=O.instanceColor));const Y={};Y.attribute=X,X&&X.data&&(Y.data=X.data),D[N]=Y,k++}a.attributes=D,a.attributesNum=k,a.index=L}function _(){const O=a.newAttributes;for(let I=0,V=O.length;I<V;I++)O[I]=0}function m(O){f(O,0)}function f(O,I){const V=a.newAttributes,L=a.enabledAttributes,D=a.attributeDivisors;V[O]=1,L[O]===0&&(i.enableVertexAttribArray(O),L[O]=1),D[O]!==I&&(i.vertexAttribDivisor(O,I),D[O]=I)}function S(){const O=a.newAttributes,I=a.enabledAttributes;for(let V=0,L=I.length;V<L;V++)I[V]!==O[V]&&(i.disableVertexAttribArray(V),I[V]=0)}function R(O,I,V,L,D,W,k){k===!0?i.vertexAttribIPointer(O,I,V,D,W):i.vertexAttribPointer(O,I,V,L,D,W)}function M(O,I,V,L){_();const D=L.attributes,W=V.getAttributes(),k=I.defaultAttributeValues;for(const j in W){const N=W[j];if(N.location>=0){let z=D[j];if(z===void 0&&(j==="instanceMatrix"&&O.instanceMatrix&&(z=O.instanceMatrix),j==="instanceColor"&&O.instanceColor&&(z=O.instanceColor)),z!==void 0){const X=z.normalized,Y=z.itemSize,Z=e.get(z);if(Z===void 0)continue;const H=Z.buffer,re=Z.type,ue=Z.bytesPerElement,Ae=re===i.INT||re===i.UNSIGNED_INT||z.gpuType===Ao;if(z.isInterleavedBufferAttribute){const se=z.data,Le=se.isInterleavedBuffer===!0?se.stride:se.itemSize,Ve=z.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let Oe=0;Oe<N.locationSize;Oe++)f(N.location+Oe,se.meshPerAttribute);O.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Oe=0;Oe<N.locationSize;Oe++)m(N.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Oe=0;Oe<N.locationSize;Oe++)R(N.location+Oe,Y/N.locationSize,re,X,Le*ue,(Ve+Y/N.locationSize*Oe)*ue,Ae)}else{if(z.isInstancedBufferAttribute){for(let se=0;se<N.locationSize;se++)f(N.location+se,z.meshPerAttribute);O.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let se=0;se<N.locationSize;se++)m(N.location+se);i.bindBuffer(i.ARRAY_BUFFER,H);for(let se=0;se<N.locationSize;se++)R(N.location+se,Y/N.locationSize,re,X,Y*ue,Y/N.locationSize*se*ue,Ae)}}else if(k!==void 0){const X=k[j];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(N.location,X);break;case 3:i.vertexAttrib3fv(N.location,X);break;case 4:i.vertexAttrib4fv(N.location,X);break;default:i.vertexAttrib1fv(N.location,X)}}}}S()}function v(){F();for(const O in n){const I=n[O];for(const V in I){const L=I[V];for(const D in L){const W=L[D];for(const k in W)h(W[k].object),delete W[k];delete L[D]}}delete n[O]}}function y(O){if(n[O.id]===void 0)return;const I=n[O.id];for(const V in I){const L=I[V];for(const D in L){const W=L[D];for(const k in W)h(W[k].object),delete W[k];delete L[D]}}delete n[O.id]}function x(O){for(const I in n){const V=n[I];for(const L in V){const D=V[L];if(D[O.id]===void 0)continue;const W=D[O.id];for(const k in W)h(W[k].object),delete W[k];delete D[O.id]}}}function w(O){for(const I in n){const V=n[I],L=O.isInstancedMesh===!0?O.id:0,D=V[L];if(D!==void 0){for(const W in D){const k=D[W];for(const j in k)h(k[j].object),delete k[j];delete D[W]}delete V[L],Object.keys(V).length===0&&delete n[I]}}}function F(){P(),s=!0,a!==r&&(a=r,c(a.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:F,resetDefaultState:P,dispose:v,releaseStatesOfGeometry:y,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function _m(i,e,t){let n;function r(d){n=d}function a(d,c){i.drawArrays(n,d,c),t.update(c,n,1)}function s(d,c,h){h!==0&&(i.drawArraysInstanced(n,d,c,h),t.update(c,n,h))}function o(d,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,n,1)}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function ym(i,e,t,n){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(x){return!(x!==kn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const w=x===Hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==fn&&x!==Bn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function d(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=d(c);h!==c&&(Qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&l===!1;t.reversedDepthBuffer===!0&&l===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:d,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:l,maxTextures:p,maxVertexTextures:b,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:S,maxVaryings:R,maxFragmentUniforms:M,maxSamples:v,samples:y}}function Sm(i){const e=this;let t=null,n=0,r=!1,a=!1;const s=new di,o=new et,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(l,u){const p=l.length!==0||u||n!==0||r;return r=u,n=l.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(l,u){t=h(l,u,0)},this.setState=function(l,u,p){const b=l.clippingPlanes,_=l.clipIntersection,m=l.clipShadows,f=i.get(l);if(!r||b===null||b.length===0||a&&!m)a?h(null):c();else{const S=a?0:n,R=S*4;let M=f.clippingState||null;d.value=M,M=h(b,u,R,p);for(let v=0;v!==R;++v)M[v]=t[v];f.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){d.value!==t&&(d.value=t,d.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(l,u,p,b){const _=l!==null?l.length:0;let m=null;if(_!==0){if(m=d.value,b!==!0||m===null){const f=p+_*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<f)&&(m=new Float32Array(f));for(let R=0,M=p;R!==_;++R,M+=4)s.copy(l[R]).applyMatrix4(S,o),s.normal.toArray(m,M),m[M+3]=s.constant}d.value=m,d.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}class Uo extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Yc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Wt(5,5,5),a=new Di({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Ji});a.uniforms.tEquirect.value=t;const s=new Ne(r,a),o=t.minFilter;return t.minFilter===hi&&(t.minFilter=ln),new mo(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}}const Cl=256,Mm=3,Am=20,rd=256,ad=16,wm=3,Em=new q,Tm=new pt;class Ra{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mo(1,10,null),this._boxMesh=new Ne(new Wt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){const{size:s=256,position:o=Em}=a,d=this._renderer;this._setSize(s);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const l=d.autoClear,u=d.autoClearColor,p=d.autoClearDepth,b=d.autoClearStencil,_=e.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,_===null&&(e.background=d.getClearColor(Tm));const m=new mo(n,r,h);return m.position.copy(o),m.update(d,e),d.autoClear=l,d.autoClearColor=u,d.autoClearDepth=p,d.autoClearStencil=b,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cl,Yu(e))}_fromTexture(e,t){e.mapping===tr||e.mapping===_r?this._setSize(e.image.length===0?Cl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Pl(e,!1,!1),n=Math.log2(e)-Mm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=e,a.activeMipmapLevel=t;const s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===tr||e.mapping===_r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Rm(),this._integrationMaterial=Cm());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/ad);for(let s=0;s<=n;s++){const o=Ra.lodToRoughness(s,n);if(s>n-wm)a.roughness.value=o,this._renderCube(e,s,this._integrationMaterial);else{const d=o>0?Math.log2(t)+.5*Math.log2(6/(rd*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=d,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Pm());const n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(a,0,n)}}function Pl(i,e,t){return new Uo(i,{minFilter:hi,generateMipmaps:e,type:Hn,colorSpace:Aa,depthBuffer:t})}function Rr(i,e,t){return new Di({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:cn,blending:Ji,depthTest:!1,depthWrite:!1})}function Rm(){return Rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rd}u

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
	`)}function Cm(){return Rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ad}},`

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
	`)}function Pm(){return Rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Am}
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
	`)}function Fl(){return Rr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dl(){return Rr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Fm(i){let e=new WeakMap,t=new WeakMap,n=null;function r(u,p=!1){return u==null?null:p?s(u):a(u)}function a(u){if(u&&u.isTexture){const p=u.mapping;if(p===Ga||p===Ha)if(e.has(u)){const b=e.get(u).texture;return o(b,u.mapping)}else{const b=u.image;if(b&&b.height>0){const _=new Uo(b.height);return _.fromEquirectangularTexture(i,u),e.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const p=u.mapping,b=p===Ga||p===Ha,_=p===tr||p===_r;if(b||_){let m=t.get(u);const f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new Ra(i)),m=b?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const S=u.image;return b&&S&&S.height>0||_&&S&&d(S)?(n===null&&(n=new Ra(i)),m=b?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===Ga?u.mapping=tr:p===Ha&&(u.mapping=_r),u}function d(u){let p=0;const b=6;for(let _=0;_<b;_++)u[_]!==void 0&&p++;return p===b}function c(u){const p=u.target;p.removeEventListener("dispose",c);const b=e.get(p);b!==void 0&&(e.delete(p),b.dispose())}function h(u){const p=u.target;p.removeEventListener("dispose",h);const b=t.get(p);b!==void 0&&(t.delete(p),b.dispose())}function l(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:l}}function Dm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&ua("WebGLRenderer: "+n+" extension not supported."),r}}}function Lm(i,e,t,n){const r={},a=new WeakMap,s=new FinalizationRegistry(b=>delete r[b]);function o(b){d(b.target)}function d(b){b.index!==null&&e.remove(b.index);for(const m in b.attributes)e.remove(b.attributes[m]);b.removeEventListener("dispose",o),delete r[b.id],s.unregister(b);const _=a.get(b);_&&(e.remove(_),a.delete(b)),n.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,t.memory.geometries--}function c(b,_){return r[_.id]!==void 0||(_.addEventListener("dispose",o),r[_.id]=new WeakRef(_),s.register(_,_.id,_),t.memory.geometries++),_}function h(b){const _=b.attributes;for(const m in _)e.update(_[m],i.ARRAY_BUFFER)}function l(b){const _=b.index,m=b.attributes.position;let f=0;if(m===void 0)return;const S=_!==null?_.array.length:m.array.length/3-1,R=m.count>=65535?Kc:Xc,M=new R(Math.ceil(S/3)*6,1),v=M.array;if(_!==null){const x=_.array;f=_.version;for(let w=0,F=0;w<S;w+=3){const P=x[w+0],O=x[w+1],I=x[w+2];v[F++]=P,v[F++]=O,v[F++]=O,v[F++]=I,v[F++]=I,v[F++]=P}}else{f=m.version;for(let x=0,w=0;x<S;x+=3){const F=x+0,P=x+1,O=x+2;v[w++]=F,v[w++]=P,v[w++]=P,v[w++]=O,v[w++]=O,v[w++]=F}}M.version=f;const y=a.get(b);y&&e.remove(y),a.set(b,M)}function u(b){const _=a.get(b);if(_){const m=b.index;m!==null&&_.version<m.version&&l(b)}else l(b);return a.get(b)}function p(){for(const b in r){const _=r[b].deref();_!==void 0&&d(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function Nm(i,e,t){let n;function r(l){n=l}let a,s;function o(l){a=l.type,s=l.bytesPerElement}function d(l,u){i.drawElements(n,u,a,l*s),t.update(u,n,1)}function c(l,u,p){p!==0&&(i.drawElementsInstanced(n,u,a,l*s,p),t.update(u,n,p))}function h(l,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,a,l,0,p);let _=0;for(let m=0;m<p;m++)_+=u[m];t.update(_,n,1)}this.setMode=r,this.setIndex=o,this.render=d,this.renderInstances=c,this.renderMultiDraw=h}function Im(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,s,o){switch(t.calls++,s){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:Mt("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Om(i,e,t){const n=new WeakMap,r=new Ot;function a(s,o,d){const c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,l=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==l){let F=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let R=0;p===!0&&(R=1),b===!0&&(R=2),_===!0&&(R=3);let M=o.attributes.position.count*R,v=1;M>e.maxTextureSize&&(v=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const y=new Float32Array(M*v*4*l),x=new Vc(y,M,v,l);x.type=Bn,x.needsUpdate=!0;const w=R*4;for(let P=0;P<l;P++){const O=m[P],I=f[P],V=S[P],L=M*v*4*P;for(let D=0;D<O.count;D++){const W=D*w;p===!0&&(r.fromBufferAttribute(O,D),y[L+W+0]=r.x,y[L+W+1]=r.y,y[L+W+2]=r.z,y[L+W+3]=0),b===!0&&(r.fromBufferAttribute(I,D),y[L+W+4]=r.x,y[L+W+5]=r.y,y[L+W+6]=r.z,y[L+W+7]=0),_===!0&&(r.fromBufferAttribute(V,D),y[L+W+8]=r.x,y[L+W+9]=r.y,y[L+W+10]=r.z,y[L+W+11]=V.itemSize===4?r.w:1)}}u={count:l,texture:x,size:new Ye(M,v)},n.set(o,u),o.addEventListener("dispose",F)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)d.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const b=o.morphTargetsRelative?1:1-p;d.getUniforms().setValue(i,"morphTargetBaseInfluence",b),d.getUniforms().setValue(i,"morphTargetInfluences",c)}d.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function Um(i,e,t,n,r){let a=new WeakMap;function s(c){const h=r.render.frame,l=c.geometry,u=e.get(c,l);if(a.get(u)!==h&&(e.update(u),a.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",d)===!1&&c.addEventListener("dispose",d),a.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const p=c.skeleton;a.get(p)!==h&&(p.update(),a.set(p,h))}return u}function o(){a=new WeakMap}function d(c){const h=c.target;h.removeEventListener("dispose",d),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:o}}const Bm={[Ec]:"LINEAR_TONE_MAPPING",[Tc]:"REINHARD_TONE_MAPPING",[Rc]:"CINEON_TONE_MAPPING",[Mo]:"ACES_FILMIC_TONE_MAPPING",[Pc]:"AGX_TONE_MAPPING",[Fc]:"NEUTRAL_TONE_MAPPING",[Cc]:"CUSTOM_TONE_MAPPING"};function km(i,e,t,n,r,a){const s=new zn(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,d=null,c=null;const h=new dn;h.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Et([0,2,0,0,2,0],2));const l=new Rh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ne(h,l),p=new td(-1,1,1,-1,0,1);let b=null,_=null,m=!1,f,S=null,R=[],M=!1;this.setSize=function(v,y){s.setSize(v,y),o!==null&&o.setSize(v,y),d!==null&&d.setSize(v,y);for(let x=0;x<R.length;x++){const w=R[x];w.setSize&&w.setSize(v,y)}},this.setEffects=function(v){R=v,M=R.length>0&&R[0].isRenderPass===!0;const y=s.width,x=s.height;R.length>0&&o===null&&(o=new zn(y,x,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),d=new zn(y,x,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));const w=r===!0&&R.some(F=>F.needsDepthTexture===!0);w!==(s.depthTexture!==null)&&(w===!0&&c===null&&(c=new ir(y,x),a===!0&&(c.format=fi,c.type=nr)),s.dispose(),s.depthTexture=w?c:null,s.resolveDepthBuffer=w,s.storeMultisampledDepthBuffer=w);for(let F=0;F<R.length;F++){const P=R[F];P.setSize&&P.setSize(y,x),w&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(v,y){if(m||v.toneMapping===Qn&&R.length===0)return!1;if(S=y,y!==null){const x=y.width,w=y.height;(s.width!==x||s.height!==w)&&this.setSize(x,w)}return M===!1&&v.setRenderTarget(s),f=v.toneMapping,v.toneMapping=Qn,!0},this.hasRenderPass=function(){return M},this.end=function(v,y){v.toneMapping=f,m=!0;let x=s,w=o;for(let F=0;F<R.length;F++){const P=R[F];P.enabled!==!1&&(P.render(v,w,x,y),P.needsSwap!==!1&&(x=w,w=w===o?d:o))}if(b!==v.outputColorSpace||_!==v.toneMapping){b=v.outputColorSpace,_=v.toneMapping,l.defines={},ft.getTransfer(b)===Tt&&(l.defines.SRGB_TRANSFER="");const F=Bm[_];F&&(l.defines[F]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=x.texture,v.setRenderTarget(S),v.render(u,p),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),d!==null&&d.dispose(),h.dispose(),l.dispose()}}const sd=new sn,od=new ir(1,1),ld=new $c(1),cd=new Vc,dd=new ih,ud=new Yc,Ll=[],Nl=[],Il=new Float32Array(16),Ol=new Float32Array(9),Ul=new Float32Array(4);function ar(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let a=Ll[r];if(a===void 0&&(a=new Float32Array(r),Ll[r]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(a,o)}return a}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ia(i,e){let t=Nl[e];t===void 0&&(t=new Int32Array(e),Nl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Gm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function Hm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function Wm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function Vm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Vt(t,n))return;Ul.set(n),i.uniformMatrix2fv(this.addr,!1,Ul),jt(t,n)}}function jm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Vt(t,n))return;Ol.set(n),i.uniformMatrix3fv(this.addr,!1,Ol),jt(t,n)}}function qm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Vt(t,n))return;Il.set(n),i.uniformMatrix4fv(this.addr,!1,Il),jt(t,n)}}function Xm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Km(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function Ym(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function $m(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function Zm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Jm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function Qm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function eg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function Oa(i){return i.version===0&&(i.compareFunction=Hc,i.needsUpdate=!0),i}function tg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_2D_SHADOW?a=Oa(od):a=sd,t.setTexture2D(e||a,r)}function ng(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||dd,r)}function ig(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Oa(ld):a=ud,t.setTextureCube(e||a,r)}function rg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||cd,r)}function ag(i){switch(i){case 5126:return zm;case 35664:return Gm;case 35665:return Hm;case 35666:return Wm;case 35674:return Vm;case 35675:return jm;case 35676:return qm;case 5124:case 35670:return Xm;case 35667:case 35671:return Km;case 35668:case 35672:return Ym;case 35669:case 35673:return $m;case 5125:return Zm;case 36294:return Jm;case 36295:return Qm;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return rg}}function sg(i,e){i.uniform1fv(this.addr,e)}function og(i,e){const t=ar(e,this.size,2);i.uniform2fv(this.addr,t)}function lg(i,e){const t=ar(e,this.size,3);i.uniform3fv(this.addr,t)}function cg(i,e){const t=ar(e,this.size,4);i.uniform4fv(this.addr,t)}function dg(i,e){const t=ar(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ug(i,e){const t=ar(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function hg(i,e){const t=ar(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function fg(i,e){i.uniform1iv(this.addr,e)}function pg(i,e){i.uniform2iv(this.addr,e)}function mg(i,e){i.uniform3iv(this.addr,e)}function gg(i,e){i.uniform4iv(this.addr,e)}function xg(i,e){i.uniform1uiv(this.addr,e)}function bg(i,e){i.uniform2uiv(this.addr,e)}function vg(i,e){i.uniform3uiv(this.addr,e)}function _g(i,e){i.uniform4uiv(this.addr,e)}function yg(i,e,t){const n=this.cache,r=e.length,a=Ia(t,r);Vt(n,a)||(i.uniform1iv(this.addr,a),jt(n,a));let s;this.type===i.SAMPLER_2D_SHADOW?s=Oa(od):s=sd;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function Sg(i,e,t){const n=this.cache,r=e.length,a=Ia(t,r);Vt(n,a)||(i.uniform1iv(this.addr,a),jt(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||dd,a[s])}function Mg(i,e,t){const n=this.cache,r=e.length,a=Ia(t,r);Vt(n,a)||(i.uniform1iv(this.addr,a),jt(n,a));let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Oa(ld):s=ud;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||s,a[o])}function Ag(i,e,t){const n=this.cache,r=e.length,a=Ia(t,r);Vt(n,a)||(i.uniform1iv(this.addr,a),jt(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||cd,a[s])}function wg(i){switch(i){case 5126:return sg;case 35664:return og;case 35665:return lg;case 35666:return cg;case 35674:return dg;case 35675:return ug;case 35676:return hg;case 5124:case 35670:return fg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return xg;case 36294:return bg;case 36295:return vg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return Ag}}class Eg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ag(t.type)}}class Tg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wg(t.type)}}class Rg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let a=0,s=r.length;a!==s;++a){const o=r[a];o.setValue(e,t[o.id],n)}}}const bs=/(\w+)(\])?(\[|\.)?/g;function Bl(i,e){i.seq.push(e),i.map[e.id]=e}function Cg(i,e,t){const n=i.name,r=n.length;for(bs.lastIndex=0;;){const a=bs.exec(n),s=bs.lastIndex;let o=a[1];const d=a[2]==="]",c=a[3];if(d&&(o=o|0),c===void 0||c==="["&&s+2===r){Bl(t,c===void 0?new Eg(o,i,e):new Tg(o,i,e));break}else{let l=t.map[o];l===void 0&&(l=new Rg(o),Bl(t,l)),t=l}}}class ha{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=e.getActiveUniform(t,s),d=e.getUniformLocation(t,o.name);Cg(o,d,this)}const r=[],a=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){const a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){const o=t[a],d=n[o.id];d.needsUpdate!==!1&&o.setValue(e,d.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,a=e.length;r!==a;++r){const s=e[r];s.id in t&&n.push(s)}return n}}function kl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Pg=37297;let Fg=0;function Dg(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){const o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}const zl=new et;function Lg(i){ft._getMatrix(zl,ft.workingColorSpace,i);const e=`mat3( ${zl.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case wa:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Gl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+Dg(i.getShaderSource(e),o)}else return a}function Ng(i,e){const t=Lg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Ig={[Ec]:"Linear",[Tc]:"Reinhard",[Rc]:"Cineon",[Mo]:"ACESFilmic",[Pc]:"AgX",[Fc]:"Neutral",[Cc]:"Custom"};function Og(i,e){const t=Ig[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ea=new q;function Ug(){ft.getLuminanceCoefficients(ea);const i=ea.x.toFixed(4),e=ea.y.toFixed(4),t=ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function kg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const a=i.getActiveAttrib(e,r),s=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function fr(i){return i!==""}function Hl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Gg=/^[ \t]*#include +<([\w\d./]+)>/gm;function go(i){return i.replace(Gg,Hg)}function Hg(i,e){const t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return go(t)}const Wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vl(i){return i.replace(Wg,Vg)}function Vg(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function jl(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const jg={[sa]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function qg(i){return jg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Xg={[_r]:"ENVMAP_MODE_REFRACTION"};function Kg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Xg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Yg={[wc]:"ENVMAP_BLENDING_MULTIPLY",[Du]:"ENVMAP_BLENDING_MIX",[Lu]:"ENVMAP_BLENDING_ADD"};function $g(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Yg[i.combine]||"ENVMAP_BLENDING_NONE"}function Zg(i,e,t,n){const r=i.getContext(),a=t.defines;let s=t.vertexShader,o=t.fragmentShader;const d=qg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Kg(t),l=$g(t),u=Bg(t),p=kg(a),b=r.createProgram();let _,m,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(fr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(fr).join(`
`),m.length>0&&(m+=`
`)):(_=[jl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),m=[jl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+l:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?st.tonemapping_pars_fragment:"",t.toneMapping!==Qn?Og("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Ng("linearToOutputTexel",t.outputColorSpace),Ug(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fr).join(`
`)),s=go(s),s=Hl(s,t),s=Wl(s,t),o=go(o),o=Hl(o,t),o=Wl(o,t),s=Vl(s),o=Vl(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===il?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=f+_+s,R=f+m+o,M=kl(r,r.VERTEX_SHADER,S),v=kl(r,r.FRAGMENT_SHADER,R);r.attachShader(b,M),r.attachShader(b,v),t.index0AttributeName!==void 0?r.bindAttribLocation(b,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(b,0,"position"),r.linkProgram(b);function y(P){if(i.debug.checkShaderErrors){const O=r.getProgramInfoLog(b)||"",I=r.getShaderInfoLog(M)||"",V=r.getShaderInfoLog(v)||"",L=O.trim(),D=I.trim(),W=V.trim();let k=!0,j=!0;if(r.getProgramParameter(b,r.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,b,M,v);else{const N=Gl(r,M,"vertex"),z=Gl(r,v,"fragment");Mt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(b,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+N+`
`+z)}else L!==""?Qe("WebGLProgram: Program Info Log:",L):(D===""||W==="")&&(j=!1);j&&(P.diagnostics={runnable:k,programLog:L,vertexShader:{log:D,prefix:_},fragmentShader:{log:W,prefix:m}})}r.deleteShader(M),r.deleteShader(v),x=new ha(r,b),w=zg(r,b)}let x;this.getUniforms=function(){return x===void 0&&y(this),x};let w;this.getAttributes=function(){return w===void 0&&y(this),w};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(b,Pg)),F},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fg++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=M,this.fragmentShader=v,this}let Jg=0;class Qg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new e0(e),t.set(e,n)),n}}class e0{constructor(e){this.id=Jg++,this.code=e,this.usedTimes=0}}function t0(i){return i===Fi||i===Sa||i===Ma}function n0(i,e,t,n,r,a){const s=new jc,o=new Qg,d=new Set,c=[],h=new Map,l=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return d.add(x),x===0?"uv":`uv${x}`}function b(x,w,F,P,O,I){const V=P.fog,L=O.geometry,D=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||D,W),j=u[x.type];let N=n.precision;x.precision!==null&&(N=n.getMaxPrecision(x.precision),N!==x.precision&&Qe("WebGLProgram.getParameters:",x.precision,"not supported, using",N,"instead."));const z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,X=z!==void 0?z.length:0;let Y=0;L.morphAttributes.position!==void 0&&(Y=1),L.morphAttributes.normal!==void 0&&(Y=2),L.morphAttributes.color!==void 0&&(Y=3);let Z,H,re,ue;if(j){const Re=On[j];Z=Re.vertexShader,H=Re.fragmentShader}else{Z=x.vertexShader,H=x.fragmentShader;const Re=o.getVertexShaderStage(x),yt=o.getFragmentShaderStage(x);o.update(x,Re,yt),re=Re.id,ue=yt.id}const Ae=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),Le=O.isInstancedMesh===!0,Ve=O.isBatchedMesh===!0,Oe=!!x.map,Je=!!x.matcap,at=!!k,$e=at&&k.isPMREMTexture===!0,mt=!!x.aoMap,_t=!!x.lightMap,At=!!x.bumpMap&&x.wireframe===!1,gt=!!x.normalMap,ce=!!x.displacementMap,Te=!!x.emissiveMap,nt=!!x.metalnessMap,De=!!x.roughnessMap,ye=x.anisotropy>0,U=x.clearcoat>0,Ce=x.diffuseRoughness>0,Ue=x.dispersion>0,qe=x.retroreflectivity>0,de=x.iridescence>0,Ze=x.sheen>0,me=x.transmission>0,Be=ye&&!!x.anisotropyMap,C=U&&!!x.clearcoatMap,A=U&&!!x.clearcoatNormalMap,K=U&&!!x.clearcoatRoughnessMap,he=Ce&&!!x.diffuseRoughnessMap,le=de&&!!x.iridescenceMap,be=de&&!!x.iridescenceThicknessMap,Me=Ze&&!!x.sheenColorMap,ie=Ze&&!!x.sheenRoughnessMap,ae=!!x.specularMap,ve=!!x.specularColorMap,B=!!x.specularIntensityMap,ee=me&&!!x.transmissionMap,$=me&&!!x.thicknessMap,Se=!!x.gradientMap,ge=!!x.alphaMap,_e=x.alphaTest>0,je=!!x.alphaHash,rt=!!x.extensions;let pe=Qn;x.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(pe=i.toneMapping);const Ke=$e?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,it={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Z,fragmentShader:H,defines:x.defines,customVertexShaderID:re,customFragmentShaderID:ue,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:N,batching:Ve,batchingColor:Ve&&O._colorsTexture!==null,instancing:Le,instancingColor:Le&&O.instanceColor!==null,instancingMorph:Le&&O.morphTexture!==null,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Oe,matcap:Je,envMap:at,envMapMode:at&&k.mapping,envMapPMREM:$e,envMapMaxLod:$e?Ke.length-1:null,envMapSize:$e?Ke[0].width:null,aoMap:mt,lightMap:_t,bumpMap:At,normalMap:gt,displacementMap:ce,emissiveMap:Te,normalMapObjectSpace:gt&&x.normalMapType===Ou,normalMapTangentSpace:gt&&x.normalMapType===ho,packedNormalMap:gt&&x.normalMapType===ho&&t0(x.normalMap.format),metalnessMap:nt,roughnessMap:De,anisotropy:ye,anisotropyMap:Be,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:A,clearcoatRoughnessMap:K,diffuseRoughness:Ce,diffuseRoughnessMap:he,dispersion:Ue,retroreflection:qe,iridescence:de,iridescenceMap:le,iridescenceThicknessMap:be,sheen:Ze,sheenColorMap:Me,sheenRoughnessMap:ie,specularMap:ae,specularColorMap:ve,specularIntensityMap:B,transmission:me,transmissionMap:ee,thicknessMap:$,gradientMap:Se,opaque:x.transparent===!1&&x.blending===pr&&x.alphaToCoverage===!1,alphaMap:ge,alphaTest:_e,alphaHash:je,combine:x.combine,mapUv:Oe&&p(x.map.channel),aoMapUv:mt&&p(x.aoMap.channel),lightMapUv:_t&&p(x.lightMap.channel),bumpMapUv:At&&p(x.bumpMap.channel),normalMapUv:gt&&p(x.normalMap.channel),displacementMapUv:ce&&p(x.displacementMap.channel),emissiveMapUv:Te&&p(x.emissiveMap.channel),metalnessMapUv:nt&&p(x.metalnessMap.channel),roughnessMapUv:De&&p(x.roughnessMap.channel),anisotropyMapUv:Be&&p(x.anisotropyMap.channel),clearcoatMapUv:C&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:le&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:ie&&p(x.sheenRoughnessMap.channel),specularMapUv:ae&&p(x.specularMap.channel),specularColorMapUv:ve&&p(x.specularColorMap.channel),specularIntensityMapUv:B&&p(x.specularIntensityMap.channel),transmissionMapUv:ee&&p(x.transmissionMap.channel),thicknessMapUv:$&&p(x.thicknessMap.channel),alphaMapUv:ge&&p(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(gt||ye),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!L.attributes.uv&&(Oe||ge),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&gt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:se,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:Y,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:I.filter(Re=>Re.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:Oe&&x.map.isVideoTexture===!0&&ft.getTransfer(x.map.colorSpace)===Tt,decodeVideoTextureEmissive:Te&&x.emissiveMap.isVideoTexture===!0&&ft.getTransfer(x.emissiveMap.colorSpace)===Tt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===En,flipSided:x.side===cn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:rt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&x.extensions.multiDraw===!0||Ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return it.vertexUv1s=d.has(1),it.vertexUv2s=d.has(2),it.vertexUv3s=d.has(3),d.clear(),it}function _(x){const w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(const F in x.defines)w.push(F),w.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(m(w,x),f(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function f(x,w){s.disableAll(),w.instancing&&s.enable(0),w.instancingColor&&s.enable(1),w.instancingMorph&&s.enable(2),w.matcap&&s.enable(3),w.envMap&&s.enable(4),w.normalMapObjectSpace&&s.enable(5),w.normalMapTangentSpace&&s.enable(6),w.clearcoat&&s.enable(7),w.iridescence&&s.enable(8),w.alphaTest&&s.enable(9),w.vertexColors&&s.enable(10),w.vertexAlphas&&s.enable(11),w.vertexUv1s&&s.enable(12),w.vertexUv2s&&s.enable(13),w.vertexUv3s&&s.enable(14),w.vertexTangents&&s.enable(15),w.anisotropy&&s.enable(16),w.alphaHash&&s.enable(17),w.batching&&s.enable(18),w.dispersion&&s.enable(19),w.retroreflection&&s.enable(24),w.diffuseRoughness&&s.enable(25),w.batchingColor&&s.enable(20),w.gradientMap&&s.enable(21),w.packedNormalMap&&s.enable(22),w.vertexNormals&&s.enable(23),x.push(s.mask),s.disableAll(),w.fog&&s.enable(0),w.useFog&&s.enable(1),w.flatShading&&s.enable(2),w.logarithmicDepthBuffer&&s.enable(3),w.reversedDepthBuffer&&s.enable(4),w.skinning&&s.enable(5),w.morphTargets&&s.enable(6),w.morphNormals&&s.enable(7),w.morphColors&&s.enable(8),w.premultipliedAlpha&&s.enable(9),w.shadowMapEnabled&&s.enable(10),w.doubleSided&&s.enable(11),w.flipSided&&s.enable(12),w.useDepthPacking&&s.enable(13),w.dithering&&s.enable(14),w.transmission&&s.enable(15),w.sheen&&s.enable(16),w.opaque&&s.enable(17),w.pointsUvs&&s.enable(18),w.decodeVideoTexture&&s.enable(19),w.decodeVideoTextureEmissive&&s.enable(20),w.alphaToCoverage&&s.enable(21),w.numLightProbeGrids>0&&s.enable(22),w.hasPositionAttribute&&s.enable(23),x.push(s.mask)}function S(x){const w=u[x.type];let F;if(w){const P=On[w];F=wh.clone(P.uniforms)}else F=x.uniforms;return F}function R(x,w){let F=h.get(w);return F!==void 0?++F.usedTimes:(F=new Zg(i,w,x,r),c.push(F),h.set(w,F)),F}function M(x){if(--x.usedTimes===0){const w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function v(x){o.remove(x)}function y(){o.dispose()}return{getParameters:b,getProgramCacheKey:_,getUniforms:S,acquireProgram:R,releaseProgram:M,releaseShaderCache:v,programs:c,dispose:y}}function i0(){let i=new WeakMap;function e(s){return i.has(s)}function t(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function r(s,o,d){i.get(s)[o]=d}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:a}}function r0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ql(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xl(){const i=[];let e=0;const t=[],n=[],r=[];function a(){e=0,t.length=0,n.length=0,r.length=0}function s(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,b,_,m,f){let S=i[e];return S===void 0?(S={id:u.id,object:u,geometry:p,material:b,materialVariant:s(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:f},i[e]=S):(S.id=u.id,S.object=u,S.geometry=p,S.material=b,S.materialVariant=s(u),S.groupOrder=_,S.renderOrder=u.renderOrder,S.z=m,S.group=f),e++,S}function d(u,p,b,_,m,f,S){S.reversedDepth===!0&&(m=-m);const R=o(u,p,b,_,m,f);b.transmission>0?n.push(R):b.transparent===!0?r.push(R):t.push(R)}function c(u,p,b,_,m,f){const S=o(u,p,b,_,m,f);b.transmission>0?n.unshift(S):b.transparent===!0?r.unshift(S):t.unshift(S)}function h(u,p){t.length>1&&t.sort(u||r0),n.length>1&&n.sort(p||ql),r.length>1&&r.sort(p||ql)}function l(){for(let u=e,p=i.length;u<p;u++){const b=i[u];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:t,transmissive:n,transparent:r,init:a,push:d,unshift:c,finish:l,sort:h}}function a0(){let i=new WeakMap;function e(n,r){const a=i.get(n);let s;return a===void 0?(s=new Xl,i.set(n,[s])):r>=a.length?(s=new Xl,a.push(s)):s=a[r],s}function t(){i=new WeakMap}return{get:e,dispose:t}}function s0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new pt};break;case"SpotLight":t={position:new q,direction:new q,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":t={color:new pt,position:new q,halfWidth:new q,halfHeight:new q};break}return i[e.id]=t,t}}}function o0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let l0=0;function c0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function d0(i){const e=new s0,t=o0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new q);const r=new q,a=new Lt,s=new Lt;function o(c){let h=0,l=0,u=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let p=0,b=0,_=0,m=0,f=0,S=0,R=0,M=0,v=0,y=0,x=0,w=0,F=0,P=0;c.sort(c0);for(let I=0,V=c.length;I<V;I++){const L=c[I],D=L.color,W=L.intensity,k=L.distance;let j=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Fi?j=L.shadow.map.texture:j=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=D.r*W,l+=D.g*W,u+=D.b*W;else if(L.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(L.sh.coefficients[N],W);P++}else if(L.isSunLight){const N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const z=L.shadow,X=t.get(L);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[b]=X,n.sunShadowMap[b]=j;const Y=z.getViewportCount();for(let Z=0;Z<Y;Z++)n.sunShadowMatrix[_+Z]=z.getMatrix(Z),n.sunShadowCascade[_+Z]=z._cascadeData[Z];_+=Y,b++}n.sun[p]=N,p++}else if(L.isDirectionalLight){const N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const z=L.shadow,X=t.get(L);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=L.shadow.matrix,v++}n.directional[m]=N,m++}else if(L.isSpotLight){const N=e.get(L);N.position.setFromMatrixPosition(L.matrixWorld),N.color.copy(D).multiplyScalar(W),N.distance=k,N.coneCos=Math.cos(L.angle),N.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),N.decay=L.decay,n.spot[S]=N;const z=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,z.updateMatrices(L),L.castShadow&&F++),n.spotLightMatrix[S]=z.matrix,L.castShadow){const X=t.get(L);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,n.spotShadow[S]=X,n.spotShadowMap[S]=j,x++}S++}else if(L.isRectAreaLight){const N=e.get(L);N.color.copy(D).multiplyScalar(W),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),n.rectArea[R]=N,R++}else if(L.isPointLight){const N=e.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),N.distance=L.distance,N.decay=L.decay,L.castShadow){const z=L.shadow,X=t.get(L);X.shadowIntensity=z.intensity,X.shadowBias=z.bias,X.shadowNormalBias=z.normalBias,X.shadowRadius=z.radius,X.shadowMapSize=z.mapSize,X.shadowCameraNear=z.camera.near,X.shadowCameraFar=z.camera.far,n.pointShadow[f]=X,n.pointShadowMap[f]=j,n.pointShadowMatrix[f]=L.shadow.matrix,y++}n.point[f]=N,f++}else if(L.isHemisphereLight){const N=e.get(L);N.skyColor.copy(L.color).multiplyScalar(W),N.groundColor.copy(L.groundColor).multiplyScalar(W),n.hemi[M]=N,M++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=l,n.ambient[2]=u;const O=n.hash;(O.sunLength!==p||O.directionalLength!==m||O.pointLength!==f||O.spotLength!==S||O.rectAreaLength!==R||O.hemiLength!==M||O.numSunShadows!==b||O.numDirectionalShadows!==v||O.numPointShadows!==y||O.numSpotShadows!==x||O.numSpotMaps!==w||O.numLightProbes!==P)&&(n.sun.length=p,n.directional.length=m,n.spot.length=S,n.rectArea.length=R,n.point.length=f,n.hemi.length=M,n.sunShadow.length=b,n.sunShadowMap.length=b,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-F,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=P,O.sunLength=p,O.directionalLength=m,O.pointLength=f,O.spotLength=S,O.rectAreaLength=R,O.hemiLength=M,O.numSunShadows=b,O.numDirectionalShadows=v,O.numPointShadows=y,O.numSpotShadows=x,O.numSpotMaps=w,O.numLightProbes=P,n.version=l0++)}function d(c,h){let l=0,u=0,p=0,b=0,_=0,m=0;const f=h.matrixWorldInverse;for(let S=0,R=c.length;S<R;S++){const M=c[S];if(M.isSunLight){const v=n.sun[l];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(f),l++}else if(M.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(f),u++}else if(M.isSpotLight){const v=n.spot[b];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(f),b++}else if(M.isRectAreaLight){const v=n.rectArea[_];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(f),s.identity(),a.copy(M.matrixWorld),a.premultiply(f),s.extractRotation(a),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),_++}else if(M.isPointLight){const v=n.point[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){const v=n.hemi[m];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(f),m++}}}return{setup:o,setupView:d,state:n}}function Kl(i){const e=new d0(i),t=[],n=[],r=[];function a(l){h.camera=l,t.length=0,n.length=0,r.length=0}function s(l){l.isLightProbeGrid?r.push(l):t.push(l)}function o(l){n.push(l)}function d(){e.setup(t),r.sort((l,u)=>l.priority-u.priority||l.id-u.id)}function c(l){e.setupView(t,l)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:d,setupLightsView:c,pushLight:s,pushShadow:o}}function u0(i){let e=new WeakMap;function t(r,a=0){const s=e.get(r);let o;return s===void 0?(o=new Kl(i),e.set(r,[o])):a>=s.length?(o=new Kl(i),s.push(o)):o=s[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const h0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f0=`uniform sampler2D shadow_pass;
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
}`,p0=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],m0=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Yl=new Lt,ur=new q,vs=new q;function g0(i,e,t){let n=new Mr;const r=new Ye,a=new Ye,s=new Ot,o=new Ch,d=new Ph,c={},h=t.maxTextureSize,l={[Pi]:cn,[cn]:Pi,[En]:En},u=new Di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:h0,fragmentShader:f0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const b=new dn;b.setAttribute("position",new Ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ne(b,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sa;let f=this.type;this.render=function(y,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Sc&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sa);const F=i.getRenderTarget(),P=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ji),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const V=f!==this.type;V&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(D=>D.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,D=y.length;L<D;L++){const W=y[L],k=W.shadow;if(k===void 0){Qe("WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const j=k.getFrameExtents();r.multiply(j),a.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/j.x),r.x=a.x*j.x,k.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/j.y),r.y=a.y*j.y,k.mapSize.y=a.y));const N=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=N,k.map===null||V===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===hr){if(W.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new zn(r.x,r.y,{format:Fi,type:Hn,minFilter:ln,magFilter:ln,generateMipmaps:!1}),k.map.texture.name=W.name+".shadowMap",k.map.depthTexture=new ir(r.x,r.y,Bn),k.map.depthTexture.name=W.name+".shadowMapDepth",k.map.depthTexture.format=gi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Zt,k.map.depthTexture.magFilter=Zt}else W.isPointLight?(k.map=new Uo(r.x),k.map.depthTexture=new $c(r.x,Gn)):(k.map=new zn(r.x,r.y),k.map.depthTexture=new ir(r.x,r.y,Gn)),k.map.depthTexture.name=W.name+".shadowMap",k.map.depthTexture.format=gi,this.type===sa?(k.map.depthTexture.compareFunction=N?Gc:zc,k.map.depthTexture.minFilter=ln,k.map.depthTexture.magFilter=ln):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Zt,k.map.depthTexture.magFilter=Zt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);const z=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();W.isPointLight!==!0&&k.updateMatrices(W,w);const X=k.camera.layers.mask&4294967294?k.camera.layers:w.layers;for(let Y=0;Y<z;Y++){const Z=k.getCamera(Y);if(W.isPointLight){const H=k.camera,re=k.matrix,ue=W.distance||H.far;ue!==H.far&&(H.far=ue,H.updateProjectionMatrix()),ur.setFromMatrixPosition(W.matrixWorld),H.position.copy(ur),vs.copy(H.position),vs.add(p0[Y]),H.up.copy(m0[Y]),H.lookAt(vs),H.updateMatrixWorld(),re.makeTranslation(-ur.x,-ur.y,-ur.z),Yl.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Yl,H.coordinateSystem,H.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(k.map),i.clear());const H=k.getViewport(Y);s.set(a.x*H.x,a.y*H.y,a.x*H.z,a.y*H.w),I.viewport(s)}n=k.getFrustum(Y),M(x,w,Z,W,X,this.type)}k.isPointLightShadow!==!0&&this.type===hr&&S(k,w),k.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(F,P,O)};function S(y,x){const w=e.update(_);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new zn(r.x,r.y,{format:Fi,type:Hn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(x,null,w,u,_,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(x,null,w,p,_,null)}function R(y,x,w,F){let P=null;const O=w.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(O!==void 0)P=O;else if(P=w.isPointLight===!0?d:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const I=P.uuid,V=x.uuid;let L=c[I];L===void 0&&(L={},c[I]=L);let D=L[V];D===void 0&&(D=P.clone(),L[V]=D,x.addEventListener("dispose",v)),P=D}if(P.visible=x.visible,P.wireframe=x.wireframe,F===hr?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:l[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const I=i.properties.get(P);I.light=w}return P}function M(y,x,w,F,P,O){if(y.visible===!1)return;if(y.layers.test(P)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&O===hr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,y.matrixWorld);const L=e.update(y),D=y.material;if(Array.isArray(D)){const W=L.groups;for(let k=0,j=W.length;k<j;k++){const N=W[k],z=D[N.materialIndex];if(z&&z.visible){const X=R(y,z,F,O);y.onBeforeShadow(i,y,x,w,L,X,N),i.renderBufferDirect(w,null,L,X,y,N),y.onAfterShadow(i,y,x,w,L,X,N)}}}else if(D.visible){const W=R(y,D,F,O);y.onBeforeShadow(i,y,x,w,L,W,null),i.renderBufferDirect(w,null,L,W,y,null),y.onAfterShadow(i,y,x,w,L,W,null)}}const V=y.children;for(let L=0,D=V.length;L<D;L++)M(V[L],x,w,F,P,O)}function v(y){y.target.removeEventListener("dispose",v);for(const w in c){const F=c[w],P=y.target.uuid;P in F&&(F[P].dispose(),delete F[P])}}}function x0(i,e){function t(){let B=!1;const ee=new Ot;let $=null;const Se=new Ot(0,0,0,0);return{setMask:function(ge){$!==ge&&!B&&(i.colorMask(ge,ge,ge,ge),$=ge)},setLocked:function(ge){B=ge},setClear:function(ge,_e,je,rt,pe){pe===!0&&(ge*=rt,_e*=rt,je*=rt),ee.set(ge,_e,je,rt),Se.equals(ee)===!1&&(i.clearColor(ge,_e,je,rt),Se.copy(ee))},reset:function(){B=!1,$=null,Se.set(-1,0,0,0)}}}function n(){let B=!1,ee=!1,$=null,Se=null,ge=null;return{setReversed:function(_e){if(ee!==_e){const je=e.get("EXT_clip_control");_e?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),ee=_e;const rt=ge;ge=null,this.setClear(rt)}},getReversed:function(){return ee},setTest:function(_e){_e?se(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(_e){$!==_e&&!B&&(i.depthMask(_e),$=_e)},setFunc:function(_e){if(ee&&(_e=Xu[_e]),Se!==_e){switch(_e){case Es:i.depthFunc(i.NEVER);break;case Ts:i.depthFunc(i.ALWAYS);break;case Rs:i.depthFunc(i.LESS);break;case vr:i.depthFunc(i.LEQUAL);break;case Cs:i.depthFunc(i.EQUAL);break;case Ps:i.depthFunc(i.GEQUAL);break;case Fs:i.depthFunc(i.GREATER);break;case Ds:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=_e}},setLocked:function(_e){B=_e},setClear:function(_e){ge!==_e&&(ge=_e,ee&&(_e=1-_e),i.clearDepth(_e))},reset:function(){B=!1,$=null,Se=null,ge=null,ee=!1}}}function r(){let B=!1,ee=null,$=null,Se=null,ge=null,_e=null,je=null,rt=null,pe=null;return{setTest:function(Ke){B||(Ke?se(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(Ke){ee!==Ke&&!B&&(i.stencilMask(Ke),ee=Ke)},setFunc:function(Ke,it,Re){($!==Ke||Se!==it||ge!==Re)&&(i.stencilFunc(Ke,it,Re),$=Ke,Se=it,ge=Re)},setOp:function(Ke,it,Re){(_e!==Ke||je!==it||rt!==Re)&&(i.stencilOp(Ke,it,Re),_e=Ke,je=it,rt=Re)},setLocked:function(Ke){B=Ke},setClear:function(Ke){pe!==Ke&&(i.clearStencil(Ke),pe=Ke)},reset:function(){B=!1,ee=null,$=null,Se=null,ge=null,_e=null,je=null,rt=null,pe=null}}}const a=new t,s=new n,o=new r;let d={};const c=new WeakMap;let h={},l={},u={},p=new WeakMap,b=[],_=null,m=!1,f=null,S=null,R=null,M=null,v=null,y=null,x=null,w=new pt(0,0,0),F=0,P=!1,O=null,I=null,V=null,L=null,D=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,j=0;const N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(N)[1]),k=j>=1):N.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),k=j>=2);let z=null,X={};const Y=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),H=new Ot().fromArray(Y),re=new Ot().fromArray(Z);function ue(B,ee,$,Se){const ge=new Uint8Array(4),_e=i.createTexture();i.bindTexture(B,_e),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<$;je++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(ee+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return _e}const Ae={};Ae[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),se(i.DEPTH_TEST),s.setFunc(vr),At(!1),gt(Qo),se(i.CULL_FACE),mt(Ji);function se(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Le(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Ve(B,ee){return u[B]!==ee?(i.bindFramebuffer(B,ee),u[B]=ee,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ee),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ee),!0):!1}function Oe(B,ee){let $=b,Se=!1;if(B){$=p.get(ee),$===void 0&&($=[],p.set(ee,$));const ge=B.textures;if($.length!==ge.length||$[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,je=ge.length;_e<je;_e++)$[_e]=i.COLOR_ATTACHMENT0+_e;$.length=ge.length,Se=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,Se=!0);Se&&i.drawBuffers($)}function Je(B){return _!==B?(i.useProgram(B),_=B,!0):!1}const at={[Ki]:i.FUNC_ADD,[mu]:i.FUNC_SUBTRACT,[gu]:i.FUNC_REVERSE_SUBTRACT};at[xu]=i.MIN,at[bu]=i.MAX;const $e={[vu]:i.ZERO,[_u]:i.ONE,[yu]:i.SRC_COLOR,[Mc]:i.SRC_ALPHA,[Tu]:i.SRC_ALPHA_SATURATE,[wu]:i.DST_COLOR,[Mu]:i.DST_ALPHA,[Su]:i.ONE_MINUS_SRC_COLOR,[Ac]:i.ONE_MINUS_SRC_ALPHA,[Eu]:i.ONE_MINUS_DST_COLOR,[Au]:i.ONE_MINUS_DST_ALPHA,[Ru]:i.CONSTANT_COLOR,[Cu]:i.ONE_MINUS_CONSTANT_COLOR,[Pu]:i.CONSTANT_ALPHA,[Fu]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(B,ee,$,Se,ge,_e,je,rt,pe,Ke){if(B===Ji){m===!0&&(Le(i.BLEND),m=!1);return}if(m===!1&&(se(i.BLEND),m=!0),B!==pu){if(B!==f||Ke!==P){if((S!==Ki||v!==Ki)&&(i.blendEquation(i.FUNC_ADD),S=Ki,v=Ki),Ke)switch(B){case pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case el:i.blendFunc(i.ONE,i.ONE);break;case tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Mt("WebGLState: Invalid blending: ",B);break}else switch(B){case pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case el:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tl:Mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nl:Mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Mt("WebGLState: Invalid blending: ",B);break}R=null,M=null,y=null,x=null,w.set(0,0,0),F=0,f=B,P=Ke}return}ge=ge||ee,_e=_e||$,je=je||Se,(ee!==S||ge!==v)&&(i.blendEquationSeparate(at[ee],at[ge]),S=ee,v=ge),($!==R||Se!==M||_e!==y||je!==x)&&(i.blendFuncSeparate($e[$],$e[Se],$e[_e],$e[je]),R=$,M=Se,y=_e,x=je),(rt.equals(w)===!1||pe!==F)&&(i.blendColor(rt.r,rt.g,rt.b,pe),w.copy(rt),F=pe),f=B,P=!1}function _t(B,ee){B.side===En?Le(i.CULL_FACE):se(i.CULL_FACE);let $=B.side===cn;ee&&($=!$),At($),B.blending===pr&&B.transparent===!1?mt(Ji):mt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),s.setFunc(B.depthFunc),s.setTest(B.depthTest),s.setMask(B.depthWrite),a.setMask(B.colorWrite);const Se=B.stencilWrite;o.setTest(Se),Se&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Te(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function At(B){O!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),O=B)}function gt(B){B!==hu?(se(i.CULL_FACE),B!==I&&(B===Qo?i.cullFace(i.BACK):B===fu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),I=B}function ce(B){B!==V&&(k&&i.lineWidth(B),V=B)}function Te(B,ee,$){B?(se(i.POLYGON_OFFSET_FILL),(L!==ee||D!==$)&&(L=ee,D=$,s.getReversed()&&(ee=-ee,$=-$),i.polygonOffset(ee,$))):Le(i.POLYGON_OFFSET_FILL)}function nt(B){B?se(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function De(B){B===void 0&&(B=i.TEXTURE0+W-1),z!==B&&(i.activeTexture(B),z=B)}function ye(B,ee,$){$===void 0&&(z===null?$=i.TEXTURE0+W-1:$=z);let Se=X[$];Se===void 0&&(Se={type:void 0,texture:void 0},X[$]=Se),(Se.type!==B||Se.texture!==ee)&&(z!==$&&(i.activeTexture($),z=$),i.bindTexture(B,ee||Ae[B]),Se.type=B,Se.texture=ee)}function U(){const B=X[z];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Ce(){try{i.compressedTexImage2D(...arguments)}catch(B){Mt("WebGLState:",B)}}function Ue(){try{i.compressedTexImage3D(...arguments)}catch(B){Mt("WebGLState:",B)}}function qe(){try{i.texSubImage2D(...arguments)}catch(B){Mt("WebGLState:",B)}}function de(){try{i.texSubImage3D(...arguments)}catch(B){Mt("WebGLState:",B)}}function Ze(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Mt("WebGLState:",B)}}function me(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Mt("WebGLState:",B)}}function Be(){try{i.texStorage2D(...arguments)}catch(B){Mt("WebGLState:",B)}}function C(){try{i.texStorage3D(...arguments)}catch(B){Mt("WebGLState:",B)}}function A(){try{i.texImage2D(...arguments)}catch(B){Mt("WebGLState:",B)}}function K(){try{i.texImage3D(...arguments)}catch(B){Mt("WebGLState:",B)}}function he(B){return l[B]!==void 0?l[B]:i.getParameter(B)}function le(B,ee){l[B]!==ee&&(i.pixelStorei(B,ee),l[B]=ee)}function be(B){H.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),H.copy(B))}function Me(B){re.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),re.copy(B))}function ie(B,ee){let $=c.get(ee);$===void 0&&($=new WeakMap,c.set(ee,$));let Se=$.get(B);Se===void 0&&(Se=i.getUniformBlockIndex(ee,B.name),i.uniformBlockBinding(ee,Se,Se),$.set(B,Se))}function ae(B,ee,$){const ge=c.get(ee).get(B);d[ge]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,$),d[ge]=$)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},l={},z=null,X={},u={},d={},p=new WeakMap,b=[],_=null,m=!1,f=null,S=null,R=null,M=null,v=null,y=null,x=null,w=new pt(0,0,0),F=0,P=!1,O=null,I=null,V=null,L=null,D=null,H.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:se,disable:Le,bindFramebuffer:Ve,drawBuffers:Oe,useProgram:Je,setBlending:mt,setMaterial:_t,setFlipSided:At,setCullFace:gt,setLineWidth:ce,setPolygonOffset:Te,setScissorTest:nt,activeTexture:De,bindTexture:ye,unbindTexture:U,compressedTexImage2D:Ce,compressedTexImage3D:Ue,texImage2D:A,texImage3D:K,pixelStorei:le,getParameter:he,updateUBOMapping:ie,uniformBlockBinding:ae,texStorage2D:Be,texStorage3D:C,texSubImage2D:qe,texSubImage3D:de,compressedTexSubImage2D:Ze,compressedTexSubImage3D:me,scissor:be,viewport:Me,reset:ve}}function b0(i,e,t,n,r,a,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,h=new WeakMap,l=new Set;let u;const p=new WeakMap,b=new Set,_=new FinalizationRegistry(C=>b.delete(C));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,A){return m?new OffscreenCanvas(C,A):Ea("canvas")}function S(C,A,K){let he=1;const le=Be(C);if((le.width>K||le.height>K)&&(he=K/Math.max(le.width,le.height)),he<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const be=Math.floor(he*le.width),Me=Math.floor(he*le.height);u===void 0&&(u=f(be,Me));const ie=A?f(be,Me):u;return ie.width=be,ie.height=Me,ie.getContext("2d").drawImage(C,0,0,be,Me),Qe("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+be+"x"+Me+")."),ie}else return"data"in C&&Qe("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),C;return C}function R(C){return C.generateMipmaps}function M(C){i.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,A,K,he,le,be=!1){if(C!==null){if(i[C]!==void 0)return i[C];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Me;he&&(Me=e.get("EXT_texture_norm16"),Me||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=A;if(A===i.RED&&(K===i.FLOAT&&(ie=i.R32F),K===i.HALF_FLOAT&&(ie=i.R16F),K===i.UNSIGNED_BYTE&&(ie=i.R8),K===i.UNSIGNED_SHORT&&Me&&(ie=Me.R16_EXT),K===i.SHORT&&Me&&(ie=Me.R16_SNORM_EXT)),A===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.R8UI),K===i.UNSIGNED_SHORT&&(ie=i.R16UI),K===i.UNSIGNED_INT&&(ie=i.R32UI),K===i.BYTE&&(ie=i.R8I),K===i.SHORT&&(ie=i.R16I),K===i.INT&&(ie=i.R32I)),A===i.RG&&(K===i.FLOAT&&(ie=i.RG32F),K===i.HALF_FLOAT&&(ie=i.RG16F),K===i.UNSIGNED_BYTE&&(ie=i.RG8),K===i.UNSIGNED_SHORT&&Me&&(ie=Me.RG16_EXT),K===i.SHORT&&Me&&(ie=Me.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RG8UI),K===i.UNSIGNED_SHORT&&(ie=i.RG16UI),K===i.UNSIGNED_INT&&(ie=i.RG32UI),K===i.BYTE&&(ie=i.RG8I),K===i.SHORT&&(ie=i.RG16I),K===i.INT&&(ie=i.RG32I)),A===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),K===i.UNSIGNED_INT&&(ie=i.RGB32UI),K===i.BYTE&&(ie=i.RGB8I),K===i.SHORT&&(ie=i.RGB16I),K===i.INT&&(ie=i.RGB32I)),A===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),K===i.UNSIGNED_INT&&(ie=i.RGBA32UI),K===i.BYTE&&(ie=i.RGBA8I),K===i.SHORT&&(ie=i.RGBA16I),K===i.INT&&(ie=i.RGBA32I)),A===i.RGB&&(K===i.UNSIGNED_SHORT&&Me&&(ie=Me.RGB16_EXT),K===i.SHORT&&Me&&(ie=Me.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),A===i.RGBA){const ae=be?wa:ft.getTransfer(le);K===i.FLOAT&&(ie=i.RGBA32F),K===i.HALF_FLOAT&&(ie=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ie=ae===Tt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Me&&(ie=Me.RGBA16_EXT),K===i.SHORT&&Me&&(ie=Me.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(C,A){let K;return C?A===null||A===Gn||A===nr?K=i.DEPTH24_STENCIL8:A===Bn?K=i.DEPTH32F_STENCIL8:A===yr&&(K=i.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Gn||A===nr?K=i.DEPTH_COMPONENT24:A===Bn?K=i.DEPTH_COMPONENT32F:A===yr&&(K=i.DEPTH_COMPONENT16),K}function w(C,A){return R(C)===!0||C.isFramebufferTexture&&C.minFilter!==Zt&&C.minFilter!==ln?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function F(C){const A=new WeakRef(C);n.get(C).__ref=A,b.add(A),_.register(C,A,A)}function P(C){const A=n.get(C).__ref;A!==void 0&&(b.delete(A),_.unregister(A))}function O(C){V(C.target)}function I(C){L(C.target)}function V(C){C.removeEventListener("dispose",O),P(C),W(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&l.delete(C)}function L(C){C.removeEventListener("dispose",I),P(C),j(C)}function D(){for(const C of b){const A=C.deref();A!==void 0&&(A.isRenderTarget===!0?L(A):V(A))}b.clear(),l.clear()}function W(C){const A=n.get(C);if(A.__webglInit===void 0)return;const K=C.source,he=p.get(K);if(he){const le=he[A.__cacheKey];le.usedTimes--,le.usedTimes===0&&k(C),Object.keys(he).length===0&&p.delete(K)}n.remove(C)}function k(C){const A=n.get(C);i.deleteTexture(A.__webglTexture);const K=C.source,he=p.get(K);delete he[A.__cacheKey],s.memory.textures--}function j(C){const A=n.get(C);A.__depthDisposeCallback&&A.__depthDisposeCallback();const K=C.depthTexture;if(K&&K.renderTarget===C&&V(K),C.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(A.__webglFramebuffer[le]))for(let be=0;be<A.__webglFramebuffer[le].length;be++)i.deleteFramebuffer(A.__webglFramebuffer[le][be]);else i.deleteFramebuffer(A.__webglFramebuffer[le]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[le])}else{if(Array.isArray(A.__webglFramebuffer))for(let le=0;le<A.__webglFramebuffer.length;le++)i.deleteFramebuffer(A.__webglFramebuffer[le]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let le=0;le<A.__webglColorRenderbuffer.length;le++)A.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[le]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const he=C.textures;for(let le=0,be=he.length;le<be;le++){const Me=n.get(he[le]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),s.memory.textures--),n.remove(he[le])}n.remove(C)}let N=0;function z(){N=0}function X(){return N}function Y(C){N=C}function Z(){const C=N;return C>=r.maxTextures&&Qe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),N+=1,C}function H(C){const A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.mipmapsAutoUpdate),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function re(C,A){const K=n.get(C);if(C.isVideoTexture&&Ze(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&K.__version!==C.version){const he=C.image;if(he===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(K,C,A);return}}else C.isExternalTexture&&(K.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+A)}function ue(C,A){const K=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&K.__version!==C.version){_t(K,C,A);return}else C.isExternalTexture&&(K.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+A)}function Ae(C,A){const K=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&K.__version!==C.version){_t(K,C,A);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+A)}function se(C,A){const K=n.get(C);if(C.version>0&&K.__version!==C.version){At(K,C,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+A)}const Le={[Ls]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[Ns]:i.MIRRORED_REPEAT},Ve={[Zt]:i.NEAREST,[Nu]:i.NEAREST_MIPMAP_NEAREST,[Lr]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[Wa]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},Oe={[Bu]:i.NEVER,[Hc]:i.ALWAYS,[ku]:i.LESS,[zc]:i.LEQUAL,[zu]:i.EQUAL,[Gc]:i.GEQUAL,[Gu]:i.GREATER,[Hu]:i.NOTEQUAL};function Je(C,A){if(A.type===Bn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===ln||A.magFilter===Wa||A.magFilter===Lr||A.magFilter===hi||A.minFilter===ln||A.minFilter===Wa||A.minFilter===Lr||A.minFilter===hi)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Le[A.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Le[A.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Le[A.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ve[A.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ve[A.minFilter]),A.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Oe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Zt||A.minFilter!==Lr&&A.minFilter!==hi||A.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function at(C,A){let K=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",O),F(A));const he=A.source;let le=p.get(he);le===void 0&&(le={},p.set(he,le));const be=H(A);if(be!==C.__cacheKey){le[be]===void 0&&(le[be]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,K=!0),le[be].usedTimes++;const Me=le[C.__cacheKey];Me!==void 0&&(le[C.__cacheKey].usedTimes--,Me.usedTimes===0&&k(A)),C.__cacheKey=be,C.__webglTexture=le[be].texture}return K}function $e(C,A,K){return Math.floor(Math.floor(C/K)/A)}function mt(C,A,K,he){const be=C.updateRanges;if(be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,K,he,A.data);else{be.sort((B,ee)=>B.start-ee.start);let Me=0;for(let B=1;B<be.length;B++){const ee=be[Me],$=be[B],Se=ee.start+ee.count,ge=$e($.start,A.width,4),_e=$e(ee.start,A.width,4);$.start<=Se+1&&ge===_e&&$e($.start+$.count-1,A.width,4)===ge?ee.count=Math.max(ee.count,$.start+$.count-ee.start):(++Me,be[Me]=$)}be.length=Me+1;const ie=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let B=0,ee=be.length;B<ee;B++){const $=be[B],Se=Math.floor($.start/4),ge=Math.ceil($.count/4),_e=Se%A.width,je=Math.floor(Se/A.width),rt=ge,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,je),t.texSubImage2D(i.TEXTURE_2D,0,_e,je,rt,pe,K,he,A.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function _t(C,A,K){let he=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(he=i.TEXTURE_3D);const le=at(C,A),be=A.source;t.bindTexture(he,C.__webglTexture,i.TEXTURE0+K);const Me=n.get(be);if(be.version!==Me.__version||le===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const pe=ft.getPrimaries(ft.workingColorSpace),Ke=A.colorSpace===ui?null:ft.getPrimaries(A.colorSpace),it=A.colorSpace===ui||pe===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ae=S(A.image,!1,r.maxTextureSize);ae=me(A,ae);const ve=a.convert(A.format,A.colorSpace),B=a.convert(A.type);let ee=y(A.internalFormat,ve,B,A.normalized,A.colorSpace,A.isVideoTexture);Je(he,A);let $;const Se=A.mipmaps,ge=A.isVideoTexture!==!0,_e=Me.__version===void 0||le===!0,je=be.dataReady,rt=w(A,ae);if(A.isDepthTexture)ee=x(A.format===fi,A.type),_e&&(ge?t.texStorage2D(i.TEXTURE_2D,1,ee,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,ee,ae.width,ae.height,0,ve,B,null));else if(A.isDataTexture)if(Se.length>0){ge&&_e&&t.texStorage2D(i.TEXTURE_2D,rt,ee,Se[0].width,Se[0].height);for(let pe=0,Ke=Se.length;pe<Ke;pe++)$=Se[pe],ge?je&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,$.width,$.height,ve,B,$.data):t.texImage2D(i.TEXTURE_2D,pe,ee,$.width,$.height,0,ve,B,$.data);A.generateMipmaps=!1}else ge?(_e&&t.texStorage2D(i.TEXTURE_2D,rt,ee,ae.width,ae.height),je&&mt(A,ae,ve,B)):t.texImage2D(i.TEXTURE_2D,0,ee,ae.width,ae.height,0,ve,B,ae.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ge&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,ee,Se[0].width,Se[0].height,ae.depth);for(let pe=0,Ke=Se.length;pe<Ke;pe++)if($=Se[pe],A.format!==kn)if(ve!==null)if(ge){if(je)if(A.layerUpdates.size>0){const it=Rl($.width,$.height,A.format,A.type);for(const Re of A.layerUpdates){const yt=$.data.subarray(Re*it/$.data.BYTES_PER_ELEMENT,(Re+1)*it/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Re,$.width,$.height,1,ve,yt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,$.width,$.height,ae.depth,ve,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,ee,$.width,$.height,ae.depth,0,$.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?je&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,$.width,$.height,ae.depth,ve,B,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,ee,$.width,$.height,ae.depth,0,ve,B,$.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ge&&_e&&t.texStorage2D(i.TEXTURE_2D,rt,ee,Se[0].width,Se[0].height);for(let pe=0,Ke=Se.length;pe<Ke;pe++)$=Se[pe],A.format!==kn?ve!==null?ge?je&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,$.width,$.height,ve,$.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,ee,$.width,$.height,0,$.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?je&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,$.width,$.height,ve,B,$.data):t.texImage2D(i.TEXTURE_2D,pe,ee,$.width,$.height,0,ve,B,$.data)}else if(A.isDataArrayTexture)if(ge){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,ee,ae.width,ae.height,ae.depth),je)if(A.layerUpdates.size>0){const pe=Rl(ae.width,ae.height,A.format,A.type);for(const Ke of A.layerUpdates){const it=ae.data.subarray(Ke*pe/ae.data.BYTES_PER_ELEMENT,(Ke+1)*pe/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,ae.width,ae.height,1,ve,B,it)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ve,B,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,ae.width,ae.height,ae.depth,0,ve,B,ae.data);else if(A.isData3DTexture)ge?(_e&&t.texStorage3D(i.TEXTURE_3D,rt,ee,ae.width,ae.height,ae.depth),je&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ve,B,ae.data)):t.texImage3D(i.TEXTURE_3D,0,ee,ae.width,ae.height,ae.depth,0,ve,B,ae.data);else if(A.isFramebufferTexture){if(_e)if(ge)t.texStorage2D(i.TEXTURE_2D,rt,ee,ae.width,ae.height);else{let pe=ae.width,Ke=ae.height;for(let it=0;it<rt;it++)t.texImage2D(i.TEXTURE_2D,it,ee,pe,Ke,0,ve,B,null),pe>>=1,Ke>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){const pe=i.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),ae.parentNode!==pe){pe.appendChild(ae),l.add(A),pe.onpaint=Ke=>{const it=Ke.changedElements;for(const Re of l)it.includes(Re.image)&&(Re.needsUpdate=!0)},pe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ae);else{const it=i.RGBA,Re=i.RGBA,yt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,it,Re,yt,ae)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(ge&&_e){const pe=Be(Se[0]);t.texStorage2D(i.TEXTURE_2D,rt,ee,pe.width,pe.height)}for(let pe=0,Ke=Se.length;pe<Ke;pe++)$=Se[pe],ge?je&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ve,B,$):t.texImage2D(i.TEXTURE_2D,pe,ee,ve,B,$);A.generateMipmaps=!1}else if(ge){if(_e){const pe=Be(ae);t.texStorage2D(i.TEXTURE_2D,rt,ee,pe.width,pe.height)}je&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,B,ae)}else t.texImage2D(i.TEXTURE_2D,0,ee,ve,B,ae);R(A)&&A.mipmapsAutoUpdate===!0&&M(he),Me.__version=be.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function At(C,A,K){if(A.image.length!==6)return;const he=at(C,A),le=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+K);const be=n.get(le);if(le.version!==be.__version||he===!0){t.activeTexture(i.TEXTURE0+K);const Me=ft.getPrimaries(ft.workingColorSpace),ie=A.colorSpace===ui?null:ft.getPrimaries(A.colorSpace),ae=A.colorSpace===ui||Me===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);const ve=A.isCompressedTexture||A.image[0].isCompressedTexture,B=A.image[0]&&A.image[0].isDataTexture,ee=[];for(let Re=0;Re<6;Re++)!ve&&!B?ee[Re]=S(A.image[Re],!0,r.maxCubemapSize):ee[Re]=B?A.image[Re].image:A.image[Re],ee[Re]=me(A,ee[Re]);const $=ee[0],Se=a.convert(A.format,A.colorSpace),ge=a.convert(A.type);let _e=y(A.internalFormat,Se,ge,A.normalized,A.colorSpace);const je=A.isVideoTexture!==!0,rt=be.__version===void 0||he===!0,pe=le.dataReady;let Ke=w(A,$);Je(i.TEXTURE_CUBE_MAP,A);let it;if(A.isDepthTexture){if(_e=x(A.format===fi,A.type),rt)if(je)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,$.width,$.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,_e,$.width,$.height,0,Se,ge,null)}else if(ve){je&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,_e,$.width,$.height);for(let Re=0;Re<6;Re++){it=ee[Re].mipmaps;for(let yt=0;yt<it.length;yt++){const Bt=it[yt];A.format!==kn?Se!==null?je?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,yt,0,0,Bt.width,Bt.height,Se,Bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,yt,_e,Bt.width,Bt.height,0,Bt.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,yt,0,0,Bt.width,Bt.height,Se,ge,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,yt,_e,Bt.width,Bt.height,0,Se,ge,Bt.data)}}}else{if(it=A.mipmaps,je&&rt){it.length>0&&Ke++;const Re=Be(ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,_e,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(B){je?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,ee[Re].width,ee[Re].height,Se,ge,ee[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,_e,ee[Re].width,ee[Re].height,0,Se,ge,ee[Re].data);for(let yt=0;yt<it.length;yt++){const vn=it[yt].image[Re].image;je?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,yt+1,0,0,vn.width,vn.height,Se,ge,vn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,yt+1,_e,vn.width,vn.height,0,Se,ge,vn.data)}}else{je?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,Se,ge,ee[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,_e,Se,ge,ee[Re]);for(let yt=0;yt<it.length;yt++){const Bt=it[yt];je?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,yt+1,0,0,Se,ge,Bt.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,yt+1,_e,Se,ge,Bt.image[Re])}}}R(A)&&A.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),be.__version=le.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function gt(C,A,K,he,le,be){const Me=a.convert(K.format,K.colorSpace),ie=a.convert(K.type),ae=y(K.internalFormat,Me,ie,K.normalized,K.colorSpace),ve=n.get(A),B=n.get(K);if(B.__renderTarget=A,!ve.__hasExternalTextures){const ee=Math.max(1,A.width>>be),$=Math.max(1,A.height>>be);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,be,ae,ee,$,A.depth,0,Me,ie,null):t.texImage2D(le,be,ae,ee,$,0,Me,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),de(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,le,B.__webglTexture,0,qe(A)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,le,B.__webglTexture,be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(C,A,K){if(i.bindRenderbuffer(i.RENDERBUFFER,C),A.depthBuffer){const he=A.depthTexture,le=he&&he.isDepthTexture?he.type:null,be=x(A.stencilBuffer,le),Me=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe(A),be,A.width,A.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe(A),be,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,be,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,C)}else{const he=A.textures;for(let le=0;le<he.length;le++){const be=he[le],Me=a.convert(be.format,be.colorSpace),ie=a.convert(be.type),ae=y(be.internalFormat,Me,ie,be.normalized,be.colorSpace);de(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qe(A),ae,A.width,A.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,qe(A),ae,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ae,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(C,A,K){const he=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const le=n.get(A.depthTexture);le.__renderTarget=A;const be=he?A.depthTexture.image[0]:A.depthTexture.image;(!le.__webglTexture||be.width!==A.width||be.height!==A.height)&&(be.width=A.width,be.height=A.height,A.depthTexture.needsUpdate=!0),he?se(A.depthTexture,0):re(A.depthTexture,0);const Me=le.__webglTexture,ie=qe(A),ae=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,ve=A.depthTexture.format===fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===gi)de(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ae,Me,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,ve,ae,Me,0);else if(A.depthTexture.format===fi)de(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ae,Me,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,ve,ae,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nt(C){const A=n.get(C),K=C.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==C.depthTexture){const he=C.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),he){const le=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,he.removeEventListener("dispose",le)};he.addEventListener("dispose",le),A.__depthDisposeCallback=le}A.__boundDepthTexture=he}if(C.depthTexture&&!A.__autoAllocateDepthBuffer)if(K)for(let he=0;he<6;he++)Te(A.__webglFramebuffer[he],C,he);else C.texture.mipmaps.length>0?Te(A.__webglFramebuffer[0],C,0):Te(A.__webglFramebuffer,C,0);else if(K){A.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[he]),A.__webglDepthbuffer[he]===void 0)A.__webglDepthbuffer[he]=i.createRenderbuffer(),ce(A.__webglDepthbuffer[he],C,!1);else{const le=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=A.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,be)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ce(A.__webglDepthbuffer,C,!1);else{const le=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(C,A,K){const he=n.get(C);A!==void 0&&gt(he.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&nt(C)}function ye(C){const A=C.texture,K=n.get(C),he=n.get(A);C.addEventListener("dispose",I),F(C);const le=C.textures,be=C.isWebGLCubeRenderTarget===!0,Me=le.length>1;if(Me||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=A.version,s.memory.textures++),be){K.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(A.mipmaps.length>0){K.__webglFramebuffer[ie]=[];for(let ae=0;ae<A.mipmaps.length;ae++)K.__webglFramebuffer[ie][ae]=i.createFramebuffer()}else K.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(A.mipmaps.length>0){K.__webglFramebuffer=[];for(let ie=0;ie<A.mipmaps.length;ie++)K.__webglFramebuffer[ie]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Me)for(let ie=0,ae=le.length;ie<ae;ie++){const ve=n.get(le[ie]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),s.memory.textures++)}if(C.samples>0&&de(C)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ie=0;ie<le.length;ie++){const ae=le[ie];K.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ie]);const ve=a.convert(ae.format,ae.colorSpace),B=a.convert(ae.type),ee=y(ae.internalFormat,ve,B,ae.normalized,ae.colorSpace,C.isXRRenderTarget===!0),$=qe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,ee,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,K.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(K.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),Je(i.TEXTURE_CUBE_MAP,A);for(let ie=0;ie<6;ie++)if(A.mipmaps.length>0)for(let ae=0;ae<A.mipmaps.length;ae++)gt(K.__webglFramebuffer[ie][ae],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ae);else gt(K.__webglFramebuffer[ie],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);R(A)?M(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let ie=0,ae=le.length;ie<ae;ie++){const ve=le[ie],B=n.get(ve);let ee=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ee=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,B.__webglTexture),Je(ee,ve),gt(K.__webglFramebuffer,C,ve,i.COLOR_ATTACHMENT0+ie,ee,0),R(ve)&&M(ee)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ie=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,he.__webglTexture),Je(ie,A),A.mipmaps.length>0)for(let ae=0;ae<A.mipmaps.length;ae++)gt(K.__webglFramebuffer[ae],C,A,i.COLOR_ATTACHMENT0,ie,ae);else gt(K.__webglFramebuffer,C,A,i.COLOR_ATTACHMENT0,ie,0);R(A)?M(ie):A.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&nt(C)}function U(C){const A=C.textures;for(let K=0,he=A.length;K<he;K++){const le=A[K];if(R(le)&&le.mipmapsAutoUpdate===!0){const be=v(C),Me=n.get(le).__webglTexture;t.bindTexture(be,Me),M(be),t.unbindTexture()}}}const Ce=[];function Ue(C){if(C.samples>0){if(de(C)===!1){const A=C.textures,K=C.width,he=C.height;let le=i.COLOR_BUFFER_BIT;const be=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(C),ie=A.length>1;if(ie)for(let ve=0;ve<A.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ve=0;ve<A.length;ve++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);const B=n.get(A[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,K,he,0,0,K,he,le,i.NEAREST),d===!0&&(Ce.length=0,Ce.push(i.COLOR_ATTACHMENT0+ve),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ce.push(be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let ve=0;ve<A.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);const B=n.get(A[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,B,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&d){const A=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function qe(C){return Math.min(r.maxSamples,C.samples)}function de(C){const A=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ze(C){const A=s.render.frame;h.get(C)!==A&&(h.set(C,A),C.update())}function me(C,A){const K=C.colorSpace,he=C.format,le=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||K!==Aa&&K!==ui&&(ft.getTransfer(K)===Tt?(he!==kn||le!==fn)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Mt("WebGLTextures: Unsupported texture color space:",K)),A}function Be(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=z,this.getTextureUnits=X,this.setTextureUnits=Y,this.setTexture2D=re,this.setTexture2DArray=ue,this.setTexture3D=Ae,this.setTextureCube=se,this.rebindTextures=De,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=de,this.dispose=D}function v0(i,e){function t(n,r=ui){let a;const s=ft.getTransfer(r);if(n===fn)return i.UNSIGNED_BYTE;if(n===wo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Eo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ic)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lc)return i.BYTE;if(n===Nc)return i.SHORT;if(n===yr)return i.UNSIGNED_SHORT;if(n===Ao)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===Hn)return i.HALF_FLOAT;if(n===Uc)return i.ALPHA;if(n===Bc)return i.RGB;if(n===kn)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===fi)return i.DEPTH_STENCIL;if(n===kc)return i.RED;if(n===To)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===Ro)return i.RG_INTEGER;if(n===Co)return i.RGBA_INTEGER;if(n===oa||n===la||n===ca||n===da)if(s===Tt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===oa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===oa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Is||n===Os||n===Us||n===Bs)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Is)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Os)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Us)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bs)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ks||n===zs||n===Gs||n===Hs||n===Ws||n===Sa||n===Vs)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===ks||n===zs)return s===Tt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Gs)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hs)return a.COMPRESSED_R11_EAC;if(n===Ws)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Sa)return a.COMPRESSED_RG11_EAC;if(n===Vs)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===js||n===qs||n===Xs||n===Ks||n===Ys||n===$s||n===Zs||n===Js||n===Qs||n===eo||n===to||n===no||n===io||n===ro)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===js)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qs)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xs)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ks)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ys)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$s)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zs)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Js)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qs)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===eo)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===to)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===no)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===io)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ro)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ao||n===so||n===oo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===ao)return s===Tt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===so)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lo||n===co||n===Ma||n===uo)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===lo)return a.COMPRESSED_RED_RGTC1_EXT;if(n===co)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const _0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y0=`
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

}`;class S0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Zc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Di({vertexShader:_0,fragmentShader:y0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new Na(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class M0 extends Li{constructor(e,t){super();const n=this;let r=null,a=1,s=null,o="local-floor",d=1,c=null,h=null,l=null,u=null,p=null,b=null;const _=typeof XRWebGLBinding<"u",m=new S0,f={},S=t.getContextAttributes();let R=null,M=null;const v=[],y=[],x=new Ye;let w=null,F=null;const P=new wn;P.viewport=new Ot;const O=new wn;O.viewport=new Ot;const I=[P,O],V=new Nh;let L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let re=v[H];return re===void 0&&(re=new Ja,v[H]=re),re.getTargetRaySpace()},this.getControllerGrip=function(H){let re=v[H];return re===void 0&&(re=new Ja,v[H]=re),re.getGripSpace()},this.getHand=function(H){let re=v[H];return re===void 0&&(re=new Ja,v[H]=re),re.getHandSpace()};function W(H){const re=y.indexOf(H.inputSource);if(re===-1)return;const ue=v[re];ue!==void 0&&(ue.update(H.inputSource,H.frame,c||s),ue.dispatchEvent({type:H.type,data:H.inputSource}))}function k(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",j);for(let H=0;H<v.length;H++){const re=y[H];re!==null&&(y[H]=null,v[H].disconnect(re))}L=null,D=null,m.reset();for(const H in f)delete f[H];if(e.setRenderTarget(R),p=null,u=null,l=null,r=null,M=null,Z.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),F!==null){const H=F.camera;H.fov=F.fov,H.zoom=F.zoom,H.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){a=H,n.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return l===null&&_&&(l=new XRWebGLBinding(r,t)),l},this.getFrame=function(){return b},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(R=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",k),r.addEventListener("inputsourceschange",j),S.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,Ae=null,se=null;S.depth&&(se=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=S.stencil?fi:gi,Ae=S.stencil?nr:Gn);const Le={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:a};l=this.getBinding(),u=l.createProjectionLayer(Le),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new zn(u.textureWidth,u.textureHeight,{format:kn,type:fn,depthTexture:new ir(u.textureWidth,u.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const ue={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new zn(p.framebufferWidth,p.framebufferHeight,{format:kn,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(d),c=null,s=await r.requestReferenceSpace(o),Z.setContext(r),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(H){for(let re=0;re<H.removed.length;re++){const ue=H.removed[re],Ae=y.indexOf(ue);Ae>=0&&(y[Ae]=null,v[Ae].disconnect(ue))}for(let re=0;re<H.added.length;re++){const ue=H.added[re];let Ae=y.indexOf(ue);if(Ae===-1){for(let Le=0;Le<v.length;Le++)if(Le>=y.length){y.push(ue),Ae=Le;break}else if(y[Le]===null){y[Le]=ue,Ae=Le;break}if(Ae===-1)break}const se=v[Ae];se&&se.connect(ue)}}function N(H,re){re===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(re.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let re=H.near,ue=H.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),V.near=O.near=P.near=re,V.far=O.far=P.far=ue,(L!==V.near||D!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),L=V.near,D=V.far),V.layers.mask=H.layers.mask|6,P.layers.mask=V.layers.mask&-5,O.layers.mask=V.layers.mask&-3;const Ae=H.parent,se=V.cameras;N(V,Ae);for(let Le=0;Le<se.length;Le++)N(se[Le],Ae);V.projectionMatrix.copy(P.projectionMatrix),V.projectionMatrixInverse.copy(P.projectionMatrixInverse),F===null&&H.isPerspectiveCamera&&(F={camera:H,fov:H.fov,zoom:H.zoom}),z(H,V,Ae)};function z(H,re,ue){ue===null?H.matrix.copy(re.matrixWorld):(H.matrix.copy(ue.matrixWorld),H.matrix.invert(),H.matrix.multiply(re.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(re.projectionMatrix),H.projectionMatrixInverse.copy(re.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=fo*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&p===null))return d},this.setFoveation=function(H){d=H,u!==null&&(u.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(H){return f[H]};let X=null;function Y(H,re){if(h=re.getViewerPose(c||s),b=re,h!==null){const ue=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Ae=!1;ue.length!==V.cameras.length&&(V.cameras.length=0,Ae=!0);for(let Oe=0;Oe<ue.length;Oe++){const Je=ue[Oe];let at=null;if(p!==null)at=p.getViewport(Je);else{const mt=l.getViewSubImage(u,Je);at=mt.viewport,Oe===0&&(e.setRenderTargetTextures(M,mt.colorTexture,mt.depthStencilTexture),e.setRenderTarget(M))}let $e=I[Oe];$e===void 0&&($e=new wn,$e.layers.enable(Oe),$e.viewport=new Ot,I[Oe]=$e),$e.matrix.fromArray(Je.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(Je.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(at.x,at.y,at.width,at.height),Oe===0&&(V.matrix.copy($e.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Ae===!0&&V.cameras.push($e)}const se=r.enabledFeatures;if(se&&se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){l=n.getBinding();const Oe=l.getDepthInformation(ue[0]);Oe&&Oe.isValid&&Oe.texture&&m.init(Oe,r.renderState)}if(se&&se.includes("camera-access")&&_){e.state.unbindTexture(),l=n.getBinding();for(let Oe=0;Oe<ue.length;Oe++){const Je=ue[Oe].camera;if(Je){let at=f[Je];at||(at=new Zc,f[Je]=at);const $e=l.getCameraImage(Je);at.sourceTexture=$e}}}}for(let ue=0;ue<v.length;ue++){const Ae=y[ue],se=v[ue];Ae!==null&&se!==void 0&&se.update(Ae,re,c||s)}X&&X(H,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),b=null}const Z=new nd;Z.setAnimationLoop(Y),this.setAnimationLoop=function(H){X=H},this.dispose=function(){}}}const A0=new Lt,hd=new et;hd.set(-1,0,0,0,1,0,0,0,1);function w0(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Jc(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,S,R,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?a(m,f):f.isMeshLambertMaterial?(a(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(a(m,f),l(m,f)):f.isMeshPhongMaterial?(a(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(a(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(a(m,f),b(m,f)):f.isMeshDepthMaterial?a(m,f):f.isMeshDistanceMaterial?(a(m,f),_(m,f)):f.isMeshNormalMaterial?a(m,f):f.isLineBasicMaterial?(s(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?d(m,f,S,R):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===cn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===cn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const S=e.get(f),R=S.envMap,M=S.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(A0.makeRotationFromEuler(M)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(hd),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function s(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function d(m,f,S,R){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*S,m.scale.value=R*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function l(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,S){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===cn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function b(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const S=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function E0(i,e,t,n){let r={},a={};function s(S,R){const M=R.program;n.uniformBlockBinding(S,M,r[S.id])}function o(S,R){let M=r[S.id];M===void 0&&(b(S),M=d(S),r[S.id]=M,S.addEventListener("dispose",m));const v=R.program;n.updateUBOMapping(S,v);const y=e.render.frame;a[S.id]!==y&&(c(S),a[S.id]=y)}function d(S){const R=i.createBuffer(),M=S.__size,v=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,M,v),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(S){const R=r[S.id],M=S.uniforms,v=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let y=0,x=M.length;y<x;y++){const w=M[y];if(Array.isArray(w))for(let F=0,P=w.length;F<P;F++)h(w[F],y,F,v);else h(w,y,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,R,M,v){if(u(S,R,M,v)===!0){const y=S.__offset,x=S.value;if(Array.isArray(x)){let w=0;for(let F=0;F<x.length;F++){const P=x[F],O=_(P,!0);l(P,S.__data,w),w+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else l(x,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,S.__data)}}function l(S,R,M){typeof S=="number"||typeof S=="boolean"?R[M]=S:S.isMatrix3?(R[M]=S.elements[0],R[M+1]=S.elements[1],R[M+2]=S.elements[2],R[M+3]=0,R[M+4]=S.elements[3],R[M+5]=S.elements[4],R[M+6]=S.elements[5],R[M+7]=0,R[M+8]=S.elements[6],R[M+9]=S.elements[7],R[M+10]=S.elements[8],R[M+11]=0):ArrayBuffer.isView(S)?R.set(S.subarray(0,R.length-M),M):S.toArray(R,M)}function u(S,R,M,v){const y=S.value,x=R+"_"+M;if(Array.isArray(y)){v[x]===void 0&&(v[x]=[]);const w=v[x];let F=!1;for(let P=0;P<y.length;P++)p(y[P],w,P)===!0&&(F=!0);return F}return p(y,v,x)}function p(S,R,M){if(R[M]===void 0)return typeof S=="number"||typeof S=="boolean"?R[M]=S:ArrayBuffer.isView(S)?R[M]=S.slice():R[M]=S.clone(),!0;{const v=R[M];if(typeof S=="number"||typeof S=="boolean"){if(v!==S)return R[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(v.equals(S)===!1)return v.copy(S),!0}}return!1}function b(S){const R=S.uniforms;let M=0;const v=16;for(let x=0,w=R.length;x<w;x++){const F=Array.isArray(R[x])?R[x]:[R[x]];for(let P=0,O=F.length;P<O;P++){const I=F[P],V=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(R[x])||Array.isArray(I.value);let D=M;for(let k=0,j=V.length;k<j;k++){const N=V[k],z=_(N,L),X=M%v,Y=X%z.boundary,Z=X+Y;M+=Y,Z!==0&&v-Z<z.storage&&(M+=v-Z),k===0&&(D=M),M+=z.storage}const W=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new W((M-D)/Float32Array.BYTES_PER_ELEMENT),I.__offset=D}}const y=M%v;return y>0&&(M+=v-y),S.__size=M,S.__cache={},this}function _(S,R){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",S),R===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(S){const R=S.target;R.removeEventListener("dispose",m),i.deleteBuffer(r[R.id]),delete r[R.id],delete a[R.id]}function f(){for(const S in r)i.deleteBuffer(r[S]);r={},a={}}return{bind:s,update:o,dispose:f}}const T0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ln=null;function R0(){return Ln===null&&(Ln=new _h(T0,16,16,Fi,Hn),Ln.name="DFG_LUT",Ln.minFilter=ln,Ln.magFilter=ln,Ln.wrapS=Jn,Ln.wrapT=Jn,Ln.generateMipmaps=!1,Ln.needsUpdate=!0),Ln}class C0{constructor(e={}){const{canvas:t=ju(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:u=!1,outputBufferType:p=fn}=e;this.isWebGLRenderer=!0;let b;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=n.getContextAttributes().alpha}else b=s;const _=p,m=new Set([Co,Ro,To]),f=new Set([fn,Gn,yr,nr,wo,Eo]),S=new Uint32Array(4),R=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let v=null,y=null;const x=[],w=[];let F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let O=!1,I=null,V=null,L=null,D=null;this._outputColorSpace=xn;let W=0,k=0,j=null,N=-1,z=null;const X=new Ot,Y=new Ot;let Z=null;const H=new pt(0);let re=0,ue=t.width,Ae=t.height,se=1,Le=null,Ve=null;const Oe=new Ot(0,0,ue,Ae),Je=new Ot(0,0,ue,Ae);let at=!1;const $e=new Mr,mt=new Lo;let _t=!1,At=!1;const gt=new Lt,ce=new q,Te=new Ot,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let De=!1;function ye(){return j===null?se:1}let U=n;function Ce(E,G){return t.getContext(E,G)}let Ue,qe,de,Ze,me,Be,C,A,K,he,le,be,Me,ie,ae,ve,B,ee,$,Se,ge,_e,je;try{const E={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:d,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${So}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Re,!1),U===null){const G="webgl2";if(U=Ce(G,E),U===null)throw Ce(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(E){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Mt("WebGLRenderer: "+E.message),E}function rt(){Ue=new Dm(U),Ue.init(),ge=new v0(U,Ue),qe=new ym(U,Ue,e,ge),de=new x0(U,Ue),qe.reversedDepthBuffer&&u&&de.buffers.depth.setReversed(!0),V=U.createFramebuffer(),L=U.createFramebuffer(),D=U.createFramebuffer(),Ze=new Im(U),me=new i0,Be=new b0(U,Ue,de,me,qe,ge,Ze),C=new Fm(P),A=new Oh(U),_e=new vm(U,A),K=new Lm(U,A,Ze,_e),he=new Um(U,K,A,_e,Ze),ee=new Om(U,qe,Be),ae=new Sm(me),le=new n0(P,C,Ue,qe,_e,ae),be=new w0(P,me),Me=new a0,ie=new u0(Ue),B=new bm(P,C,de,he,b,d),ve=new g0(P,he,qe),je=new E0(U,Ze,qe,de),$=new _m(U,Ue,Ze),Se=new Nm(U,Ue,Ze),Ze.programs=le.programs,P.capabilities=qe,P.extensions=Ue,P.properties=me,P.renderLists=Me,P.shadowMap=ve,P.state=de,P.info=Ze}_!==fn&&(F=new km(_,t.width,t.height,o,r,a));const pe=new M0(P,U);this.xr=pe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const E=Ue.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ue.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(E){E!==void 0&&(se=E,this.setSize(ue,Ae,!1))},this.getSize=function(E){return E.set(ue,Ae)},this.setSize=function(E,G,te=!0){if(pe.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=E,Ae=G,t.width=Math.floor(E*se),t.height=Math.floor(G*se),te===!0&&(t.style.width=E+"px",t.style.height=G+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(ue*se,Ae*se).floor()},this.setDrawingBufferSize=function(E,G,te){ue=E,Ae=G,se=te,t.width=Math.floor(E*te),t.height=Math.floor(G*te),this.setViewport(0,0,E,G)},this.setEffects=function(E){if(_===fn){Mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let G=0;G<E.length;G++)if(E[G].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(X)},this.getViewport=function(E){return E.copy(Oe)},this.setViewport=function(E,G,te,J){E.isVector4?Oe.set(E.x,E.y,E.z,E.w):Oe.set(E,G,te,J),de.viewport(X.copy(Oe).multiplyScalar(ye()).round())},this.getScissor=function(E){return E.copy(Je)},this.setScissor=function(E,G,te,J){E.isVector4?Je.set(E.x,E.y,E.z,E.w):Je.set(E,G,te,J),de.scissor(Y.copy(Je).multiplyScalar(ye()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(E){de.setScissorTest(at=E)},this.setOpaqueSort=function(E){Le=E},this.setTransparentSort=function(E){Ve=E},this.getClearColor=function(E){return E.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,te=!0){let J=0;if(E){let Q=!1;if(j!==null){const Ee=j.texture.format;Q=m.has(Ee)}if(Q){const Ee=j.texture.type,ke=f.has(Ee),we=B.getClearColor(),Fe=B.getClearAlpha(),He=we.r,tt=we.g,ct=we.b;ke?(S[0]=He,S[1]=tt,S[2]=ct,S[3]=Fe,U.clearBufferuiv(U.COLOR,0,S)):(R[0]=He,R[1]=tt,R[2]=ct,R[3]=Fe,U.clearBufferiv(U.COLOR,0,R))}else J|=U.COLOR_BUFFER_BIT}G&&(J|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(J|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&U.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),B.dispose(),Me.dispose(),ie.dispose(),Be.dispose(),me.dispose(),C.dispose(),he.dispose(),K.dispose(),_e.dispose(),je.dispose(),le.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Ii),pe.removeEventListener("sessionend",T),oe.stop()};function Ke(E){E.preventDefault(),al("WebGLRenderer: Context Lost."),O=!0}function it(){al("WebGLRenderer: Context Restored."),O=!1;const E=Ze.autoReset,G=ve.enabled,te=ve.autoUpdate,J=ve.needsUpdate,Q=ve.type;rt(),Ze.autoReset=E,ve.enabled=G,ve.autoUpdate=te,ve.needsUpdate=J,ve.type=Q}function Re(E){Mt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function yt(E){const G=E.target;G.removeEventListener("dispose",yt),Bt(G)}function Bt(E){vn(E),me.remove(E)}function vn(E){const G=me.get(E).programs;G!==void 0&&(G.forEach(function(te){le.releaseProgram(te)}),E.isShaderMaterial&&le.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,te,J,Q,Ee){G===null&&(G=nt);const ke=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,we=Ud(E,G,te,J,Q);de.setMaterial(J,ke);let Fe=te.index,He=1;if(J.wireframe===!0){if(Fe=K.getWireframeAttribute(te),Fe===void 0)return;He=2}const tt=te.drawRange,ct=te.attributes.position;let ze=tt.start*He,dt=(tt.start+tt.count)*He;Ee!==null&&(ze=Math.max(ze,Ee.start*He),dt=Math.min(dt,(Ee.start+Ee.count)*He)),Fe!==null?(ze=Math.max(ze,0),dt=Math.min(dt,Fe.count)):ct!=null&&(ze=Math.max(ze,0),dt=Math.min(dt,ct.count));const Gt=dt-ze;if(Gt<0||Gt===1/0)return;_e.setup(Q,J,we,te,Fe);let Ft,Ct=$;if(Fe!==null&&(Ft=A.get(Fe),Ct=Se,Ct.setIndex(Ft)),Q.isMesh)J.wireframe===!0?(de.setLineWidth(J.wireframeLinewidth*ye()),Ct.setMode(U.LINES)):Ct.setMode(U.TRIANGLES);else if(Q.isLine){let Qt=J.linewidth;Qt===void 0&&(Qt=1),de.setLineWidth(Qt*ye()),Q.isLineSegments?Ct.setMode(U.LINES):Q.isLineLoop?Ct.setMode(U.LINE_LOOP):Ct.setMode(U.LINE_STRIP)}else Q.isPoints?Ct.setMode(U.POINTS):Q.isSprite&&Ct.setMode(U.TRIANGLES);if(Q.isBatchedMesh)if(Ue.get("WEBGL_multi_draw"))Ct.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Qt=Q._multiDrawStarts,Ge=Q._multiDrawCounts,rn=Q._multiDrawCount,St=Fe?A.get(Fe).bytesPerElement:1,bi=me.get(J).currentProgram.getUniforms();for(let en=0;en<rn;en++)bi.setValue(U,"_gl_DrawID",en),Ct.render(Qt[en]/St,Ge[en])}else if(Q.isInstancedMesh)Ct.renderInstances(ze,Gt,Q.count);else if(te.isInstancedBufferGeometry){const Qt=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ge=Math.min(te.instanceCount,Qt);Ct.renderInstances(ze,Gt,Ge)}else Ct.render(ze,Gt)};function Cr(E,G,te,J){I!==null&&E.isNodeMaterial&&I.setObject(J,E),_t===!0&&ae.setState(E,te,!1),E.transparent===!0&&E.side===En&&E.forceSinglePass===!1?(E.side=cn,E.needsUpdate=!0,Wn(E,G,J),E.side=Pi,E.needsUpdate=!0,Wn(E,G,J),E.side=En):Wn(E,G,J)}this.compile=function(E,G,te=null){te===null&&(te=E),I!==null&&I.renderStart(E,G,te),y=ie.get(te),y.init(G),w.push(y),te.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),E!==te&&E.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),y.setupLights(),I!==null&&I.updateLights(y.state.lightsArray),At=this.localClippingEnabled,_t=ae.init(this.clippingPlanes,At),_t===!0&&ae.setGlobalState(this.clippingPlanes,G),I!==null&&ve.render(y.state.shadowsArray,te,G);const J=new Set;return E.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Ee=Q.material;if(Ee)if(Array.isArray(Ee))for(let ke=0;ke<Ee.length;ke++){const we=Ee[ke];Cr(we,te,G,Q),J.add(we)}else Cr(Ee,te,G,Q),J.add(Ee)}),y=w.pop(),I!==null&&I.renderEnd(),J},this.compileAsync=function(E,G,te=null){const J=this.compile(E,G,te);return new Promise(Q=>{function Ee(){if(J.forEach(function(ke){const Fe=me.get(ke).currentProgram;(Fe===void 0||Fe.isReady())&&J.delete(ke)}),J.size===0){Q(E);return}setTimeout(Ee,10)}Ue.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let sr=null;function Pr(E){sr&&sr(E)}function Ii(){oe.stop()}function T(){oe.start()}const oe=new nd;oe.setAnimationLoop(Pr),typeof self<"u"&&oe.setContext(self),this.setAnimationLoop=function(E){sr=E,pe.setAnimationLoop(E),E===null?oe.stop():oe.start()},pe.addEventListener("sessionstart",Ii),pe.addEventListener("sessionend",T),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){Mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;I!==null&&I.renderStart(E,G);const te=pe.enabled===!0&&pe.isPresenting===!0,J=F!==null&&(j===null||te)&&F.begin(P,j);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(G),G=pe.getCamera()),E.isScene===!0&&E.onBeforeRender(P,E,G,j),y=ie.get(E,w.length),y.init(G),y.state.textureUnits=Be.getTextureUnits(),w.push(y),gt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?mt.setFromArrayCamera(G):$e.setFromProjectionMatrix(gt,Cn,G.reversedDepth),At=this.localClippingEnabled,_t=ae.init(this.clippingPlanes,At),v=Me.get(E,x.length),v.init(),x.push(v),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){const ke=P.xr.getDepthSensingMesh();ke!==null&&xe(ke,G,-1/0,P.sortObjects)}xe(E,G,0,P.sortObjects),v.finish(),I!==null&&I.updateLights(y.state.lightsArray),P.sortObjects===!0&&v.sort(Le,Ve),De=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,De&&B.addToRenderList(v,E),this.info.autoReset===!0&&this.info.reset(),_t===!0&&ae.beginShadows();const Q=y.state.shadowsArray;if(ve.render(Q,E,G),_t===!0&&ae.endShadows(),(J&&F.hasRenderPass())===!1){const ke=v.opaque,we=v.transmissive;if(y.setupLights(),G.isArrayCamera){const Fe=G.cameras;if(we.length>0)for(let He=0,tt=Fe.length;He<tt;He++){const ct=Fe[He];Rt(ke,we,E,ct)}De&&B.render(E);for(let He=0,tt=Fe.length;He<tt;He++){const ct=Fe[He];Ie(v,E,ct,ct.viewport)}}else we.length>0&&Rt(ke,we,E,G),De&&B.render(E),Ie(v,E,G)}j!==null&&k===0&&(Be.updateMultisampleRenderTarget(j),Be.updateRenderTargetMipmap(j)),J&&F.end(P),E.isScene===!0&&E.onAfterRender(P,E,G),_e.resetDefaultState(),N=-1,z=null,w.pop(),w.length>0?(y=w[w.length-1],Be.setTextureUnits(y.state.textureUnits),_t===!0&&ae.setGlobalState(P.clippingPlanes,y.state.camera)):y=null,x.pop(),x.length>0?v=x[x.length-1]:v=null,I!==null&&I.renderEnd()};function xe(E,G,te,J){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)te=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)y.pushLight(E),E.castShadow&&y.pushShadow(E);else if(E.isSprite){const ke=G.isArrayCamera?mt:$e;if(!E.frustumCulled||E.intersectsFrustum(ke)){J&&Te.setFromMatrixPosition(E.matrixWorld).applyMatrix4(gt);const we=he.update(E),Fe=E.material;Fe.visible&&v.push(E,we,Fe,te,Te.z,null,G)}}else if(E.isMesh||E.isLine||E.isPoints){const ke=G.isArrayCamera?mt:$e;if(!E.frustumCulled||E.intersectsFrustum(ke)){const we=he.update(E),Fe=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Te.copy(E.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Te.copy(we.boundingSphere.center)),Te.applyMatrix4(E.matrixWorld).applyMatrix4(gt)),Array.isArray(Fe)){const He=we.groups;for(let tt=0,ct=He.length;tt<ct;tt++){const ze=He[tt],dt=Fe[ze.materialIndex];dt&&dt.visible&&v.push(E,we,dt,te,Te.z,ze,G)}}else Fe.visible&&v.push(E,we,Fe,te,Te.z,null,G)}}}const Ee=E.children;for(let ke=0,we=Ee.length;ke<we;ke++)xe(Ee[ke],G,te,J)}function Ie(E,G,te,J){const{opaque:Q,transmissive:Ee,transparent:ke}=E;y.setupLightsView(te),_t===!0&&ae.setGlobalState(P.clippingPlanes,te),J&&de.viewport(X.copy(J)),Q.length>0&&kt(Q,G,te),Ee.length>0&&kt(Ee,G,te),ke.length>0&&kt(ke,G,te),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Rt(E,G,te,J){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[J.id]===void 0){const ze=Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[J.id]=new zn(1,1,{generateMipmaps:!0,type:ze?Hn:fn,minFilter:hi,samples:Math.max(4,qe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}const Ee=y.state.transmissionRenderTarget[J.id],ke=J.viewport||X;Ee.setSize(ke.z*P.transmissionResolutionScale,ke.w*P.transmissionResolutionScale);const we=P.getRenderTarget(),Fe=P.getActiveCubeFace(),He=P.getActiveMipmapLevel();P.setRenderTarget(Ee),P.getClearColor(H),re=P.getClearAlpha(),re<1&&P.setClearColor(16777215,.5),P.clear(),De&&B.render(te);const tt=P.toneMapping;P.toneMapping=Qn;const ct=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),y.setupLightsView(J),_t===!0&&ae.setGlobalState(P.clippingPlanes,J),kt(E,te,J),Be.updateMultisampleRenderTarget(Ee),Be.updateRenderTargetMipmap(Ee),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let dt=0,Gt=G.length;dt<Gt;dt++){const Ft=G[dt],{object:Ct,geometry:Qt,material:Ge,group:rn}=Ft;if(Ge.side===En&&Ct.layers.test(J.layers)){const St=Ge.side;Ge.side=cn,Ge.needsUpdate=!0,zt(Ct,te,J,Qt,Ge,rn),Ge.side=St,Ge.needsUpdate=!0,ze=!0}}ze===!0&&(Be.updateMultisampleRenderTarget(Ee),Be.updateRenderTargetMipmap(Ee))}P.setRenderTarget(we,Fe,He),P.setClearColor(H,re),ct!==void 0&&(J.viewport=ct),P.toneMapping=tt}function kt(E,G,te){const J=G.isScene===!0?G.overrideMaterial:null;for(let Q=0,Ee=E.length;Q<Ee;Q++){const ke=E[Q],{object:we,geometry:Fe,group:He}=ke;let tt=ke.material;tt.allowOverride===!0&&J!==null&&(tt=J),we.layers.test(te.layers)&&zt(we,G,te,Fe,tt,He)}}function zt(E,G,te,J,Q,Ee){I!==null&&Q.isNodeMaterial&&I.setObject(E,Q),E.onBeforeRender(P,G,te,J,Q,Ee),E.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Q.onBeforeRender(P,G,te,J,E,Ee),Q.transparent===!0&&Q.side===En&&Q.forceSinglePass===!1?(Q.side=cn,Q.needsUpdate=!0,P.renderBufferDirect(te,G,J,Q,E,Ee),Q.side=Pi,Q.needsUpdate=!0,P.renderBufferDirect(te,G,J,Q,E,Ee),Q.side=En):P.renderBufferDirect(te,G,J,Q,E,Ee),E.onAfterRender(P,G,te,J,Q,Ee)}function Pn(E){let G=0;for(const te of E)te.texture!==null&&G++;return G}function Wn(E,G,te){G.isScene!==!0&&(G=nt);const J=me.get(E),Q=y.state.lights,Ee=y.state.shadowsArray,ke=Q.state.version,we=le.getParameters(E,Q.state,Ee,G,te,y.state.lightProbeGridArray),Fe=le.getProgramCacheKey(we);let He=J.programs;J.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,J.fog=G.fog;const tt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;J.envMap=C.get(E.envMap||J.environment,tt),J.envMapRotation=J.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,He===void 0&&(E.addEventListener("dispose",yt),He=new Map,J.programs=He,J.programVariants=new Map);let ct=He.get(Fe);if(ct!==void 0){if(J.currentProgram===ct&&J.lightsStateVersion===ke)return qo(E,we),ct}else we.uniforms=le.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,te,we),E.onBeforeCompile(we,P),ct=le.acquireProgram(we,Fe),He.set(Fe,ct),J.uniforms=we.uniforms;const ze=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ze.clippingPlanes=ae.uniform),qo(E,we),J.needsLights=kd(E),J.lightsStateVersion=ke,J.needsLights&&(ze.ambientLightColor.value=Q.state.ambient,ze.lightProbe.value=Q.state.probe,ze.sunLights.value=Q.state.sun,ze.sunLightShadows.value=Q.state.sunShadow,ze.directionalLights.value=Q.state.directional,ze.directionalLightShadows.value=Q.state.directionalShadow,ze.spotLights.value=Q.state.spot,ze.spotLightShadows.value=Q.state.spotShadow,ze.rectAreaLights.value=Q.state.rectArea,ze.ltc_1.value=Q.state.rectAreaLTC1,ze.ltc_2.value=Q.state.rectAreaLTC2,ze.pointLights.value=Q.state.point,ze.pointLightShadows.value=Q.state.pointShadow,ze.hemisphereLights.value=Q.state.hemi,ze.sunShadowMatrix.value=Q.state.sunShadowMatrix,ze.sunShadowCascade.value=Q.state.sunShadowCascade,ze.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,ze.spotLightMatrix.value=Q.state.spotLightMatrix,ze.spotLightMap.value=Q.state.spotLightMap,ze.pointShadowMatrix.value=Q.state.pointShadowMatrix),J.numLightProbeGrids=Pn(y.state.lightProbeGridArray),J.currentProgram=ct,J.uniformsList=null,ct}function ni(E,G,te,J,Q){const Ee=me.get(E),ke=Ee.currentProgram.id+","+J+","+Q;let we=Ee.programVariants.get(ke);return we===void 0?(we=Wn(E,G,te),Ee.programVariants.set(ke,we)):(Ee.currentProgram=we,Ee.uniformsList=null,Ee.outputColorSpace=J,Ee.toneMapping=Q),we}function Fr(E){if(E.uniformsList===null){const G=E.currentProgram.getUniforms();E.uniformsList=ha.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function qo(E,G){const te=me.get(E);te.outputColorSpace=G.outputColorSpace,te.batching=G.batching,te.batchingColor=G.batchingColor,te.instancing=G.instancing,te.instancingColor=G.instancingColor,te.instancingMorph=G.instancingMorph,te.skinning=G.skinning,te.morphTargets=G.morphTargets,te.morphNormals=G.morphNormals,te.morphColors=G.morphColors,te.morphTargetsCount=G.morphTargetsCount,te.numClippingPlanes=G.numClippingPlanes,te.numIntersection=G.numClipIntersection,te.vertexAlphas=G.vertexAlphas,te.vertexTangents=G.vertexTangents,te.toneMapping=G.toneMapping}function Ud(E,G,te,J,Q){G.isScene!==!0&&(G=nt),Be.resetTextureUnits();const Ee=G.fog,ke=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?G.environment:null,we=j===null?P.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ft.workingColorSpace,Fe=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,He=C.get(J.envMap||ke,Fe),tt=J.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,ct=!!te.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),ze=!!te.morphAttributes.position,dt=!!te.morphAttributes.normal,Gt=!!te.morphAttributes.color;let Ft=Qn;J.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ft=P.toneMapping);const Ct=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Qt=Ct!==void 0?Ct.length:0,Ge=me.get(J),rn=y.state.lights;if(_t===!0&&(At===!0||E!==z)){const Nt=E===z&&J.id===N;ae.setState(J,E,Nt)}let St=!1,bi=!1;J.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==rn.state.version||Q.isBatchedMesh&&Ge.batching===!1||!Q.isBatchedMesh&&Ge.batching===!0||Q.isBatchedMesh&&Ge.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ge.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ge.instancing===!1||!Q.isInstancedMesh&&Ge.instancing===!0||Q.isSkinnedMesh&&Ge.skinning===!1||!Q.isSkinnedMesh&&Ge.skinning===!0||Q.isInstancedMesh&&Ge.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ge.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ge.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ge.instancingMorph===!1&&Q.morphTexture!==null||Ge.envMap!==He||J.fog===!0&&Ge.fog!==Ee||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==ae.numPlanes||Ge.numIntersection!==ae.numIntersection)||Ge.vertexAlphas!==tt||Ge.vertexTangents!==ct||Ge.morphTargets!==ze||Ge.morphNormals!==dt||Ge.morphColors!==Gt||Ge.morphTargetsCount!==Qt||Ge.numLightProbeGrids!==Pn(y.state.lightProbeGridArray)?St=!0:(Ge.outputColorSpace!==we||Ge.toneMapping!==Ft)&&(bi=!0):(St=!0,Ge.__version=J.version);let en=Ge.currentProgram;(St===!0||bi===!0)&&(en=bi===!0?ni(J,G,Q,we,Ft):Wn(J,G,Q),I&&J.isNodeMaterial&&I.onUpdateProgram(J,en,Ge));let Dr=!1,ii=!1,vi=!1;const bt=en.getUniforms(),Yt=Ge.uniforms;if(de.useProgram(en.program)&&(Dr=!0,ii=!0,vi=!0),J.id!==N&&(N=J.id,ii=!0),Dr||z!==E){de.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),bt.setValue(U,"projectionMatrix",E.projectionMatrix),bt.setValue(U,"viewMatrix",E.matrixWorldInverse);const qt=bt.map.cameraPosition;qt!==void 0&&qt.setValue(U,ce.setFromMatrixPosition(E.matrixWorld)),qe.logarithmicDepthBuffer&&bt.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&bt.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),z!==E&&(z=E,ii=!0,vi=!0)}if(Ge.needsLights&&(rn.state.sunShadowMap.length>0&&bt.setValue(U,"sunShadowMap",rn.state.sunShadowMap,Be),rn.state.directionalShadowMap.length>0&&bt.setValue(U,"directionalShadowMap",rn.state.directionalShadowMap,Be),rn.state.spotShadowMap.length>0&&bt.setValue(U,"spotShadowMap",rn.state.spotShadowMap,Be),rn.state.pointShadowMap.length>0&&bt.setValue(U,"pointShadowMap",rn.state.pointShadowMap,Be)),Q.isSkinnedMesh){bt.setOptional(U,Q,"bindMatrix"),bt.setOptional(U,Q,"bindMatrixInverse");const Nt=Q.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),bt.setValue(U,"boneTexture",Nt.boneTexture,Be))}Q.isBatchedMesh&&(bt.setOptional(U,Q,"batchingTexture"),bt.setValue(U,"batchingTexture",Q._matricesTexture,Be),bt.setOptional(U,Q,"batchingIdTexture"),bt.setValue(U,"batchingIdTexture",Q._indirectTexture,Be),bt.setOptional(U,Q,"batchingColorTexture"),Q._colorsTexture!==null&&bt.setValue(U,"batchingColorTexture",Q._colorsTexture,Be));const _n=te.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&ee.update(Q,te,en),(ii||Ge.receiveShadow!==Q.receiveShadow)&&(Ge.receiveShadow=Q.receiveShadow,bt.setValue(U,"receiveShadow",Q.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&G.environment!==null&&(Yt.envMapIntensity.value=G.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=R0()),ii){if(bt.setValue(U,"toneMappingExposure",P.toneMappingExposure),Ge.needsLights&&Bd(Yt,vi),Ee&&J.fog===!0&&be.refreshFogUniforms(Yt,Ee),be.refreshMaterialUniforms(Yt,J,se,Ae,y.state.transmissionRenderTarget[E.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){const Nt=M;let qt=0;for(const Vn of y.state.lightProbeGridArray)Vn.texture!==null&&(Nt.textures[qt]=Vn.texture,Nt.min[qt]=Vn.boundingBox.min,Nt.max[qt]=Vn.boundingBox.max,Nt.resolution[qt]=Vn.resolution,qt++);for(const Vn in Nt)Nt[Vn].length=qt;Yt.probesSH.value=Nt.textures,Yt.probesMin.value=Nt.min,Yt.probesMax.value=Nt.max,Yt.probesResolution.value=Nt.resolution}ha.upload(U,Fr(Ge),Yt,Be)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ha.upload(U,Fr(Ge),Yt,Be),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&bt.setValue(U,"center",Q.center),bt.setValue(U,"modelViewMatrix",Q.modelViewMatrix),bt.setValue(U,"normalMatrix",Q.normalMatrix),bt.setValue(U,"modelMatrix",Q.matrixWorld),J.uniformsGroups!==void 0){const Nt=J.uniformsGroups;for(let qt=0,Vn=Nt.length;qt<Vn;qt++){const Ko=Nt[qt];je.update(Ko,en),je.bind(Ko,en)}}return en}function Bd(E,G){E.ambientLightColor.needsUpdate=G,E.lightProbe.needsUpdate=G,E.sunLights.needsUpdate=G,E.sunLightShadows.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function kd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(E,G,te){const J=me.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),me.get(E.texture).__webglTexture=G,me.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:te,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){const te=me.get(E);te.__webglFramebuffer=G,te.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(E,G=0,te=0){j=E,W=G,k=te;let J=null,Q=!1,Ee=!1;if(E){const we=me.get(E);if(we.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(U.FRAMEBUFFER,we.__webglFramebuffer),X.copy(E.viewport),Y.copy(E.scissor),Z=E.scissorTest,de.viewport(X),de.scissor(Y),de.setScissorTest(Z),N=-1;return}else if(we.__webglFramebuffer===void 0)Be.setupRenderTarget(E);else if(we.__hasExternalTextures)Be.rebindTextures(E,me.get(E.texture).__webglTexture,me.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const tt=E.depthTexture;if(we.__boundDepthTexture!==tt){if(tt!==null&&me.has(tt)&&(E.width!==tt.image.width||E.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(E)}}const Fe=E.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ee=!0);const He=me.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(He[G])?J=He[G][te]:J=He[G],Q=!0):E.samples>0&&Be.useMultisampledRTT(E)===!1?J=me.get(E).__webglMultisampledFramebuffer:Array.isArray(He)?J=He[te]:J=He,X.copy(E.viewport),Y.copy(E.scissor),Z=E.scissorTest}else X.copy(Oe).multiplyScalar(se).floor(),Y.copy(Je).multiplyScalar(se).floor(),Z=at;if(te!==0&&(J=V),de.bindFramebuffer(U.FRAMEBUFFER,J)&&de.drawBuffers(E,J),de.viewport(X),de.scissor(Y),de.setScissorTest(Z),Q){const we=me.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,we.__webglTexture,te)}else if(Ee){const we=G;for(let Fe=0;Fe<E.textures.length;Fe++){const He=me.get(E.textures[Fe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Fe,He.__webglTexture,te,we)}}else if(E!==null&&te!==0){const we=me.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,we.__webglTexture,te)}N=-1};function Xo(E){const G=me.get(E);return(G.__readFormat!==E.format||G.__readType!==E.type)&&(G.__readFormat=E.format,G.__readType=E.type,G.__formatReadable=qe.textureFormatReadable(E.format),G.__typeReadable=qe.textureTypeReadable(E.type)),G}this.readRenderTargetPixels=function(E,G,te,J,Q,Ee,ke,we=0){if(!(E&&E.isWebGLRenderTarget)){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=me.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ke!==void 0&&(Fe=Fe[ke],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){de.bindFramebuffer(U.FRAMEBUFFER,Fe);try{const He=E.textures[we],tt=He.format,ct=He.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+we);const ze=Xo(He);if(ze.__formatReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){Mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-J&&te>=0&&te<=E.height-Q&&U.readPixels(G,te,J,Q,ge.convert(tt),ge.convert(ct),Ee)}finally{const He=j!==null?me.get(j).__webglFramebuffer:null;de.bindFramebuffer(U.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(E,G,te,J,Q,Ee,ke,we=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=me.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ke!==void 0&&(Fe=Fe[ke],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(G>=0&&G<=E.width-J&&te>=0&&te<=E.height-Q){de.bindFramebuffer(U.FRAMEBUFFER,Fe);const He=E.textures[we],tt=He.format,ct=He.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+we);const ze=Xo(He);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const dt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,dt),U.bufferData(U.PIXEL_PACK_BUFFER,Ee.byteLength,U.STREAM_READ),U.readPixels(G,te,J,Q,ge.convert(tt),ge.convert(ct),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);const Gt=j!==null?me.get(j).__webglFramebuffer:null;de.bindFramebuffer(U.FRAMEBUFFER,Gt);const Ft=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await qu(U,Ft,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,dt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Ee),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(dt),U.deleteSync(Ft),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,te=0){const J=Math.pow(2,-te),Q=Math.floor(E.image.width*J),Ee=Math.floor(E.image.height*J),ke=G!==null?G.x:0,we=G!==null?G.y:0;Be.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,te,0,0,ke,we,Q,Ee),de.unbindTexture()},this.copyTextureToTexture=function(E,G,te=null,J=null,Q=0,Ee=0){let ke,we,Fe,He,tt,ct,ze,dt,Gt;const Ft=E.isCompressedTexture?E.mipmaps[Ee]:E.image;if(te!==null)ke=te.max.x-te.min.x,we=te.max.y-te.min.y,Fe=te.isBox3?te.max.z-te.min.z:1,He=te.min.x,tt=te.min.y,ct=te.isBox3?te.min.z:0;else{const bt=Math.pow(2,-Q);ke=Math.floor(Ft.width*bt),we=Math.floor(Ft.height*bt),E.isDataArrayTexture?Fe=Ft.depth:E.isData3DTexture?Fe=Math.floor(Ft.depth*bt):Fe=1,He=0,tt=0,ct=0}J!==null?(ze=J.x,dt=J.y,Gt=J.z):(ze=0,dt=0,Gt=0);const Ct=ge.convert(G.format),Qt=ge.convert(G.type);let Ge;G.isData3DTexture?(Be.setTexture3D(G,0),Ge=U.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Be.setTexture2DArray(G,0),Ge=U.TEXTURE_2D_ARRAY):(Be.setTexture2D(G,0),Ge=U.TEXTURE_2D),de.activeTexture(U.TEXTURE0),de.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),de.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),de.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);const rn=de.getParameter(U.UNPACK_ROW_LENGTH),St=de.getParameter(U.UNPACK_IMAGE_HEIGHT),bi=de.getParameter(U.UNPACK_SKIP_PIXELS),en=de.getParameter(U.UNPACK_SKIP_ROWS),Dr=de.getParameter(U.UNPACK_SKIP_IMAGES);de.pixelStorei(U.UNPACK_ROW_LENGTH,Ft.width),de.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ft.height),de.pixelStorei(U.UNPACK_SKIP_PIXELS,He),de.pixelStorei(U.UNPACK_SKIP_ROWS,tt),de.pixelStorei(U.UNPACK_SKIP_IMAGES,ct);const ii=E.isDataArrayTexture||E.isData3DTexture,vi=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){const bt=me.get(E),Yt=me.get(G),_n=me.get(bt.__renderTarget),Nt=me.get(Yt.__renderTarget);de.bindFramebuffer(U.READ_FRAMEBUFFER,_n.__webglFramebuffer),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let qt=0;qt<Fe;qt++)ii&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,me.get(E).__webglTexture,Q,ct+qt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,me.get(G).__webglTexture,Ee,Gt+qt)),U.blitFramebuffer(He,tt,He+ke,tt+we,ze,dt,ze+ke,dt+we,U.DEPTH_BUFFER_BIT,U.NEAREST);de.bindFramebuffer(U.READ_FRAMEBUFFER,null),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Q!==0||E.isRenderTargetTexture||me.has(E)){const bt=me.get(E),Yt=me.get(G);de.bindFramebuffer(U.READ_FRAMEBUFFER,L),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,D);for(let _n=0;_n<Fe;_n++)ii?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,bt.__webglTexture,Q,ct+_n):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,bt.__webglTexture,Q),vi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Yt.__webglTexture,Ee,Gt+_n):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Yt.__webglTexture,Ee),Q!==0?U.blitFramebuffer(He,tt,He+ke,tt+we,ze,dt,ze+ke,dt+we,U.COLOR_BUFFER_BIT,U.NEAREST):vi?U.copyTexSubImage3D(Ge,Ee,ze,dt,Gt+_n,He,tt,ke,we):U.copyTexSubImage2D(Ge,Ee,ze,dt,He,tt,ke,we);de.bindFramebuffer(U.READ_FRAMEBUFFER,null),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else vi?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Ge,Ee,ze,dt,Gt,ke,we,Fe,Ct,Qt,Ft.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D(Ge,Ee,ze,dt,Gt,ke,we,Fe,Ct,Ft.data):U.texSubImage3D(Ge,Ee,ze,dt,Gt,ke,we,Fe,Ct,Qt,Ft):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Ee,ze,dt,ke,we,Ct,Qt,Ft.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Ee,ze,dt,Ft.width,Ft.height,Ct,Ft.data):U.texSubImage2D(U.TEXTURE_2D,Ee,ze,dt,ke,we,Ct,Qt,Ft);de.pixelStorei(U.UNPACK_ROW_LENGTH,rn),de.pixelStorei(U.UNPACK_IMAGE_HEIGHT,St),de.pixelStorei(U.UNPACK_SKIP_PIXELS,bi),de.pixelStorei(U.UNPACK_SKIP_ROWS,en),de.pixelStorei(U.UNPACK_SKIP_IMAGES,Dr),Ee===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&U.generateMipmap(Ge),de.unbindTexture()},this.initRenderTarget=function(E){me.get(E).__webglFramebuffer===void 0&&Be.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Be.setTextureCube(E,0):E.isData3DTexture?Be.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Be.setTexture2DArray(E,0):Be.setTexture2D(E,0),de.unbindTexture()},this.resetState=function(){W=0,k=0,j=null,de.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}var P0={trailer:59};function fd(i=256){let e=0,t=new Uint8Array(i);return{get buffer(){return t.buffer},reset(){e=0},bytesView(){return t.subarray(0,e)},bytes(){return t.slice(0,e)},writeByte(r){n(e+1),t[e]=r,e++},writeBytes(r,a=0,s=r.length){n(e+s);for(let o=0;o<s;o++)t[e++]=r[o+a]},writeBytesView(r,a=0,s=r.byteLength){n(e+s),t.set(r.subarray(a,a+s),e),e+=s}};function n(r){var a=t.length;if(a>=r)return;var s=1024*1024;r=Math.max(r,a*(a<s?2:1.125)>>>0),a!=0&&(r=Math.max(r,256));let o=t;t=new Uint8Array(r),e>0&&t.set(o.subarray(0,e),0)}}var _s=12,$l=5003,F0=[0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535];function D0(i,e,t,n,r=fd(512),a=new Uint8Array(256),s=new Int32Array($l),o=new Int32Array($l)){let d=s.length,c=Math.max(2,n);a.fill(0),o.fill(0),s.fill(-1);let h=0,l=0,u=c+1,p=u,b=!1,_=p,m=(1<<_)-1,f=1<<u-1,S=f+1,R=f+2,M=0,v=t[0],y=0;for(let F=d;F<65536;F*=2)++y;y=8-y,r.writeByte(c),w(f);let x=t.length;for(let F=1;F<x;F++)e:{let P=t[F],O=(P<<_s)+v,I=P<<y^v;if(s[I]===O){v=o[I];break e}let V=I===0?1:d-I;for(;s[I]>=0;)if(I-=V,I<0&&(I+=d),s[I]===O){v=o[I];break e}w(v),v=P,R<1<<_s?(o[I]=R++,s[I]=O):(s.fill(-1),R=f+2,b=!0,w(f))}return w(v),w(S),r.writeByte(0),r.bytesView();function w(F){for(h&=F0[l],l>0?h|=F<<l:h=F,l+=_;l>=8;)a[M++]=h&255,M>=254&&(r.writeByte(M),r.writeBytesView(a,0,M),M=0),h>>=8,l-=8;if((R>m||b)&&(b?(_=p,m=(1<<_)-1,b=!1):(++_,m=_===_s?1<<_:(1<<_)-1)),F==S){for(;l>0;)a[M++]=h&255,M>=254&&(r.writeByte(M),r.writeBytesView(a,0,M),M=0),h>>=8,l-=8;M>0&&(r.writeByte(M),r.writeBytesView(a,0,M),M=0)}}}var L0=D0;function pd(i,e,t){return i<<8&63488|e<<2&992|t>>3}function md(i,e,t,n){return i>>4|e&240|(t&240)<<4|(n&240)<<8}function gd(i,e,t){return i>>4<<8|e&240|t>>4}function ta(i,e,t){return i<e?e:i>t?t:i}function fa(i){return i*i}function Zl(i,e,t){var n=0,r=1e100;let a=i[e],s=a.cnt;a.ac;let o=a.rc,d=a.gc,c=a.bc;for(var h=a.fw;h!=0;h=i[h].fw){let u=i[h],p=u.cnt,b=s*p/(s+p);if(!(b>=r)){var l=0;l+=b*fa(u.rc-o),!(l>=r)&&(l+=b*fa(u.gc-d),!(l>=r)&&(l+=b*fa(u.bc-c),!(l>=r)&&(r=l,n=h)))}}a.err=r,a.nn=n}function ys(){return{ac:0,rc:0,gc:0,bc:0,cnt:0,nn:0,fw:0,bk:0,tm:0,mtm:0,err:0}}function N0(i,e){let t=e==="rgb444"?4096:65536,n=new Array(t),r=i.length;if(e==="rgba4444")for(let a=0;a<r;++a){let s=i[a],o=s>>24&255,d=s>>16&255,c=s>>8&255,h=s&255,l=md(h,c,d,o),u=l in n?n[l]:n[l]=ys();u.rc+=h,u.gc+=c,u.bc+=d,u.ac+=o,u.cnt++}else if(e==="rgb444")for(let a=0;a<r;++a){let s=i[a],o=s>>16&255,d=s>>8&255,c=s&255,h=gd(c,d,o),l=h in n?n[h]:n[h]=ys();l.rc+=c,l.gc+=d,l.bc+=o,l.cnt++}else for(let a=0;a<r;++a){let s=i[a],o=s>>16&255,d=s>>8&255,c=s&255,h=pd(c,d,o),l=h in n?n[h]:n[h]=ys();l.rc+=c,l.gc+=d,l.bc+=o,l.cnt++}return n}function xd(i,e,t={}){let{format:n="rgb565",clearAlpha:r=!0,clearAlphaColor:a=0,clearAlphaThreshold:s=0,oneBitAlpha:o=!1}=t;if(!i||!i.buffer)throw new Error("quantize() expected RGBA Uint8Array data");if(!(i instanceof Uint8Array)&&!(i instanceof Uint8ClampedArray))throw new Error("quantize() expected RGBA Uint8Array data");let d=new Uint32Array(i.buffer),c=t.useSqrt!==!1,h=n==="rgba4444",l=N0(d,n),u=l.length,p=u-1,b=new Uint32Array(u+1);for(var _=0,m=0;m<u;++m){let L=l[m];if(L!=null){var f=1/L.cnt;h&&(L.ac*=f),L.rc*=f,L.gc*=f,L.bc*=f,l[_++]=L}}fa(e)/_<.022&&(c=!1);for(var m=0;m<_-1;++m)l[m].fw=m+1,l[m+1].bk=m,c&&(l[m].cnt=Math.sqrt(l[m].cnt));c&&(l[m].cnt=Math.sqrt(l[m].cnt));var S,R,M;for(m=0;m<_;++m){Zl(l,m);var v=l[m].err;for(R=++b[0];R>1&&(M=R>>1,!(l[S=b[M]].err<=v));R=M)b[R]=S;b[R]=m}var y=_-e;for(m=0;m<y;){for(var x;;){var w=b[1];if(x=l[w],x.tm>=x.mtm&&l[x.nn].mtm<=x.tm)break;x.mtm==p?w=b[1]=b[b[0]--]:(Zl(l,w),x.tm=m);var v=l[w].err;for(R=1;(M=R+R)<=b[0]&&(M<b[0]&&l[b[M]].err>l[b[M+1]].err&&M++,!(v<=l[S=b[M]].err));R=M)b[R]=S;b[R]=w}var F=l[x.nn],P=x.cnt,O=F.cnt,f=1/(P+O);h&&(x.ac=f*(P*x.ac+O*F.ac)),x.rc=f*(P*x.rc+O*F.rc),x.gc=f*(P*x.gc+O*F.gc),x.bc=f*(P*x.bc+O*F.bc),x.cnt+=F.cnt,x.mtm=++m,l[F.bk].fw=F.fw,l[F.fw].bk=F.bk,F.mtm=p}let I=[];var V=0;for(m=0;;++V){let L=ta(Math.round(l[m].rc),0,255),D=ta(Math.round(l[m].gc),0,255),W=ta(Math.round(l[m].bc),0,255),k=255;h&&(k=ta(Math.round(l[m].ac),0,255),o&&(k=k<=(typeof o=="number"?o:127)?0:255),r&&k<=s&&(L=D=W=a,k=0));let j=h?[L,D,W,k]:[L,D,W];if(I0(I,j)||I.push(j),(m=l[m].fw)==0)break}return I}function I0(i,e){for(let t=0;t<i.length;t++){let n=i[t],r=n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2],a=n.length>=4&&e.length>=4?n[3]===e[3]:!0;if(r&&a)return!0}return!1}function bd(i,e,t="rgb565"){if(!i||!i.buffer)throw new Error("quantize() expected RGBA Uint8Array data");if(!(i instanceof Uint8Array)&&!(i instanceof Uint8ClampedArray))throw new Error("quantize() expected RGBA Uint8Array data");if(e.length>256)throw new Error("applyPalette() only works with 256 colors or less");let n=new Uint32Array(i.buffer),r=n.length,a=t==="rgb444"?4096:65536,s=new Uint8Array(r),o=new Array(a);if(t==="rgba4444")for(let d=0;d<r;d++){let c=n[d],h=c>>24&255,l=c>>16&255,u=c>>8&255,p=c&255,b=md(p,u,l,h),_=b in o?o[b]:o[b]=O0(p,u,l,h,e);s[d]=_}else{let d=t==="rgb444"?gd:pd;for(let c=0;c<r;c++){let h=n[c],l=h>>16&255,u=h>>8&255,p=h&255,b=d(p,u,l),_=b in o?o[b]:o[b]=U0(p,u,l,e);s[c]=_}}return s}function O0(i,e,t,n,r){let a=0,s=1e100;for(let o=0;o<r.length;o++){let d=r[o],c=d[3],h=wi(c-n);if(h>s)continue;let l=d[0];if(h+=wi(l-i),h>s)continue;let u=d[1];if(h+=wi(u-e),h>s)continue;let p=d[2];h+=wi(p-t),!(h>s)&&(s=h,a=o)}return a}function U0(i,e,t,n){let r=0,a=1e100;for(let s=0;s<n.length;s++){let o=n[s],d=o[0],c=wi(d-i);if(c>a)continue;let h=o[1];if(c+=wi(h-e),c>a)continue;let l=o[2];c+=wi(l-t),!(c>a)&&(a=c,r=s)}return r}function wi(i){return i*i}function vd(i={}){let{initialCapacity:e=4096,auto:t=!0}=i,n=fd(e),r=5003,a=new Uint8Array(256),s=new Int32Array(r),o=new Int32Array(r),d=!1;return{reset(){n.reset(),d=!1},finish(){n.writeByte(P0.trailer)},bytes(){return n.bytes()},bytesView(){return n.bytesView()},get buffer(){return n.buffer},get stream(){return n},writeHeader:c,writeFrame(h,l,u,p={}){let{transparent:b=!1,transparentIndex:_=0,delay:m=0,palette:f=null,repeat:S=0,colorDepth:R=8,dispose:M=-1}=p,v=!1;if(t?d||(v=!0,c(),d=!0):v=!!p.first,l=Math.max(0,Math.floor(l)),u=Math.max(0,Math.floor(u)),v){if(!f)throw new Error("First frame must include a { palette } option");k0(n,l,u,f,R),Jl(n,f),S>=0&&z0(n,S)}let y=Math.round(m/10);B0(n,M,y,b,_);let x=!!f&&!v;G0(n,l,u,x?f:null),x&&Jl(n,f),H0(n,h,l,u,R,a,s,o)}};function c(){_d(n,"GIF89a")}}function B0(i,e,t,n,r){i.writeByte(33),i.writeByte(249),i.writeByte(4),r<0&&(r=0,n=!1);var a,s;n?(a=1,s=2):(a=0,s=0),e>=0&&(s=e&7),s<<=2,i.writeByte(0|s|0|a),pi(i,t),i.writeByte(r||0),i.writeByte(0)}function k0(i,e,t,n,r=8){let a=1,s=0,o=Bo(n.length)-1,d=a<<7|r-1<<4|s<<3|o;pi(i,e),pi(i,t),i.writeBytes([d,0,0])}function z0(i,e){i.writeByte(33),i.writeByte(255),i.writeByte(11),_d(i,"NETSCAPE2.0"),i.writeByte(3),i.writeByte(1),pi(i,e),i.writeByte(0)}function Jl(i,e){let t=1<<Bo(e.length);for(let n=0;n<t;n++){let r=[0,0,0];n<e.length&&(r=e[n]),i.writeByte(r[0]),i.writeByte(r[1]),i.writeByte(r[2])}}function G0(i,e,t,n){if(i.writeByte(44),pi(i,0),pi(i,0),pi(i,e),pi(i,t),n){let r=0,a=0,s=Bo(n.length)-1;i.writeByte(128|r|a|0|s)}else i.writeByte(0)}function H0(i,e,t,n,r=8,a,s,o){L0(t,n,e,r,i,a,s,o)}function pi(i,e){i.writeByte(e&255),i.writeByte(e>>8&255)}function _d(i,e){for(var t=0;t<e.length;t++)i.writeByte(e.charCodeAt(t))}function Bo(i){return Math.max(Math.ceil(Math.log2(i)),1)}const An=200,ut=Math.PI/180;function ht(i,e,t){return i+(e-i)*t}function Yi(i,e,t){return{pelvisOffsetX:ht(i.pelvisOffsetX??0,e.pelvisOffsetX??0,t),pelvisOffsetY:ht(i.pelvisOffsetY,e.pelvisOffsetY,t),pelvisOffsetZ:ht(i.pelvisOffsetZ??0,e.pelvisOffsetZ??0,t),pelvisPitch:ht(i.pelvisPitch??0,e.pelvisPitch??0,t),pelvisRoll:ht(i.pelvisRoll??0,e.pelvisRoll??0,t),torsoPitch:ht(i.torsoPitch,e.torsoPitch,t),torsoTwist:ht(i.torsoTwist,e.torsoTwist,t),torsoRoll:ht(i.torsoRoll,e.torsoRoll,t),headPitch:ht(i.headPitch,e.headPitch,t),leftArmLift:ht(i.leftArmLift,e.leftArmLift,t),rightArmLift:ht(i.rightArmLift,e.rightArmLift,t),leftArmOut:ht(i.leftArmOut,e.leftArmOut,t),rightArmOut:ht(i.rightArmOut,e.rightArmOut,t),leftArmRot:ht(i.leftArmRot??0,e.leftArmRot??0,t),rightArmRot:ht(i.rightArmRot??0,e.rightArmRot??0,t),leftElbowFlex:ht(i.leftElbowFlex,e.leftElbowFlex,t),rightElbowFlex:ht(i.rightElbowFlex,e.rightElbowFlex,t),leftWristRot:ht(i.leftWristRot??0,e.leftWristRot??0,t),rightWristRot:ht(i.rightWristRot??0,e.rightWristRot??0,t),leftHipFlex:ht(i.leftHipFlex,e.leftHipFlex,t),rightHipFlex:ht(i.rightHipFlex,e.rightHipFlex,t),leftHipOut:ht(i.leftHipOut,e.leftHipOut,t),rightHipOut:ht(i.rightHipOut,e.rightHipOut,t),leftHipRot:ht(i.leftHipRot??0,e.leftHipRot??0,t),rightHipRot:ht(i.rightHipRot??0,e.rightHipRot??0,t),leftKneeFlex:ht(i.leftKneeFlex,e.leftKneeFlex,t),rightKneeFlex:ht(i.rightKneeFlex,e.rightKneeFlex,t),leftAnkleFlex:ht(i.leftAnkleFlex??0,e.leftAnkleFlex??0,t),rightAnkleFlex:ht(i.rightAnkleFlex??0,e.rightAnkleFlex??0,t)}}function Ql(i="medium"){switch(i){case"light":return{radiusScale:.72,thickScale:.72,extraOuterPlates:0};case"heavy":return{radiusScale:1.24,thickScale:1.22,extraOuterPlates:1};case"xl":return{radiusScale:1.42,thickScale:1.35,extraOuterPlates:2};case"medium":default:return{radiusScale:1,thickScale:1,extraOuterPlates:0}}}function ci(i,e,t,n=20){const r=t/2,a=[],s=6;for(let d=0;d<=s;d++){const c=d/s*(Math.PI/2);a.push(new Ye(Math.sin(c)*e,-r-Math.cos(c)*e))}a.push(new Ye((e+i)*.52,0));for(let d=0;d<=s;d++){const c=d/s*(Math.PI/2);a.push(new Ye(Math.cos(c)*i,r+Math.sin(c)*i))}const o=new La(a,n);return o.computeVertexNormals(),o}class Rn{constructor(e,t=320){ot(this,"canvas");ot(this,"outCanvas");ot(this,"outCtx");ot(this,"renderer");ot(this,"scene");ot(this,"camera");ot(this,"athlete");ot(this,"propMat");ot(this,"propBarbell");ot(this,"barbellInnerPlates",[]);ot(this,"barbellOuterPlates1",[]);ot(this,"barbellOuterPlates2",[]);ot(this,"propGobletDumbbell");ot(this,"propKettlebell");ot(this,"kbBody");ot(this,"propPlate");ot(this,"plateDisc");ot(this,"propBoxGroup");ot(this,"propBoxMesh");ot(this,"propBoxHighlight");ot(this,"benchRig");ot(this,"propPullupBar");ot(this,"propAbWheel");ot(this,"propCableTower");ot(this,"cablePulleyWheel");ot(this,"cableBoom");ot(this,"cableFootPlate");ot(this,"cableLineMesh");ot(this,"cableHandleGroup");ot(this,"jumpRopeSegments",[]);ot(this,"jumpRopeGroup");ot(this,"miniBandMesh");ot(this,"highlightStationActive",!1);ot(this,"cachedBenchAnchor",null);this.canvas=e,this.outCanvas=document.createElement("canvas"),this.outCanvas.width=An,this.outCanvas.height=An;const n=this.outCanvas.getContext("2d",{willReadFrequently:!0});if(!n)throw new Error("No se pudo inicializar el lienzo 2D para exportar GIF.");this.outCtx=n,this.renderer=new C0({canvas:this.canvas,antialias:!0,preserveDrawingBuffer:!0,alpha:!1}),this.renderer.setSize(t,t,!1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Sc,this.renderer.toneMapping=Mo,this.renderer.toneMappingExposure=1.12,this.scene=new uh,this.scene.background=new pt(1054759),this.camera=new wn(34,1,.1,100);const r=new Fh(14742270,1976635,1.05);this.scene.add(r);const a=new xs(16774635,1.85);a.position.set(2.4,4.2,3.4),a.castShadow=!0,a.shadow.mapSize.set(512,512),a.shadow.camera.near=.5,a.shadow.camera.far=14,a.shadow.camera.left=-2.8,a.shadow.camera.right=2.8,a.shadow.camera.top=3.4,a.shadow.camera.bottom=-1.6,a.shadow.bias=-.001,this.scene.add(a);const s=new xs(9684477,.85);s.position.set(-3,2.2,1.8),this.scene.add(s);const o=new xs(16708551,.95);o.position.set(0,2.8,-3.2),this.scene.add(o);const d=new Ne(new No(2.35,48),new Kt({color:1515571,roughness:.92,metalness:.04}));d.rotation.x=-Math.PI/2,d.receiveShadow=!0,this.scene.add(d);const c=new Ne(new mr(1.48,1.52,48),new po({color:3359061,side:En}));c.rotation.x=-Math.PI/2,c.position.y=.002,this.scene.add(c);const h=new Kt({color:9741240,roughness:.46,metalness:.12}),l=new Kt({color:15680580,roughness:.42,metalness:.04}),u=new Kt({color:12131356,roughness:.5,metalness:.05}),p=new Kt({color:14870768,roughness:.48,metalness:.06}),b=new Kt({color:988970,roughness:.75,metalness:.05}),_=new Kt({color:13358561,roughness:.25,metalness:.85}),m=new Kt({color:4674921,roughness:.45,metalness:.65}),f=new Kt({color:1976635,roughness:.55,metalness:.25}),S=new Kt({color:988970,roughness:.62,metalness:.08}),R=new Kt({color:1976635,roughness:.5,metalness:.2}),M=new Kt({color:16347926,roughness:.42,metalness:.12}),v=new Kt({color:3718648,roughness:.3,metalness:.7}),y=new Kt({color:2282478,roughness:.35,metalness:.2}),x=new Kt({color:1096065,roughness:.45,metalness:.08}),w=new po({color:2282478,side:En}),F=new Kt({color:1976635,roughness:.85,metalness:.05}),P=new Kt({color:14427686,roughness:.35,metalness:.08}),O=()=>{const De=new vt,ye=new Ne(new Dt(.014,.014,.24,12),_);ye.rotation.z=Math.PI/2,De.add(ye);const U=[],Ce=[];for(const Ue of[-1,1]){const qe=new Ne(new Dt(.055,.055,.032,16),f);qe.rotation.z=Math.PI/2,qe.position.x=Ue*.072,qe.castShadow=!0,De.add(qe),U.push(qe);const de=new Ne(new Dt(.052,.052,.026,16),M);de.rotation.z=Math.PI/2,de.position.x=Ue*.104,de.castShadow=!0,de.visible=!1,De.add(de),Ce.push(de)}return{group:De,innerPlates:U,outerPlates:Ce}},I=()=>{const ye=new vt,U=new Ne(new Dt(.015,.015,1.42,14),_);U.rotation.z=Math.PI/2,U.castShadow=!0,ye.add(U);for(const Ce of[-1,1]){const Ue=new Ne(new Dt(.026,.026,.024,14),_);Ue.rotation.z=Math.PI/2,Ue.position.x=Ce*.44,ye.add(Ue);const qe=new Ne(new Dt(.145,.145,.038,22),f);qe.rotation.z=Math.PI/2,qe.position.x=Ce*.485,qe.castShadow=!0,ye.add(qe),this.barbellInnerPlates.push(qe);const de=new Ne(new Dt(.145,.145,.034,22),M);de.rotation.z=Math.PI/2,de.position.x=Ce*.53,de.castShadow=!0,de.visible=!1,ye.add(de),this.barbellOuterPlates1.push(de);const Ze=new Ne(new Dt(.142,.142,.032,22),f);Ze.rotation.z=Math.PI/2,Ze.position.x=Ce*.572,Ze.castShadow=!0,Ze.visible=!1,ye.add(Ze),this.barbellOuterPlates2.push(Ze)}return ye},V=()=>{const De=new vt,ye=new Ne(new Nn(.088,18,14),f);ye.scale.set(1,.92,1),ye.position.y=-.095,ye.castShadow=!0,De.add(ye);const U=new Ne(new Oo(.052,.014,10,20,Math.PI),_);return U.position.y=-.01,De.add(U),{group:De,body:ye}},L=()=>{const De=new vt,ye=new Ne(new Dt(.135,.135,.034,24),f);ye.rotation.x=Math.PI/2,ye.castShadow=!0,De.add(ye);const U=new Ne(new Dt(.042,.042,.038,16),M);return U.rotation.x=Math.PI/2,De.add(U),{group:De,disc:ye}},D=()=>{const De=new vt,ye=new vt;De.add(ye);const U=new Ne(new Wt(.06,.04,.98),m);U.position.set(0,.34,0),ye.add(U);for(const C of[-.42,.42]){const A=new Ne(new Wt(.055,.35,.055),m);A.position.set(0,.175,C),A.castShadow=!0,ye.add(A);const K=new Ne(new Wt(.38,.028,.075),f);K.position.set(0,.014,C),ye.add(K)}const Ce=new vt;Ce.position.set(0,.395,0),De.add(Ce);const Ue=new Ne(new Wt(.34,.065,.38),S);Ue.position.set(0,0,-.37),Ue.castShadow=!0,Ue.receiveShadow=!0,Ce.add(Ue);const qe=new vt;qe.position.set(0,0,-.16),Ce.add(qe);const de=new Ne(new Dt(.02,.02,.22,12),M);de.rotation.z=Math.PI/2,de.position.set(0,-.02,0),qe.add(de);const Ze=new Ne(new Wt(.34,.065,.74),S);Ze.position.set(0,0,.38),Ze.castShadow=!0,Ze.receiveShadow=!0,qe.add(Ze);const me=new Ne(new Wt(.05,.035,.68),R);me.position.set(0,-.04,.36),qe.add(me);const Be=new Ne(new mr(.66,.71,36),w);return Be.rotation.x=-Math.PI/2,Be.position.y=.005,Be.visible=!1,De.add(Be),{root:De,legsGroup:ye,topGroup:Ce,seatPad:Ue,backrestPivot:qe,highlightRing:Be}},W=()=>{const De=new vt,ye=2.18,U=.62;for(const Ue of[-1,1]){const qe=new Ne(new Dt(.028,.032,ye,14),m);qe.position.set(Ue*U,ye/2,0),qe.castShadow=!0,De.add(qe);const de=new Ne(new Wt(.12,.03,.65),f);de.position.set(Ue*U,.015,0),De.add(de)}const Ce=new Ne(new Dt(.02,.02,U*2+.08,16),_);return Ce.rotation.z=Math.PI/2,Ce.position.set(0,ye,0),Ce.castShadow=!0,De.add(Ce),De},k=()=>{const De=new vt,ye=new Ne(new Dt(.014,.014,.32,12),_);ye.rotation.z=Math.PI/2,De.add(ye);const U=new Ne(new Dt(.095,.095,.042,24),f);U.rotation.z=Math.PI/2,U.castShadow=!0,De.add(U);const Ce=new Ne(new Dt(.058,.058,.046,20),M);return Ce.rotation.z=Math.PI/2,De.add(Ce),De},j=new vt,N=new vt;N.position.set(0,.92,0),j.add(N);const z=new Ne(ci(.145,.148,.14,24),l);z.scale.set(1.16,1,.78),z.position.y=.01,z.castShadow=!0,N.add(z);const X=new Ne(new Dt(.144,.148,.042,24),u);X.scale.set(1.16,1,.78),X.position.y=.095,X.castShadow=!0,N.add(X);const Y=new vt;Y.position.set(0,.1,0),N.add(Y);const Z=new Ne(ci(.145,.132,.16,24),h);Z.scale.set(1.12,1,.72),Z.position.y=.08,Z.castShadow=!0,Y.add(Z);const H=new vt;H.position.set(0,.14,0),Y.add(H);const re=[new Ye(.001,0),new Ye(.132,.01),new Ye(.15,.08),new Ye(.172,.175),new Ye(.165,.22),new Ye(.125,.252),new Ye(.058,.282),new Ye(.001,.285)],ue=new La(re,26);ue.computeVertexNormals();const Ae=new Ne(ue,h);Ae.scale.set(1.2,1,.74),Ae.castShadow=!0,H.add(Ae);const se=new vt;se.position.set(0,.275,.008),H.add(se);const Le=new Ne(ci(.047,.055,.062,18),h);Le.position.y=.038,Le.castShadow=!0,se.add(Le);const Ve=new vt;Ve.position.set(0,.078,.008),se.add(Ve);const Oe=new Ne(new Nn(.1,24,20),h);Oe.scale.set(.86,1.08,.96),Oe.position.y=.1,Oe.castShadow=!0,Ve.add(Oe);const Je=new Ne(new Nn(.066,18,14),h);Je.scale.set(.82,.85,.92),Je.position.set(0,.046,.022),Je.castShadow=!0,Ve.add(Je);const at=De=>{const ye=new vt;ye.position.set(De*.205,.215,0),H.add(ye);const U=new Ne(new Nn(.058,16,14),h);U.scale.set(.95,1.08,.92),U.castShadow=!0,ye.add(U);const Ce=new Ne(ci(.052,.041,.22,18),h);Ce.position.y=-.135,Ce.castShadow=!0,ye.add(Ce);const Ue=new vt;Ue.position.set(0,-.275,0),ye.add(Ue);const qe=new Ne(new Nn(.041,14,12),h);qe.castShadow=!0,Ue.add(qe);const de=new Ne(ci(.042,.029,.2,18),h);de.position.y=-.12,de.castShadow=!0,Ue.add(de);const Ze=new vt;Ze.position.set(0,-.245,0),Ue.add(Ze);const me=new Ne(new Ta(.026,.055,6,12),h);me.scale.set(.68,1,1.15),me.position.y=-.042,me.castShadow=!0,Ze.add(me);const Be=new Ne(new Nn(.054,16,14),P);Be.scale.set(.95,1.18,1.02),Be.position.y=-.045,Be.visible=!1,Be.castShadow=!0,Ze.add(Be);const C=O();C.group.position.set(0,-.055,.015),C.group.rotation.y=Math.PI/2,C.group.visible=!1,Ze.add(C.group);const A=new vt;A.position.set(0,-.048,.01),A.visible=!1;const K=new Ne(new Dt(.013,.016,.14,12),M);K.rotation.z=Math.PI/2,K.position.x=De*.04,A.add(K);const he=new vt;return he.position.set(De*.115,0,0),A.add(he),Ze.add(A),{shoulder:ye,elbow:Ue,wrist:Ze,hand:me,glove:Be,dumbbell:C,ropeHandle:A,ropeTip:he}},$e=De=>{const ye=new vt;ye.position.set(De*.102,-.03,0),N.add(ye);const U=new Ne(ci(.088,.084,.14,20),l);U.position.y=-.08,U.castShadow=!0,ye.add(U);const Ce=new Ne(ci(.074,.054,.23,20),h);Ce.position.y=-.275,Ce.castShadow=!0,ye.add(Ce);const Ue=new vt;Ue.position.set(0,-.43,0),ye.add(Ue);const qe=new Ne(new Nn(.054,16,14),h);qe.castShadow=!0,Ue.add(qe);const de=new Ne(ci(.058,.036,.31,20),h);de.position.y=-.195,de.castShadow=!0,Ue.add(de);const Ze=new vt;Ze.position.set(0,-.39,0),Ue.add(Ze);const me=new Ne(new Ta(.04,.105,8,12),p);me.rotation.x=Math.PI/2,me.position.set(0,-.025,.042),me.scale.set(1.02,1,.85),me.castShadow=!0,Ze.add(me);const Be=new Ne(new Wt(.084,.02,.185),b);return Be.position.set(0,-.048,.042),Be.castShadow=!0,Ze.add(Be),{hip:ye,knee:Ue,ankle:Ze,sole:Be}};this.athlete={root:j,pelvis:N,spine:Y,chest:H,neck:se,head:Ve,leftArm:at(1),rightArm:at(-1),leftLeg:$e(1),rightLeg:$e(-1)},this.scene.add(this.athlete.root),this.propMat=new Ne(new Wt(.92,.024,1.98),F),this.propMat.position.set(0,.012,0),this.propMat.receiveShadow=!0,this.scene.add(this.propMat),this.propBarbell=I(),this.scene.add(this.propBarbell),this.propGobletDumbbell=O(),this.propGobletDumbbell.group.visible=!1,this.scene.add(this.propGobletDumbbell.group);const mt=V();this.propKettlebell=mt.group,this.kbBody=mt.body,this.scene.add(this.propKettlebell);const _t=L();this.propPlate=_t.group,this.plateDisc=_t.disc,this.scene.add(this.propPlate),this.propBoxGroup=new vt,this.propBoxMesh=new Ne(new Wt(.66,.38,.54),new Kt({color:3359061,roughness:.72,metalness:.1})),this.propBoxMesh.position.set(0,.19,0),this.propBoxMesh.castShadow=!0,this.propBoxMesh.receiveShadow=!0,this.propBoxGroup.add(this.propBoxMesh),this.propBoxHighlight=new Ne(new mr(.46,.51,32),w),this.propBoxHighlight.rotation.x=-Math.PI/2,this.propBoxHighlight.position.y=.005,this.propBoxHighlight.visible=!1,this.propBoxGroup.add(this.propBoxHighlight),this.scene.add(this.propBoxGroup),this.benchRig=D(),this.scene.add(this.benchRig.root),this.propPullupBar=W(),this.scene.add(this.propPullupBar),this.propAbWheel=k(),this.scene.add(this.propAbWheel),this.propCableTower=new vt;const At=new Ne(new Wt(.46,.04,.52),f);At.position.set(0,.02,0),this.propCableTower.add(At);const gt=new Ne(new Wt(.11,2.22,.11),m);gt.position.set(0,1.11,0),gt.castShadow=!0,this.propCableTower.add(gt);const ce=new Ne(new Wt(.28,.75,.14),f);ce.position.set(0,.48,-.02),this.propCableTower.add(ce),this.cableBoom=new Ne(new Wt(.09,.07,.52),m),this.cableBoom.position.set(0,2.18,-.2),this.propCableTower.add(this.cableBoom),this.cableFootPlate=new Ne(new Wt(.42,.18,.05),f),this.cableFootPlate.position.set(0,.11,-.22),this.cableFootPlate.rotation.x=-.22,this.propCableTower.add(this.cableFootPlate),this.cablePulleyWheel=new Ne(new Dt(.065,.065,.035,18),M),this.cablePulleyWheel.rotation.z=Math.PI/2,this.propCableTower.add(this.cablePulleyWheel),this.scene.add(this.propCableTower),this.cableLineMesh=new Ne(new Dt(.008,.008,1,8),v),this.scene.add(this.cableLineMesh),this.cableHandleGroup=new vt;const Te=new Ne(new Dt(.015,.015,.42,12),_);Te.rotation.z=Math.PI/2,this.cableHandleGroup.add(Te);const nt=new Ne(new Nn(.026,12,10),M);this.cableHandleGroup.add(nt),this.scene.add(this.cableHandleGroup),this.jumpRopeGroup=new vt,this.jumpRopeGroup.visible=!1;for(let De=0;De<22;De++){const ye=new Ne(new Dt(.0085,.0085,1,8),y);this.jumpRopeGroup.add(ye),this.jumpRopeSegments.push(ye)}this.scene.add(this.jumpRopeGroup),this.miniBandMesh=new Ne(new Dt(.055,.055,1,12),x),this.miniBandMesh.scale.set(1,1,.38),this.miniBandMesh.visible=!1,this.scene.add(this.miniBandMesh)}setHighlightStation(e){this.highlightStationActive=e}applyDumbbellSize(e,t){const n=Ql(t);for(const a of e.innerPlates)a.scale.set(n.radiusScale,n.thickScale,n.radiusScale);const r=n.extraOuterPlates>=1;for(const a of e.outerPlates)if(a.visible=r,r){const s=t==="xl"?1.15:.96;a.scale.set(n.radiusScale*s,n.thickScale,n.radiusScale*s)}}applyBarbellAndFreeWeightSizes(e){const t=Ql(e);for(const n of this.barbellInnerPlates)n.scale.set(t.radiusScale,t.thickScale,t.radiusScale);for(const n of this.barbellOuterPlates1)n.visible=t.extraOuterPlates>=1,n.scale.set(t.radiusScale*.96,t.thickScale,t.radiusScale*.96);for(const n of this.barbellOuterPlates2)n.visible=t.extraOuterPlates>=2,n.scale.set(t.radiusScale*.92,t.thickScale,t.radiusScale*.92);this.kbBody.scale.set(t.radiusScale,t.radiusScale*.92,t.radiusScale),this.plateDisc.scale.set(t.radiusScale,t.thickScale,t.radiusScale)}getPostureBase(e){switch(e){case"supine":return{y:.12,z:-.18,pitchRad:-1.52,rollRad:0,rootYawRad:Math.PI/2};case"prone":return{y:.11,z:0,pitchRad:1.54,rollRad:0,rootYawRad:Math.PI/2};case"plank":return{y:.56,z:-.1,pitchRad:1.38,rollRad:0,rootYawRad:Math.PI/2};case"side_plank":return{y:.36,z:0,pitchRad:0,rollRad:-78*ut,rootYawRad:0};case"quadruped":return{y:.48,z:-.16,pitchRad:1.5,rollRad:0,rootYawRad:Math.PI/2};case"kneeling":return{y:.5,z:-.22,pitchRad:0,rollRad:0,rootYawRad:Math.PI/2};case"seated_row":case"seated":return{y:.16,z:-.34,pitchRad:0,rollRad:0,rootYawRad:0};case"seated_bench":return{y:.48,z:-.1,pitchRad:0,rollRad:0,rootYawRad:0};case"hanging":return{y:1.24,z:0,pitchRad:0,rollRad:0,rootYawRad:0};case"standing":default:return{y:.92,z:0,pitchRad:0,rollRad:0,rootYawRad:0}}}static isFloorPosture(e){return e==="supine"||e==="prone"||e==="plank"||e==="side_plank"||e==="quadruped"||e==="kneeling"||e==="seated_row"||e==="seated"}static getCameraTargetY(e){return e==="hanging"?1.18:e==="seated_bench"?.78:Rn.isFloorPosture(e)?.38:.95}static getPresetOrbit(e,t){const n=Rn.isFloorPosture(t),a=t==="hanging"?3.65:n?2.75:3.25;switch(e){case"front":return{yaw:0,pitch:n?.24:.12,distance:a};case"side":return{yaw:n?.12:Math.PI/2-.05,pitch:n?.2:.1,distance:a};case"low_side":return{yaw:.72,pitch:.2,distance:n?2.85:3.1};case"overhead":return{yaw:.24,pitch:1.05,distance:3.15};case"three_quarter":default:return{yaw:.56,pitch:n?.26:.15,distance:a}}}applyCamera(e){const t=Rn.getCameraTargetY(e.posture),n=Rn.getPresetOrbit(e.camera,e.posture),r=e.orbitYaw??n.yaw,a=Math.max(-.05,Math.min(1.38,e.orbitPitch??n.pitch)),s=Math.max(1.6,Math.min(5.2,e.orbitDistance??n.distance)),o=Math.cos(a),d=s*o*Math.sin(r),c=t+s*Math.sin(a),h=s*o*Math.cos(r);this.camera.position.set(d,Math.max(.18,c),h),this.camera.lookAt(0,t,0)}setBenchElevationAndPose(e,t,n,r,a){const o=Math.max(.16,Math.min(.85,r))-.0325,d=Math.max(.32,o/.395);this.benchRig.root.position.set(e,0,t),this.benchRig.root.rotation.y=n,this.benchRig.legsGroup.scale.set(1,d,1),this.benchRig.topGroup.position.set(0,o,0),this.benchRig.backrestPivot.rotation.x=-Math.max(-20,Math.min(85,a))*ut,this.benchRig.highlightRing.visible=this.highlightStationActive}applyAutoGround(e,t,n){const r=In(e);if(e.autoGround===!1||e.posture==="hanging"||r.station==="pullup_bar"||n&&(r.benchConfig.support==="full_back"||r.benchConfig.support==="chest_prone"||r.benchConfig.support==="hips_prone"))return;const s=this.athlete;s.root.updateMatrixWorld(!0);const o=[{obj:s.leftLeg.sole,radius:.012},{obj:s.rightLeg.sole,radius:.012},{obj:s.leftLeg.knee,radius:.052},{obj:s.rightLeg.knee,radius:.052},{obj:s.leftArm.elbow,radius:.042},{obj:s.rightArm.elbow,radius:.042},{obj:s.leftArm.hand,radius:.032},{obj:s.rightArm.hand,radius:.032},{obj:s.pelvis,radius:.11}],d=new q;let c=1/0;for(const l of o){l.obj.getWorldPosition(d);const u=d.y-l.radius;u<c&&(c=u)}if(!Number.isFinite(c))return;const h=t?.024:.002;c<h?s.root.position.y+=h-c:!n&&Rn.isFloorPosture(e.posture)&&c>h+.01&&c<h+.35&&(s.root.position.y-=c-h)}updateSceneEquipmentAndProps(e,t,n){const r=In(e),a=this.athlete;a.root.updateMatrixWorld(!0);const s=r.station==="bench",o=r.station==="box",d=r.station==="mat",c=r.station==="pullup_bar"||e.posture==="hanging",h=r.load==="cable_low"||r.load==="cable_mid"||r.load==="cable_high";if(this.propMat.visible=d,d){const I=Math.abs(Math.sin(t))>.5||e.posture==="side_plank";this.propMat.rotation.y=(I?Math.PI/2:0)+r.stationOffset.yawDeg*ut,this.propMat.position.set(r.stationOffset.x,.012,r.stationOffset.z)}this.propPullupBar.visible=c,c&&(this.propPullupBar.position.set(r.stationOffset.x,Math.max(-.25,r.stationOffset.y),r.stationOffset.z),this.propPullupBar.rotation.y=r.stationOffset.yawDeg*ut);const l=new q,u=new q,p=new q,b=new q,_=new q,m=new q,f=new q,S=new q,R=new q,M=new q,v=new q,y=new q;a.leftArm.hand.getWorldPosition(l),a.rightArm.hand.getWorldPosition(u),a.leftArm.elbow.getWorldPosition(p),a.rightArm.elbow.getWorldPosition(b),a.leftLeg.knee.getWorldPosition(_),a.rightLeg.knee.getWorldPosition(m),a.leftLeg.sole.getWorldPosition(f),a.rightLeg.sole.getWorldPosition(S),a.leftLeg.ankle.getWorldPosition(R),a.rightLeg.ankle.getWorldPosition(M),a.chest.getWorldPosition(v),a.pelvis.getWorldPosition(y);const x=l.clone().add(u).multiplyScalar(.5);if(this.propBoxGroup.visible=o,o){const I=Math.max(.16,.38+r.stationOffset.y),V=I/.38;this.propBoxMesh.scale.set(1,V,1),this.propBoxMesh.position.y=I*.5;const L=r.benchConfig.support==="hands_behind"?-.34:.22,D=r.benchConfig.orientation==="longitudinal"?Math.PI/2:0;this.propBoxGroup.position.set(r.stationOffset.x,0,L+r.stationOffset.z),this.propBoxGroup.rotation.y=D+r.stationOffset.yawDeg*ut,this.propBoxHighlight.visible=this.highlightStationActive}if(this.benchRig.root.visible=s,s){const{orientation:I,inclineDeg:V,support:L}=r.benchConfig,D=Math.abs(Math.sin(t))>.5;let W=0;I==="longitudinal"?D?W=e.posture==="supine"?-Math.PI/2:Math.PI/2:W=Math.PI:W=D?0:Math.PI/2;const k=[e.posture,I,L,V,e.poseA.torsoPitch.toFixed(1),e.poseA.pelvisOffsetY.toFixed(2),e.poseA.leftArmLift.toFixed(1),e.poseA.rightArmLift.toFixed(1),e.poseA.leftElbowFlex.toFixed(1),e.poseA.rightElbowFlex.toFixed(1),e.poseA.leftHipFlex.toFixed(1),e.poseA.rightHipFlex.toFixed(1),e.poseA.leftKneeFlex.toFixed(1),e.poseA.rightKneeFlex.toFixed(1)].join("|");if(!this.cachedBenchAnchor||this.cachedBenchAnchor.key!==k){let Y=0,Z=0,H=.425;switch(L){case"seat":{Y=y.x,Z=y.z-(D?0:.14),H=Math.max(.24,y.y-.085),I==="longitudinal"&&!D&&(Z=y.z-.34);break}case"full_back":{e.posture==="supine"?(Y=y.x+.32,Z=y.z,H=Math.max(.24,y.y-.09)):(Y=y.x,Z=y.z-.28,H=.42);break}case"upper_back":{Y=v.x-(e.posture==="supine"?.08:0),Z=v.z,H=Math.max(.24,v.y-.08);break}case"chest_prone":{Y=y.x-.24,Z=y.z,H=Math.max(.24,y.y-.08);break}case"hips_prone":{Y=y.x,Z=y.z,H=Math.max(.24,y.y-.09);break}case"hand_and_knee":{const re=Math.abs(e.poseB.leftArmLift-e.poseA.leftArmLift)+Math.abs(e.poseB.leftElbowFlex-e.poseA.leftElbowFlex),ue=Math.abs(e.poseB.rightArmLift-e.poseA.rightArmLift)+Math.abs(e.poseB.rightElbowFlex-e.poseA.rightElbowFlex),Ae=re<=ue,se=Ae?l:u,Le=Ae?_:m;Y=(se.x+Le.x)*.5,Z=(se.z+Le.z)*.5,H=Math.max(.22,Math.min(se.y,Le.y)-.03);break}case"forearms":{Y=(p.x+b.x+l.x+u.x)*.25,Z=(p.z+b.z+l.z+u.z)*.25;const re=Math.min(p.y,b.y,l.y,u.y);H=Math.max(.22,re-.036);break}case"hands":case"hands_front":{const re=Math.abs(e.poseB.leftArmLift-e.poseA.leftArmLift)+Math.abs(e.poseB.leftElbowFlex-e.poseA.leftElbowFlex),ue=Math.abs(e.poseB.rightArmLift-e.poseA.rightArmLift)+Math.abs(e.poseB.rightElbowFlex-e.poseA.rightElbowFlex);if(Math.abs(re-ue)>15){const Ae=re<ue?l:u;Y=Ae.x,Z=Ae.z,H=Math.max(.2,Ae.y-.032)}else Y=x.x,Z=x.z,H=Math.max(.2,Math.min(l.y,u.y)-.032);break}case"hands_behind":{Y=x.x,Z=x.z-.08,H=Math.max(.22,Math.min(l.y,u.y)-.025);break}case"rear_foot":{const re=f.y>=S.y?f:S;Y=re.x,Z=re.z,H=Math.max(.2,re.y-.015);break}case"both_feet":{Y=(f.x+S.x)*.5,Z=(f.z+S.z)*.5,H=Math.max(.2,Math.min(f.y,S.y)-.015);break}case"step_top":{Y=0,Z=.18,H=.36;break}default:{Y=0,Z=-.22,H=.42;break}}this.cachedBenchAnchor={key:k,x:Y,z:Z,rotY:W,topY:H}}const j=this.cachedBenchAnchor.x+r.stationOffset.x,N=this.cachedBenchAnchor.z+r.stationOffset.z,z=this.cachedBenchAnchor.topY+r.stationOffset.y,X=this.cachedBenchAnchor.rotY+r.stationOffset.yawDeg*ut;this.setBenchElevationAndPose(j,N,X,z,V)}this.applyBarbellAndFreeWeightSizes(r.weightSize),this.applyDumbbellSize(a.leftArm.dumbbell,r.weightSize),this.applyDumbbellSize(a.rightArm.dumbbell,r.weightSize),this.applyDumbbellSize(this.propGobletDumbbell,r.weightSize);const w=r.load==="gloves",F=r.load==="jump_rope",P=r.load==="dumbbells";if(a.leftArm.hand.visible=!w,a.rightArm.hand.visible=!w,a.leftArm.glove.visible=w,a.rightArm.glove.visible=w,a.leftArm.dumbbell.group.visible=P&&(r.loadPlacement==="both_hands"||r.loadPlacement==="left_hand"),a.rightArm.dumbbell.group.visible=P&&(r.loadPlacement==="both_hands"||r.loadPlacement==="right_hand"),this.propGobletDumbbell.group.visible=P&&(r.loadPlacement==="goblet"||r.loadPlacement==="hips"),this.propGobletDumbbell.group.visible&&(r.loadPlacement==="hips"?(this.propGobletDumbbell.group.position.copy(y),this.propGobletDumbbell.group.position.y+=.13,this.propGobletDumbbell.group.rotation.set(0,t,0)):(this.propGobletDumbbell.group.position.copy(x),this.propGobletDumbbell.group.rotation.set(0,0,Math.PI/2))),this.propBarbell.visible=r.load==="barbell",this.propBarbell.visible)if(r.loadPlacement==="back_rack"){const I=new q;a.neck.getWorldPosition(I);const V=new q(-Math.sin(t)*.08,-.02,-Math.cos(t)*.08);this.propBarbell.position.copy(I).add(V),this.propBarbell.rotation.set(0,t,0)}else r.loadPlacement==="hips"?(this.propBarbell.position.copy(y),this.propBarbell.position.y+=.14,e.posture!=="supine"&&(this.propBarbell.position.z+=.12),this.propBarbell.rotation.set(0,t,0)):(this.propBarbell.position.copy(x),this.propBarbell.position.y+=.01,this.propBarbell.rotation.set(0,t,0));if(this.propKettlebell.visible=r.load==="kettlebell",this.propKettlebell.visible&&(r.loadPlacement==="left_hand"?(this.propKettlebell.position.copy(l),this.propKettlebell.position.y-=.02):r.loadPlacement==="right_hand"?(this.propKettlebell.position.copy(u),this.propKettlebell.position.y-=.02):r.loadPlacement==="hips"?(this.propKettlebell.position.copy(y),this.propKettlebell.position.y+=.18):(this.propKettlebell.position.copy(x),this.propKettlebell.position.y-=r.loadPlacement==="goblet"?-.04:.02),this.propKettlebell.rotation.set(0,t,0)),this.propPlate.visible=r.load==="plate",this.propPlate.visible&&(r.loadPlacement==="hips"?(this.propPlate.position.copy(y),this.propPlate.position.y+=.13,this.propPlate.rotation.set(Math.PI/2,t,0)):r.loadPlacement==="left_hand"?(this.propPlate.position.copy(l),this.propPlate.rotation.set(0,t,0)):r.loadPlacement==="right_hand"?(this.propPlate.position.copy(u),this.propPlate.rotation.set(0,t,0)):(this.propPlate.position.copy(x),this.propPlate.rotation.set(0,t,0))),this.propAbWheel.visible=r.load==="ab_wheel",this.propAbWheel.visible&&(this.propAbWheel.position.copy(x),this.propAbWheel.position.y=Math.max(.11,x.y-.02),this.propAbWheel.rotation.y=t),this.propCableTower.visible=h,this.cableLineMesh.visible=h,this.cableHandleGroup.visible=h,h){const I=r.station==="none",V=I?r.stationOffset.x:0,L=I?r.stationOffset.z:0;this.propCableTower.rotation.y=I?r.stationOffset.yawDeg*ut:0,r.load==="cable_low"?(this.propCableTower.position.set(V,0,.88+L),this.cablePulleyWheel.position.set(0,.24,-.09),this.cableBoom.visible=!1,this.cableFootPlate.visible=e.posture==="seated_row"||e.posture==="seated"):r.load==="cable_mid"?(this.propCableTower.position.set(V,0,.96+L),this.cablePulleyWheel.position.set(0,1.12,-.09),this.cableBoom.visible=!1,this.cableFootPlate.visible=!1):(this.propCableTower.position.set(V,0,.66+L),this.cablePulleyWheel.position.set(0,2.12,-.38),this.cableBoom.visible=!0,this.cableFootPlate.visible=!1),this.propCableTower.updateMatrixWorld(!0);const D=new q;this.cablePulleyWheel.getWorldPosition(D);const W=l.distanceTo(u),k=r.loadPlacement==="left_hand"?l.clone():r.loadPlacement==="right_hand"?u.clone():W>.55?l.z<u.z?l.clone():u.clone():x.clone();this.cableHandleGroup.position.copy(k);const j=Math.max(.18,Math.min(.58,W+.06));this.cableHandleGroup.scale.set(j/.42,1,1);const N=k.clone().sub(D),z=Math.max(.05,N.length()),X=D.clone().add(k).multiplyScalar(.5);this.cableLineMesh.position.copy(X),this.cableLineMesh.scale.set(1,z,1);const Y=new Ni().setFromUnitVectors(new q(0,1,0),N.normalize());this.cableLineMesh.quaternion.copy(Y)}if(a.leftArm.ropeHandle.visible=F,a.rightArm.ropeHandle.visible=F,this.jumpRopeGroup.visible=F,F){a.root.updateMatrixWorld(!0);const I=new q,V=new q;a.leftArm.ropeTip.getWorldPosition(I),a.rightArm.ropeTip.getWorldPosition(V);const L=n*Math.PI*2,D=I.clone().add(V).multiplyScalar(.5),W=Math.min(f.y,S.y),k=Math.max(.012,W-.045),j=v.y+.62,N=(j+k)*.5,z=(j-k)*.5,X=N+Math.cos(L)*z,Y=Math.sin(L)*.54,Z=new q(D.x,X,D.z+Y),H=new q(ht(I.x,Z.x,.36),ht(I.y,Z.y,.72),ht(I.z,Z.z,.72)),re=new q(ht(V.x,Z.x,.36),ht(V.y,Z.y,.72),ht(V.z,Z.z,.72)),Ae=new Mh([I,H,Z,re,V]).getPoints(this.jumpRopeSegments.length),se=new q(0,1,0);for(let Le=0;Le<this.jumpRopeSegments.length;Le++){const Ve=Ae[Le],Oe=Ae[Le+1],Je=this.jumpRopeSegments[Le],at=Oe.clone().sub(Ve),$e=Math.max(.005,at.length()),mt=Ve.clone().add(Oe).multiplyScalar(.5);Je.position.copy(mt),Je.scale.set(1,$e+.006,1),Je.quaternion.setFromUnitVectors(se,at.normalize())}}const O=r.extraProp==="miniband_knees"||r.extraProp==="miniband_ankles";if(this.miniBandMesh.visible=O,O){const I=r.extraProp==="miniband_ankles"?R:_,V=r.extraProp==="miniband_ankles"?M:m,L=V.clone().sub(I),D=Math.max(.12,L.length()+.09),W=I.clone().add(V).multiplyScalar(.5);this.miniBandMesh.position.copy(W),this.miniBandMesh.scale.set(1,D,.42),this.miniBandMesh.quaternion.setFromUnitVectors(new q(0,1,0),L.normalize())}}sampleCyclePose(e,t){if(!e.poseM){const a=.5-.5*Math.cos(t*Math.PI*2);return Yi(e.poseA,e.poseB,a)}const n=(t%1+1)%1,r=a=>.5-.5*Math.cos(a*Math.PI);return n<.25?Yi(e.poseA,e.poseM,r(n/.25)):n<.5?Yi(e.poseM,e.poseB,r((n-.25)/.25)):n<.75?Yi(e.poseB,e.poseM,r((n-.5)/.25)):Yi(e.poseM,e.poseA,r((n-.75)/.25))}applySpecAtProgress(e,t){const n=this.sampleCyclePose(e,t);this.applyPose(e,n,t)}applyStaticPose(e,t){const n=t==="A"?e.poseA:t==="M"&&e.poseM?e.poseM:e.poseB,r=t==="A"?0:t==="M"?.25:.5;this.applyPose(e,n,r)}applyPose(e,t,n=0){const r=this.athlete,a=this.getPostureBase(e.posture),s=In(e);r.root.position.set(0,0,0),r.root.rotation.set(0,a.rootYawRad,0),r.pelvis.position.set(t.pelvisOffsetX??0,a.y+t.pelvisOffsetY,a.z+(t.pelvisOffsetZ??0)),r.pelvis.rotation.order="YXZ",r.pelvis.rotation.set(a.pitchRad+(t.pelvisPitch??0)*ut,0,a.rollRad+(t.pelvisRoll??0)*ut),r.spine.rotation.order="YXZ",r.spine.rotation.set(t.torsoPitch*ut*.55,t.torsoTwist*ut*.55,t.torsoRoll*ut*.55),r.chest.rotation.order="YXZ",r.chest.rotation.set(t.torsoPitch*ut*.45,t.torsoTwist*ut*.45,t.torsoRoll*ut*.45),r.neck.rotation.set(0,0,0),r.head.rotation.set(t.headPitch*ut,0,0),r.leftArm.shoulder.rotation.order="XZY",r.leftArm.shoulder.rotation.set(-t.leftArmLift*ut,(t.leftArmRot??0)*ut,t.leftArmOut*ut),r.leftArm.elbow.rotation.order="XYZ",r.leftArm.elbow.rotation.set(-t.leftElbowFlex*ut,0,0),r.leftArm.wrist.rotation.set(0,-(t.leftWristRot??0)*ut,0),r.rightArm.shoulder.rotation.order="XZY",r.rightArm.shoulder.rotation.set(-t.rightArmLift*ut,-(t.rightArmRot??0)*ut,-t.rightArmOut*ut),r.rightArm.elbow.rotation.order="XYZ",r.rightArm.elbow.rotation.set(-t.rightElbowFlex*ut,0,0),r.rightArm.wrist.rotation.set(0,(t.rightWristRot??0)*ut,0),r.leftLeg.hip.rotation.order="XZY",r.leftLeg.hip.rotation.set(-t.leftHipFlex*ut,(t.leftHipRot??0)*ut,t.leftHipOut*ut),r.leftLeg.knee.rotation.set(t.leftKneeFlex*ut,0,0),r.leftLeg.ankle.rotation.set((t.leftAnkleFlex??0)*ut,0,0),r.rightLeg.hip.rotation.order="XZY",r.rightLeg.hip.rotation.set(-t.rightHipFlex*ut,-(t.rightHipRot??0)*ut,-t.rightHipOut*ut),r.rightLeg.knee.rotation.set(t.rightKneeFlex*ut,0,0),r.rightLeg.ankle.rotation.set((t.rightAnkleFlex??0)*ut,0,0);const o=s.station==="mat",d=s.station==="bench"||s.station==="box";this.applyAutoGround(e,o,d),this.updateSceneEquipmentAndProps(e,a.rootYawRad,n),this.applyCamera(e),this.renderer.render(this.scene,this.camera)}renderPoseSnapshotCanvas(e,t,n=An){t==="B"&&this.applyStaticPose(e,"A"),this.applyStaticPose(e,t);const r=document.createElement("canvas");r.width=n,r.height=n;const a=r.getContext("2d",{willReadFrequently:!0});return a&&a.drawImage(this.canvas,0,0,n,n),r}async exportGifDataUri(e){const t=this.highlightStationActive;this.highlightStationActive=!1;const n=e.poseM?24:18,r=Math.max(55,Math.min(140,e.frameDelayMs||80)),a=vd();this.applyStaticPose(e,"A");for(let p=0;p<n;p++){this.applySpecAtProgress(e,p/n),this.outCtx.clearRect(0,0,An,An),this.outCtx.drawImage(this.canvas,0,0,An,An);const _=this.outCtx.getImageData(0,0,An,An).data,m=xd(_,76),f=bd(_,m);a.writeFrame(f,An,An,{palette:m,delay:r,repeat:p===0?0:void 0})}a.finish(),this.highlightStationActive=t;const s=a.bytes(),o=32768,d=[];for(let p=0;p<s.length;p+=o)d.push(String.fromCharCode(...s.subarray(p,p+o)));const h=`data:image/gif;base64,${btoa(d.join(""))}`,l=Math.max(1,Math.round(s.length/1024)),u=new Blob([new Uint8Array(s)],{type:"image/gif"});return{mediaData:h,sizeKb:l,blob:u}}dispose(){this.renderer.dispose()}}const W0=`${Hd}://import?data=`;function yd(i){if(!i||typeof i!="object")return!1;const e=i;if(e.format!=="wkt"||e.version!==1||!Array.isArray(e.routines)||e.routines.length===0)return!1;for(const t of e.routines)if(typeof t!="object"||!t||typeof t.name!="string"||!Array.isArray(t.exercises))return!1;return!0}function V0(i){if(!i)return;const e=i.trim().toLowerCase();if(e)return Un.find(t=>t.label.toLowerCase()===e||t.key.toLowerCase()===e.replace(/\s+/g,"_"))}function xo(i){const e=(i.category||"Fitness").trim()||"Fitness",t=(i.sport||e).trim()||e;return{...i,category:e,sport:t,routines:i.routines.map(n=>{const r=(n.category||e).trim()||e,a=(n.sport||t).trim()||r;return{...n,category:r,sport:a,restBetweenRoutinesSeconds:Math.max(0,n.restBetweenRoutinesSeconds??0),exercises:n.exercises.map(s=>typeof s.mediaRef=="string"&&s.mediaRef.startsWith("pose3d:")?{...s}:lu(s))}})}}function j0(i){return{...i,routines:i.routines.map(e=>({...e,exercises:e.exercises.map(t=>{var c;const n=typeof t.mediaData=="string"&&t.mediaData.startsWith("data:image/"),r=t.mediaRef||t.mediaId,a=Fa(r)||V0(t.name),{mediaData:s,mediaId:o,...d}=t;return a?d.mediaRef=a.mediaRef:typeof r=="string"&&r.startsWith("pose3d:")?d.mediaRef=r:n&&((c=t.name)!=null&&c.trim())?d.mediaRef=`pose3d:${t.name.trim()}`:delete d.mediaRef,d})}))}}async function q0(i){if(!i.routines.some(t=>t.exercises.some(n=>!n.mediaData&&typeof n.mediaRef=="string"&&n.mediaRef.startsWith("pose3d:")))||typeof document>"u")return i;try{const t=document.createElement("canvas");t.width=240,t.height=240;const n=new Rn(t,240),r=new Map,a=[];for(const s of i.routines){const o=[];for(const d of s.exercises)if(!d.mediaData&&typeof d.mediaRef=="string"&&d.mediaRef.startsWith("pose3d:")){const c=d.mediaRef.slice(7).trim()||d.name.trim()||"Sentadillas";let h=r.get(c);if(!h){const p=$i(c).spec;h=(await n.exportGifDataUri(p)).mediaData,r.set(c,h)}const{mediaRef:l,...u}=d;o.push({...u,mediaData:h})}else o.push(d);a.push({...s,exercises:o})}return n.dispose(),{...i,routines:a}}catch{return i}}function Sd(i){const e=j0(i),t=JSON.stringify(e);return tu(t)}function X0(i){try{const e=nu(i);if(!e)return null;const t=JSON.parse(e);return yd(t)?xo(t):null}catch(e){return console.error("Failed to decode workout from URL:",e),null}}function Md(i,e=window.location.origin+window.location.pathname,t=!0){const n=Sd(i),r=new URL(e);return r.searchParams.set("wkt",n),t&&r.searchParams.set("dl","1"),r.toString()}function Ad(i){const e=Sd(i);return`${W0}${e}`}function Ua(i){const e=Math.max(1,i.roundCount||1),t=Math.max(0,i.workDurationSeconds||0)*e,n=Math.max(0,i.restBetweenRoundsSeconds||0)*(e-1),r=Math.max(0,i.restAfterExerciseSeconds||0),a=n+r;return{totalSeconds:t+a,workSeconds:t,restSeconds:a}}function Ar(i){const e=Math.max(1,i.routineCycles||1),t=Math.max(0,i.prepareDurationSeconds||0),n=Math.max(0,i.restBetweenRoutinesSeconds||0)*Math.max(0,e-1);let r=0,a=0,s=0;for(const c of i.exercises){const h=Ua(c);r+=h.workSeconds,a+=h.restSeconds,s+=Math.max(1,c.roundCount||1)}const o=r*e,d=a*e+t+n;return{totalSeconds:o+d,tutSeconds:o,restSeconds:d,totalRounds:s*e,exerciseCount:i.exercises.length}}function It(i){const e=Math.max(0,Math.floor(i)),t=Math.floor(e/3600),n=Math.floor(e%3600/60),r=e%60,a=n.toString().padStart(2,"0"),s=r.toString().padStart(2,"0");return t>0?`${t.toString().padStart(2,"0")}:${a}:${s}`:`${a}:${s}`}function K0(i){const e=Math.max(0,Math.floor(i)),t=Math.floor(e/3600),n=Math.floor(e%3600/60),r=e%60;return t>0&&n>0&&r>0?`${t}h ${n}m ${r}s`:t>0&&n>0?`${t}h ${n}m`:t>0&&r>0?`${t}h ${r}s`:t>0?`${t}h`:n>0&&r>0?`${n}m ${r}s`:n>0?`${n}m`:`${r}s`}const ec=6,na=1080;function Y0(i){return i?new Promise(e=>{const t=new Image;t.crossOrigin="anonymous";const n=setTimeout(()=>e(null),2e3);t.onload=()=>{clearTimeout(n),e(t)},t.onerror=()=>{clearTimeout(n),e(null)},t.src=i}):Promise.resolve(null)}function gn(i,e,t,n,r,a){i.beginPath(),i.moveTo(e+a,t),i.arcTo(e+n,t,e+n,t+r,a),i.arcTo(e+n,t+r,e,t+r,a),i.arcTo(e,t+r,e,t,a),i.arcTo(e,t,e+n,t,a),i.closePath()}function Ss(i,e,t){if(i.measureText(e).width<=t)return e;let n=e;for(;n.length>0&&i.measureText(`${n}...`).width>t;)n=n.slice(0,-1);return`${n}...`}function ia(i,e,t,n,r,a,s){i.font="bold 22px system-ui, -apple-system, sans-serif";const d=i.measureText(e).width+32;return gn(i,t,n,d,44,22),i.fillStyle=r,i.fill(),i.lineWidth=2,i.strokeStyle=a,i.stroke(),i.fillStyle=s,i.textAlign="left",i.fillText(e,t+16,n+30),t+d}function ra(i,e,t,n,r,a,s){i.font="bold 19px ui-monospace, SFMono-Regular, monospace";const d=i.measureText(e).width+22;return gn(i,t,n,d,36,8),i.fillStyle=r,i.fill(),i.lineWidth=1.5,i.strokeStyle=a,i.stroke(),i.fillStyle=s,i.textAlign="left",i.fillText(e,t+11,n+25),t+d}async function wd(i,e,t=0){const n=t>=0&&t<i.routines.length?t:0,r=i.routines[n];if(!r)return null;const a=r.exercises.slice(0,ec),s=await Promise.all(a.map(k=>Y0(_o(k)))),o=Math.max(0,r.exercises.length-ec),d=!!(r.author&&r.author.trim());let c=610;d&&(c+=42),c+=a.length*136,o>0&&(c+=84),c+=86;const h=document.createElement("canvas");h.width=na,h.height=Math.round(c);const l=h.getContext("2d");if(!l)return null;l.fillStyle="#020617",l.fillRect(0,0,h.width,h.height);const u=32,p=u,b=u,_=na-u*2,m=c-u*2,f=l.createLinearGradient(0,b,0,b+m);f.addColorStop(0,"#0f172a"),f.addColorStop(1,"#020617"),gn(l,p,b,_,m,48),l.fillStyle=f,l.fill(),l.lineWidth=3,l.strokeStyle="rgba(16, 185, 129, 0.35)",l.stroke();const S=u+44,R=na-u-44;let M=u+48,v=S;v=ia(l,e.previewBadge||"✨ Rutina Compartida",v,M,"rgba(16, 185, 129, 0.15)","rgba(16, 185, 129, 0.35)","#34d399")+14;const y=r.category||i.category,x=r.sport||i.sport;y&&(v=ia(l,`🏷️ ${y}`,v,M,"#1e293b","#334155","#cbd5e1")+14),x&&(v=ia(l,`🏅 ${x}`,v,M,"#1e293b","#334155","#67e8f9")+14),r.routineCycles>1&&ia(l,`🔄 ${r.routineCycles}x ${e.cycles||e.cyclesLabel||"Ciclos"}`,v,M,"rgba(6, 182, 212, 0.2)","rgba(6, 182, 212, 0.35)","#67e8f9"),M+=86,l.font="900 54px system-ui, -apple-system, sans-serif",l.fillStyle="#ffffff",l.textAlign="left";const w=Ss(l,r.name||"Rutina",R-S);if(l.fillText(w,S,M),d){M+=42,l.font="600 26px system-ui, -apple-system, sans-serif",l.fillStyle="#94a3b8";const k=`👤 ${e.sharedBy||"Compartida por"}: ${r.author}`;l.fillText(Ss(l,k,R-S),S,M)}M+=40;const F=Ar(r),P=18,O=(R-S-P*3)/4,I=130;[{label:(e.totalTime||"TIEMPO TOTAL").toUpperCase(),value:It(F.totalSeconds),bg:"rgba(2, 6, 23, 0.9)",border:"#1e293b",labelColor:"#94a3b8",valColor:"#ffffff"},{label:(e.tut||"TRABAJO (TUT)").toUpperCase(),value:It(F.tutSeconds),bg:"rgba(15, 77, 42, 0.45)",border:"rgba(16, 185, 129, 0.4)",labelColor:"#6ee7b7",valColor:"#34d399"},{label:(e.rest||"DESCANSO").toUpperCase(),value:It(F.restSeconds),bg:"rgba(122, 13, 30, 0.45)",border:"rgba(244, 63, 94, 0.4)",labelColor:"#fda4af",valColor:"#fb7185"},{label:(e.totalRounds||"RONDAS TOTALES").toUpperCase(),value:`${F.totalRounds} (${F.exerciseCount})`,bg:"rgba(2, 6, 23, 0.9)",border:"#1e293b",labelColor:"#94a3b8",valColor:"#22d3ee"}].forEach((k,j)=>{const N=S+(O+P)*j;gn(l,N,M,O,I,28),l.fillStyle=k.bg,l.fill(),l.lineWidth=2.5,l.strokeStyle=k.border,l.stroke(),l.font="bold 18px system-ui, -apple-system, sans-serif",l.fillStyle=k.labelColor,l.textAlign="center",l.fillText(k.label,N+O/2,M+44),l.font="900 36px ui-monospace, SFMono-Regular, monospace",l.fillStyle=k.valColor,l.fillText(k.value,N+O/2,M+96)}),M+=I+36;const L=F.totalSeconds>0?Math.round(F.tutSeconds/F.totalSeconds*100):50,D=Math.max(0,100-L);l.font="bold 23px system-ui, -apple-system, sans-serif",l.fillStyle="#94a3b8",l.textAlign="left",l.fillText(e.workVsRestRatio||"Distribución Trabajo vs Descanso",S,M),l.fillStyle="#34d399",l.textAlign="right",l.fillText(`${L}% / ${D}%`,R,M),M+=16;const W=18;if(gn(l,S,M,R-S,W,9),l.fillStyle="#f43f5e",l.fill(),L>0){const k=Math.max(18,(R-S)*(L/100));gn(l,S,M,k,W,9),l.fillStyle="#10b981",l.fill()}if(M+=W+44,l.font="800 25px system-ui, -apple-system, sans-serif",l.fillStyle="#cbd5e1",l.textAlign="left",l.fillText(`${(e.exercisesList||"LISTA DE EJERCICIOS").toUpperCase()} (${r.exercises.length})`,S,M),r.prepareDurationSeconds>0){const k=`⏱️ ${e.prepareBadge||"Preparación"}: ${It(r.prepareDurationSeconds)}`;l.font="bold 22px ui-monospace, SFMono-Regular, monospace";const j=l.measureText(k).width+28,N=R-j;gn(l,N,M-30,j,40,12),l.fillStyle="rgba(94, 58, 0, 0.55)",l.fill(),l.lineWidth=2,l.strokeStyle="rgba(245, 158, 11, 0.45)",l.stroke(),l.fillStyle="#fcd34d",l.textAlign="left",l.fillText(k,N+14,M-3)}if(M+=26,a.forEach((k,j)=>{gn(l,S,M,R-S,120,26),l.fillStyle="rgba(2, 6, 23, 0.82)",l.fill(),l.lineWidth=2,l.strokeStyle="#1e293b",l.stroke();const z=S+22,X=M+34;gn(l,z,X,52,52,14),l.fillStyle="rgba(16, 185, 129, 0.15)",l.fill(),l.lineWidth=2,l.strokeStyle="rgba(16, 185, 129, 0.35)",l.stroke(),l.font="900 24px system-ui, -apple-system, sans-serif",l.fillStyle="#34d399",l.textAlign="center",l.fillText(String(j+1),z+26,X+35);const Y=s[j];let Z=S+94;if(Y){const se=S+88,Le=M+20,Ve=80;l.save(),gn(l,se,Le,Ve,Ve,18),l.fillStyle="#101827",l.fill(),l.clip(),l.drawImage(Y,se,Le,Ve,Ve),l.restore(),gn(l,se,Le,Ve,Ve,18),l.lineWidth=2,l.strokeStyle="#334155",l.stroke(),Z=S+186}l.font="bold 28px system-ui, -apple-system, sans-serif",l.fillStyle="#f1f5f9",l.textAlign="left";const H=R-Z-195;l.fillText(Ss(l,k.name||`Ejercicio ${j+1}`,H),Z,M+48);let re=Z;const ue=M+64;re=ra(l,`🔄 ${k.roundCount} ${e.rounds||"Rondas"}`,re,ue,"#1e293b","#334155","#67e8f9")+10,re=ra(l,`⚡ ${It(k.workDurationSeconds)}`,re,ue,"rgba(15, 77, 42, 0.65)","rgba(16, 185, 129, 0.45)","#6ee7b7")+10,k.restBetweenRoundsSeconds>0&&(re=ra(l,`💨 ${It(k.restBetweenRoundsSeconds)}`,re,ue,"rgba(122, 13, 30, 0.65)","rgba(244, 63, 94, 0.45)","#fda4af")+10),k.restAfterExerciseSeconds>0&&ra(l,`🛑 ${It(k.restAfterExerciseSeconds)}`,re,ue,"rgba(94, 58, 0, 0.65)","rgba(245, 158, 11, 0.45)","#fcd34d");const Ae=Ua(k);l.font="bold 16px system-ui, -apple-system, sans-serif",l.fillStyle="#64748b",l.textAlign="right",l.fillText((e.subtotal||"SUBTOTAL").replace(":","").toUpperCase(),R-24,M+48),l.font="bold 26px ui-monospace, SFMono-Regular, monospace",l.fillStyle="#e2e8f0",l.fillText(It(Ae.totalSeconds),R-24,M+84),M+=136}),o>0){gn(l,S,M,R-S,68,20),l.fillStyle="#1e293b",l.fill(),l.lineWidth=2,l.strokeStyle="#334155",l.stroke(),l.font="bold 24px system-ui, -apple-system, sans-serif",l.fillStyle="#34d399",l.textAlign="center";const k=o===1?e.cardMoreOne||"+1 ejercicio más en la rutina completa...":(e.cardMoreMany||"+{n} ejercicios más en la rutina completa...").replace("{n}",String(o));l.fillText(k,(S+R)/2,M+42),M+=84}return l.font="21px system-ui, -apple-system, sans-serif",l.fillStyle="#64748b",l.textAlign="center",l.fillText(e.cardFooter||`${Pt} • Abre el archivo .wkt adjunto en la App o en ${Wd}`,na/2,M+26),new Promise(k=>{h.toBlob(j=>k(j),"image/png",1)})}const pa=1440,Ms=pa*60,aa=99;function $0(i){const e=[];(!i.name||!i.name.trim())&&e.push({field:"routine.name",message:"La rutina debe tener un nombre."}),(isNaN(i.routineCycles)||i.routineCycles<1||i.routineCycles>aa)&&e.push({field:"routine.routineCycles",message:`Los ciclos globales deben estar entre 1 y ${aa}.`});const t=i.restBetweenRoutinesSeconds??0;return(isNaN(t)||t<0||t>Ms)&&e.push({field:"routine.restBetweenRoutinesSeconds",message:`El descanso entre ciclos debe estar entre 0s y ${pa} minutos.`}),isNaN(i.prepareDurationSeconds)||i.prepareDurationSeconds<0?e.push({field:"routine.prepareDurationSeconds",message:"El tiempo de preparación debe ser un número válido mayor o igual a 0."}):i.prepareDurationSeconds>Ms&&e.push({field:"routine.prepareDurationSeconds",message:`El tiempo de preparación no puede exceder ${pa} minutos (24 horas).`}),!i.exercises||i.exercises.length===0?(e.push({field:"routine.exercises",message:"La rutina debe incluir al menos un ejercicio."}),{isValid:!1,errors:e}):(i.exercises.forEach((n,r)=>{const a=n.name?n.name.trim():"";a||e.push({field:"name",exerciseIndex:r,message:`El ejercicio #${r+1} debe tener un nombre.`}),(isNaN(n.roundCount)||n.roundCount<1||n.roundCount>aa)&&e.push({field:"roundCount",exerciseIndex:r,message:`El ejercicio "${a||"#"+(r+1)}" debe tener entre 1 y ${aa} rondas.`});const s=[{key:"workDurationSeconds",label:"Tiempo de trabajo",min:1},{key:"restBetweenRoundsSeconds",label:"Pausa entre rondas",min:0},{key:"restAfterExerciseSeconds",label:"Pausa final",min:0}];for(const o of s){const d=n[o.key];isNaN(d)||d<o.min?e.push({field:o.key,exerciseIndex:r,message:`El campo "${o.label}" del ejercicio "${a||"#"+(r+1)}" debe ser un número válido (mínimo ${o.min}s).`}):d>Ms&&e.push({field:o.key,exerciseIndex:r,message:`El campo "${o.label}" del ejercicio "${a||"#"+(r+1)}" no puede superar ${pa} minutos (24 horas).`})}}),{isValid:e.length===0,errors:e})}const Z0=({metrics:i,t:e=Ci.es})=>g.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 my-4",children:[g.jsxs("div",{className:"bg-slate-800/80 border border-slate-700/60 rounded-xl p-3 flex items-center space-x-3",children:[g.jsx("div",{className:"p-2.5 rounded-lg bg-slate-700/50 text-white",children:g.jsx(Yo,{size:22})}),g.jsxs("div",{children:[g.jsx("p",{className:"text-xs text-slate-400 font-medium",children:e.totalTime}),g.jsx("p",{className:"text-xl font-bold text-white",children:It(i.totalSeconds)})]})]}),g.jsxs("div",{className:"bg-[#0F4D2A]/40 border border-emerald-500/40 rounded-xl p-3 flex items-center space-x-3",children:[g.jsx("div",{className:"p-2.5 rounded-lg bg-emerald-500/20 text-emerald-400",children:g.jsx(Vd,{size:22})}),g.jsxs("div",{children:[g.jsx("p",{className:"text-xs text-emerald-300 font-medium",children:e.tut}),g.jsx("p",{className:"text-xl font-bold text-emerald-400",children:It(i.tutSeconds)})]})]}),g.jsxs("div",{className:"bg-[#7A0D1E]/40 border border-rose-500/40 rounded-xl p-3 flex items-center space-x-3",children:[g.jsx("div",{className:"p-2.5 rounded-lg bg-rose-500/20 text-rose-400",children:g.jsx(Yo,{size:22})}),g.jsxs("div",{children:[g.jsx("p",{className:"text-xs text-rose-300 font-medium",children:e.rest}),g.jsx("p",{className:"text-xl font-bold text-rose-400",children:It(i.restSeconds)})]})]}),g.jsxs("div",{className:"bg-slate-800/80 border border-slate-700/60 rounded-xl p-3 flex items-center space-x-3",children:[g.jsx("div",{className:"p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400",children:g.jsx("span",{className:"font-bold text-base",children:"#"})}),g.jsxs("div",{children:[g.jsx("p",{className:"text-xs text-slate-400 font-medium",children:e.exercisesRoundsLabel||"Ejercicios / Rondas"}),g.jsxs("p",{className:"text-xl font-bold text-cyan-400",children:[i.exerciseCount," ",g.jsxs("span",{className:"text-xs text-slate-400",children:["(",i.totalRounds," r)"]})]})]})]})]});var Ri={},Ed={},ti={};Object.defineProperty(ti,"__esModule",{value:!0});ti.loop=ti.conditional=ti.parse=void 0;var J0=function i(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:n;if(Array.isArray(t))t.forEach(function(s){return i(e,s,n,r)});else if(typeof t=="function")t(e,n,r,i);else{var a=Object.keys(t)[0];Array.isArray(t[a])?(r[a]={},i(e,t[a],n,r[a])):r[a]=t[a](e,n,r,i)}return n};ti.parse=J0;var Q0=function(e,t){return function(n,r,a,s){t(n,r,a)&&s(n,e,r,a)}};ti.conditional=Q0;var ex=function(e,t){return function(n,r,a,s){for(var o=[],d=n.pos;t(n,r,a);){var c={};if(s(n,e,r,c),n.pos===d)break;d=n.pos,o.push(c)}return o}};ti.loop=ex;var Ut={};Object.defineProperty(Ut,"__esModule",{value:!0});Ut.readBits=Ut.readArray=Ut.readUnsigned=Ut.readString=Ut.peekBytes=Ut.readBytes=Ut.peekByte=Ut.readByte=Ut.buildStream=void 0;var tx=function(e){return{data:e,pos:0}};Ut.buildStream=tx;var Td=function(){return function(e){return e.data[e.pos++]}};Ut.readByte=Td;var nx=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return function(t){return t.data[t.pos+e]}};Ut.peekByte=nx;var Ba=function(e){return function(t){return t.data.subarray(t.pos,t.pos+=e)}};Ut.readBytes=Ba;var ix=function(e){return function(t){return t.data.subarray(t.pos,t.pos+e)}};Ut.peekBytes=ix;var rx=function(e){return function(t){return Array.from(Ba(e)(t)).map(function(n){return String.fromCharCode(n)}).join("")}};Ut.readString=rx;var ax=function(e){return function(t){var n=Ba(2)(t);return e?(n[1]<<8)+n[0]:(n[0]<<8)+n[1]}};Ut.readUnsigned=ax;var sx=function(e,t){return function(n,r,a){for(var s=typeof t=="function"?t(n,r,a):t,o=Ba(e),d=new Array(s),c=0;c<s;c++)d[c]=o(n);return d}};Ut.readArray=sx;var ox=function(e,t,n){for(var r=0,a=0;a<n;a++)r+=e[t+a]&&Math.pow(2,n-a-1);return r},lx=function(e){return function(t){for(var n=Td()(t),r=new Array(8),a=0;a<8;a++)r[7-a]=!!(n&1<<a);return Object.keys(e).reduce(function(s,o){var d=e[o];return d.length?s[o]=ox(r,d.index,d.length):s[o]=r[d.index],s},{})}};Ut.readBits=lx;(function(i){Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var e=ti,t=Ut,n={blocks:function(u){for(var p=0,b=[],_=u.data.length,m=0,f=(0,t.readByte)()(u);f!==p&&f;f=(0,t.readByte)()(u)){if(u.pos+f>=_){var S=_-u.pos;b.push((0,t.readBytes)(S)(u)),m+=S;break}b.push((0,t.readBytes)(f)(u)),m+=f}for(var R=new Uint8Array(m),M=0,v=0;v<b.length;v++)R.set(b[v],M),M+=b[v].length;return R}},r=(0,e.conditional)({gce:[{codes:(0,t.readBytes)(2)},{byteSize:(0,t.readByte)()},{extras:(0,t.readBits)({future:{index:0,length:3},disposal:{index:3,length:3},userInput:{index:6},transparentColorGiven:{index:7}})},{delay:(0,t.readUnsigned)(!0)},{transparentColorIndex:(0,t.readByte)()},{terminator:(0,t.readByte)()}]},function(l){var u=(0,t.peekBytes)(2)(l);return u[0]===33&&u[1]===249}),a=(0,e.conditional)({image:[{code:(0,t.readByte)()},{descriptor:[{left:(0,t.readUnsigned)(!0)},{top:(0,t.readUnsigned)(!0)},{width:(0,t.readUnsigned)(!0)},{height:(0,t.readUnsigned)(!0)},{lct:(0,t.readBits)({exists:{index:0},interlaced:{index:1},sort:{index:2},future:{index:3,length:2},size:{index:5,length:3}})}]},(0,e.conditional)({lct:(0,t.readArray)(3,function(l,u,p){return Math.pow(2,p.descriptor.lct.size+1)})},function(l,u,p){return p.descriptor.lct.exists}),{data:[{minCodeSize:(0,t.readByte)()},n]}]},function(l){return(0,t.peekByte)()(l)===44}),s=(0,e.conditional)({text:[{codes:(0,t.readBytes)(2)},{blockSize:(0,t.readByte)()},{preData:function(u,p,b){return(0,t.readBytes)(b.text.blockSize)(u)}},n]},function(l){var u=(0,t.peekBytes)(2)(l);return u[0]===33&&u[1]===1}),o=(0,e.conditional)({application:[{codes:(0,t.readBytes)(2)},{blockSize:(0,t.readByte)()},{id:function(u,p,b){return(0,t.readString)(b.blockSize)(u)}},n]},function(l){var u=(0,t.peekBytes)(2)(l);return u[0]===33&&u[1]===255}),d=(0,e.conditional)({comment:[{codes:(0,t.readBytes)(2)},n]},function(l){var u=(0,t.peekBytes)(2)(l);return u[0]===33&&u[1]===254}),c=[{header:[{signature:(0,t.readString)(3)},{version:(0,t.readString)(3)}]},{lsd:[{width:(0,t.readUnsigned)(!0)},{height:(0,t.readUnsigned)(!0)},{gct:(0,t.readBits)({exists:{index:0},resolution:{index:1,length:3},sort:{index:4},size:{index:5,length:3}})},{backgroundColorIndex:(0,t.readByte)()},{pixelAspectRatio:(0,t.readByte)()}]},(0,e.conditional)({gct:(0,t.readArray)(3,function(l,u){return Math.pow(2,u.lsd.gct.size+1)})},function(l,u){return u.lsd.gct.exists}),{frames:(0,e.loop)([r,o,d,a,s],function(l){var u=(0,t.peekByte)()(l);return u===33||u===44})}],h=c;i.default=h})(Ed);var ka={};Object.defineProperty(ka,"__esModule",{value:!0});ka.deinterlace=void 0;var cx=function(e,t){for(var n=new Array(e.length),r=e.length/t,a=function(u,p){var b=e.slice(p*t,(p+1)*t);n.splice.apply(n,[u*t,t].concat(b))},s=[0,4,2,1],o=[8,8,4,2],d=0,c=0;c<4;c++)for(var h=s[c];h<r;h+=o[c])a(h,d),d++;return n};ka.deinterlace=cx;var za={};Object.defineProperty(za,"__esModule",{value:!0});za.lzw=void 0;var dx=function(e,t,n){var r=4096,a=-1,s=n,o,d,c,h,l,u,p,y,b,_,v,m,x,w,P,F,f=new Array(n),S=new Array(r),R=new Array(r),M=new Array(r+1);for(m=e,d=1<<m,l=d+1,o=d+2,p=a,h=m+1,c=(1<<h)-1,b=0;b<d;b++)S[b]=0,R[b]=b;var v,y,x,w,F,P;for(v=y=x=w=F=P=0,_=0;_<s;){if(w===0){if(y<h){v+=t[P]<<y,y+=8,P++;continue}if(b=v&c,v>>=h,y-=h,b>o||b==l)break;if(b==d){h=m+1,c=(1<<h)-1,o=d+2,p=a;continue}if(p==a){M[w++]=R[b],p=b,x=b;continue}for(u=b,b==o&&(M[w++]=x,b=p);b>d;)M[w++]=R[b],b=S[b];x=R[b]&255,M[w++]=x,o<r&&(S[o]=p,R[o]=x,o++,!(o&c)&&o<r&&(h++,c+=o)),p=u}w--,f[F++]=M[w],_++}for(_=F;_<s;_++)f[_]=0;return f};za.lzw=dx;Object.defineProperty(Ri,"__esModule",{value:!0});var ko=Ri.decompressFrames=Ri.decompressFrame=zo=Ri.parseGIF=void 0,ux=gx(Ed),hx=ti,fx=Ut,px=ka,mx=za;function gx(i){return i&&i.__esModule?i:{default:i}}var xx=function(e){var t=new Uint8Array(e);return(0,hx.parse)((0,fx.buildStream)(t),ux.default)},zo=Ri.parseGIF=xx,bx=function(e){for(var t=e.pixels.length,n=new Uint8ClampedArray(t*4),r=0;r<t;r++){var a=r*4,s=e.pixels[r],o=e.colorTable[s]||[0,0,0];n[a]=o[0],n[a+1]=o[1],n[a+2]=o[2],n[a+3]=s!==e.transparentIndex?255:0}return n},Rd=function(e,t,n){if(!e.image){console.warn("gif frame does not have associated image.");return}var r=e.image,a=r.descriptor.width*r.descriptor.height,s=(0,mx.lzw)(r.data.minCodeSize,r.data.blocks,a);r.descriptor.lct.interlaced&&(s=(0,px.deinterlace)(s,r.descriptor.width));var o={pixels:s,dims:{top:e.image.descriptor.top,left:e.image.descriptor.left,width:e.image.descriptor.width,height:e.image.descriptor.height}};return r.descriptor.lct&&r.descriptor.lct.exists?o.colorTable=r.lct:o.colorTable=t,e.gce&&(o.delay=(e.gce.delay||10)*10,o.disposalType=e.gce.extras.disposal,e.gce.extras.transparentColorGiven&&(o.transparentIndex=e.gce.transparentColorIndex)),n&&(o.patch=bx(o)),o};Ri.decompressFrame=Rd;var vx=function(e,t){return e.frames.filter(function(n){return n.image}).map(function(n){return Rd(n,e.gct,t)})};ko=Ri.decompressFrames=vx;const Cd=240,Pd=220,bo=180,tc=85,_x=240*1024,Fd=280*1024,As=60;function Dd(i){if(i.length<6)return!1;const e=String.fromCharCode(i[0],i[1],i[2],i[3],i[4],i[5]);return e==="GIF87a"||e==="GIF89a"}function Ld(i){const t=[];for(let n=0;n<i.length;n+=32768){const r=i.subarray(n,n+32768);t.push(String.fromCharCode(...r))}return btoa(t.join(""))}function Go(i,e,t){if(i<=0||e<=0)return{width:t,height:t};if(i<=t&&e<=t)return{width:i,height:e};const n=Math.min(t/i,t/e);return{width:Math.max(1,Math.round(i*n)),height:Math.max(1,Math.round(e*n))}}function Nd(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e;const r=n.getContext("2d",{willReadFrequently:!0});if(!r)return[];const a=document.createElement("canvas"),s=a.getContext("2d");if(!s)return[];const o=[];let d=0;for(let u=0;u<t.length;u++){const p=t[u].delay&&t[u].delay>0?t[u].delay:100,b=Math.max(p,20);u===0?(o.push({frameIdx:0,delayMs:b}),d=0):(d+=b,(d>=tc||u===t.length-1)&&(o.push({frameIdx:u,delayMs:d}),d=0))}let c;if(o.length>As){c=new Map;const u=o.length/As;for(let p=0;p<As;p++){const b=Math.floor(p*u),_=Math.min(o.length,Math.floor((p+1)*u));let m=0;for(let f=b;f<_;f++)m+=o[f].delayMs;c.set(o[b].frameIdx,Math.max(tc,m))}}else c=new Map(o.map(u=>[u.frameIdx,u.delayMs]));const h=[];let l=null;for(let u=0;u<t.length;u++){const p=t[u],{width:b,height:_,left:m,top:f}=p.dims;if(p.disposalType===3&&(l=r.getImageData(0,0,i,e)),b>0&&_>0&&p.patch&&p.patch.length===b*_*4){a.width=b,a.height=_;const R=new ImageData(new Uint8ClampedArray(p.patch),b,_);s.putImageData(R,0,0),r.drawImage(a,m,f)}const S=c.get(u);if(S!==void 0){const R=document.createElement("canvas");R.width=i,R.height=e;const M=R.getContext("2d");M&&(M.fillStyle="#0F172A",M.fillRect(0,0,i,e),M.drawImage(n,0,0),h.push({canvas:R,delayMs:S}))}p.disposalType===2?r.clearRect(m,f,b,_):p.disposalType===3&&l&&(r.putImageData(l,0,0),l=null)}return h}function gr(i,e,t,n,r,a){const{width:s,height:o}=Go(e,t,n),d=document.createElement("canvas");d.width=s,d.height=o;const c=d.getContext("2d",{willReadFrequently:!0});if(!c)return null;const h=vd();let l=0;for(let u=0;u<i.length;u+=a){const p=i[u];let b=p.delayMs;if(a>1)for(let S=u+1;S<Math.min(u+a,i.length);S++)b+=i[S].delayMs;c.fillStyle="#0F172A",c.fillRect(0,0,s,o),c.drawImage(p.canvas,0,0,s,o);const _=c.getImageData(0,0,s,o).data,m=xd(_,r,{format:"rgb565"}),f=bd(_,m,"rgb565");h.writeFrame(f,s,o,{palette:m,delay:b,repeat:l===0?0:void 0}),l++}return l===0?null:(h.finish(),h.bytes())}async function yx(i){const e=URL.createObjectURL(i);try{const t=await new Promise((h,l)=>{const u=new Image;u.onload=()=>h(u),u.onerror=()=>l(new Error("No se pudo decodificar la imagen.")),u.src=e}),{width:n,height:r}=Go(t.naturalWidth||t.width,t.naturalHeight||t.height,Cd),a=document.createElement("canvas");a.width=n,a.height=r;const s=a.getContext("2d");if(!s)throw new Error("Canvas no disponible.");s.fillStyle="#0F172A",s.fillRect(0,0,n,r),s.drawImage(t,0,0,n,r);let o=a.toDataURL("image/webp",.8);o.startsWith("data:image/webp")||(o=a.toDataURL("image/jpeg",.82));const d=o.slice(o.indexOf("base64,")+7).length,c=Math.max(1,Math.round(d*3/4/1024));return{mediaData:o,sizeKb:c,isAnimated:!1}}finally{URL.revokeObjectURL(e)}}async function Sx(i){const e=await i.arrayBuffer(),t=new Uint8Array(e);if(Dd(t)||i.type==="image/gif")try{const r=zo(e),a=ko(r,!0);if(a.length>1){const s=r.lsd.width||a[0].dims.width,o=r.lsd.height||a[0].dims.height,d=Nd(s,o,a);if(d.length>1){let c=gr(d,s,o,Pd,64,1);if(c&&c.length>_x&&(c=gr(d,s,o,bo,32,1)),c&&c.length>Fd&&(c=gr(d,s,o,bo,32,2)),c&&c.length>0){const h=`data:image/gif;base64,${Ld(c)}`,l=Math.max(1,Math.round(c.length/1024));return{mediaData:h,sizeKb:l,isAnimated:!0}}}}}catch(r){console.warn("Fallo al re-codificar GIF en navegador, usando modo estático:",r)}return yx(i)}async function Id(i){const t=await(await fetch(i)).arrayBuffer(),n=new Uint8Array(t);if(Dd(n))try{const o=zo(t),d=ko(o,!0);if(d.length>0){const c=o.lsd.width||d[0].dims.width,h=o.lsd.height||d[0].dims.height,u=Nd(c,h,d).map(b=>{const _=document.createElement("canvas");_.width=c,_.height=h;const m=_.getContext("2d");return m&&(m.save(),m.translate(c,0),m.scale(-1,1),m.drawImage(b.canvas,0,0),m.restore()),{canvas:_,delayMs:b.delayMs}});let p=gr(u,c,h,Math.max(Pd,Math.min(260,Math.max(c,h))),76,1);if(p&&p.length>Fd&&(p=gr(u,c,h,bo,48,1)),p&&p.length>0){const b=`data:image/gif;base64,${Ld(p)}`,_=Math.max(1,Math.round(p.length/1024));return{mediaData:b,sizeKb:_,isAnimated:u.length>1}}}}catch(o){console.warn("Fallo al espejar GIF animado, usando modo estático:",o)}const a=new Blob([t]),s=URL.createObjectURL(a);try{const o=await new Promise((_,m)=>{const f=new Image;f.onload=()=>_(f),f.onerror=()=>m(new Error("No se pudo decodificar la imagen a espejar.")),f.src=s}),{width:d,height:c}=Go(o.naturalWidth||o.width,o.naturalHeight||o.height,Cd),h=document.createElement("canvas");h.width=d,h.height=c;const l=h.getContext("2d");if(!l)throw new Error("Canvas no disponible.");l.fillStyle="#0F172A",l.fillRect(0,0,d,c),l.save(),l.translate(d,0),l.scale(-1,1),l.drawImage(o,0,0,d,c),l.restore();let u=h.toDataURL("image/webp",.85);u.startsWith("data:image/webp")||(u=h.toDataURL("image/png"));const p=u.slice(u.indexOf("base64,")+7).length,b=Math.max(1,Math.round(p*3/4/1024));return{mediaData:u,sizeKb:b,isAnimated:!1}}finally{URL.revokeObjectURL(s)}}const Ca="gemini_user_api_key",Mx="https://aistudio.google.com/apikey",vo="https://generativelanguage.googleapis.com/v1beta",Ax=["gemini-2.5-flash","gemini-3-flash-preview","gemini-2.5-flash-lite"],wx=80;class $t extends Error{constructor(t,n,r,a){super(n);ot(this,"code");ot(this,"httpStatus");ot(this,"detail");this.name="GeminiGeneratorError",this.code=t,this.httpStatus=r,this.detail=a}}let Zn=null,xr=null;function nc(){try{return(localStorage.getItem(Ca)||"").trim()}catch{return""}}function ic(i){const e=i.trim();Zn&&Zn.apiKey!==e&&(Zn=null,xr=null);try{e?localStorage.setItem(Ca,e):localStorage.removeItem(Ca)}catch{}return e}function Ex(){Zn=null,xr=null;try{localStorage.removeItem(Ca)}catch{}}function Tx(i,e){var a,s;const t=((a=e==null?void 0:e.error)==null?void 0:a.message)||"",n=(((s=e==null?void 0:e.error)==null?void 0:s.status)||"").toUpperCase(),r=t.toLowerCase();return i===401||i===403||n==="PERMISSION_DENIED"||n==="UNAUTHENTICATED"||r.includes("api key not valid")||r.includes("api_key_invalid")||r.includes("invalid api key")?new $t("INVALID_API_KEY","Invalid or unauthorized Gemini API Key.",i,t):i===404||n==="NOT_FOUND"||r.includes("no longer available")||r.includes("is not found for api version")||r.includes("not supported for generatecontent")||r.includes("deprecated")?new $t("MODEL_UNAVAILABLE",t||`Model unavailable (HTTP ${i})`,i,t):i===429||n==="RESOURCE_EXHAUSTED"||r.includes("quota")||r.includes("rate limit")?new $t("QUOTA_EXCEEDED","Gemini API quota exceeded (429).",i,t):i===503||i===500||n==="UNAVAILABLE"||n==="INTERNAL"||r.includes("high demand")||r.includes("overloaded")||r.includes("try again later")?new $t("MODEL_OVERLOADED",t||`Gemini model temporarily overloaded (HTTP ${i}).`,i,t):r.includes("safety")||r.includes("blocked")||r.includes("prohibited")?new $t("SAFETY_BLOCKED","Request blocked by Gemini safety filters.",i,t):new $t("API_ERROR",t||`Gemini API HTTP ${i}`,i,t)}function Rx(i){var n,r,a;const e=(n=i.promptFeedback)==null?void 0:n.blockReason;if(e&&e!=="BLOCK_REASON_UNSPECIFIED")throw new $t("SAFETY_BLOCKED",`Blocked by safety filter: ${e}`,void 0,e);const t=(a=(r=i.candidates)==null?void 0:r[0])==null?void 0:a.finishReason;if(t==="SAFETY"||t==="IMAGE_SAFETY"||t==="PROHIBITED_CONTENT"||t==="BLOCKLIST"||t==="SPII")throw new $t("SAFETY_BLOCKED",`Generation stopped by safety filter: ${t}`,void 0,t)}async function rc(i,e){let t;try{t=await fetch(i,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)})}catch(r){throw new $t("NETWORK_ERROR",r instanceof Error?r.message:"Network error contacting Gemini API.")}let n=null;try{n=await t.json()}catch{n=null}if(!t.ok)throw Tx(t.status,n);if(!n)throw new $t("API_ERROR","Empty response from Gemini API.",t.status);return Rx(n),n}function ac(i){const e=i.match(/gemini-(\d+)(?:\.(\d+))?/i);if(!e)return 0;const t=parseInt(e[1],10)||0,n=parseInt(e[2]||"0",10)||0;return t*100+n}async function Cx(i){if(Zn&&Zn.apiKey===i)return Zn;try{const e=await fetch(`${vo}/models?key=${encodeURIComponent(i)}`);if(!e.ok)return{apiKey:i,textModels:[]};const r=((await e.json()).models||[]).filter(a=>(a.supportedGenerationMethods||[]).includes("generateContent")).map(a=>(a.name||"").replace(/^models\//,"").trim()).filter(Boolean).filter(a=>/^gemini-/i.test(a)&&!/image|tts|audio|embedding|live|robotics|computer-use|veo|lyria/i.test(a)).sort((a,s)=>{const o=/flash/i.test(a)?1:0,d=/flash/i.test(s)?1:0;if(o!==d)return d-o;const c=ac(s)-ac(a);if(c!==0)return c;const h=/lite/i.test(a)?1:0,l=/lite/i.test(s)?1:0;return h!==l?h-l:a.length-s.length});return Zn={apiKey:i,textModels:r},Zn}catch{return{apiKey:i,textModels:[]}}}function Px(i){return new Promise(e=>window.setTimeout(e,i))}function sc(i){const e=new Set,t=[];for(const n of i){const r=(n||"").trim();r&&!e.has(r)&&(e.add(r),t.push(r))}return t}async function Fx(i,e){var s,o,d,c,h,l;let t=sc([xr,...Ax]),n=!1,r=null;const a=[];for(let u=0;u<t.length;u++){const p=t[u],b=`${vo}/models/${encodeURIComponent(p)}:generateContent?key=${encodeURIComponent(i)}`;try{const f=(((d=(o=(s=(await rc(b,e)).candidates)==null?void 0:s[0])==null?void 0:o.content)==null?void 0:d.parts)||[]).filter(S=>!S.thought&&typeof S.text=="string").map(S=>S.text||"").join("").trim();if(f)return xr=p,f;r=new $t("API_ERROR","Gemini returned empty content.")}catch(_){if(r=_,_ instanceof $t&&(_.code==="MODEL_UNAVAILABLE"||_.code==="MODEL_OVERLOADED")){if(_.code==="MODEL_OVERLOADED"&&a.push(p),!n){n=!0;const m=await Cx(i);m.textModels.length>0&&(t=sc([...t,...m.textModels]))}continue}throw _}}if(a.length>0){await Px(1800);const u=a[0],p=`${vo}/models/${encodeURIComponent(u)}:generateContent?key=${encodeURIComponent(i)}`,m=(((l=(h=(c=(await rc(p,e)).candidates)==null?void 0:c[0])==null?void 0:h.content)==null?void 0:l.parts)||[]).filter(f=>!f.thought&&typeof f.text=="string").map(f=>f.text||"").join("").trim();if(m)return xr=u,m}throw r||new $t("API_ERROR","No compatible Gemini model is available for this API Key.")}function wt(i,e,t,n){const r=typeof i=="number"&&Number.isFinite(i)?i:Number(i);return Number.isFinite(r)?Math.max(e,Math.min(t,r)):n}function ws(i,e){const t=i&&typeof i=="object"?i:{};return{pelvisOffsetX:wt(t.pelvisOffsetX,-.42,.42,e.pelvisOffsetX??0),pelvisOffsetY:wt(t.pelvisOffsetY,-.55,.38,e.pelvisOffsetY),pelvisOffsetZ:wt(t.pelvisOffsetZ,-.45,.45,e.pelvisOffsetZ),pelvisPitch:wt(t.pelvisPitch,-60,60,e.pelvisPitch),pelvisRoll:wt(t.pelvisRoll,-90,90,e.pelvisRoll),torsoPitch:wt(t.torsoPitch,-80,85,e.torsoPitch),torsoTwist:wt(t.torsoTwist,-70,70,e.torsoTwist),torsoRoll:wt(t.torsoRoll,-55,55,e.torsoRoll),headPitch:wt(t.headPitch,-45,45,e.headPitch),leftArmLift:wt(t.leftArmLift,-55,180,e.leftArmLift),rightArmLift:wt(t.rightArmLift,-55,180,e.rightArmLift),leftArmOut:wt(t.leftArmOut,-30,165,e.leftArmOut),rightArmOut:wt(t.rightArmOut,-30,165,e.rightArmOut),leftArmRot:wt(t.leftArmRot,-90,90,e.leftArmRot),rightArmRot:wt(t.rightArmRot,-90,90,e.rightArmRot),leftElbowFlex:wt(t.leftElbowFlex,0,145,e.leftElbowFlex),rightElbowFlex:wt(t.rightElbowFlex,0,145,e.rightElbowFlex),leftWristRot:wt(t.leftWristRot,-90,90,e.leftWristRot??0),rightWristRot:wt(t.rightWristRot,-90,90,e.rightWristRot??0),leftHipFlex:wt(t.leftHipFlex,-58,135,e.leftHipFlex),rightHipFlex:wt(t.rightHipFlex,-58,135,e.rightHipFlex),leftHipOut:wt(t.leftHipOut,-30,70,e.leftHipOut),rightHipOut:wt(t.rightHipOut,-30,70,e.rightHipOut),leftHipRot:wt(t.leftHipRot,-55,55,e.leftHipRot??0),rightHipRot:wt(t.rightHipRot,-55,55,e.rightHipRot??0),leftKneeFlex:wt(t.leftKneeFlex,0,145,e.leftKneeFlex),rightKneeFlex:wt(t.rightKneeFlex,0,145,e.rightKneeFlex),leftAnkleFlex:wt(t.leftAnkleFlex,-35,55,e.leftAnkleFlex??0),rightAnkleFlex:wt(t.rightAnkleFlex,-35,55,e.rightAnkleFlex??0)}}function Dx(i,e,t){var at,$e,mt;const n=i.replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/i,"").trim(),r=n.indexOf("{"),a=n.lastIndexOf("}"),s=r>=0&&a>r?n.slice(r,a+1):n,o=JSON.parse(s),d=["standing","plank","side_plank","seated_row","seated_bench","kneeling","supine","prone","quadruped","hanging","seated"],c=String(o.posture||t.posture).toLowerCase(),h=d.includes(c)?c:t.posture,l=["none","mat","bench","box","pullup_bar"],u=String(o.station||t.station||"none").toLowerCase(),p=l.includes(u)?u:t.station??"none",b=["none","dumbbells","barbell","kettlebell","plate","jump_rope","cable_low","cable_mid","cable_high","ab_wheel","gloves"],_=String(o.load||t.load||"none").toLowerCase(),m=b.includes(_)?_:t.load??"none",f=["light","medium","heavy","xl"],S=String(o.weightSize||t.weightSize||"medium").toLowerCase(),R=f.includes(S)?S:t.weightSize??"medium",M=["both_hands","left_hand","right_hand","goblet","back_rack","hips"],v=String(o.loadPlacement||t.loadPlacement||"both_hands").toLowerCase(),y=M.includes(v)?v:t.loadPlacement??"both_hands",x=["none","miniband_knees","miniband_ankles"],w=String(o.extraProp||t.extraProp||"none").toLowerCase(),F=x.includes(w)?w:t.extraProp??"none",P=o.benchConfig&&typeof o.benchConfig=="object"?o.benchConfig:null,O=er(h),I=String((P==null?void 0:P.orientation)||((at=t.benchConfig)==null?void 0:at.orientation)||O.orientation).toLowerCase(),V=I==="transverse"||I==="longitudinal"?I:O.orientation,L=["none","seat","full_back","upper_back","chest_prone","hips_prone","hand_and_knee","forearms","hands_front","hands_behind","rear_foot","both_feet","step_top"],D=yo(String((P==null?void 0:P.support)||o.benchSupport||(($e=t.benchConfig)==null?void 0:$e.support)||O.support).toLowerCase()),W=L.includes(D)?D:O.support,k=wt(P==null?void 0:P.inclineDeg,-15,85,((mt=t.benchConfig)==null?void 0:mt.inclineDeg)??O.inclineDeg),j=["three_quarter","front","side","low_side","overhead"],N=String(o.camera||t.camera||"three_quarter").toLowerCase(),z=j.includes(N)?N:t.camera,X=h===t.posture?t.poseA:Xe(h),Y=ws(o.poseA,X),Z=ws(o.poseB,h===t.posture?t.poseB:Y),H=o.poseM&&typeof o.poseM=="object"?ws(o.poseM,Y):void 0,re=Math.abs(Z.rightHipFlex-Y.rightHipFlex)+Math.abs(Z.rightKneeFlex-Y.rightKneeFlex)+Math.abs(Z.rightArmLift-Y.rightArmLift)+Math.abs(Z.rightElbowFlex-Y.rightElbowFlex),ue=Math.abs(Z.leftHipFlex-Y.leftHipFlex)+Math.abs(Z.leftKneeFlex-Y.leftKneeFlex)+Math.abs(Z.leftArmLift-Y.leftArmLift)+Math.abs(Z.leftElbowFlex-Y.leftElbowFlex);let Ae,se;const Le=bc(h);if(Math.abs(re-ue)>18&&h!=="side_plank"){const _t=re>ue;Le?(Ae=_t?.28:2.86,se=.22):(Ae=_t?-1.15:1.15,se=.16)}const Oe=h!=="hanging"&&p!=="pullup_bar"&&m!=="jump_rope"&&!(p==="bench"&&(W==="full_back"||W==="upper_back"||W==="chest_prone"||W==="hips_prone")),Je=["✨ Generado con IA (Gemini Híbrido)"];return typeof o.biomechanicalNote=="string"&&o.biomechanicalNote.trim()&&Je.push(o.biomechanicalNote.trim()),{spec:{title:e||"Ejercicio 3D",posture:h,prop:Ei(p,m),station:p,benchConfig:p==="bench"||p==="box"?{orientation:V,inclineDeg:k,support:W}:void 0,benchSupport:p==="bench"?W:"none",load:m,weightSize:R,loadPlacement:y,extraProp:F,camera:z,frameDelayMs:wx,isometricPulse:!!o.isometricPulse,autoGround:Oe,orbitYaw:Ae,orbitPitch:se,poseA:Y,poseM:H,poseB:Z},notes:Je}}async function Lx(i){var o,d;const e=i.apiKey.trim();if(!e)throw new $t("EMPTY_API_KEY","Gemini API Key is empty.");const t=i.description.trim();if(!t)throw new $t("EMPTY_DESCRIPTION","Exercise description is empty.");(o=i.onStageChange)==null||o.call(i,"optimizing");const n=$i(t),r={posture:n.spec.posture,station:n.spec.station??"none",benchConfig:n.spec.benchConfig??null,load:n.spec.load??"none",weightSize:n.spec.weightSize??"medium",loadPlacement:n.spec.loadPlacement??"both_hands",extraProp:n.spec.extraProp??"none",camera:n.spec.camera,poseA:n.spec.poseA,poseM:n.spec.poseM??null,poseB:n.spec.poseB},a=["You are an expert 3D biomechanics rigger for our Three.js workout mannequin.","You receive a CALIBRATED SEED ExerciseSpec3D generated by our deterministic physics engine, plus the user's exercise description.","Your job: keep what is already anatomically accurate in the seed, or refine/adapt the posture, station, bench orientation/support, combinable load, weight size, active hand/leg side, and joint angles so it faithfully represents the user's exact exercise!","","SCENE EQUIPMENT LAYERS (CAN BE COMBINED FREELY, e.g. station='bench' + load='dumbbells' + extraProp='miniband_knees'):","- `posture`: 'standing' | 'quadruped' | 'plank' | 'side_plank' | 'kneeling' | 'supine' | 'prone' | 'seated_bench' | 'seated_row' | 'hanging'","- `station`: 'none' | 'mat' | 'bench' | 'box' | 'pullup_bar'","- `benchConfig` (when station is 'bench' or 'box'):","  * `orientation`: 'longitudinal' (body aligned along bench length) | 'transverse' (body perpendicular across bench)","  * `inclineDeg`: -15 (decline) | 0 (flat) | 30 | 45 (incline) | 80 (upright backrest)","  * `support`: 'seat' (glutes seated) | 'full_back' (lying full back) | 'upper_back' (shoulder blades on transverse bench, e.g. hip thrust, pullover) | 'chest_prone' (chest supported face-down on incline bench) | 'hips_prone' (hips/pelvis on bench, e.g. back extension, reverse hyper) | 'hand_and_knee' (one hand + knee on bench for 1-arm row) | 'forearms' (forearms/elbows on bench) | 'hands_front' (hands on bench in front) | 'hands_behind' (hands on bench behind hips for dips) | 'rear_foot' (Bulgarian split squat) | 'both_feet' (feet elevated on bench) | 'step_top' (stepping/jumping onto box/bench)","- `load`: 'none' | 'dumbbells' | 'barbell' | 'kettlebell' | 'plate' | 'jump_rope' | 'cable_low' | 'cable_mid' | 'cable_high' | 'ab_wheel' | 'gloves'","- `weightSize`: 'light' | 'medium' | 'heavy' | 'xl'","- `loadPlacement`: 'both_hands' | 'left_hand' | 'right_hand' | 'goblet' (held at chest) | 'back_rack' (barbell on upper traps) | 'hips' (barbell/plate/weight on pelvis)","- `extraProp`: 'none' | 'miniband_knees' | 'miniband_ankles'","- `camera`: 'three_quarter' | 'front' | 'side' | 'low_side' | 'overhead'","","JOINT CONVENTIONS (degrees, relative to `posture` neutral):","- `pelvisOffsetX` (-0.40..+0.40 m lateral shift), `pelvisOffsetY` (-0.50..+0.35 m vertical; NOTE: when lying on bench in 'supine' or 'prone', keep `pelvisOffsetY` around +0.26..+0.34 so body rests at bench height ~0.42m!), `pelvisOffsetZ` (-0.40..+0.40 m).","- `pelvisPitch`, `pelvisRoll`, `torsoPitch` (+ bends chest forward/curls up; in 'quadruped'/'plank' 0 is already horizontal; in 'standing' +70 leans torso horizontal), `torsoTwist`, `torsoRoll`, `headPitch`.","- `leftArmLift` / `rightArmLift` (0=down at sides, +85=forward 90°, +174=overhead, -25=pulled behind back), `leftArmOut` / `rightArmOut` (+90=lateral T), `leftArmRot` / `rightArmRot`, `leftElbowFlex` / `rightElbowFlex` (0=straight, 90=right angle, 130=curled), `leftWristRot` / `rightWristRot` (0=neutral hammer, +80=pronated, -80=supinated).","- `leftHipFlex` / `rightHipFlex` (0=straight, +88=thigh 90° forward/seated/squat, -40=glute extension behind body), `leftHipOut` / `rightHipOut` (+45=abduction), `leftHipRot` / `rightHipRot` (+40=external rotation), `leftKneeFlex` / `rightKneeFlex` (0=straight, 90=90° bend), `leftAnkleFlex` / `rightAnkleFlex` (+40=tiptoe/calf raise, -18=dorsiflexed heel).","- Include `poseM` ONLY if the exercise clearly requires 3 distinct phases (e.g. thruster, clean & press, burpee); otherwise set `poseM` to null.","- Include `biomechanicalNote`: 1 short phrase in Spanish summarizing posture + support + movement.","",`CALIBRATED LOCAL SEED (confidence=${n.confidence}):`,JSON.stringify(r),"",`USER EXERCISE DESCRIPTION: ${t}`,"","Return ONLY valid JSON matching the schema (posture, station, benchConfig, load, weightSize, loadPlacement, extraProp, camera, isometricPulse, biomechanicalNote, poseA, poseM, poseB)."].join(`
`);(d=i.onStageChange)==null||d.call(i,"drawing");const s=await Fx(e,{contents:[{parts:[{text:a}]}],generationConfig:{temperature:.2,maxOutputTokens:2400,responseMimeType:"application/json"}});try{const c=Dx(s,t,n.spec);return{spec3D:c.spec,summaryNotes:c.notes}}catch{throw new $t("API_ERROR","Could not parse 3D biomechanical specification returned by Gemini.")}}function Nx(i,e){if(i instanceof $t)switch(i.code){case"EMPTY_API_KEY":return e.geminiErrEmptyKey||"Ingresa y guarda tu Gemini API Key antes de generar.";case"EMPTY_DESCRIPTION":return e.geminiErrEmptyDesc||"Escribe una descripción del ejercicio antes de generar.";case"INVALID_API_KEY":return e.geminiErrInvalidKey||"API Key inválida o sin permisos. Verifica tu clave en Google AI Studio.";case"QUOTA_EXCEEDED":return e.geminiErrQuota||"Cuota de Gemini excedida (429). Espera unos segundos o revisa tus límites en Google AI Studio.";case"MODEL_OVERLOADED":return e.geminiErrOverloaded||"Los servidores de Google Gemini tienen alta demanda temporal (503). Intenta de nuevo en unos segundos.";case"SAFETY_BLOCKED":return e.geminiErrSafety||"La solicitud fue bloqueada por el filtro de seguridad de Gemini. Reformula la postura en términos deportivos.";case"NO_IMAGE_RETURNED":return e.geminiErrNoImage||"Gemini no devolvió ninguna postura para esta descripción. Intenta detallar mejor la posición inicial y final.";case"NETWORK_ERROR":return e.geminiErrNetwork||"Error de red al conectar con la API de Google Gemini. Verifica tu conexión a internet.";default:{const t=e.geminiErrGeneric||"Error de la API de Google Gemini";return i.detail?`${t}: ${i.detail}`:`${t}: ${i.message}`}}return i instanceof Error&&i.message?i.message:e.geminiErrGeneric||"Error inesperado al generar el GIF con Gemini."}const Ix=[{id:"standing",label:"De pie"},{id:"seated_bench",label:"Sentado banco"},{id:"seated_row",label:"Sentado suelo"},{id:"supine",label:"Boca arriba"},{id:"prone",label:"Boca abajo"},{id:"plank",label:"Plancha"},{id:"side_plank",label:"Plancha lateral"},{id:"quadruped",label:"4 apoyos"},{id:"kneeling",label:"De rodillas"},{id:"hanging",label:"Colgado"}],Ox=[{id:"none",label:"Suelo libre"},{id:"mat",label:"Colchoneta"},{id:"bench",label:"Banco 3D"},{id:"box",label:"Cajón / Step"},{id:"pullup_bar",label:"Barra dominadas"}],Ux=[{id:"seat",label:"Glúteos / Sentado"},{id:"full_back",label:"Espalda completa"},{id:"upper_back",label:"Escápulas (Hip Thrust)"},{id:"chest_prone",label:"Pecho apoyado"},{id:"hips_prone",label:"Cadera / Lumbar"},{id:"hand_and_knee",label:"Mano + Rodilla"},{id:"forearms",label:"Antebrazos / Codos"},{id:"hands_front",label:"Manos al frente"},{id:"hands_behind",label:"Manos atrás (Fondos)"},{id:"rear_foot",label:"Pie trasero (Búlgara)"},{id:"both_feet",label:"Ambos pies elevados"},{id:"step_top",label:"Arriba (Step/Salto)"}],Bx=[{deg:-15,label:"-15° Decl."},{deg:0,label:"0° Plano"},{deg:30,label:"30° Incl."},{deg:45,label:"45° Incl."},{deg:80,label:"80° Resp."}],kx=[{id:"none",label:"Sin peso"},{id:"dumbbells",label:"Mancuernas"},{id:"barbell",label:"Barra"},{id:"kettlebell",label:"Kettlebell"},{id:"plate",label:"Disco"},{id:"jump_rope",label:"Soga saltar"},{id:"cable_low",label:"Polea baja"},{id:"cable_mid",label:"Polea media"},{id:"cable_high",label:"Polea alta"},{id:"ab_wheel",label:"Rueda abd."},{id:"gloves",label:"Guantes"}],zx=[{id:"light",label:"S · Liviana"},{id:"medium",label:"M · Media"},{id:"heavy",label:"L · Pesada"},{id:"xl",label:"XL · Olímpica"}],Gx=[{id:"both_hands",label:"Ambas manos"},{id:"right_hand",label:"Mano Der."},{id:"left_hand",label:"Mano Izq."},{id:"goblet",label:"Goblet (Pecho)"},{id:"back_rack",label:"Trasnuca"},{id:"hips",label:"Sobre cadera"}],Hx=[{id:"none",label:"Sin banda"},{id:"miniband_knees",label:"🟢 Banda rodillas"},{id:"miniband_ankles",label:"🟢 Banda tobillos"}],Wx=[{id:"three_quarter",label:"3/4"},{id:"front",label:"Frontal"},{id:"side",label:"Lateral"},{id:"low_side",label:"Suelo"},{id:"overhead",label:"Arriba"}],Vx=[{label:"Estirados al frente",patch:{leftArmLift:80,rightArmLift:80,leftArmOut:8,rightArmOut:8,leftArmRot:20,rightArmRot:20,leftElbowFlex:10,rightElbowFlex:10}},{label:"Tirón de remo",patch:{leftArmLift:-18,rightArmLift:-18,leftArmOut:12,rightArmOut:12,leftArmRot:26,rightArmRot:26,leftElbowFlex:104,rightElbowFlex:104}},{label:"Arriba (Techo)",patch:{leftArmLift:170,rightArmLift:170,leftArmOut:18,rightArmOut:18,leftArmRot:0,rightArmRot:0,leftElbowFlex:10,rightElbowFlex:10}},{label:"Antebrazos en banco",patch:{leftArmLift:80,rightArmLift:80,leftArmOut:10,rightArmOut:10,leftArmRot:18,rightArmRot:18,leftElbowFlex:90,rightElbowFlex:90}},{label:"Goblet al pecho",patch:{leftArmLift:52,rightArmLift:52,leftArmOut:10,rightArmOut:10,leftArmRot:28,rightArmRot:28,leftElbowFlex:115,rightElbowFlex:115}},{label:"Barra trasnuca",patch:{leftArmLift:18,rightArmLift:18,leftArmOut:58,rightArmOut:58,leftArmRot:-45,rightArmRot:-45,leftElbowFlex:122,rightElbowFlex:122,leftWristRot:80,rightWristRot:80}},{label:"Guardia boxeo",patch:{leftArmLift:72,rightArmLift:65,leftArmOut:12,rightArmOut:14,leftArmRot:25,rightArmRot:25,leftElbowFlex:110,rightElbowFlex:115}},{label:"Relajados",patch:{leftArmLift:8,rightArmLift:8,leftArmOut:8,rightArmOut:8,leftArmRot:0,rightArmRot:0,leftElbowFlex:12,rightElbowFlex:12}}],jx=[{label:"Rectas / Neutras",patch:{leftHipFlex:0,rightHipFlex:0,leftHipOut:4,rightHipOut:4,leftHipRot:0,rightHipRot:0,leftKneeFlex:4,rightKneeFlex:4,leftAnkleFlex:0,rightAnkleFlex:0}},{label:"Sentadilla 90°",patch:{pelvisOffsetY:-.32,leftHipFlex:82,rightHipFlex:82,leftHipOut:12,rightHipOut:12,leftKneeFlex:95,rightKneeFlex:95,leftAnkleFlex:-12,rightAnkleFlex:-12}},{label:"Puntillas (Gemelos)",patch:{pelvisOffsetY:.07,leftHipFlex:0,rightHipFlex:0,leftKneeFlex:4,rightKneeFlex:4,leftAnkleFlex:44,rightAnkleFlex:44}},{label:"Sentado banco 90°",patch:{leftHipFlex:88,rightHipFlex:88,leftHipOut:12,rightHipOut:12,leftKneeFlex:90,rightKneeFlex:90,leftAnkleFlex:0,rightAnkleFlex:0}},{label:"Patada glúteo Der. 90°",patch:{leftHipFlex:10,leftKneeFlex:14,rightHipFlex:-45,rightKneeFlex:90,rightAnkleFlex:-18}},{label:"Sumo abierto",patch:{leftHipFlex:12,rightHipFlex:12,leftHipOut:32,rightHipOut:32,leftHipRot:26,rightHipRot:26,leftKneeFlex:14,rightKneeFlex:14}}],xt=({label:i,value:e,min:t,max:n,step:r=1,unit:a="°",onChange:s})=>g.jsxs("div",{className:"flex items-center gap-2 text-[11px]",children:[g.jsx("span",{className:"w-32 text-slate-300 font-medium truncate",title:i,children:i}),g.jsx("input",{type:"range",min:t,max:n,step:r,value:e,onChange:o=>s(Number(o.target.value)),className:"flex-1 accent-emerald-500 cursor-pointer h-1.5"}),g.jsxs("span",{className:"w-12 text-right font-mono text-emerald-300 font-bold",children:[r<1?e.toFixed(2):Math.round(e),a]})]}),qx=40,Od=({initialExerciseName:i,initialSaveAsName:e,initialSpec:t,editingSourceLabel:n,standalone:r=!1,t:a=Ci.es,onApplyGif:s})=>{const o=fe.useRef(null),d=fe.useRef(null),c=fe.useRef(null),[h,l]=fe.useState(i.trim()||""),[u,p]=fe.useState((e??i).trim()||""),[b,_]=fe.useState(()=>t?JSON.parse(JSON.stringify(t)):i.trim()?$i(i).spec:yc("standing")),[m,f]=fe.useState([]),[S,R]=fe.useState([]),[M,v]=fe.useState(()=>t?["Escena 3D restaurada con todos tus ajustes previos"]:i.trim()?$i(i).matchedNotes:["Describe el ejercicio y prueba Local o IA, o ajusta banco, pesas y poses"]),[y,x]=fe.useState(()=>nc()),[w,F]=fe.useState(()=>nc()),[P,O]=fe.useState(!1),[I,V]=fe.useState("idle"),[L,D]=fe.useState(null),[W,k]=fe.useState("camera"),[j,N]=fe.useState(!1),[z,X]=fe.useState("play"),[Y,Z]=fe.useState(.5),[H,re]=fe.useState("B"),[ue,Ae]=fe.useState(!1),[se,Le]=fe.useState(!1),[Ve,Oe]=fe.useState(!1),[Je,at]=fe.useState("arms"),[$e,mt]=fe.useState(!1),[_t,At]=fe.useState(null),[gt,ce]=fe.useState(null),Te=fe.useRef({active:!1,mode:"camera",lastX:0,lastY:0,startSpec:null,moved:!1}),nt=fe.useRef(b);nt.current=b;const De=fe.useRef(z);De.current=z;const ye=fe.useRef(Y);ye.current=Y;const U=fe.useRef(W);U.current=W;const Ce=fe.useMemo(()=>In(b),[b]),Ue=Ce.station!=="none"||Ce.load==="cable_low"||Ce.load==="cable_mid"||Ce.load==="cable_high",qe=Ce.load==="dumbbells"||Ce.load==="barbell"||Ce.load==="kettlebell"||Ce.load==="plate",de=Math.abs(Ce.stationOffset.x)>.005||Math.abs(Ce.stationOffset.y)>.005||Math.abs(Ce.stationOffset.z)>.005||Math.abs(Ce.stationOffset.yawDeg)>.5,Ze=fe.useMemo(()=>{const T=new Map;for(const oe of Jo){const xe=T.get(oe.family)||[];xe.push(oe),T.set(oe.family,xe)}return Array.from(T.entries())},[]),me=fe.useCallback(T=>{_(oe=>{const xe=typeof T=="function"?T(oe):T;return f(Ie=>[...Ie.slice(-39),oe]),R([]),xe})},[]),Be=fe.useCallback(()=>{f(T=>{if(T.length===0)return T;const oe=T[T.length-1];return R(xe=>[nt.current,...xe.slice(0,qx-1)]),_(oe),T.slice(0,-1)})},[]),C=fe.useCallback(()=>{R(T=>{if(T.length===0)return T;const[oe,...xe]=T;return f(Ie=>[...Ie.slice(-39),nt.current]),_(oe),xe})},[]);fe.useEffect(()=>{if(t){_(JSON.parse(JSON.stringify(t))),l(i.trim()||t.title||""),p((e??i).trim()||t.title||""),f([]),R([]),v(["Escena 3D restaurada con todos tus ajustes previos"]);return}const T=i.trim();if(!T)return;l(T),p((e??T).trim());const oe=$i(T);_(oe.spec),f([]),R([]),v(oe.matchedNotes)},[i,e,t]),fe.useEffect(()=>{!Ue&&W==="move_object"&&k("camera")},[Ue,W]),fe.useEffect(()=>{var T;(T=d.current)==null||T.setHighlightStation(W==="move_object"||j)},[W,j]),fe.useEffect(()=>{const T=o.current;if(!T)return;let oe=0;const xe=performance.now();ce(null);try{const Ie=new Rn(T,340);Ie.setHighlightStation(U.current==="move_object"),d.current=Ie;const Rt=kt=>{const zt=nt.current,Pn=De.current;if(Pn==="A"||Pn==="M"||Pn==="B")Ie.applyStaticPose(zt,Pn);else if(Pn==="scrub")Ie.applySpecAtProgress(zt,ye.current*.5);else{const Wn=zt.poseM?24:18,ni=Math.max(900,(zt.frameDelayMs||80)*Wn),Fr=(kt-xe)%ni/ni;Ie.applySpecAtProgress(zt,Fr)}oe=requestAnimationFrame(Rt)};return oe=requestAnimationFrame(Rt),()=>{cancelAnimationFrame(oe),Ie.dispose(),d.current=null}}catch(Ie){ce(Ie instanceof Error?Ie.message:"No se pudo iniciar WebGL 3D en este navegador.")}},[]);const A=T=>{var xe;T.stopPropagation(),T.currentTarget.setPointerCapture(T.pointerId);const oe=(T.shiftKey||W==="move_object")&&Ue?"move_object":"camera";oe==="move_object"&&((xe=d.current)==null||xe.setHighlightStation(!0)),Te.current={active:!0,mode:oe,lastX:T.clientX,lastY:T.clientY,startSpec:nt.current,moved:!1}},K=T=>{if(!Te.current.active)return;T.stopPropagation();const oe=T.clientX-Te.current.lastX,xe=T.clientY-Te.current.lastY;if(Te.current.lastX=T.clientX,Te.current.lastY=T.clientY,(Math.abs(oe)>0||Math.abs(xe)>0)&&(Te.current.moved=!0),Te.current.mode==="move_object"){_(Ie=>{const Rt=Rn.getPresetOrbit(Ie.camera,Ie.posture),kt=Ie.orbitYaw??Rt.yaw,zt=.0045,Pn=oe*zt*Math.cos(kt)+xe*zt*Math.sin(kt),Wn=-oe*zt*Math.sin(kt)+xe*zt*Math.cos(kt),ni=Ie.stationOffset??_i;return{...Ie,stationOffset:{...ni,x:Math.max(-.9,Math.min(.9,ni.x+Pn)),z:Math.max(-.9,Math.min(.9,ni.z+Wn))}}});return}_(Ie=>{const Rt=Rn.getPresetOrbit(Ie.camera,Ie.posture),kt=(Ie.orbitYaw??Rt.yaw)-oe*.012,zt=Math.max(-.02,Math.min(1.35,(Ie.orbitPitch??Rt.pitch)+xe*.01));return{...Ie,orbitYaw:kt,orbitPitch:zt,orbitDistance:Ie.orbitDistance??Rt.distance}})},he=T=>{var Ie;if(!Te.current.active)return;const{startSpec:oe,moved:xe}=Te.current;Te.current.active=!1,(Ie=d.current)==null||Ie.setHighlightStation(W==="move_object"||j),xe&&oe&&(f(Rt=>[...Rt.slice(-39),oe]),R([]));try{T.currentTarget.releasePointerCapture(T.pointerId)}catch{}},le=T=>{if(T.preventDefault(),T.stopPropagation(),(T.shiftKey||W==="move_object")&&Ue){const xe=T.deltaY>0?-.025:.025;me(Ie=>{const Rt=Ie.stationOffset??_i;return{...Ie,stationOffset:{...Rt,y:Math.max(-.35,Math.min(.55,Rt.y+xe))}}});return}const oe=T.deltaY>0?.18:-.18;_(xe=>{const Ie=Rn.getPresetOrbit(xe.camera,xe.posture),Rt=Math.max(1.7,Math.min(5,(xe.orbitDistance??Ie.distance)+oe));return{...xe,orbitYaw:xe.orbitYaw??Ie.yaw,orbitPitch:xe.orbitPitch??Ie.pitch,orbitDistance:Rt}})},be=()=>{me(T=>{const{orbitYaw:oe,orbitPitch:xe,orbitDistance:Ie,...Rt}=T;return Rt})},Me=()=>{me(T=>({...T,stationOffset:{..._i}}))},ie=T=>{me(oe=>({...oe,stationOffset:{...oe.stationOffset??_i,...T}}))},ae=T=>{const oe=(T??h).trim();if(!oe)return;D(null),T!==void 0?(l(T),p(T)):u.trim()||p(oe);const xe=$i(oe);me(xe.spec),v(["⚡ Motor Local",...xe.matchedNotes]),!xe.spec.poseM&&H==="M"&&re("B"),X("play"),At(null)},ve=()=>{var xe;const T=w.trim();if(!T){D("Ingresa tu Gemini API Key antes de guardar."),(xe=c.current)==null||xe.focus();return}const oe=ic(T);x(oe),F(oe),O(!1),D(null)},B=async()=>{const T=h.trim(),oe=(y||w).trim();if(!oe){O(!0),D(a.geminiErrEmptyKey||"Configura tu Gemini API Key gratis para usar el generador con IA."),window.setTimeout(()=>{var xe;return(xe=c.current)==null?void 0:xe.focus()},40);return}if(oe!==y){const xe=ic(oe);x(xe)}if(!T){D(a.geminiErrEmptyDesc||"Escribe primero la descripción del ejercicio arriba.");return}u.trim()||p(T.slice(0,48)),D(null),At(null);try{const xe=await Lx({description:T,apiKey:oe,onStageChange:Ie=>V(Ie)});me(xe.spec3D),v([...xe.summaryNotes,"Usa ↶ Deshacer para comparar con la pose anterior"]),!xe.spec3D.poseM&&H==="M"&&re("B"),X("play"),O(!1)}catch(xe){D(Nx(xe,a))}finally{V("idle")}},ee=H==="A"?b.poseA:H==="M"&&b.poseM?b.poseM:b.poseB,$=T=>{me(oe=>H==="A"?{...oe,poseA:{...oe.poseA,...T}}:H==="M"&&oe.poseM?{...oe,poseM:{...oe.poseM,...T}}:{...oe,poseB:{...oe.poseB,...T}})},Se=()=>{b.poseM?(me(T=>{const{poseM:oe,...xe}=T;return xe}),H==="M"&&re("B"),z==="M"&&X("play")):(me(T=>({...T,poseM:Yi(T.poseA,T.poseB,.5)})),re("M"),X("M"))},ge=T=>{const oe=Xe(T),xe=vc(T);me(Ie=>{const Rt=In(Ie),kt=Rt.station==="bench"?"bench":xe,zt=kt==="bench"?er(T):Ie.benchConfig;return{...Ie,posture:T,station:kt,benchConfig:zt,benchSupport:kt==="bench"?zt==null?void 0:zt.support:"none",prop:Ei(kt,Rt.load),stationOffset:{..._i},camera:_c(T),orbitYaw:void 0,orbitPitch:void 0,orbitDistance:void 0,poseA:ue?{...Ie.poseA,pelvisOffsetX:0,pelvisOffsetY:0,pelvisOffsetZ:0,pelvisPitch:0,pelvisRoll:0}:{...oe},poseB:ue?{...Ie.poseB,pelvisOffsetX:0,pelvisOffsetY:0,pelvisOffsetZ:0,pelvisPitch:0,pelvisRoll:0}:{...oe}}})},_e=T=>{me(oe=>{const xe=In(oe),Ie=T==="bench"||T==="box"?oe.benchConfig??er(oe.posture,oe.benchSupport):oe.benchConfig;return{...oe,station:T,benchConfig:Ie,benchSupport:T==="bench"?Ie==null?void 0:Ie.support:"none",stationOffset:{..._i},prop:Ei(T,xe.load)}})},je=T=>{me(oe=>{const xe=In(oe),Ie={...xe.benchConfig,orientation:T};return{...oe,station:xe.station==="box"?"box":"bench",benchConfig:Ie,benchSupport:Ie.support}})},rt=T=>{me(oe=>{const Ie={...In(oe).benchConfig,inclineDeg:T};return{...oe,station:"bench",benchConfig:Ie,benchSupport:Ie.support}})},pe=T=>{me(oe=>{const xe=In(oe),Rt=["upper_back","forearms","hands_front","hands_behind","rear_foot","both_feet","hips_prone","step_top"].includes(T)?"transverse":T==="full_back"||T==="chest_prone"||T==="hand_and_knee"?"longitudinal":xe.benchConfig.orientation,kt={...xe.benchConfig,support:T,orientation:Rt};return{...oe,station:xe.station==="box"?"box":"bench",benchConfig:kt,benchSupport:T,stationOffset:{..._i}}})},Ke=T=>{me(oe=>{const xe=In(oe);return{...oe,load:T,prop:Ei(xe.station,T),autoGround:T==="jump_rope"?!1:oe.autoGround}})},it=()=>{me(T=>Da(T)),p(T=>mi(T,!0)),l(T=>mi(T)),At("⇄ Ejercicio espejado (Izquierda ↔ Derecha)")},Re=()=>{me(T=>H==="A"?{...T,poseA:Zi(T.poseA)}:H==="M"&&T.poseM?{...T,poseM:Zi(T.poseM)}:{...T,poseB:Zi(T.poseB)})},yt=()=>{me(T=>({...T,poseB:{...T.poseA}})),re("B"),X("B")},Bt=()=>{me(T=>({...T,poseA:{...T.poseB},poseB:{...T.poseA}}))},vn=()=>u.trim()||h.trim()||i.trim()||"Ejercicio 3D",Cr=async()=>{const T=d.current;if(!T)return;const oe=vn();mt(!0),At("Renderizando animación GIF 3D...");try{const xe={...b,title:oe},Ie=await T.exportGifDataUri(xe);br({label:oe,category:"Mi Catálogo 3D",mediaData:Ie.mediaData,sourceQuery:h.trim()||oe,spec3D:xe}),At(`✅ GIF guardado como "${oe}" (${Ie.sizeKb} KB)`),s(Ie.mediaData,oe,h.trim()||oe,xe)}catch(xe){At(xe instanceof Error?`⚠️ ${xe.message}`:"⚠️ Error al generar GIF")}finally{mt(!1)}},sr=async()=>{const T=d.current;if(!T)return;const oe=vn();mt(!0),At(a.creatingGifBtn||"⏳ Generando GIF...");try{const xe={...b,title:oe},Ie=await T.exportGifDataUri(xe);br({label:oe,category:"Mi Catálogo 3D",mediaData:Ie.mediaData,sourceQuery:h.trim()||oe,spec3D:xe});const Rt=await gc(Ie.blob,oe);At(Rt?`${a.gifSavedNotice||"💾 GIF guardado"}: "${Rt}" (${Ie.sizeKb} KB)`:"Guardado cancelado.")}catch(xe){At(xe instanceof Error?`⚠️ ${xe.message}`:"⚠️ Error al exportar GIF")}finally{mt(!1)}},Pr=b.orbitYaw!==void 0||b.orbitPitch!==void 0||b.orbitDistance!==void 0,Ii=I!=="idle";return g.jsxs("div",{className:"space-y-3",onMouseDown:T=>T.stopPropagation(),onClick:T=>T.stopPropagation(),children:[n&&g.jsxs("div",{className:"bg-amber-500/15 border border-amber-500/40 rounded-xl px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-200",children:[g.jsxs("span",{children:["✏️ ",g.jsx("strong",{children:"Editando GIF:"})," ",n]}),g.jsx("span",{className:"text-[11px] text-amber-300/90",children:"Ajusta banco, pesas, espejado o poses y guárdalo con el nombre que quieras"})]}),g.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-xl p-3 space-y-2",children:[g.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-[0.85fr_1.65fr] gap-3 items-start",children:[g.jsxs("div",{children:[g.jsxs("label",{className:"block text-[11px] font-extrabold uppercase tracking-wider text-amber-400 mb-1",children:["⚡ Plantillas (",Jo.length," ejercicios)"]}),g.jsxs("select",{value:"",onChange:T=>{T.target.value&&ae(T.target.value)},className:"w-full bg-slate-900 border border-amber-500/40 rounded-lg px-2.5 py-2 text-xs text-slate-100 font-semibold focus:outline-none focus:border-amber-400 cursor-pointer",children:[g.jsx("option",{value:"",children:"Elegir ejercicio base por familia..."}),Ze.map(([T,oe])=>g.jsx("optgroup",{label:T,children:oe.map(xe=>g.jsx("option",{value:xe.query,children:xe.label},xe.id))},T))]})]}),g.jsxs("div",{children:[g.jsxs("div",{className:"flex items-center justify-between mb-1",children:[g.jsx("label",{className:"text-[11px] font-extrabold uppercase tracking-wider text-emerald-400",children:a.describeExerciseLabel||"✨ Describe cualquier ejercicio"}),g.jsxs("button",{type:"button",onClick:()=>O(T=>!T),className:`text-[10px] font-bold px-2 py-0.5 rounded transition cursor-pointer ${y?"text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20":"text-slate-400 bg-slate-900 hover:text-cyan-300"}`,title:"Configurar API Key de Google Gemini (BYOK)",children:["🔑 ",y?"IA Lista":"API Key IA"]})]}),g.jsxs("div",{className:"flex flex-col sm:flex-row gap-2 items-stretch",children:[g.jsx("textarea",{rows:2,value:h,onChange:T=>l(T.target.value),onMouseDown:T=>T.stopPropagation(),onClick:T=>T.stopPropagation(),onKeyDown:T=>{T.key==="Enter"&&!T.shiftKey&&(T.preventDefault(),ae())},placeholder:"Ej. Sentadilla búlgara pierna derecha con mancuernas pesadas, o hip thrust transversal en banco con barra y banda en rodillas...",className:"flex-1 min-w-0 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 resize-none leading-relaxed"}),g.jsxs("div",{className:"flex sm:flex-col gap-1.5 shrink-0 sm:w-24",children:[g.jsx("button",{type:"button",disabled:Ii,onClick:()=>ae(),title:"Generador biomecánico local instantáneo (0 ms, sin API)",className:"flex-1 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 text-xs font-extrabold transition cursor-pointer flex items-center justify-center gap-1",children:"⚡ Local"}),g.jsx("button",{type:"button",disabled:Ii,onClick:()=>void B(),title:"Generar o refinar postura usando IA Gemini sobre el maniquí 3D",className:"flex-1 px-3 py-1.5 rounded-lg bg-indigo-500 hover:bg-indigo-400 disabled:opacity-60 text-white text-xs font-extrabold transition cursor-pointer flex items-center justify-center gap-1",children:Ii?"⏳ IA...":"✨ IA"})]})]})]})]}),P&&g.jsxs("div",{className:"bg-slate-900/95 border border-indigo-500/40 rounded-xl p-2.5 space-y-2",children:[g.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-[11px]",children:[g.jsx("span",{className:"font-bold text-indigo-300",children:"🔑 Gemini API Key (solo para el botón ✨ IA, guardada localmente)"}),g.jsx("a",{href:Mx,target:"_blank",rel:"noopener noreferrer",className:"font-bold text-cyan-400 hover:text-cyan-300 underline",children:"Obtener clave gratis en Google AI Studio ↗"})]}),g.jsxs("div",{className:"flex gap-1.5",children:[g.jsx("input",{ref:c,type:"password",autoComplete:"off",value:w,onChange:T=>F(T.target.value),onKeyDown:T=>{T.key==="Enter"&&(T.preventDefault(),ve())},placeholder:"Pega tu clave AIza...",className:"flex-1 bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 font-mono focus:outline-none focus:border-indigo-400"}),g.jsx("button",{type:"button",onClick:ve,className:"px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold cursor-pointer",children:"Guardar"}),y&&g.jsx("button",{type:"button",onClick:()=>{Ex(),x(""),F("")},className:"px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-500/20 text-rose-300 text-xs font-bold cursor-pointer",children:"Quitar"})]})]}),L&&g.jsxs("div",{className:"rounded-lg bg-rose-500/15 border border-rose-500/40 px-3 py-1.5 text-xs text-rose-200 font-semibold",children:["⚠️ ",L]}),g.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 pt-0.5 border-t border-slate-800/70",children:[g.jsxs("span",{className:"truncate",children:["🎯 ",M.join(" · ")]}),g.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[g.jsx("button",{type:"button",disabled:m.length===0,onClick:Be,title:"Deshacer último cambio (útil para comparar Local vs IA)",className:"px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-35 text-[10px] font-bold text-slate-200 cursor-pointer",children:"↶ Deshacer"}),g.jsx("button",{type:"button",disabled:S.length===0,onClick:C,title:"Rehacer cambio",className:"px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-35 text-[10px] font-bold text-slate-200 cursor-pointer",children:"↷ Rehacer"})]})]})]}),g.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-[296px_1fr] gap-3.5 items-start",children:[g.jsxs("div",{className:"flex flex-col items-center gap-2 md:sticky md:top-2",children:[g.jsxs("div",{className:"grid grid-cols-2 gap-1 w-[288px] bg-slate-950 border border-slate-800 rounded-xl p-1",children:[g.jsx("button",{type:"button",onClick:()=>k("camera"),className:`py-1 px-2 rounded-lg text-[10px] font-extrabold transition cursor-pointer ${W==="camera"?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/40":"text-slate-400 hover:text-slate-200"}`,children:"🎥 Rotar Cámara"}),g.jsx("button",{type:"button",disabled:!Ue,onClick:()=>k("move_object"),title:Ue?"Arrastra en el visor para mover el banco/cajón/polea respecto al maniquí (rueda = altura)":"Elige primero un Banco, Cajón o Polea para poder desplazarlo",className:`py-1 px-2 rounded-lg text-[10px] font-extrabold transition cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${W==="move_object"?"bg-cyan-500 text-slate-950 shadow-sm":"text-cyan-300 hover:bg-slate-800"}`,children:"📦 Mover Objeto"})]}),g.jsxs("div",{className:`w-[288px] h-[288px] rounded-2xl overflow-hidden border ${W==="move_object"?"border-cyan-400 ring-2 ring-cyan-500/25":"border-slate-700"} bg-[#101827] relative shadow-inner`,children:[g.jsx("canvas",{ref:o,width:340,height:340,onPointerDown:A,onPointerMove:K,onPointerUp:he,onPointerCancel:he,onWheel:le,title:W==="move_object"?"Arrastra para desplazar el objeto (X/Z) · Rueda para ajustar su altura (Y)":"Arrastra para rotar cámara · Rueda = Zoom · Shift+Arrastrar = Mover objeto",className:"w-full h-full block cursor-grab active:cursor-grabbing touch-none"}),g.jsx("span",{className:"pointer-events-none absolute top-2 left-2 px-2 py-0.5 rounded-md bg-slate-950/80 text-[9px] font-bold text-slate-300 border border-slate-800",children:W==="move_object"?"📦 Arrastra objeto · Rueda = Altura":"🖱️ Rotar · Rueda = Zoom"}),g.jsxs("div",{className:"absolute bottom-2 right-2 flex items-center gap-1",children:[de&&g.jsx("button",{type:"button",onClick:Me,className:"px-2 py-0.5 rounded-md bg-slate-900/90 hover:bg-slate-800 text-[10px] font-bold text-amber-300 border border-amber-500/40 cursor-pointer",title:"Restablecer la posición automática del objeto",children:"↺ Objeto"}),Pr&&g.jsx("button",{type:"button",onClick:be,className:"px-2 py-0.5 rounded-md bg-slate-900/90 hover:bg-slate-800 text-[10px] font-bold text-cyan-300 border border-cyan-500/40 cursor-pointer",children:"🎯 Cámara"})]}),gt&&g.jsx("div",{className:"absolute inset-0 bg-slate-950/90 p-3 flex items-center justify-center text-center text-xs text-rose-400",children:gt})]}),g.jsx("button",{type:"button",onClick:it,title:"Invierte el ejercicio completo (pierna/brazo derecho ↔ izquierdo, pesa unilateral, cámara y nombre)",className:"w-[288px] py-1.5 px-3 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-extrabold transition flex items-center justify-center gap-1.5 cursor-pointer",children:g.jsx("span",{children:"⇄ Espejar Ejercicio (Der. ↔ Izq.)"})}),g.jsx("div",{className:`grid ${b.poseM?"grid-cols-4":"grid-cols-3"} gap-1 w-[288px]`,children:(b.poseM?[["play","▶ Ciclo"],["A","Pose A"],["M","Pose M"],["B","Pose B"]]:[["play",a.animPreview||"▶ Animación"],["A",a.poseABtn||"Pose A (0%)"],["B",a.poseBBtn||"Pose B (100%)"]]).map(([T,oe])=>{const xe=T==="A"?"bg-emerald-500/20 border-emerald-400 text-emerald-300":T==="M"?"bg-amber-500/20 border-amber-400 text-amber-300":T==="B"?"bg-cyan-500/20 border-cyan-400 text-cyan-300":"bg-emerald-500/20 border-emerald-400 text-emerald-300";return g.jsx("button",{type:"button",onClick:()=>{X(T),(T==="A"||T==="M"||T==="B")&&re(T)},className:`py-1 rounded-lg text-[10px] font-bold border transition cursor-pointer ${z===T?xe:"bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200"}`,children:oe},T)})}),g.jsxs("div",{className:"w-[288px] flex items-center gap-2 px-1",children:[g.jsx("span",{className:"text-[10px] font-bold text-slate-400",children:"Cuadro:"}),g.jsx("input",{type:"range",min:0,max:1,step:.02,value:z==="A"?0:z==="M"?.5:z==="B"?1:Y,onChange:T=>{Z(Number(T.target.value)),X("scrub")},className:"flex-1 accent-cyan-400 cursor-pointer h-1.5"}),g.jsxs("span",{className:"text-[10px] font-mono text-cyan-300 w-8 text-right",children:[Math.round((z==="A"?0:z==="M"?.5:z==="B"?1:Y)*100),"%"]})]})]}),g.jsxs("div",{className:"space-y-2.5",children:[g.jsxs("div",{children:[g.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 mb-1",children:[g.jsx("span",{className:"text-[10px] font-bold uppercase text-slate-400",children:"1. Postura anatómica base"}),g.jsxs("div",{className:"flex items-center gap-3",children:[g.jsxs("label",{className:"flex items-center gap-1 text-[10px] text-slate-300 cursor-pointer",children:[g.jsx("input",{type:"checkbox",checked:ue,onChange:T=>Ae(T.target.checked),className:"accent-emerald-500"}),g.jsx("span",{children:"Conservar ángulos"})]}),g.jsxs("label",{className:"flex items-center gap-1 text-[10px] text-emerald-300 font-semibold cursor-pointer",children:[g.jsx("input",{type:"checkbox",checked:b.autoGround!==!1,onChange:T=>me(oe=>({...oe,autoGround:T.target.checked})),className:"accent-emerald-500"}),g.jsx("span",{children:"🧲 Auto-apoyo"})]})]})]}),g.jsx("div",{className:"flex flex-wrap gap-1",children:Ix.map(T=>g.jsx("button",{type:"button",onClick:()=>ge(T.id),className:`px-2 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${b.posture===T.id?"bg-emerald-500/20 border-emerald-400 text-emerald-300":"bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600"}`,children:T.label},T.id))})]}),g.jsxs("div",{className:"bg-slate-950/60 border border-slate-800/90 rounded-xl p-2.5 space-y-2",children:[g.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[g.jsx("span",{className:"text-[10px] font-bold uppercase text-slate-400",children:"2. Superficie / Banco / Cajón (Combinable)"}),Ue&&g.jsxs("button",{type:"button",onClick:()=>N(T=>!T),className:`px-2 py-0.5 rounded-md text-[10px] font-bold border transition cursor-pointer ${j||de?"bg-cyan-500/20 border-cyan-500/40 text-cyan-300":"bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-500/40"}`,children:["📦 Posición X/Y/Z del objeto ",j?"▲":"▼"]})]}),g.jsx("div",{className:"flex flex-wrap gap-1",children:Ox.map(T=>g.jsx("button",{type:"button",onClick:()=>_e(T.id),className:`px-2 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${Ce.station===T.id?"bg-cyan-500/20 border-cyan-400 text-cyan-300":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-600"}`,children:T.label},T.id))}),(Ce.station==="bench"||Ce.station==="box")&&g.jsxs("div",{className:"pt-1.5 border-t border-slate-800/80 space-y-1.5",children:[g.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2 items-center",children:[g.jsxs("div",{className:"flex items-center gap-1 flex-wrap",children:[g.jsx("span",{className:"text-[10px] font-bold text-slate-400 mr-0.5",children:"Uso:"}),[["longitudinal","📏 Longitudinal"],["transverse","📐 Transversal"]].map(([T,oe])=>g.jsx("button",{type:"button",onClick:()=>je(T),className:`px-2 py-1 rounded-md text-[10px] font-bold border transition cursor-pointer ${Ce.benchConfig.orientation===T?"bg-amber-500/20 border-amber-400 text-amber-300":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:oe},T))]}),g.jsxs("div",{className:"flex items-center gap-1.5",children:[g.jsx("label",{className:"text-[10px] font-bold text-slate-400 shrink-0",children:"Apoyo:"}),g.jsx("select",{value:Ce.benchConfig.support,onChange:T=>pe(T.target.value),className:"flex-1 min-w-0 bg-slate-900 border border-cyan-500/40 rounded-lg px-2 py-1 text-[11px] text-cyan-200 font-semibold focus:outline-none focus:border-cyan-400 cursor-pointer",children:Ux.map(T=>g.jsx("option",{value:T.id,children:T.label},T.id))})]})]}),Ce.station==="bench"&&g.jsxs("div",{className:"flex flex-wrap items-center gap-1",children:[g.jsx("span",{className:"text-[10px] font-bold text-slate-400 mr-0.5",children:"Respaldo:"}),Bx.map(T=>g.jsx("button",{type:"button",onClick:()=>rt(T.deg),className:`px-2 py-0.5 rounded-md text-[10px] font-bold border transition cursor-pointer ${Math.abs(Ce.benchConfig.inclineDeg-T.deg)<=5?"bg-emerald-500/20 border-emerald-400 text-emerald-300":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:T.label},T.deg))]})]}),j&&Ue&&g.jsxs("div",{className:"pt-2 border-t border-slate-800 space-y-1.5 bg-slate-900/70 rounded-lg p-2",children:[g.jsxs("div",{className:"flex items-center justify-between text-[10px]",children:[g.jsx("span",{className:"font-bold text-cyan-300",children:"📦 Desplazar objeto respecto al maniquí"}),g.jsx("button",{type:"button",onClick:Me,className:"text-amber-300 hover:underline font-bold cursor-pointer",children:"↺ Auto-centrar (0)"})]}),g.jsx(xt,{label:"Izquierda / Derecha (X)",value:Ce.stationOffset.x,min:-.9,max:.9,step:.02,unit:"m",onChange:T=>ie({x:T})}),g.jsx(xt,{label:"Adelante / Atrás (Z)",value:Ce.stationOffset.z,min:-.9,max:.9,step:.02,unit:"m",onChange:T=>ie({z:T})}),g.jsx(xt,{label:"Altura objeto (Y)",value:Ce.stationOffset.y,min:-.35,max:.55,step:.02,unit:"m",onChange:T=>ie({y:T})}),g.jsx(xt,{label:"Rotar objeto",value:Ce.stationOffset.yawDeg,min:-180,max:180,step:5,unit:"°",onChange:T=>ie({yawDeg:T})})]})]}),g.jsxs("div",{className:"bg-slate-950/60 border border-slate-800/90 rounded-xl p-2.5 space-y-2",children:[g.jsx("span",{className:"block text-[10px] font-bold uppercase text-slate-400",children:"3. Implemento / Pesas / Soga / Poleas (Combinable con Banco)"}),g.jsx("div",{className:"flex flex-wrap gap-1",children:kx.map(T=>g.jsx("button",{type:"button",onClick:()=>Ke(T.id),className:`px-2 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${Ce.load===T.id?"bg-emerald-500/20 border-emerald-400 text-emerald-300":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-600"}`,children:T.label},T.id))}),qe&&g.jsxs("div",{className:"flex flex-wrap items-center gap-2 pt-1 border-t border-slate-800/80",children:[g.jsxs("div",{className:"flex flex-wrap items-center gap-1",children:[g.jsx("span",{className:"text-[10px] font-bold text-slate-400",children:"Tamaño:"}),zx.map(T=>g.jsx("button",{type:"button",onClick:()=>me(oe=>({...oe,weightSize:T.id})),className:`px-2 py-0.5 rounded-md text-[10px] font-bold border transition cursor-pointer ${Ce.weightSize===T.id?"bg-amber-500/20 border-amber-400 text-amber-300":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:T.label},T.id))]}),g.jsxs("div",{className:"flex flex-wrap items-center gap-1",children:[g.jsx("span",{className:"text-[10px] font-bold text-slate-400",children:"Colocación:"}),Gx.map(T=>g.jsx("button",{type:"button",onClick:()=>me(oe=>({...oe,loadPlacement:T.id})),className:`px-2 py-0.5 rounded-md text-[10px] font-semibold border transition cursor-pointer ${Ce.loadPlacement===T.id?"bg-cyan-500/20 border-cyan-400 text-cyan-200":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:T.label},T.id))]})]}),g.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-800/80",children:[g.jsxs("div",{className:"flex flex-wrap items-center gap-1",children:[g.jsx("span",{className:"text-[10px] font-bold text-slate-400",children:"Accesorio piernas:"}),Hx.map(T=>g.jsx("button",{type:"button",onClick:()=>me(oe=>({...oe,extraProp:T.id})),className:`px-2 py-0.5 rounded-md text-[10px] font-bold border transition cursor-pointer ${Ce.extraProp===T.id?"bg-emerald-500/20 border-emerald-400 text-emerald-300":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:T.label},T.id))]}),g.jsxs("div",{className:"flex flex-wrap items-center gap-1",children:[g.jsx("span",{className:"text-[10px] font-bold text-slate-400",children:"Cámara:"}),Wx.map(T=>g.jsx("button",{type:"button",onClick:()=>me(oe=>({...oe,camera:T.id,orbitYaw:void 0,orbitPitch:void 0,orbitDistance:void 0})),className:`px-1.5 py-0.5 rounded-md text-[10px] font-bold border transition cursor-pointer ${b.camera===T.id&&!Pr?"bg-indigo-500/20 border-indigo-400 text-indigo-300":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:T.label},T.id))]})]}),g.jsx(xt,{label:a.speedLabel||"Velocidad ciclo",value:b.frameDelayMs,min:55,max:130,step:5,unit:"ms",onChange:T=>_(oe=>({...oe,frameDelayMs:T}))})]})]})]}),g.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-3 space-y-2.5",children:[g.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[g.jsxs("div",{className:"flex flex-wrap items-center gap-1",children:[(b.poseM?["A","M","B"]:["A","B"]).map(T=>{const oe=T==="A"?"bg-emerald-500 text-slate-950 border-emerald-400":T==="M"?"bg-amber-400 text-slate-950 border-amber-300":"bg-cyan-400 text-slate-950 border-cyan-300";return g.jsxs("button",{type:"button",onClick:()=>{re(T),X(T)},className:`px-2.5 py-1 rounded-lg text-xs font-extrabold border transition cursor-pointer ${H===T?oe:"bg-slate-900 text-slate-300 border-slate-700"}`,children:["Pose ",T," ",T==="A"?"(Inicio)":T==="M"?"(Media)":"(Fin)"]},T)}),g.jsx("button",{type:"button",onClick:Se,title:"Añade o quita una pose intermedia para ejercicios compuestos (ej. Thruster, Clean & Press, Burpee)",className:`px-2 py-1 rounded-lg text-[10px] font-bold border transition cursor-pointer ${b.poseM?"bg-rose-500/15 border-rose-500/40 text-rose-300":"bg-slate-900 border-slate-700 text-cyan-300 hover:border-cyan-500/50"}`,children:b.poseM?"× Quitar Pose M":"+ Pose Media (3 fases)"})]}),g.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[g.jsxs("button",{type:"button",onClick:Re,title:`Invertir izquierda y derecha solo en Pose ${H}`,className:"px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-cyan-300 cursor-pointer",children:["⇄ Espejar Pose ",H]}),g.jsx("button",{type:"button",onClick:yt,className:"px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-slate-300 cursor-pointer",children:a.copyAToB||"Copiar A → B"}),g.jsx("button",{type:"button",onClick:Bt,className:"px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-slate-300 cursor-pointer",children:"A ↔ B"})]})]}),g.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[g.jsx("div",{className:"grid grid-cols-3 gap-1 flex-1 min-w-[240px]",children:[["torso",a.torsoHeightTab||"Cadera y Torso"],["arms",a.armsTab||"Brazos y Agarre"],["legs","Piernas y Tobillos"]].map(([T,oe])=>g.jsx("button",{type:"button",onClick:()=>at(T),className:`py-1 px-2 rounded-lg text-[11px] font-bold transition cursor-pointer ${Je===T?"bg-slate-800 text-emerald-300 border border-emerald-500/40":"bg-slate-900/60 text-slate-400 hover:text-slate-200"}`,children:oe},T))}),g.jsxs("span",{className:`px-2 py-0.5 rounded-full text-[10px] font-extrabold border shrink-0 ${H==="A"?"bg-emerald-500/15 border-emerald-500/40 text-emerald-300":H==="M"?"bg-amber-500/15 border-amber-500/40 text-amber-300":"bg-cyan-500/15 border-cyan-500/40 text-cyan-300"}`,children:["● Editando Pose ",H," ",H==="A"?"(Inicio)":H==="M"?"(Media)":"(Fin)"]})]}),Je==="torso"&&g.jsxs("div",{className:"space-y-1.5",children:[g.jsx(xt,{label:"Desplazar lateral (X)",value:ee.pelvisOffsetX??0,min:-.42,max:.42,step:.02,unit:"m",onChange:T=>$({pelvisOffsetX:T})}),g.jsx(xt,{label:"Altura cadera (Y)",value:ee.pelvisOffsetY,min:-.55,max:.4,step:.02,unit:"m",onChange:T=>$({pelvisOffsetY:T})}),g.jsx(xt,{label:"Adelante / Atrás (Z)",value:ee.pelvisOffsetZ??0,min:-.45,max:.45,step:.02,unit:"m",onChange:T=>$({pelvisOffsetZ:T})}),g.jsx(xt,{label:"Inclinar pelvis",value:ee.pelvisPitch??0,min:-60,max:60,onChange:T=>$({pelvisPitch:T})}),g.jsx(xt,{label:"Giro lateral pelvis",value:ee.pelvisRoll??0,min:-90,max:90,onChange:T=>$({pelvisRoll:T})}),g.jsx(xt,{label:"Inclinar torso",value:ee.torsoPitch,min:-75,max:85,onChange:T=>$({torsoPitch:T})}),g.jsx(xt,{label:"Giro torso",value:ee.torsoTwist,min:-70,max:70,onChange:T=>$({torsoTwist:T})}),g.jsx(xt,{label:"Ladeo lateral torso",value:ee.torsoRoll,min:-50,max:50,onChange:T=>$({torsoRoll:T})}),g.jsx(xt,{label:"Cabeza",value:ee.headPitch,min:-40,max:40,onChange:T=>$({headPitch:T})})]}),Je==="arms"&&g.jsxs("div",{className:"space-y-2",children:[g.jsxs("div",{className:"flex flex-wrap items-center gap-1 pb-1 border-b border-slate-800/80",children:[g.jsx("span",{className:"text-[10px] font-bold text-slate-400 mr-1",children:"Poses rápidas:"}),Vx.map(T=>g.jsx("button",{type:"button",onClick:()=>$(T.patch),className:"px-2 py-0.5 rounded-md bg-slate-900 hover:bg-emerald-500/20 border border-slate-700 hover:border-emerald-500/40 text-[10px] font-semibold text-slate-200 transition cursor-pointer",children:T.label},T.label))]}),g.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[g.jsxs("label",{className:"flex items-center gap-2 text-[11px] text-slate-300 cursor-pointer",children:[g.jsx("input",{type:"checkbox",checked:se,onChange:T=>Le(T.target.checked),className:"accent-emerald-500"}),g.jsx("span",{children:a.symmetricArmsLabel||"Mover ambos brazos iguales (simétrico)"})]}),g.jsxs("div",{className:"flex items-center gap-1",children:[g.jsx("span",{className:"text-[10px] font-bold text-slate-400",children:"Agarre:"}),[[0,"Neutro"],[80,"Prono"],[-80,"Supino"]].map(([T,oe])=>g.jsx("button",{type:"button",onClick:()=>$({leftWristRot:T,rightWristRot:T}),className:"px-2 py-0.5 rounded bg-slate-900 hover:bg-cyan-500/20 border border-slate-700 text-[10px] font-semibold text-cyan-200 cursor-pointer",children:oe},oe))]})]}),g.jsxs("div",{className:"space-y-1.5",children:[g.jsx(xt,{label:se?"Brazos adelante":"Brazo Izq. adelante",value:ee.leftArmLift,min:-55,max:180,onChange:T=>$(se?{leftArmLift:T,rightArmLift:T}:{leftArmLift:T})}),!se&&g.jsx(xt,{label:"Brazo Der. adelante",value:ee.rightArmLift,min:-55,max:180,onChange:T=>$({rightArmLift:T})}),g.jsx(xt,{label:se?"Abrir brazos":"Abrir brazo Izq.",value:ee.leftArmOut,min:-30,max:165,onChange:T=>$(se?{leftArmOut:T,rightArmOut:T}:{leftArmOut:T})}),!se&&g.jsx(xt,{label:"Abrir brazo Der.",value:ee.rightArmOut,min:-30,max:165,onChange:T=>$({rightArmOut:T})}),g.jsx(xt,{label:se?"Rotación hombros":"Rotación hombro Izq.",value:ee.leftArmRot??0,min:-90,max:90,onChange:T=>$(se?{leftArmRot:T,rightArmRot:T}:{leftArmRot:T})}),!se&&g.jsx(xt,{label:"Rotación hombro Der.",value:ee.rightArmRot??0,min:-90,max:90,onChange:T=>$({rightArmRot:T})}),g.jsx(xt,{label:se?"Flexión codos":"Codo Izq.",value:ee.leftElbowFlex,min:0,max:145,onChange:T=>$(se?{leftElbowFlex:T,rightElbowFlex:T}:{leftElbowFlex:T})}),!se&&g.jsx(xt,{label:"Codo Der.",value:ee.rightElbowFlex,min:0,max:145,onChange:T=>$({rightElbowFlex:T})}),g.jsx(xt,{label:se?"Giro muñecas":"Muñeca Izq.",value:ee.leftWristRot??0,min:-90,max:90,onChange:T=>$(se?{leftWristRot:T,rightWristRot:T}:{leftWristRot:T})}),!se&&g.jsx(xt,{label:"Muñeca Der.",value:ee.rightWristRot??0,min:-90,max:90,onChange:T=>$({rightWristRot:T})})]})]}),Je==="legs"&&g.jsxs("div",{className:"space-y-2",children:[g.jsxs("div",{className:"flex flex-wrap items-center gap-1 pb-1 border-b border-slate-800/80",children:[g.jsx("span",{className:"text-[10px] font-bold text-slate-400 mr-1",children:"Poses rápidas:"}),jx.map(T=>g.jsx("button",{type:"button",onClick:()=>$(T.patch),className:"px-2 py-0.5 rounded-md bg-slate-900 hover:bg-emerald-500/20 border border-slate-700 hover:border-emerald-500/40 text-[10px] font-semibold text-slate-200 transition cursor-pointer",children:T.label},T.label))]}),g.jsxs("label",{className:"flex items-center gap-2 text-[11px] text-slate-300 cursor-pointer",children:[g.jsx("input",{type:"checkbox",checked:Ve,onChange:T=>Oe(T.target.checked),className:"accent-emerald-500"}),g.jsx("span",{children:a.symmetricLegsLabel||"Mover ambas piernas iguales (simétrico)"})]}),g.jsxs("div",{className:"space-y-1.5",children:[g.jsx(xt,{label:Ve?"Subir piernas":"Cadera Izq.",value:ee.leftHipFlex,min:-55,max:135,onChange:T=>$(Ve?{leftHipFlex:T,rightHipFlex:T}:{leftHipFlex:T})}),!Ve&&g.jsx(xt,{label:"Cadera Der.",value:ee.rightHipFlex,min:-55,max:135,onChange:T=>$({rightHipFlex:T})}),g.jsx(xt,{label:Ve?"Abrir piernas":"Abrir Izq.",value:ee.leftHipOut,min:-30,max:70,onChange:T=>$(Ve?{leftHipOut:T,rightHipOut:T}:{leftHipOut:T})}),!Ve&&g.jsx(xt,{label:"Abrir Der.",value:ee.rightHipOut,min:-30,max:70,onChange:T=>$({rightHipOut:T})}),g.jsx(xt,{label:Ve?"Rotación cadera":"Rotación Izq.",value:ee.leftHipRot??0,min:-55,max:55,onChange:T=>$(Ve?{leftHipRot:T,rightHipRot:T}:{leftHipRot:T})}),!Ve&&g.jsx(xt,{label:"Rotación Der.",value:ee.rightHipRot??0,min:-55,max:55,onChange:T=>$({rightHipRot:T})}),g.jsx(xt,{label:Ve?"Flexión rodillas":"Rodilla Izq.",value:ee.leftKneeFlex,min:0,max:145,onChange:T=>$(Ve?{leftKneeFlex:T,rightKneeFlex:T}:{leftKneeFlex:T})}),!Ve&&g.jsx(xt,{label:"Rodilla Der.",value:ee.rightKneeFlex,min:0,max:145,onChange:T=>$({rightKneeFlex:T})}),g.jsx(xt,{label:Ve?"Tobillos (Punta/Talón)":"Tobillo Izq.",value:ee.leftAnkleFlex??0,min:-35,max:55,onChange:T=>$(Ve?{leftAnkleFlex:T,rightAnkleFlex:T}:{leftAnkleFlex:T})}),!Ve&&g.jsx(xt,{label:"Tobillo Der.",value:ee.rightAnkleFlex??0,min:-35,max:55,onChange:T=>$({rightAnkleFlex:T})})]})]})]}),g.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-xl p-3 space-y-2",children:[g.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-end gap-2.5",children:[g.jsxs("div",{className:"flex-1 min-w-0",children:[g.jsx("label",{className:"block text-[11px] font-extrabold uppercase tracking-wider text-cyan-400 mb-1",children:"🏷️ Guardar con el nombre:"}),g.jsx("input",{type:"text",value:u,onChange:T=>p(T.target.value),onMouseDown:T=>T.stopPropagation(),onClick:T=>T.stopPropagation(),placeholder:"Ej. Remo Banco Mano Der.",className:"w-full bg-slate-900 border border-cyan-500/40 rounded-lg px-3 py-2 text-xs sm:text-sm text-cyan-100 font-semibold placeholder-slate-500 focus:outline-none focus:border-cyan-400"})]}),g.jsxs("div",{className:"flex flex-wrap items-center gap-2 shrink-0",children:[g.jsx("button",{type:"button",disabled:$e||!!gt,onClick:Cr,className:"py-2 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-slate-950 font-black text-xs sm:text-sm transition cursor-pointer",children:$e?a.creatingGifBtn||"⏳ Generando GIF...":r?a.saveToGalleryBtn||"⭐ Guardar en mi galería":"🎨 Guardar y aplicar"}),g.jsx("button",{type:"button",disabled:$e||!!gt,onClick:sr,className:"py-2 px-3.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 disabled:opacity-60 text-cyan-200 font-bold text-xs sm:text-sm border border-cyan-500/40 transition cursor-pointer",title:a.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:a.saveGifBtn||"💾 Guardar GIF"})]})]}),_t&&g.jsx("p",{className:"text-xs text-emerald-300 font-semibold",children:_t})]})]})};function $n(i){const e=i.trim();return e?/^(Ejercicio|Exercise|Exercício|Exercice|Übung|Esercizio)\s+\d+$/i.test(e):!0}const Xx=({exercise:i,index:e,total:t,t:n=Ci.es,onChange:r,onDuplicate:a,onDelete:s,onMoveUp:o,onMoveDown:d})=>{const c=Ua(i),[h,l]=fe.useState(!1),[u,p]=fe.useState("catalog"),[b,_]=fe.useState(""),[m,f]=fe.useState("all"),[S,R]=fe.useState(!1),[M,v]=fe.useState(!1),[y,x]=fe.useState(null),[w,F]=fe.useState(null),[P,O]=fe.useState(()=>bn()),[I,V]=fe.useState(""),[L,D]=fe.useState(""),[W,k]=fe.useState(null),[j,N]=fe.useState(null),z=fe.useRef(null),X=fe.useRef(!1),Y=_o(i),Z=Fa(i.mediaRef||i.mediaId),H=cu(i.mediaData);fe.useEffect(()=>{h&&O(bn())},[h]);const re=ce=>{F(ce),setTimeout(()=>F(null),3500)},ue=fe.useMemo(()=>{const ce=b.trim().toLowerCase();return Un.filter(Te=>m!=="all"&&Te.discipline!==m?!1:ce?Te.label.toLowerCase().includes(ce)||Te.category.toLowerCase().includes(ce)||Te.key.toLowerCase().includes(ce)||ba(Te.discipline,n).toLowerCase().includes(ce)||va(Te.muscleGroup,n).toLowerCase().includes(ce)||_a(Te.equipment,n).toLowerCase().includes(ce):!0)},[b,m,n]),Ae=fe.useMemo(()=>{const ce=b.trim().toLowerCase();return ce?P.filter(Te=>Te.label.toLowerCase().includes(ce)||Te.category.toLowerCase().includes(ce)):P},[P,b]),se=(ce,Te)=>{r({...i,[ce]:typeof Te=="string"?Te:Math.max(0,Number(Te)||0)})},Le=ce=>{const{mediaData:Te,mediaId:nt,...De}=i,ye=$n(i.name)?ce.label:i.name;r({...De,name:ye,mediaRef:ce.mediaRef}),x(null),l(!1)},Ve=ce=>{const{mediaRef:Te,mediaId:nt,...De}=i;r({...De,name:ce.label,mediaData:ce.mediaData}),x(null),l(!1)},Oe=ce=>{V(ce.label),D(`${ce.label} (Personalizado)`),k(null),N(ce.label),p("creator3d"),l(!0)},Je=ce=>{V(ce.sourceQuery||ce.label),D(`${ce.label} (Variante)`),k(ce.spec3D??null),N(ce.label),p("creator3d"),l(!0)},at=()=>{const ce=bn(),Te=i.mediaData?ce.find(nt=>nt.mediaData===i.mediaData):void 0;if(Te)V(Te.sourceQuery||Te.label),D(i.name.trim()||Te.label),k(Te.spec3D??null),N(Te.label);else if(Z)V(Z.label),D(i.name.trim()&&i.name.trim().toLowerCase()!==Z.label.toLowerCase()?i.name.trim():`${Z.label} (Personalizado)`),k(null),N(Z.label);else{const nt=i.name.trim()&&!$n(i.name)?i.name.trim():"Sentadillas";V(nt),D(Y?`${nt} (Modificado)`:nt),k(null),N(Y?nt:null)}p("creator3d"),l(!0)},$e=async()=>{if(!(!Y||M)){v(!0);try{const ce=await Id(Y),Te=$n(i.name)?(Z==null?void 0:Z.label)||"Ejercicio":i.name.trim(),nt=mi(Te,!0),De=bn(),ye=i.mediaData?De.find(me=>me.mediaData===i.mediaData):void 0,U=ye!=null&&ye.spec3D?Da(ye.spec3D):void 0,Ce=br({label:nt,category:"Espejado",mediaData:ce.mediaData,sourceQuery:mi((ye==null?void 0:ye.sourceQuery)||Te),spec3D:U});O(Ce);const{mediaRef:Ue,mediaId:qe,...de}=i,Ze=$n(i.name)?nt:mi(i.name);r({...de,name:Ze,mediaData:ce.mediaData}),re(`⇄ GIF espejado: "${nt}"`)}catch{re("⚠️ No se pudo espejar el GIF.")}finally{v(!1)}}},mt=async(ce,Te)=>{const nt=ce||Y;if(!nt)return;const De=Te||($n(i.name)?Z==null?void 0:Z.label:i.name.trim())||"ejercicio";try{const ye=await xc(nt,De);ye&&re(`${n.gifSavedNotice||"💾 GIF guardado"}: ${ye}`)}catch{re("⚠️ No se pudo guardar el archivo GIF.")}},_t=()=>{const{mediaData:ce,mediaRef:Te,mediaId:nt,...De}=i;r(De),x(null),l(!1)},At=(ce,Te,nt)=>{const{mediaRef:De,mediaId:ye,...U}=i,Ce=Te&&Te.trim()?Te.trim():i.name;r({...U,name:Ce,mediaData:ce}),O(bn()),x(null),l(!1),re(`✅ GIF "${Ce}" aplicado al ejercicio`)},gt=async ce=>{var nt;const Te=(nt=ce.target.files)==null?void 0:nt[0];if(ce.target.value="",!!Te){R(!0),x(null);try{const De=await Sx(Te),ye=Te.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," "),U=$n(i.name)&&ye?ye:i.name;br({label:U||ye||"GIF Subido",category:"Subido de PC",mediaData:De.mediaData,sourceQuery:U||ye}),O(bn());const{mediaRef:Ce,mediaId:Ue,...qe}=i;r({...qe,name:U,mediaData:De.mediaData}),l(!1)}catch(De){x(De instanceof Error?De.message:"No se pudo procesar la imagen o GIF seleccionado.")}finally{R(!1)}}};return g.jsxs("div",{className:"bg-slate-800/90 border border-slate-700/80 rounded-2xl p-4 shadow-sm hover:border-slate-600 transition",children:[w&&g.jsx("div",{className:"mb-3 px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center justify-between",children:g.jsx("span",{children:w})}),g.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-start justify-between gap-3.5 mb-3.5",children:[g.jsxs("div",{className:"flex items-start gap-3.5 flex-1 min-w-0",children:[g.jsxs("div",{className:"relative shrink-0",children:[g.jsx("button",{type:"button",onClick:()=>{x(null),N(null),p("catalog"),l(!0)},title:Y?n.changeGifTitle||"Cambiar o editar GIF del ejercicio":n.addGifTitle||"Elegir o crear GIF animado 3D",className:`w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-2 overflow-hidden flex flex-col items-center justify-center transition cursor-pointer shadow-md ${Y?"border-emerald-500/70 bg-slate-950 hover:border-emerald-400":"border-dashed border-slate-600 bg-slate-900/80 hover:border-emerald-500/60 text-slate-400 hover:text-emerald-400"}`,children:Y?g.jsxs(g.Fragment,{children:[g.jsx("img",{src:Y,alt:i.name||n.exerciseDefaultName||"Ejercicio",className:"w-full h-full object-contain bg-[#101827]"}),Z?g.jsx("span",{className:"absolute bottom-0 left-0 right-0 bg-slate-950/85 text-[9px] font-extrabold text-emerald-400 text-center leading-tight py-0.5 truncate px-1",children:Z.label}):H!==null?g.jsxs("span",{className:"absolute bottom-0 left-0 right-0 bg-slate-950/85 text-[9px] font-mono font-bold text-cyan-300 text-center leading-tight py-0.5",children:["GIF 3D · ",H,"KB"]}):null]}):g.jsxs("div",{className:"flex flex-col items-center justify-center p-2 text-center",children:[g.jsx("span",{className:"text-xl mb-1",children:"🎬"}),g.jsx("span",{className:"text-[11px] font-extrabold tracking-tight leading-tight",children:"Elegir / Crear GIF"})]})}),Y&&g.jsx("button",{type:"button",onClick:_t,title:n.removeGifTitle||"Quitar GIF / imagen",className:"absolute -top-2 -right-2 w-6 h-6 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs font-black flex items-center justify-center shadow-lg cursor-pointer",children:"×"})]}),g.jsxs("div",{className:"flex-1 min-w-0 space-y-2",children:[g.jsxs("div",{className:"flex items-center gap-2",children:[g.jsx("span",{className:"flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-xs shrink-0",children:e+1}),g.jsx("input",{type:"text",value:i.name,onChange:ce=>se("name",ce.target.value),placeholder:n.exerciseNamePlaceholder||"Nombre del ejercicio",className:"flex-1 bg-slate-900/70 border border-slate-700 rounded-xl px-3 py-2 text-sm sm:text-base font-bold text-slate-100 focus:outline-none focus:border-emerald-500"})]}),g.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[g.jsxs("button",{type:"button",onClick:()=>{x(null),N(null),p("catalog"),l(!0)},className:"px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] font-bold transition cursor-pointer",children:["📚 ",Y?"Cambiar GIF":"Catálogo GIFs"]}),g.jsxs("button",{type:"button",onClick:at,className:"px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/40 text-[11px] font-bold transition cursor-pointer",title:"Modificar este GIF en el editor 3D y guardarlo con otro nombre",children:["✏️ ",Y?"Editar GIF 3D / Renombrar":"Crear GIF 3D"]}),Y&&g.jsx("button",{type:"button",disabled:M,onClick:()=>void $e(),className:"px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 disabled:opacity-50 text-amber-300 border border-amber-500/40 text-[11px] font-bold transition cursor-pointer",title:"Invertir horizontalmente el GIF (ej. pierna/brazo derecho ↔ izquierdo)",children:M?"⏳ Espejando...":"⇄ Espejar GIF"}),Y&&g.jsx("button",{type:"button",onClick:()=>void mt(),className:"px-2.5 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/40 text-[11px] font-bold transition cursor-pointer",title:n.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:n.saveGifBtn||"💾 Guardar GIF"})]})]})]}),g.jsxs("div",{className:"flex items-center space-x-1 self-end sm:self-start shrink-0",children:[g.jsx("button",{type:"button",onClick:o,disabled:e===0,className:"p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-700/60 disabled:opacity-30 disabled:cursor-not-allowed",title:n.moveUpTitle||"Mover arriba",children:g.jsx(jd,{size:16})}),g.jsx("button",{type:"button",onClick:d,disabled:e===t-1,className:"p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-700/60 disabled:opacity-30 disabled:cursor-not-allowed",title:n.moveDownTitle||"Mover abajo",children:g.jsx(qd,{size:16})}),g.jsx("button",{type:"button",onClick:a,className:"p-1.5 rounded-lg text-slate-400 hover:text-indigo-400 hover:bg-slate-700/60",title:n.duplicateTitle||"Duplicar",children:g.jsx(Xd,{size:16})}),g.jsx("button",{type:"button",onClick:s,className:"p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-700/60",title:n.deleteTitle||"Eliminar",children:g.jsx(Kd,{size:16})})]})]}),g.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2.5",children:[g.jsxs("div",{children:[g.jsx("label",{className:"block text-[11px] font-bold text-cyan-400 mb-1",children:n.rounds}),g.jsx("input",{type:"number",min:1,value:i.roundCount,onChange:ce=>se("roundCount",parseInt(ce.target.value)||1),className:"w-full bg-slate-900/80 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm text-cyan-300 font-mono font-bold focus:outline-none focus:border-cyan-400"})]}),g.jsxs("div",{children:[g.jsx("label",{className:"block text-[11px] font-bold text-emerald-400 mb-1",children:n.work}),g.jsx("input",{type:"number",min:1,value:i.workDurationSeconds,onChange:ce=>se("workDurationSeconds",parseInt(ce.target.value)||0),className:"w-full bg-[#0F4D2A]/40 border border-emerald-500/40 rounded-lg px-2.5 py-1.5 text-sm text-emerald-300 font-mono font-bold focus:outline-none focus:border-emerald-400"})]}),g.jsxs("div",{children:[g.jsx("label",{className:"block text-[11px] font-bold text-rose-400 mb-1",children:n.restBetween}),g.jsx("input",{type:"number",min:0,value:i.restBetweenRoundsSeconds,onChange:ce=>se("restBetweenRoundsSeconds",parseInt(ce.target.value)||0),className:"w-full bg-[#7A0D1E]/40 border border-rose-500/40 rounded-lg px-2.5 py-1.5 text-sm text-rose-300 font-mono font-bold focus:outline-none focus:border-rose-400"})]}),g.jsxs("div",{children:[g.jsx("label",{className:"block text-[11px] font-bold text-amber-400 mb-1",children:n.restAfter}),g.jsx("input",{type:"number",min:0,value:i.restAfterExerciseSeconds,onChange:ce=>se("restAfterExerciseSeconds",parseInt(ce.target.value)||0),className:"w-full bg-[#5E3A00]/40 border border-amber-500/40 rounded-lg px-2.5 py-1.5 text-sm text-amber-300 font-mono font-bold focus:outline-none focus:border-amber-400"})]})]}),g.jsxs("div",{className:"mt-2.5 pt-2 border-t border-slate-700/50 flex justify-between items-center text-xs text-slate-400",children:[g.jsx("span",{children:n.estimatedDuration||"Duración estimada del ejercicio:"}),g.jsx("span",{className:"font-semibold text-slate-300 font-mono",children:It(c.totalSeconds)})]}),h&&g.jsx("div",{className:"fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4",onMouseDown:ce=>{X.current=ce.target===ce.currentTarget},onClick:ce=>{const Te=X.current&&ce.target===ce.currentTarget;X.current=!1,Te&&!S&&u!=="creator3d"&&l(!1)},children:g.jsxs("div",{className:`bg-slate-900 border border-slate-700 rounded-2xl w-full ${u==="creator3d"?"max-w-4xl":"max-w-2xl"} max-h-[92vh] flex flex-col shadow-2xl overflow-hidden transition-all`,onMouseDown:ce=>ce.stopPropagation(),onClick:ce=>ce.stopPropagation(),children:[g.jsxs("div",{className:"flex items-center justify-between px-5 py-3.5 border-b border-slate-800",children:[g.jsxs("div",{children:[g.jsx("h3",{className:"text-base font-black text-white",children:n.mediaModalTitle||"Animación GIF del ejercicio"}),g.jsx("p",{className:"text-xs text-slate-400",children:"Elige del catálogo, edita cualquier GIF para guardarlo con otro nombre o guárdalo en tu PC"})]}),g.jsx("button",{type:"button",onClick:()=>!S&&l(!1),className:"w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold flex items-center justify-center cursor-pointer",children:"×"})]}),g.jsxs("div",{className:"grid grid-cols-2 gap-1.5 px-4 pt-3 pb-2 bg-slate-950/60 border-b border-slate-800/80",children:[g.jsxs("button",{type:"button",onClick:()=>p("catalog"),className:`py-2 px-3 rounded-xl text-xs font-extrabold border transition cursor-pointer ${u==="catalog"?"bg-emerald-500/15 border-emerald-400 text-emerald-300":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:["📚 ",n.tabCatalog||"Catálogo"," (",Un.length+P.length,") /"," ",n.tabUploadShort||"Cargar de PC"]}),g.jsx("button",{type:"button",onClick:()=>{if(!I){const ce=(Z==null?void 0:Z.label)||($n(i.name)?"":i.name.trim())||b.trim();V(ce),D(Z?`${Z.label} (Personalizado)`:ce)}p("creator3d")},className:`py-2 px-3 rounded-xl text-xs font-extrabold border transition cursor-pointer ${u==="creator3d"?"bg-emerald-500/15 border-emerald-400 text-emerald-300":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:n.gifCreatorDualTab||"✨ Editor de GIF (IA / 3D)"})]}),g.jsx("div",{className:"p-4 space-y-4 overflow-y-auto flex-1",children:u==="creator3d"?g.jsx(Od,{initialExerciseName:I||(Z==null?void 0:Z.label)||($n(i.name)?"":i.name.trim())||b.trim(),initialSaveAsName:L||(Z?`${Z.label} (Personalizado)`:$n(i.name)?"":i.name.trim()),initialSpec:W,editingSourceLabel:j,t:n,onApplyGif:At}):g.jsxs(g.Fragment,{children:[g.jsxs("div",{children:[g.jsx("input",{ref:z,type:"file",accept:"image/gif,image/png,image/jpeg,image/webp",onChange:gt,className:"hidden"}),g.jsx("button",{type:"button",disabled:S,onClick:()=>{var ce;return(ce=z.current)==null?void 0:ce.click()},className:"w-full py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-slate-950 font-extrabold text-sm transition flex items-center justify-center gap-2 cursor-pointer",children:S?g.jsx("span",{children:n.optimizingGifBtn||"⏳ Optimizando GIF / imagen (220×220)..."}):g.jsx("span",{children:"📂 Cargar GIF desde una carpeta de mi PC (se añade a tu catálogo)"})}),y&&g.jsxs("p",{className:"mt-2 text-xs text-rose-400 font-medium",children:["⚠️ ",y]})]}),g.jsx("input",{type:"text",value:b,onChange:ce=>_(ce.target.value),placeholder:n.searchExercisePlaceholder||"Buscar ejercicio (ej. burpees, boxeo, plancha)...",className:"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"}),g.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[g.jsxs("button",{type:"button",onClick:()=>f("all"),className:`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${m==="all"?"bg-emerald-500 text-slate-950":"bg-slate-800/90 text-slate-300 hover:bg-slate-700 border border-slate-700/70"}`,children:[n.allDisciplinesLabel||"Todos"," (",Un.length,")"]}),pc.map(ce=>{const Te=Un.filter(De=>De.discipline===ce).length,nt=m===ce;return g.jsxs("button",{type:"button",onClick:()=>f(ce),className:`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${nt?"bg-emerald-500 text-slate-950":"bg-slate-800/90 text-slate-300 hover:bg-slate-700 border border-slate-700/70"}`,children:[ba(ce,n)," (",Te,")"]},ce)})]}),Ae.length>0&&g.jsxs("div",{className:"space-y-2",children:[g.jsxs("div",{className:"flex items-center justify-between",children:[g.jsxs("span",{className:"text-xs font-extrabold uppercase tracking-wider text-cyan-400",children:["⭐ Mi Catálogo Personal (",Ae.length,")"]}),g.jsx("span",{className:"text-[11px] text-slate-400",children:"GIFs creados o editados por ti"})]}),g.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-3",children:Ae.map(ce=>g.jsxs("div",{className:"rounded-xl p-2.5 border border-cyan-500/40 bg-slate-950/90 flex flex-col items-center gap-2 relative",children:[g.jsx("button",{type:"button",onClick:()=>{O(mc(ce.id))},title:"Eliminar de Mi Catálogo",className:"absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white text-xs font-bold flex items-center justify-center cursor-pointer",children:"×"}),g.jsxs("button",{type:"button",onClick:()=>Ve(ce),className:"flex flex-col items-center gap-1.5 w-full cursor-pointer",children:[g.jsx("img",{src:ce.mediaData,alt:ce.label,className:"w-24 h-24 rounded-xl object-contain bg-[#101827] border border-slate-800"}),g.jsx("span",{className:"text-xs font-bold text-cyan-200 leading-tight line-clamp-2 text-center",children:ce.label})]}),g.jsxs("div",{className:"grid grid-cols-2 gap-1 w-full",children:[g.jsx("button",{type:"button",onClick:()=>Je(ce),className:"py-1 px-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 text-[10px] font-bold transition cursor-pointer",children:"✏️ Editar"}),g.jsx("button",{type:"button",onClick:()=>void mt(ce.mediaData,ce.label),className:"py-1 px-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 text-[10px] font-bold transition cursor-pointer",title:n.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:n.saveGifShortBtn||"💾 Guardar"})]})]},ce.id))})]}),g.jsxs("div",{children:[g.jsxs("div",{className:"flex items-center justify-between mb-2",children:[g.jsxs("span",{className:"text-xs font-extrabold uppercase tracking-wider text-slate-400",children:[n.integratedCatalog||"Catálogo integrado"," (",ue.length,")"]}),Y&&g.jsx("button",{type:"button",onClick:_t,className:"text-xs font-bold text-rose-400 hover:text-rose-300 cursor-pointer",children:n.clearCurrent||"Quitar actual"})]}),ue.length===0?g.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 text-center space-y-2.5",children:[g.jsxs("p",{className:"text-xs text-slate-400",children:[n.noPresetFound||"No hay ningún preset llamado"," ",g.jsxs("span",{className:"text-slate-200 font-semibold",children:['"',b.trim(),'"']})," ",n.inPresetsWord||"en los"," ",Un.length," ",n.presetsWord||"predefinidos."]}),g.jsxs("button",{type:"button",onClick:()=>{V(b.trim()),D(b.trim()),N(null),p("creator3d")},className:"px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black transition cursor-pointer",children:["🎨 ",n.createIn3dBtn||"Crear en el Creador 3D"," (",b.trim(),")"]})]}):g.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-3",children:ue.map(ce=>{const Te=(Z==null?void 0:Z.key)===ce.key;return g.jsxs("div",{className:`rounded-xl p-2.5 border text-center transition flex flex-col items-center justify-between gap-2 ${Te?"border-emerald-400 bg-emerald-500/15":"border-slate-800 bg-slate-950/80 hover:border-slate-600"}`,children:[g.jsxs("button",{type:"button",onClick:()=>Le(ce),className:"flex flex-col items-center gap-1.5 w-full cursor-pointer",children:[g.jsx("img",{src:ce.url,alt:ce.label,className:"w-24 h-24 rounded-xl object-contain bg-[#101827] border border-slate-800/80"}),g.jsx("span",{className:"text-xs font-bold text-slate-100 leading-tight line-clamp-2",children:ce.label}),g.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-1",children:[g.jsx("span",{className:"text-[9px] font-semibold px-1.5 py-0.5 rounded bg-slate-800 text-emerald-300",children:va(ce.muscleGroup,n)}),g.jsx("span",{className:"text-[9px] font-medium px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800",children:_a(ce.equipment,n)})]})]}),g.jsxs("div",{className:"grid grid-cols-2 gap-1 w-full pt-1 border-t border-slate-800/80",children:[g.jsx("button",{type:"button",onClick:()=>Oe(ce),className:"py-1 px-1.5 rounded-lg bg-slate-800 hover:bg-emerald-500/20 text-emerald-300 text-[10px] font-bold transition cursor-pointer",title:`Modificar "${ce.label}" en 3D y guardarlo con otro nombre`,children:"✏️ Editar 3D"}),g.jsx("button",{type:"button",onClick:()=>void mt(ce.url,ce.label),className:"py-1 px-1.5 rounded-lg bg-slate-800 hover:bg-cyan-500/20 text-cyan-300 text-[10px] font-bold transition cursor-pointer",title:n.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:n.saveGifShortBtn||"💾 Guardar"})]})]},ce.key)})})]})]})})]})})]})},Kx=({initialWorkout:i,activeRoutineIndex:e=0,onSelectRoutineIndex:t,t:n=Ci.es,onWorkoutChange:r,onSaveFile:a,onOpenFile:s,onPreviewRoutine:o,onShareWhatsApp:d})=>{const[c,h]=fe.useState(i),[l,u]=fe.useState(null),[p,b]=fe.useState(null),_=Yd.useRef(null);fe.useEffect(()=>{h(j=>j===i?j:i),b(null)},[i]),fe.useEffect(()=>{r==null||r(c)},[c,r]);const m=e>=0&&e<c.routines.length?e:0,f=c.routines[m],S=f.category??c.category??"Fitness",R=f.sport??c.sport??"Fitness",M=Ar(f),v=j=>{u(j),setTimeout(()=>u(null),3500)},y=()=>{var N,z;const j=$0(f);if(!j.isValid){const X=j.errors[0];if(X.field==="routine.name"){const Y=n.errRoutineNameEmpty||"⚠️ Debes ingresar un nombre para la rutina antes de guardar (ej: HIIT / Tabata).";b(Y),v(Y),(N=_.current)==null||N.focus(),(z=_.current)==null||z.scrollIntoView({behavior:"smooth",block:"center"})}else v(`⚠️ ${X.message}`);return!1}return b(null),!0},x=(j,N)=>{h(z=>{const X=[...z.routines];return X[m]={...X[m],[j]:N},{...z,...m===0?{[j]:N}:{},routines:X}})},w=(j,N)=>{j==="name"&&typeof N=="string"&&N.trim()&&b(null),h(z=>{const X=[...z.routines];let Y=N;if(typeof N!="string"){const Z=Number(N);j==="routineCycles"?Y=Math.min(99,Math.max(1,isNaN(Z)?1:Math.floor(Z))):Y=Math.min(86400,Math.max(0,isNaN(Z)?0:Math.floor(Z)))}return X[m]={...X[m],[j]:Y},{...z,routines:X}})},F=(j,N)=>{h(z=>{const X=[...z.routines],Y=[...X[m].exercises];return Y[j]=N,X[m]={...X[m],exercises:Y},{...z,routines:X}})},P=()=>{h(j=>{const N=[...j.routines],z=N[m].exercises,X=n.exerciseDefaultName||"Ejercicio",Y=new Set(z.map(ue=>ue.name.trim().toLowerCase()));let Z=z.length+1,H=`${X} ${Z}`;for(;Y.has(H.toLowerCase());)Z++,H=`${X} ${Z}`;const re={...hc,id:"ex-"+Date.now(),name:H};return N[m]={...N[m],exercises:[...z,re]},{...j,routines:N}})},O=j=>{h(N=>{const z=[...N.routines],Y={...z[m].exercises[j],id:"ex-"+Date.now()+"-"+Math.random().toString(36).slice(2,5)},Z=[...z[m].exercises];return Z.splice(j+1,0,Y),z[m]={...z[m],exercises:Z},{...N,routines:z}})},I=j=>{if(f.exercises.length<=1){alert(n.minOneExerciseAlert||"La rutina debe tener al menos un ejercicio.");return}h(N=>{const z=[...N.routines],X=z[m].exercises.filter((Y,Z)=>Z!==j);return z[m]={...z[m],exercises:X},{...N,routines:z}})},V=(j,N)=>{const z=N==="up"?j-1:j+1;z<0||z>=f.exercises.length||h(X=>{const Y=[...X.routines],Z=[...Y[m].exercises],H=Z[j];return Z[j]=Z[z],Z[z]=H,Y[m]={...Y[m],exercises:Z},{...X,routines:Y}})},L=async()=>{if(!y())return;if(d){await d(c);return}const j=f.name.toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"rutina",N=JSON.stringify(c,null,2),z=new File([N],`${j}.wkt`,{type:"application/octet-stream"}),X=Md(c,dc,!0),Y=`🔥 ¡${f.name}! • ⏱️ ${It(M.totalSeconds)} • 💪 ${f.exercises.length} ${n.exercisesWord||"ejercicios"}
📎 Toca la tarjeta o este enlace para abrir la rutina y descargar el archivo .wkt:
${X}`,Z=await wd(c,n);if(Z){const H=new File([Z],`${j}_card.png`,{type:"image/png"});if(typeof navigator.canShare=="function"&&navigator.canShare({files:[H,z]}))try{await navigator.share({title:f.name,text:Y,files:[H,z]});return}catch(re){if((re==null?void 0:re.name)==="AbortError")return}}window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(Y)}`,"_blank")},D=()=>{if(!y())return;const j=Ad(c);window.location.href=j,v(n.openingApp||"Abriendo aplicación en el móvil...")},W=()=>{y()&&(o==null||o())},k=async()=>{if(!y())return;if(a){await a(c)!==!1&&v(`💾 ${n.savedAs||"Guardado"}: ${f.name.trim()}.wkt`);return}const j=new Blob([JSON.stringify(c,null,2)],{type:"application/octet-stream"}),N=URL.createObjectURL(j),z=document.createElement("a");z.href=N,z.download=`${f.name.trim().toLowerCase().replace(/\s+/g,"_")}.wkt`,z.click(),URL.revokeObjectURL(N),v("Archivo .wkt descargado.")};return g.jsxs("div",{className:"max-w-4xl mx-auto px-4 py-8",children:[l&&g.jsx("div",{className:`fixed bottom-6 right-6 z-50 font-semibold px-4 py-3 rounded-xl shadow-lg border animate-bounce ${l.startsWith("⚠️")?"bg-rose-600 text-white border-rose-400":"bg-emerald-500 text-slate-950 border-emerald-400"}`,children:l}),g.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-800",children:[g.jsxs("div",{className:"flex items-center space-x-3",children:[g.jsx(ma,{className:"w-10 h-10 shrink-0 shadow-md rounded-xl"}),g.jsxs("div",{children:[g.jsx("h1",{className:"text-2xl font-black text-slate-100 tracking-tight",children:n.appTitle}),g.jsx("p",{className:"text-xs text-slate-400",children:n.subtitle})]})]}),g.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[o&&g.jsx("button",{type:"button",onClick:W,className:"flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/30 rounded-lg text-xs font-bold transition cursor-pointer",children:g.jsx("span",{children:n.previewModeBtn||"👁️ Vista Previa"})}),s&&g.jsxs("button",{type:"button",onClick:s,className:"flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold transition cursor-pointer",title:n.openWktBtn||"Abrir archivo .wkt",children:[g.jsx(lc,{size:16}),g.jsx("span",{children:n.openFileBtn||"Abrir Archivo"})]}),g.jsxs("button",{type:"button",onClick:k,className:"flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold transition cursor-pointer",title:n.saveAs||"Elegir dónde guardar el archivo .wkt",children:[g.jsx(cc,{size:16}),g.jsx("span",{children:n.saveLocalBtn||"Guardar Local"})]}),g.jsxs("button",{type:"button",onClick:L,className:"flex items-center space-x-1.5 px-3.5 py-1.5 bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 rounded-lg text-xs font-bold transition shadow-sm cursor-pointer",children:[g.jsx(ga,{className:"w-4 h-4 shrink-0"}),g.jsx("span",{children:n.shareWhatsApp})]}),g.jsxs("button",{type:"button",onClick:D,className:"flex items-center space-x-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition cursor-pointer",children:[g.jsx($d,{size:16}),g.jsx("span",{children:n.openInApp})]})]})]}),c.routines.length>1&&g.jsxs("div",{className:"bg-slate-900/90 border border-slate-700/80 rounded-2xl p-3.5 mb-4",children:[g.jsx("div",{className:"flex items-center justify-between mb-2",children:g.jsxs("span",{className:"text-[11px] font-bold uppercase tracking-wider text-slate-400",children:["📚 ",n.routinesInFile||"Rutinas en archivo"," (",c.routines.length,")"]})}),g.jsx("div",{className:"flex flex-wrap gap-2",children:c.routines.map((j,N)=>{const z=N===m;return g.jsxs("button",{type:"button",onClick:()=>t==null?void 0:t(N),className:`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${z?"bg-emerald-500/20 border-emerald-500 text-emerald-300":"bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:[N+1,". ",j.name||`Rutina ${N+1}`]},N)})})]}),g.jsxs("div",{className:"bg-slate-800/60 border border-slate-700/70 rounded-2xl p-5 mb-4",children:[g.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 mb-4",children:[g.jsxs("div",{children:[g.jsxs("label",{className:"block text-xs font-semibold text-slate-300 mb-1",children:[n.routineName," ",g.jsx("span",{className:"text-rose-400",children:"*"})]}),g.jsx("input",{ref:_,type:"text",value:f.name,onChange:j=>w("name",j.target.value),placeholder:"Por ejemplo: HIIT / Tabata",className:`w-full bg-slate-900 border rounded-xl px-3 py-2 text-slate-100 font-semibold placeholder-slate-500 focus:outline-none transition ${p?"border-rose-500 ring-2 ring-rose-500/30 focus:border-rose-400":"border-slate-700 focus:border-emerald-500"}`}),p&&g.jsx("p",{className:"mt-1.5 text-xs font-bold text-rose-400",children:p})]}),g.jsxs("div",{children:[g.jsx("label",{className:"block text-xs font-semibold text-slate-300 mb-1",children:n.author}),g.jsx("input",{type:"text",value:f.author,onChange:j=>w("author",j.target.value),placeholder:"",className:"w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"})]})]}),g.jsxs("div",{className:`grid grid-cols-2 ${f.routineCycles>1?"sm:grid-cols-5":"sm:grid-cols-4"} gap-3`,children:[g.jsxs("div",{children:[g.jsx("label",{className:"block text-[11px] font-medium text-slate-400 mb-1",children:n.category}),g.jsx("input",{type:"text",value:S,onChange:j=>x("category",j.target.value),placeholder:"Fitness...",className:"w-full bg-slate-900/90 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm text-slate-200"})]}),g.jsxs("div",{children:[g.jsx("label",{className:"block text-[11px] font-medium text-slate-400 mb-1",children:n.sport}),g.jsx("input",{type:"text",value:R,onChange:j=>x("sport",j.target.value),placeholder:"HIIT...",className:"w-full bg-slate-900/90 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm text-slate-200"})]}),g.jsxs("div",{children:[g.jsx("label",{className:"block text-[11px] font-bold text-cyan-400 mb-1",children:n.cycles}),g.jsx("input",{type:"number",min:1,max:99,value:f.routineCycles,onChange:j=>w("routineCycles",j.target.value===""?1:parseInt(j.target.value,10)),className:"w-full bg-slate-900/90 border border-cyan-500/30 rounded-lg px-2.5 py-1.5 text-sm text-cyan-300 font-mono font-bold"})]}),f.routineCycles>1&&g.jsxs("div",{children:[g.jsx("label",{className:"block text-[11px] font-bold text-rose-400 mb-1",children:n.restBetweenCycles||"Pausa entre Ciclos (seg)"}),g.jsx("input",{type:"number",min:0,max:86400,value:f.restBetweenRoutinesSeconds??0,onChange:j=>w("restBetweenRoutinesSeconds",j.target.value===""?0:parseInt(j.target.value,10)),className:"w-full bg-[#7A0D1E]/35 border border-rose-500/40 rounded-lg px-2.5 py-1.5 text-sm text-rose-300 font-mono font-bold"})]}),g.jsxs("div",{children:[g.jsx("label",{className:"block text-[11px] font-bold text-amber-400 mb-1",children:n.prepareShort||"Preparación (seg)"}),g.jsx("input",{type:"number",min:0,max:86400,value:f.prepareDurationSeconds,onChange:j=>w("prepareDurationSeconds",j.target.value===""?0:parseInt(j.target.value,10)),className:"w-full bg-[#5E3A00]/35 border border-amber-500/40 rounded-lg px-2.5 py-1.5 text-sm text-amber-300 font-mono font-bold"})]})]})]}),g.jsx(Z0,{metrics:M,t:n}),g.jsxs("div",{className:"my-6",children:[g.jsxs("div",{className:"flex items-center justify-between mb-3",children:[g.jsxs("h2",{className:"text-lg font-bold text-slate-200",children:[n.exercisesHeading||"Ejercicios"," (",f.exercises.length,")"]}),g.jsxs("button",{type:"button",onClick:P,className:"flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg text-xs transition cursor-pointer",children:[g.jsx($o,{size:16}),g.jsx("span",{children:n.addExercise})]})]}),g.jsx("div",{className:"space-y-3",children:f.exercises.map((j,N)=>g.jsx(Xx,{exercise:j,index:N,total:f.exercises.length,t:n,onChange:z=>F(N,z),onDuplicate:()=>O(N),onDelete:()=>I(N),onMoveUp:()=>V(N,"up"),onMoveDown:()=>V(N,"down")},j.id||N))}),g.jsxs("button",{type:"button",onClick:P,className:"mt-4 w-full py-3 border-2 border-dashed border-slate-700 hover:border-emerald-500/60 rounded-xl flex items-center justify-center space-x-2 text-slate-400 hover:text-emerald-400 transition cursor-pointer",children:[g.jsx($o,{size:18}),g.jsx("span",{className:"text-sm font-semibold",children:n.addAnotherExercise})]})]})]})},Yx=({workout:i,t:e,activeRoutineIndex:t=0,onSelectRoutineIndex:n,onOpenInApp:r,onEditInWeb:a,onDownloadWkt:s,onShareWhatsApp:o,onGoHome:d})=>{const c=t>=0&&t<i.routines.length?t:0,h=i.routines[c],l=h.category||i.category,u=h.sport||i.sport,p=Ar(h),b=p.totalSeconds>0?Math.round(p.tutSeconds/p.totalSeconds*100):50,_=Math.max(0,100-b);return g.jsxs("div",{className:"max-w-2xl mx-auto px-4 py-6",children:[d&&g.jsx("div",{className:"mb-3 flex justify-between items-center",children:g.jsx("button",{type:"button",onClick:d,className:"px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer",children:g.jsx("span",{children:e.homeBtn||"🏠 Inicio"})})}),i.routines.length>1&&g.jsxs("div",{className:"mb-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-3",children:[g.jsxs("span",{className:"block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2",children:["📚 ",e.routinesInFile||"Rutinas en archivo"," (",i.routines.length,")"]}),g.jsx("div",{className:"flex flex-wrap gap-2",children:i.routines.map((m,f)=>{const S=f===c;return g.jsxs("button",{type:"button",onClick:()=>n==null?void 0:n(f),className:`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${S?"bg-emerald-500/20 border-emerald-500 text-emerald-300":"bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:[f+1,". ",m.name||`Rutina ${f+1}`]},f)})})]}),g.jsxs("div",{className:"bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border border-emerald-500/30 rounded-3xl p-6 shadow-2xl relative overflow-hidden",children:[g.jsx("div",{className:"absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"}),g.jsxs("div",{className:"flex flex-wrap items-center gap-2 mb-3",children:[g.jsx("span",{className:"px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",children:e.previewBadge||"✨ Rutina Compartida"}),l&&g.jsxs("span",{className:"px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700",children:["🏷️ ",l]}),u&&g.jsxs("span",{className:"px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-800 text-cyan-300 border border-slate-700",children:["🏅 ",u]}),h.routineCycles>1&&g.jsxs("span",{className:"px-2.5 py-1 rounded-full text-xs font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30",children:["🔄 ",h.routineCycles,"x ",e.cycles||e.cyclesLabel]}),h.routineCycles>1&&(h.restBetweenRoutinesSeconds??0)>0&&g.jsxs("span",{className:"px-2.5 py-1 rounded-full text-xs font-bold bg-rose-500/15 text-rose-300 border border-rose-500/30",children:["💨 ",e.restBetweenCyclesBadge||"Pausa entre ciclos",": ",It(h.restBetweenRoutinesSeconds??0)]})]}),g.jsx("h1",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight",children:h.name}),h.author&&g.jsxs("p",{className:"text-xs sm:text-sm text-slate-400 mt-1.5 flex items-center gap-1.5",children:[g.jsxs("span",{children:["👤 ",e.sharedBy||"Compartida por",":"]}),g.jsx("strong",{className:"text-slate-200",children:h.author})]}),g.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-6",children:[g.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5 text-center",children:[g.jsx("span",{className:"block text-[10px] font-bold text-slate-400 uppercase tracking-wider",children:e.totalTime}),g.jsx("span",{className:"text-xl sm:text-2xl font-black text-white font-mono mt-1 block",children:It(p.totalSeconds)})]}),g.jsxs("div",{className:"bg-[#0F4D2A]/40 border border-emerald-500/40 rounded-2xl p-3.5 text-center",children:[g.jsx("span",{className:"block text-[10px] font-bold text-emerald-300 uppercase tracking-wider",children:e.tut}),g.jsx("span",{className:"text-xl sm:text-2xl font-black text-emerald-400 font-mono mt-1 block",children:It(p.tutSeconds)})]}),g.jsxs("div",{className:"bg-[#7A0D1E]/40 border border-rose-500/40 rounded-2xl p-3.5 text-center",children:[g.jsx("span",{className:"block text-[10px] font-bold text-rose-300 uppercase tracking-wider",children:e.rest}),g.jsx("span",{className:"text-xl sm:text-2xl font-black text-rose-400 font-mono mt-1 block",children:It(p.restSeconds)})]}),g.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5 text-center",children:[g.jsx("span",{className:"block text-[10px] font-bold text-slate-400 uppercase tracking-wider",children:e.totalRounds}),g.jsxs("span",{className:"text-xl sm:text-2xl font-black text-cyan-400 font-mono mt-1 block",children:[p.totalRounds," ",g.jsxs("span",{className:"text-xs font-normal text-slate-500",children:["(",p.exerciseCount,")"]})]})]})]}),g.jsxs("div",{className:"mb-6",children:[g.jsxs("div",{className:"flex justify-between text-[11px] font-semibold text-slate-400 mb-1.5",children:[g.jsx("span",{children:e.workVsRestRatio||"Distribución Trabajo vs Descanso"}),g.jsxs("span",{children:[g.jsxs("strong",{className:"text-emerald-400",children:[b,"%"]})," /"," ",g.jsxs("strong",{className:"text-rose-400",children:[_,"%"]})]})]}),g.jsxs("div",{className:"w-full h-2.5 bg-slate-950 rounded-full overflow-hidden flex border border-slate-800",children:[g.jsx("div",{style:{width:`${b}%`},className:"bg-emerald-500 h-full transition-all"}),g.jsx("div",{style:{width:`${_}%`},className:"bg-rose-500 h-full transition-all"})]})]}),g.jsxs("div",{className:"space-y-2.5 mb-6",children:[g.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2.5",children:[g.jsx("button",{type:"button",onClick:r,className:"w-full py-3.5 px-5 bg-emerald-500 hover:bg-emerald-400 active:scale-[0.99] text-slate-950 font-black rounded-2xl text-base shadow-lg shadow-emerald-500/20 transition flex items-center justify-center gap-2 cursor-pointer",children:g.jsx("span",{children:e.openInApp})}),g.jsxs("a",{href:`./${xa}`,download:xa,className:"w-full py-3.5 px-5 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.99] text-white font-black rounded-2xl text-sm sm:text-base shadow-lg shadow-indigo-500/20 transition flex items-center justify-center gap-2 cursor-pointer text-center",children:[g.jsx(ma,{className:"w-6 h-6 shrink-0"}),g.jsx("span",{children:e.downloadApkBtn||"Descargar App Android (.apk)"})]})]}),g.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-2",children:[g.jsx("button",{type:"button",onClick:a,className:"py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold rounded-xl text-xs border border-slate-700 transition cursor-pointer",children:e.editRoutineBtn||"✏️ Editar en Web"}),g.jsx("button",{type:"button",onClick:s,className:"py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold rounded-xl text-xs border border-slate-700 transition cursor-pointer",children:e.downloadWktBtn||"📥 Descargar (.wkt)"}),g.jsxs("button",{type:"button",onClick:o,className:"py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-emerald-300 font-bold rounded-xl text-xs border border-slate-700 transition cursor-pointer flex items-center justify-center gap-1.5",children:[g.jsx(ga,{className:"w-4 h-4 text-[#25D366] shrink-0"}),g.jsx("span",{children:e.shareWhatsApp})]})]})]}),g.jsxs("div",{children:[g.jsxs("div",{className:"flex items-center justify-between mb-3",children:[g.jsxs("h2",{className:"text-sm font-extrabold text-slate-300 uppercase tracking-wider",children:[e.exercisesList," (",h.exercises.length,")"]}),h.prepareDurationSeconds>0&&g.jsxs("span",{className:"text-xs font-mono text-amber-300 bg-[#5E3A00]/50 border border-amber-500/40 px-2.5 py-0.5 rounded-lg font-bold",children:["⏱️ ",e.prepareBadge||"Preparación",": ",It(h.prepareDurationSeconds)]})]}),g.jsx("div",{className:"space-y-2.5",children:h.exercises.map((m,f)=>{const S=Ua(m),R=_o(m);return g.jsxs("div",{className:"bg-slate-950/80 border border-slate-800/90 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",children:[g.jsxs("div",{className:"flex items-center gap-3",children:[g.jsx("span",{className:"w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-black text-xs flex items-center justify-center shrink-0",children:f+1}),R&&g.jsx("img",{src:R,alt:m.name,className:"w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-contain border border-slate-700 bg-[#101827] shrink-0"}),g.jsxs("div",{children:[g.jsx("h3",{className:"font-bold text-slate-100 text-sm sm:text-base",children:m.name}),g.jsxs("div",{className:"flex flex-wrap items-center gap-2 mt-1 text-[11px] font-mono",children:[g.jsxs("span",{className:"px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-cyan-300 font-semibold",children:["🔄 ",m.roundCount," ",e.rounds]}),g.jsxs("span",{className:"px-2 py-0.5 rounded bg-[#0F4D2A]/60 border border-emerald-500/40 text-emerald-300 font-bold",children:["⚡ ",It(m.workDurationSeconds)]}),m.restBetweenRoundsSeconds>0&&g.jsxs("span",{className:"px-2 py-0.5 rounded bg-[#7A0D1E]/60 border border-rose-500/40 text-rose-300 font-bold",children:["💨 ",It(m.restBetweenRoundsSeconds)]}),m.restAfterExerciseSeconds>0&&g.jsxs("span",{className:"px-2 py-0.5 rounded bg-[#5E3A00]/60 border border-amber-500/40 text-amber-300 font-bold",children:["🛑 ",It(m.restAfterExerciseSeconds)]})]})]})]}),g.jsxs("div",{className:"text-right sm:border-l sm:border-slate-800 sm:pl-4 flex sm:flex-col justify-between items-center sm:items-end",children:[g.jsx("span",{className:"text-[10px] uppercase text-slate-500 font-semibold",children:e.subtotal}),g.jsx("span",{className:"text-sm font-mono font-bold text-slate-200",children:It(S.totalSeconds)})]})]},m.id||f)})})]})]})]})},oc={es:{langCode:"es",title:"Manual de Instrucciones",subtitle:`Guía completa paso a paso de ${Pt} (Web) y App Android`,printBtn:"Imprimir / PDF",printBtnShort:"PDF",printTitle:"Imprimir o guardar el manual completo como PDF",webTab:"Manual App Web",androidTab:"Manual App Android",sectionsWord:"secciones",searchPlaceholder:"🔍 Buscar en el manual (ej. GIF 3D, guardar en PC, WhatsApp, voz, tiempos)...",noResults:i=>`No se encontraron secciones para "${i}".`,tipLabel:"Consejo:",footerText:`${Pt} & App Android • Compatible con archivos`,footerCompat:"y GIFs 3D",understoodBtn:"Entendido",printWebHeading:`Parte 1 · Manual de la Aplicación Web (${Pt})`,printAndroidHeading:"Parte 2 · Manual de la Aplicación Android",printFooterNote:`${Pt} — ${pn}`,webSections:[{id:"web-inicio",badge:"Paso 1",icon:"🚀",title:"Pantalla de Inicio y Primeros Pasos",summary:"Crea una rutina desde cero, abre un archivo .wkt de tu PC, explora ejemplos o descarga la App Android.",steps:["Pulsa «+ Nueva Rutina» para abrir el editor con una plantilla en blanco lista para configurar.","Pulsa «Abrir archivo .wkt» para cargar una rutina que hayas guardado previamente en cualquier carpeta de tu computadora o recibido por WhatsApp.","Pulsa «Descargar App Android (.apk)» si deseas instalar la aplicación nativa en tu teléfono o tablet Android.","En la parte inferior de la portada puedes pulsar sobre cualquiera de las rutinas de ejemplo (Tabata Clásico, Rondas de Boxeo o HIIT Full Body) para ver su vista previa o editarlas."],tip:"En la esquina superior derecha siempre tienes el selector de Idioma con las banderas de cada país y el botón «📖 Manual»."},{id:"web-rutina",badge:"Paso 2",icon:"📋",title:"Configurar Datos de la Rutina y Validación de Nombre",summary:"Define el nombre obligatorio, autor, categoría, deporte, ciclos globales y tiempo de preparación.",steps:["Nombre de la Rutina (* Obligatorio): Al crear una nueva rutina el campo comienza en blanco con la sugerencia «Por ejemplo: HIIT / Tabata».","Validación antes de guardar: Si intentas guardar, previsualizar o compartir sin haber escrito el nombre de la rutina, el campo se resaltará en rojo y hará foco automáticamente para recordarte completarlo.","Autor / Entrenador, Categoría y Deporte: Te permiten clasificar tus entrenamientos (ej. Fitness, HIIT, Boxeo, Fuerza) para filtrarlos luego en la App Android.","Ciclos Globales y Pausa entre Ciclos: Define cuántas veces completas se repetirá todo el circuito de ejercicios y, si eliges más de 1 ciclo, configura el descanso entre un ciclo y el siguiente.","Preparación (seg): Cuenta regresiva inicial en color ámbar antes de comenzar el primer ejercicio (por defecto 5 segundos, o 0 si deseas empezar sin espera).","Archivos con múltiples rutinas: Si abres un archivo .wkt exportado desde Android con varias rutinas, aparecerá un selector superior para alternar entre ellas conservándolas todas al guardar.","Barra de Métricas: Muestra en vivo el Tiempo Total, el Trabajo neto (TUT), el Descanso acumulado y las Rondas Totales."]},{id:"web-ejercicios",badge:"Paso 3",icon:"💪",title:"Lista de Ejercicios, Rondas y Tiempos",summary:"Configura cada ejercicio con su miniatura GIF grande, rondas, trabajo y pausas.",steps:["Cada tarjeta muestra a la izquierda una miniatura GIF grande (96×96 / 112×112 px) donde puedes apreciar claramente la animación 3D del ejercicio.","Rondas: Cantidad de series que harás de ese ejercicio antes de pasar al siguiente.","Trabajo (seg): Duración activa de cada serie (en verde).","Pausa Rondas (seg): Descanso entre una serie y la siguiente del mismo ejercicio (en rojo).","Pausa Final (seg): Descanso al terminar todas las rondas de este ejercicio antes de pasar al siguiente ejercicio (en ámbar).","Usa los botones de arriba a la derecha de cada tarjeta para mover el ejercicio arriba (↑) o abajo (↓), duplicarlo (📋) o eliminarlo (🗑️). Puedes repetir ejercicios con el mismo nombre."]},{id:"web-catalogo-3d",badge:"Paso 4",icon:"🎨",title:"Catálogo de 40 GIFs, Editor GIF 3D y Guardar con Otro Nombre",summary:"Elige entre 40 animaciones 3D, modifica cualquier GIF del catálogo guardándolo con otro nombre o crea cualquier ejercicio desde cero.",steps:["Elegir del Catálogo (40 ejercicios): Haz clic en la miniatura del ejercicio o en «📚 Catálogo GIFs». Busca por nombre o categoría y haz clic en cualquier tarjeta para asignarla.","Editar un GIF del Catálogo y guardarlo con otro nombre: Pulsa «✏️ Editar GIF 3D / Renombrar» en el ejercicio (o «✏️ Editar 3D» debajo de cualquier tarjeta del catálogo). Se abrirá el Editor 3D con la animación cargada.","En el campo «🏷️ Guardar GIF / Ejercicio con el nombre:» escribe el nuevo nombre que quieras darle (ej. «Sentadilla con Salto» o «Flexiones Diamante»).","Personaliza la Postura base (De pie, Boca arriba, Boca abajo, Plancha, 4 apoyos, Sentado), el Equipo (Mancuernas, Barra, Kettlebell, Cajón, Guantes, Colchoneta), el Ángulo de Cámara, la Velocidad y los ángulos del Torso, Brazos y Piernas en Pose A (Inicio) y Pose B (Fin).","Crear cualquier ejercicio nuevo por texto: Escribe cualquier ejercicio en «✨ Movimiento base / Descripción» (ej. «Bicho muerto alternado», «Puente a una pierna») y pulsa «Generar pose».","Al pulsar «🎨 Guardar como ... y aplicar», el GIF se aplica al ejercicio con su nuevo nombre y queda guardado en «⭐ Mi Catálogo Personal» dentro de la pestaña Catálogo."],tip:"Activa las casillas «Mover ambos brazos iguales (simétrico)» o «Mover ambas piernas iguales» para editar ejercicios bilaterales en la mitad de tiempo."},{id:"web-guardar-gif-pc",badge:"Paso 5",icon:"💾",title:"Guardar GIFs en tu PC para Armar tu Propio Catálogo",summary:"Elige en qué carpeta de tu computadora guardar cada archivo .gif y vuelve a cargarlos cuando quieras.",steps:["En cualquier ejercicio que tenga un GIF asignado, pulsa el botón «💾 Guardar GIF en PC...» (también disponible como «💾 En PC» en cada tarjeta del catálogo o «💾 Guardar .gif en PC (elegir carpeta)...» dentro del Editor 3D).","Se abrirá la ventana nativa de tu sistema operativo («Guardar como...») para que elijas libremente la carpeta de tu PC y el nombre del archivo .gif.","Así puedes organizar en tu disco duro tus propias carpetas de GIFs por grupo muscular o tipo de entrenamiento.","Para usar un GIF guardado en tu PC en cualquier rutina, abre el selector de GIF y pulsa el botón verde «📂 Cargar GIF desde una carpeta de mi PC»."]},{id:"web-guardar-whatsapp",badge:"Paso 6",icon:"📲",title:"Guardar Rutina (.wkt), Vista Previa y Compartir por WhatsApp",summary:"Guarda tus archivos .wkt en la carpeta que elijas y compártelos por WhatsApp con tarjeta visual e iconos.",steps:["Guardar Local (.wkt): Pulsa «Guardar Local» en la barra superior del editor (o «Descargar (.wkt)» en la Vista Previa). Se abrirá el cuadro «Guardar como...» para elegir la carpeta donde guardar el archivo .wkt.","Vista Previa (👁️): Muestra la tarjeta resumen con el gráfico de porcentaje Trabajo vs. Descanso y la lista completa de ejercicios con sus miniaturas GIF grandes.","Compartir por WhatsApp desde PC: Al pulsar el botón verde «Compartir WhatsApp», se genera automáticamente la Tarjeta Visual (.png) con las miniaturas 3D y se copia a tu portapapeles.","En la ventana de WhatsApp puedes: 1) Pegar la tarjeta visual en el chat con Ctrl + V (o guardarla como .png), 2) Guardar el archivo .wkt para adjuntarlo al chat, y 3) Pulsar «Abrir WhatsApp con el mensaje» para enviar el resumen con todos sus iconos y enlace interactivo."]}],androidSections:[{id:"and-lista",badge:"App Android · 1",icon:"📱",title:"Pantalla Principal de Rutinas y Filtros",summary:"Organiza, busca, marca favoritas e inicia tus rutinas con un solo toque.",steps:["Usa la barra de búsqueda superior para encontrar cualquier rutina por nombre, categoría, deporte o autor.","Toca los filtros horizontales (Todas, Favoritas ⭐, HIIT, Tabata, Boxeo, Fuerza) para ver solo las rutinas de esa categoría.","En cada tarjeta de rutina puedes tocar «▶ Comenzar» para iniciar el cronómetro, «⭐» para fijarla en favoritas, «✏️» para editarla, «📋» para duplicarla, «📤» para compartirla o «🗑️» para eliminarla.","Toca la insignia de racha («🔥 Xd») arriba a la derecha para ver tus estadísticas e historial de entrenamientos completados."]},{id:"and-menu",badge:"App Android · 2",icon:"⚙️",title:"Menú General (⋮ Esquina Superior Derecha)",summary:"Accede a Estadísticas, Importar/Exportar .wkt, Estudio Web, Apariencia, Idioma/Voz y este Manual.",steps:["🔥 Estadísticas y Racha: Revisa tus días consecutivos de entrenamiento y el historial de sesiones finalizadas.","📥 Importar rutina (.wkt): Carga en la App cualquier archivo .wkt creado en la Web o recibido por WhatsApp.","📤 Exportar rutina (.wkt): Permite seleccionar una o varias rutinas a la vez para exportarlas o hacer copia de seguridad.",`🌐 Abrir Estudio Web: Abre ${pn} directamente en el navegador.`,"🎨 Apariencia y Colores: Elige entre los temas Clásico, Cyberpunk, Fuego y Hielo o Alto Contraste, personaliza el color de cada fase y elige entre Modo Acentos (AMOLED) o Pantalla Completa Inmersiva.","🗣️ Idioma y Asistente de Voz: Cambia entre los 7 idiomas con sus banderas y pulsa «🔊 Probar» para escuchar la voz del entrenador.","📖 Manual de Instrucciones: Abre esta guía completa paso a paso dentro de la aplicación Android en tu idioma seleccionado."]},{id:"and-editor",badge:"App Android · 3",icon:"✏️",title:"Editor de Rutinas en el Celular y Rueda de Tiempo",summary:"Ajusta tiempos con el tambor circular, atajos rápidos y catálogo de GIFs 3D.",steps:["Toca el botón flotante «+» en la pantalla principal para crear una nueva rutina o el icono «✏️» en una existente.","Selector Circular de Tiempo (TimeWheelPicker): Desliza horas, minutos y segundos, o toca los chips rápidos inferiores (0s, 10s, 15s, 30s, 45s, 1m) para configurar en un instante.","Botón «Sin descanso»: Tócalo (o desliza horizontalmente la tarjeta de descanso) para dejar la pausa en 00:00.","Miniatura GIF del Ejercicio: Toca el recuadro de imagen a la izquierda del nombre del ejercicio para elegir cualquiera de los 40 GIFs 3D del catálogo o subir un GIF/imagen de la galería de tu teléfono."]},{id:"and-timer",badge:"App Android · 4",icon:"⏱️",title:"Temporizador Activo, Voz, Música y Segundo Plano",summary:"Entrena con alertas por voz, código de colores por fase, control de música y servicio continuo.",steps:["Código de colores automático (tema Clásico): Ámbar en Preparación, Verde en Trabajo activo («¡A ENTRENAR!») y Rojo en Descanso (personalizables en Apariencia).","Animación inteligente: Durante Trabajo activo el GIF 3D se anima dentro del anillo; durante Preparación, Descansos o Pausa queda congelado en la Posición A (postura inicial) para que te prepares con claridad.","Controles en vivo: Pausa/Reanuda (⏯), Salta al siguiente intervalo (⏭), Reinicia (🔄) o activa/silencia los pitidos (🔊) y el asistente de voz (🗣️) sin detener la rutina.","Control Multimedia y TV Cast: Controla tu música (anterior, play/pausa, siguiente y volumen deslizando verticalmente) o envía la pantalla a tu Smart TV con audio continuo sin cortes.","Funcionamiento con pantalla bloqueada: Gracias al Servicio en Segundo Plano, el temporizador y las indicaciones por voz nunca se detienen aunque apagues la pantalla o cambies de aplicación."]},{id:"and-compartir",badge:"App Android · 5",icon:"🔄",title:"Compartir e Importar entre Web, WhatsApp y Celular",summary:"Envía rutinas completas con tarjeta visual + archivo .wkt adjunto.",steps:["Desde la App Android a WhatsApp: Toca el icono de compartir en cualquier rutina y elige «Compartir tarjeta y .wkt (WhatsApp)». Se enviará en un solo paso la tarjeta visual PNG con las miniaturas 3D + el archivo .wkt + el texto resumen con iconos.","Recibir un archivo .wkt en el celular: Simplemente toca el archivo .wkt en WhatsApp o en tu carpeta de Descargas (o usa «⋮ → Importar rutina (.wkt)») y se importará con todos sus tiempos y animaciones GIF."]}]},en:{langCode:"en",title:"User Manual",subtitle:`Complete step-by-step guide for ${Pt} (Web) and Android App`,printBtn:"Print / PDF",printBtnShort:"PDF",printTitle:"Print or save the complete manual as PDF",webTab:"Web App Manual",androidTab:"Android App Manual",sectionsWord:"sections",searchPlaceholder:"🔍 Search manual (e.g. 3D GIF, save to PC, WhatsApp, voice, timers)...",noResults:i=>`No sections found for "${i}".`,tipLabel:"Tip:",footerText:`${Pt} & Android App • Compatible with`,footerCompat:"files and 3D GIFs",understoodBtn:"Got it",printWebHeading:`Part 1 · Web Application Manual (${Pt})`,printAndroidHeading:"Part 2 · Android Application Manual",printFooterNote:`${Pt} — ${pn}`,webSections:[{id:"web-inicio",badge:"Step 1",icon:"🚀",title:"Home Screen and Getting Started",summary:"Create a routine from scratch, open a .wkt file from your PC, explore examples, or download the Android App.",steps:["Click «+ New Routine» to open the editor with a blank template ready to configure.","Click «Open .wkt file» to load a routine previously saved anywhere on your computer or received via WhatsApp.","Click «Download Android App (.apk)» if you want to install the native app on your Android phone or tablet.","At the bottom of the home screen, click any sample routine (Classic Tabata, Boxing Rounds, or Full Body HIIT) to preview or edit it."],tip:"In the top-right corner you always have the Language selector with country flags and the «📖 Manual» button."},{id:"web-rutina",badge:"Step 2",icon:"📋",title:"Routine Settings and Name Validation",summary:"Configure the required name, author, category, sport, global cycles, and preparation countdown.",steps:["Routine Name (* Required): When creating a new routine, the field starts blank with the hint «e.g. HIIT / Tabata».","Validation before saving: If you try to save, preview, or share without a routine name, the field highlights in red and focuses automatically.","Author / Coach, Category, and Sport: Classify your workouts (e.g. Fitness, HIIT, Boxing, Strength) so you can filter them later in the Android App.","Global Cycles & Rest Between Cycles: Define how many times the entire circuit repeats and, when using more than 1 cycle, set the rest interval between cycles.","Preparation (sec): Initial amber countdown before starting the first exercise (5 seconds by default, or 0 to start immediately).","Multi-routine files: When opening a .wkt file exported from Android containing multiple routines, a top selector lets you switch between them while preserving all routines on save.","Live Metrics Bar: Displays Total Time, net Work Time (TUT), cumulative Rest, and Total Rounds in real time."]},{id:"web-ejercicios",badge:"Step 3",icon:"💪",title:"Exercise List, Rounds, and Intervals",summary:"Configure each exercise with its large GIF thumbnail, rounds, work duration, and rest periods.",steps:["Each card shows a large GIF thumbnail (96×96 / 112×112 px) on the left so you can clearly see the 3D exercise animation.","Rounds: Number of sets to perform for that exercise before moving to the next one.","Work (sec): Active work duration for each set (green).","Round Rest (sec): Rest between consecutive sets of the same exercise (red).","Final Rest (sec): Rest after completing all rounds of this exercise before starting the next exercise (amber).","Use the top-right buttons on each card to move up (↑), move down (↓), duplicate (📋), or delete (🗑️). Repeating exercise names is supported."]},{id:"web-catalogo-3d",badge:"Step 4",icon:"🎨",title:"40-GIF Catalog, 3D GIF Editor, and Save As New Name",summary:"Pick from 40 3D animations, customize any catalog GIF under a new name, or generate any exercise from scratch.",steps:["Pick from Catalog (40 exercises): Click the exercise thumbnail or «📚 GIF Catalog». Search by name or category and click any card to assign it.","Edit a Catalog GIF and save with a new name: Click «✏️ Edit 3D GIF / Rename» on the exercise (or «✏️ Edit 3D» under any catalog card) to open the 3D Editor preloaded with that animation.","In «🏷️ Save GIF / Exercise as:», enter the new name you want to assign (e.g. «Jump Squat» or «Diamond Push-ups»).","Customize Base Posture (Standing, Supine, Prone, Plank, Quadruped, Seated), Equipment (Dumbbells, Barbell, Kettlebell, Box, Gloves, Mat), Camera Angle, Speed, and Torso/Arms/Legs angles in Pose A (Start) and Pose B (End).","Generate any new exercise from text: Type any exercise in «✨ Base movement / Description» (e.g. «Alternating dead bug», «Single-leg glute bridge») and click «Generate pose».","Click «🎨 Save as ... and apply» to apply the GIF to the exercise and save it in «⭐ My Personal Catalog» inside the Catalog tab."],tip:"Enable «Move both arms identically (symmetric)» or «Move both legs identically» to edit bilateral movements in half the time."},{id:"web-guardar-gif-pc",badge:"Step 5",icon:"💾",title:"Save GIFs to Your PC to Build Your Own Catalog",summary:"Choose any folder on your computer to save each .gif file and reload them whenever you need.",steps:["On any exercise with an assigned GIF, click «💾 Save GIF to PC...» (also available as «💾 To PC» on catalog cards or inside the 3D Editor).","Your operating system's native «Save As...» dialog opens so you can freely choose the destination folder and .gif filename.","This lets you organize your own GIF folders on disk by muscle group or workout style.","To reuse a saved GIF from your PC in any routine, open the GIF selector and click the green «📂 Load GIF from a PC folder» button."]},{id:"web-guardar-whatsapp",badge:"Step 6",icon:"📲",title:"Save Routine (.wkt), Preview, and Share on WhatsApp",summary:"Save .wkt files to any folder and share them on WhatsApp with a visual card and icons.",steps:["Save Local (.wkt): Click «Save Local» in the editor top bar (or «Download (.wkt)» in Preview). The native «Save As...» dialog lets you pick the exact folder.","Preview (👁️): Shows the summary card with the Work vs. Rest ratio chart and the full exercise list with large GIF thumbnails.","Share via WhatsApp from PC: Clicking the green «Share WhatsApp» button automatically generates the Visual Card (.png) with 3D thumbnails and copies it to your clipboard.","In the WhatsApp modal you can: 1) Paste the visual card in chat with Ctrl + V (or save it as .png), 2) Save the .wkt file to attach to the chat, and 3) Click «Open WhatsApp with message» to send the summary with all icons and interactive link."]}],androidSections:[{id:"and-lista",badge:"Android App · 1",icon:"📱",title:"Main Routines Screen and Filters",summary:"Organize, search, favorite, and start your routines with a single tap.",steps:["Use the top search bar to find any routine by name, category, sport, or author.","Tap the horizontal filters (All, Favorites ⭐, HIIT, Tabata, Boxing, Strength) to narrow your routine list.","On each routine card, tap «▶ Start» to launch the timer, «⭐» to favorite, «✏️» to edit, «📋» to duplicate, «📤» to share, or «🗑️» to delete.","Tap the streak badge («🔥 Xd») in the top-right corner to view your workout stats and completed history."]},{id:"and-menu",badge:"Android App · 2",icon:"⚙️",title:"General Menu (⋮ Top-Right Corner)",summary:"Access Statistics, Import/Export .wkt, Web Studio, Appearance, Language/Voice, and this Manual.",steps:["🔥 Stats & Streak: Review your consecutive training days and history of completed sessions.","📥 Import routine (.wkt): Load any .wkt file created in the Web Studio or received on WhatsApp.","📤 Export routine (.wkt): Select one or multiple routines at once to export or back up.",`🌐 Open Web Studio: Launches ${pn} directly in your browser.`,"🎨 Appearance & Colors: Pick from Classic, Cyberpunk, Fire & Ice, or High Contrast themes, customize each phase color, and switch between Accent (AMOLED) or Full-Screen Immersive mode.","🗣️ Language & Voice Coach: Switch between all 7 languages with country flags and tap «🔊 Test» to preview the coach's voice.","📖 User Manual: Opens this complete step-by-step guide inside the Android app in your selected language."]},{id:"and-editor",badge:"Android App · 3",icon:"✏️",title:"Mobile Routine Editor and Time Wheel",summary:"Adjust intervals with the circular wheel picker, quick chips, and 3D GIF catalog.",steps:["Tap the floating «+» button on the main screen to create a new routine or «✏️» on an existing one.","Circular Time Picker (TimeWheelPicker): Scroll hours, minutes, and seconds, or tap the quick preset chips (0s, 10s, 15s, 30s, 45s, 1m) for instant setup.","«No rest» button: Tap it (or swipe the rest card horizontally) to set rest time to 00:00.","Exercise GIF Thumbnail: Tap the image box next to the exercise name to pick any of the 40 3D catalog GIFs or upload a GIF/image from your phone gallery."]},{id:"and-timer",badge:"Android App · 4",icon:"⏱️",title:"Active Timer, Voice, Music, and Background Mode",summary:"Train with voice cues, phase color coding, music controls, and uninterrupted background execution.",steps:["Automatic phase color coding (Classic theme): Amber for Prepare, Green for Active Work, and Red for Rest (fully customizable in Appearance).","Smart animation: During active Work the 3D GIF animates inside the timer ring; during Prepare, Rest, or Pause it freezes on Pose A (starting posture) so you can get ready clearly.","Live controls: Pause/Resume (⏯), Skip to next interval (⏭), Restart (🔄), or toggle beeps (🔊) and voice cues (🗣️) without stopping the workout.","Media Controls & TV Cast: Control your music player (previous, play/pause, next, and vertical volume slider) or cast your screen to a Smart TV with smooth, glitch-free audio.","Screen-off background service: Thanks to the Foreground Service, the timer and voice cues keep running accurately even if you lock the screen or switch apps."]},{id:"and-compartir",badge:"Android App · 5",icon:"🔄",title:"Share and Import Across Web, WhatsApp, and Phone",summary:"Send complete routines with a visual PNG card + attached .wkt file.",steps:["From Android App to WhatsApp: Tap Share on any routine card and select «Share card & .wkt (WhatsApp)». In one step it sends the visual PNG card with 3D thumbnails + the .wkt file + formatted text summary.","Receive a .wkt file on your phone: Tap the .wkt file in WhatsApp or your Downloads folder (or use «⋮ → Import routine (.wkt)») to import all intervals and GIF animations automatically."]}]},pt:{langCode:"pt",title:"Manual de Instruções",subtitle:`Guia completo passo a passo do ${Pt} (Web) e App Android`,printBtn:"Imprimir / PDF",printBtnShort:"PDF",printTitle:"Imprimir ou salvar o manual completo em PDF",webTab:"Manual App Web",androidTab:"Manual App Android",sectionsWord:"seções",searchPlaceholder:"🔍 Buscar no manual (ex. GIF 3D, salvar no PC, WhatsApp, voz, tempos)...",noResults:i=>`Nenhuma seção encontrada para "${i}".`,tipLabel:"Dica:",footerText:`${Pt} & App Android • Compatível com arquivos`,footerCompat:"e GIFs 3D",understoodBtn:"Entendido",printWebHeading:`Parte 1 · Manual do Aplicativo Web (${Pt})`,printAndroidHeading:"Parte 2 · Manual do Aplicativo Android",printFooterNote:`${Pt} — ${pn}`,webSections:[{id:"web-inicio",badge:"Passo 1",icon:"🚀",title:"Tela Inicial e Primeiros Passos",summary:"Crie uma rotina do zero, abra um arquivo .wkt do seu PC, explore exemplos ou baixe o App Android.",steps:["Clique em «+ Nova Rotina» para abrir o editor com um modelo em branco pronto para configurar.","Clique em «Abrir arquivo .wkt» para carregar uma rotina salva anteriormente no seu computador ou recebida pelo WhatsApp.","Clique em «Baixar App Android (.apk)» para instalar o aplicativo nativo no seu celular ou tablet Android.","Na parte inferior da tela inicial, clique em qualquer rotina de exemplo (Tabata Clássico, Rounds de Boxe ou HIIT Full Body) para visualizar ou editar."],tip:"No canto superior direito você sempre encontra o seletor de Idioma com bandeiras e o botão «📖 Manual»."},{id:"web-rutina",badge:"Passo 2",icon:"📋",title:"Configurar Dados da Rotina e Validação de Nome",summary:"Defina o nome obrigatório, autor, categoria, esporte, ciclos globais e tempo de preparação.",steps:["Nome da Rotina (* Obrigatório): Ao criar uma nova rotina, o campo começa em branco com a sugestão «Ex: HIIT / Tabata».","Validação antes de salvar: Se tentar salvar, visualizar ou compartilhar sem informar o nome da rotina, o campo ficará destacado em vermelho automaticamente.","Autor / Treinador, Categoria e Esporte: Permitem classificar seus treinos (ex. Fitness, HIIT, Boxe, Força) para filtrá-los depois no App Android.","Ciclos Globais e Pausa entre Ciclos: Defina quantas vezes o circuito inteiro se repetirá e, com mais de 1 ciclo, ajuste o descanso entre cada ciclo.","Preparação (seg): Contagem regressiva inicial em âmbar antes do primeiro exercício (5 segundos por padrão, ou 0 para iniciar imediatamente).","Arquivos com várias rotinas: Ao abrir um arquivo .wkt exportado do Android com várias rotinas, um seletor superior permite alternar entre elas mantendo todas ao salvar.","Barra de Métricas: Exibe em tempo real o Tempo Total, Trabalho líquido (TUT), Descanso acumulado e Total de Séries."]},{id:"web-ejercicios",badge:"Passo 3",icon:"💪",title:"Lista de Exercícios, Séries e Tempos",summary:"Configure cada exercício com miniatura GIF grande, séries, trabalho e descansos.",steps:["Cada cartão exibe à esquerda uma miniatura GIF grande (96×96 / 112×112 px) para visualizar claramente a animação 3D do exercício.","Séries: Quantidade de rounds desse exercício antes de avançar para o próximo.","Trabalho (seg): Duração ativa de cada série (verde).","Pausa Séries (seg): Descanso entre séries consecutivas do mesmo exercício (vermelho).","Pausa Final (seg): Descanso ao concluir todas as séries antes do próximo exercício (âmbar).","Use os botões no canto superior direito do cartão para mover acima (↑), abaixo (↓), duplicar (📋) ou excluir (🗑️). É permitido repetir nomes de exercícios."]},{id:"web-catalogo-3d",badge:"Passo 4",icon:"🎨",title:"Catálogo de 40 GIFs, Editor GIF 3D e Salvar com Outro Nome",summary:"Escolha entre 40 animações 3D, personalize qualquer GIF do catálogo com outro nome ou crie qualquer exercício do zero.",steps:["Escolher do Catálogo (40 exercícios): Clique na miniatura do exercício ou em «📚 Catálogo GIFs». Busque por nome ou categoria e clique no cartão desejado.","Editar um GIF do Catálogo e salvar com outro nome: Clique em «✏️ Editar GIF 3D / Renomear» no exercício (ou «✏️ Editar 3D» no catálogo) para abrir o Editor 3D já carregado.","No campo «🏷️ Salvar GIF / Exercício com o nome:», digite o novo nome desejado (ex. «Agachamento com Salto» ou «Flexão Diamante»).","Personalize Postura base (Em pé, Deitado, Prancha, 4 apoios, Sentado), Equipamento (Halteres, Barra, Kettlebell, Caixa, Luvas, Colchonete), Ângulo da Câmera, Velocidade e ângulos na Pose A (Início) e Pose B (Fim).","Criar exercício por texto: Digite qualquer descrição em «✨ Movimento base / Descrição» e clique em «Gerar pose».","Clique em «🎨 Salvar como ... e aplicar» para aplicar o GIF ao exercício e salvá-lo em «⭐ Meu Catálogo Pessoal»."],tip:"Ative «Mover ambos os braços iguais (simétrico)» ou «Mover ambas as pernas iguais» para editar exercícios bilaterais na metade do tempo."},{id:"web-guardar-gif-pc",badge:"Passo 5",icon:"💾",title:"Salvar GIFs no PC para Montar seu Próprio Catálogo",summary:"Escolha em qual pasta do computador salvar cada arquivo .gif e carregue-os quando quiser.",steps:["Em qualquer exercício com GIF, clique em «💾 Salvar GIF no PC...» (também disponível nos cartões do catálogo e dentro do Editor 3D).","A janela nativa «Salvar como...» do sistema será aberta para você escolher livremente a pasta e o nome do arquivo .gif.","Assim você pode organizar suas próprias pastas de GIFs no computador por grupo muscular ou treino.","Para reutilizar um GIF salvo no PC em qualquer rotina, abra o seletor de GIF e clique no botão verde «📂 Carregar GIF de uma pasta do PC»."]},{id:"web-guardar-whatsapp",badge:"Passo 6",icon:"📲",title:"Salvar Rotina (.wkt), Pré-visualização e WhatsApp",summary:"Salve arquivos .wkt na pasta desejada e compartilhe no WhatsApp com cartão visual e ícones.",steps:["Salvar Local (.wkt): Clique em «Salvar Local» na barra superior (ou «Baixar (.wkt)» na Pré-visualização) e escolha a pasta no diálogo «Salvar como...».","Pré-visualização (👁️): Mostra o cartão resumo com o gráfico Trabalho vs. Descanso e a lista completa de exercícios com miniaturas GIF grandes.","Compartilhar pelo WhatsApp no PC: Ao clicar em «Compartilhar WhatsApp», o Cartão Visual (.png) com miniaturas 3D é gerado e copiado automaticamente para a área de transferência.","Na janela do WhatsApp você pode: 1) Colar o cartão no chat com Ctrl + V (ou salvar como .png), 2) Salvar o arquivo .wkt para anexar, e 3) Clicar em «Abrir WhatsApp com a mensagem» para enviar o resumo com ícones e link interativo."]}],androidSections:[{id:"and-lista",badge:"App Android · 1",icon:"📱",title:"Tela Principal de Rotinas e Filtros",summary:"Organize, busque, marque favoritas e inicie suas rotinas com um toque.",steps:["Use a barra de busca superior para encontrar qualquer rotina por nome, categoria, esporte ou autor.","Toque nos filtros horizontais (Todas, Favoritas ⭐, HIIT, Tabata, Boxe, Força) para filtrar a lista.","Em cada cartão toque em «▶ Iniciar» para começar o timer, «⭐» para favoritar, «✏️» para editar, «📋» para duplicar, «📤» para compartilhar ou «🗑️» para excluir.","Toque no selo de sequência («🔥 Xd») no canto superior direito para ver suas estatísticas e histórico."]},{id:"and-menu",badge:"App Android · 2",icon:"⚙️",title:"Menu Geral (⋮ Canto Superior Direito)",summary:"Acesse Estatísticas, Importar/Exportar .wkt, Estúdio Web, Aparência, Idioma/Voz e este Manual.",steps:["🔥 Estatísticas e Sequência: Veja seus dias consecutivos de treino e o histórico de sessões concluídas.","📥 Importar rotina (.wkt): Carregue no App qualquer arquivo .wkt criado na Web ou recebido no WhatsApp.","📤 Exportar rotina (.wkt): Selecione uma ou várias rotinas para exportar ou fazer backup.",`🌐 Abrir Estúdio Web: Abre ${pn} diretamente no navegador.`,"🎨 Aparência e Cores: Escolha entre Clássico, Cyberpunk, Fogo e Gelo ou Alto Contraste, personalize as cores de cada fase e alterne entre Modo Acentos (AMOLED) ou Tela Cheia Imersiva.","🗣️ Idioma e Assistente de Voz: Alterne entre os 7 idiomas com bandeiras e toque em «🔊 Testar» para ouvir a voz do treinador.","📖 Manual de Instruções: Abre este guia completo passo a passo dentro do aplicativo no idioma selecionado."]},{id:"and-editor",badge:"App Android · 3",icon:"✏️",title:"Editor de Rotinas no Celular e Roda de Tempo",summary:"Ajuste tempos com o seletor circular, atalhos rápidos e catálogo de GIFs 3D.",steps:["Toque no botão flutuante «+» para criar uma nova rotina ou no ícone «✏️» para editar uma existente.","Seletor Circular de Tempo: Deslize horas, minutos e segundos, ou toque nos chips rápidos (0s, 10s, 15s, 30s, 45s, 1m) para configurar em um instante.","Botão «Sem descanso»: Toque nele (ou deslize o cartão de descanso) para definir a pausa em 00:00.","Miniatura GIF do Exercício: Toque no quadro de imagem à esquerda do nome para escolher um dos 40 GIFs 3D ou enviar um GIF/imagem da galeria do celular."]},{id:"and-timer",badge:"App Android · 4",icon:"⏱️",title:"Temporizador Ativo, Voz, Música e Segundo Plano",summary:"Treine com avisos de voz, cores por fase, controle de música e execução contínua.",steps:["Código de cores automático (tema Clássico): Âmbar em Preparação, Verde em Trabalho ativo e Vermelho em Descanso (personalizáveis em Aparência).","Animação inteligente: Durante o Trabalho ativo o GIF 3D fica animado no anel; durante Preparação, Descansos ou Pausa ele congela na Posição A (postura inicial) para você se preparar.","Controles ao vivo: Pausar/Retomar (⏯), Pular intervalo (⏭), Reiniciar (🔄) ou ativar/silenciar bipes (🔊) e voz (🗣️) sem parar o treino.","Controle de Mídia e TV Cast: Controle sua música (anterior, play/pausa, próxima e volume vertical) ou transmita a tela para a Smart TV com áudio limpo e sem cortes.","Segundo plano com tela bloqueada: O Serviço em Segundo Plano mantém o cronômetro e as instruções por voz funcionando com precisão mesmo com a tela apagada."]},{id:"and-compartir",badge:"App Android · 5",icon:"🔄",title:"Compartilhar e Importar entre Web, WhatsApp e Celular",summary:"Envie rotinas completas com cartão visual PNG + arquivo .wkt anexo.",steps:["Do App Android para o WhatsApp: Toque em Compartilhar em qualquer rotina e escolha «Compartilhar cartão e .wkt (WhatsApp)». Envia de uma só vez a imagem PNG com miniaturas 3D + o arquivo .wkt + texto formatado.","Receber um arquivo .wkt no celular: Toque no arquivo .wkt no WhatsApp ou na pasta Downloads (ou use «⋮ → Importar rotina (.wkt)») para importar todos os tempos e animações GIF."]}]},fr:{langCode:"fr",title:"Manuel d'Utilisation",subtitle:`Guide complet étape par étape pour ${Pt} (Web) et l'App Android`,printBtn:"Imprimer / PDF",printBtnShort:"PDF",printTitle:"Imprimer ou enregistrer le manuel complet en PDF",webTab:"Manuel App Web",androidTab:"Manuel App Android",sectionsWord:"sections",searchPlaceholder:"🔍 Rechercher dans le manuel (ex. GIF 3D, enregistrer sur PC, WhatsApp, voix)...",noResults:i=>`Aucune section trouvée pour « ${i} ».`,tipLabel:"Astuce :",footerText:`${Pt} & App Android • Compatible avec les fichiers`,footerCompat:"et les GIFs 3D",understoodBtn:"Compris",printWebHeading:`Partie 1 · Manuel de l'Application Web (${Pt})`,printAndroidHeading:"Partie 2 · Manuel de l'Application Android",printFooterNote:`${Pt} — ${pn}`,webSections:[{id:"web-inicio",badge:"Étape 1",icon:"🚀",title:"Écran d'Accueil et Premiers Pas",summary:"Créez une routine de zéro, ouvrez un fichier .wkt depuis votre PC, explorez les exemples ou téléchargez l'App Android.",steps:["Cliquez sur « + Nouvelle Routine » pour ouvrir l'éditeur avec un modèle vierge prêt à être configuré.","Cliquez sur « Ouvrir un fichier .wkt » pour charger une routine enregistrée sur votre ordinateur ou reçue sur WhatsApp.","Cliquez sur « Télécharger l'App Android (.apk) » pour installer l'application native sur votre téléphone ou tablette Android.","En bas de l'accueil, cliquez sur l'une des routines d'exemple (Tabata Classique, Rounds de Boxe ou HIIT Full Body) pour la prévisualiser ou la modifier."],tip:"En haut à droite, le sélecteur de Langue avec drapeaux et le bouton « 📖 Manuel » restent toujours accessibles."},{id:"web-rutina",badge:"Étape 2",icon:"📋",title:"Paramètres de la Routine et Validation du Nom",summary:"Définissez le nom obligatoire, l'auteur, la catégorie, le sport, les cycles globaux et le temps de préparation.",steps:["Nom de la Routine (* Obligatoire) : Lors de la création, le champ est vide avec la suggestion « Ex. : HIIT / Tabata ».","Validation avant enregistrement : Si vous tentez d'enregistrer, prévisualiser ou partager sans nom, le champ s'encadre en rouge automatiquement.","Auteur / Coach, Catégorie et Sport : Classez vos séances (ex. Fitness, HIIT, Boxe, Force) pour les filtrer ensuite dans l'App Android.","Cycles Globaux et Repos entre Cycles : Définissez le nombre de répétitions du circuit complet et, au-delà de 1 cycle, le temps de repos entre les cycles.","Préparation (sec) : Compte à rebours initial en ambre avant le premier exercice (5 secondes par défaut, ou 0 pour démarrer immédiatement).","Fichiers multi-routines : Lors de l'ouverture d'un .wkt contenant plusieurs routines exportées d'Android, un sélecteur en haut permet de naviguer entre elles sans en perdre aucune.","Barre de Métriques : Affiche en direct le Temps Total, le Travail net (TUT), le Repos cumulé et le Total des Séries."]},{id:"web-ejercicios",badge:"Étape 3",icon:"💪",title:"Liste des Exercices, Séries et Durées",summary:"Configurez chaque exercice avec sa grande miniature GIF, ses séries, son travail et ses repos.",steps:["Chaque carte affiche à gauche une grande miniature GIF (96×96 / 112×112 px) montrant clairement l'animation 3D.","Séries : Nombre de répétitions de l'exercice avant de passer au suivant.","Travail (sec) : Durée active de chaque série (vert).","Repos Séries (sec) : Pause entre deux séries consécutives du même exercice (rouge).","Repos Final (sec) : Pause après toutes les séries avant l'exercice suivant (ambre).","Utilisez les boutons en haut à droite de chaque carte pour monter (↑), descendre (↓), dupliquer (📋) ou supprimer (🗑️). Les noms d'exercices répétés sont autorisés."]},{id:"web-catalogo-3d",badge:"Étape 4",icon:"🎨",title:"Catalogue de 40 GIFs, Éditeur GIF 3D et Enregistrer Sous",summary:"Choisissez parmi 40 animations 3D, modifiez n'importe quel GIF du catalogue sous un nouveau nom ou créez un exercice de zéro.",steps:["Choisir dans le Catalogue (40 exercices) : Cliquez sur la miniature ou sur « 📚 Catalogue GIFs », cherchez par nom ou catégorie et cliquez sur une carte.","Modifier un GIF du Catalogue sous un autre nom : Cliquez sur « ✏️ Éditer GIF 3D / Renommer » (ou « ✏️ Éditer 3D » dans le catalogue) pour ouvrir l'Éditeur 3D préchargé.","Dans « 🏷️ Enregistrer le GIF / Exercice sous le nom : », saisissez le nouveau nom souhaité (ex. « Squat Sauté » ou « Pompes Diamant »).","Personnalisez la Posture de base (Debout, Sur le dos, Sur le ventre, Planche, 4 appuis, Assis), l'Équipement (Haltères, Barre, Kettlebell, Box, Gants, Tapis), la Caméra, la Vitesse et les angles Pose A / Pose B.","Créer un exercice à partir d'un texte : Saisissez une description dans « ✨ Mouvement de base / Description » puis cliquez sur « Générer pose ».","Cliquez sur « 🎨 Enregistrer sous ... et appliquer » pour l'appliquer à l'exercice et l'ajouter à « ⭐ Mon Catalogue Personnel »."],tip:"Activez « Bouger les deux bras à l'identique (symétrique) » ou « Bouger les deux jambes à l'identique » pour éditer deux fois plus vite."},{id:"web-guardar-gif-pc",badge:"Étape 5",icon:"💾",title:"Enregistrer les GIFs sur votre PC pour Créer votre Catalogue",summary:"Choisissez le dossier sur votre ordinateur pour sauvegarder chaque fichier .gif et les recharger à volonté.",steps:["Sur tout exercice ayant un GIF, cliquez sur « 💾 Enregistrer le GIF sur PC... » (également disponible dans le catalogue et l'Éditeur 3D).","La fenêtre native « Enregistrer sous... » s'ouvre pour choisir librement le dossier et le nom du fichier .gif.","Organisez ainsi vos propres dossiers de GIFs par groupe musculaire ou type d'entraînement.","Pour réutiliser un GIF stocké sur votre PC, ouvrez le sélecteur de GIF et cliquez sur « 📂 Charger un GIF depuis un dossier du PC »."]},{id:"web-guardar-whatsapp",badge:"Étape 6",icon:"📲",title:"Enregistrer (.wkt), Aperçu et Partage WhatsApp",summary:"Enregistrez vos fichiers .wkt dans le dossier choisi et partagez-les sur WhatsApp avec carte visuelle et icônes.",steps:["Enregistrer localement (.wkt) : Cliquez sur « Enregistrer Local » (ou « Télécharger (.wkt) » dans l'Aperçu) et choisissez le dossier de destination.","Aperçu (👁️) : Affiche la carte récapitulative avec le ratio Travail vs. Repos et la liste complète des exercices avec grandes miniatures GIF.","Partager par WhatsApp depuis le PC : Cliquez sur « Partager WhatsApp » pour générer la Carte Visuelle (.png) avec miniatures 3D et la copier dans le presse-papiers.","Dans la fenêtre WhatsApp : 1) Collez la carte avec Ctrl + V (ou sauvegardez-la en .png), 2) Enregistrez le fichier .wkt pour le joindre, et 3) Cliquez sur « Ouvrir WhatsApp avec le message » pour envoyer le résumé complet."]}],androidSections:[{id:"and-lista",badge:"App Android · 1",icon:"📱",title:"Écran Principal des Routines et Filtres",summary:"Organisez, recherchez, mettez en favori et démarrez vos routines en un geste.",steps:["Utilisez la barre de recherche en haut pour trouver une routine par nom, catégorie, sport ou auteur.","Touchez les filtres horizontaux (Toutes, Favoris ⭐, HIIT, Tabata, Boxe, Force) pour filtrer votre liste.","Sur chaque carte, touchez « ▶ Démarrer » pour lancer le chrono, « ⭐ » pour les favoris, « ✏️ » pour modifier, « 📋 » pour dupliquer, « 📤 » pour partager ou « 🗑️ » pour supprimer.","Touchez le badge de série (« 🔥 Xj ») en haut à droite pour consulter vos statistiques et votre historique."]},{id:"and-menu",badge:"App Android · 2",icon:"⚙️",title:"Menu Général (⋮ En Haut à Droite)",summary:"Accédez aux Statistiques, Importer/Exporter .wkt, Studio Web, Apparence, Langue/Voix et ce Manuel.",steps:["🔥 Statistiques et Série : Consultez vos jours consécutifs d'entraînement et l'historique des séances terminées.","📥 Importer routine (.wkt) : Chargez dans l'App tout fichier .wkt créé sur le Web ou reçu sur WhatsApp.","📤 Exporter routine (.wkt) : Sélectionnez une ou plusieurs routines pour les exporter ou sauvegarder.",`🌐 Ouvrir le Studio Web : Ouvre ${pn} directement dans le navigateur.`,"🎨 Apparence et Couleurs : Choisissez entre Classique, Cyberpunk, Feu et Glace ou Contraste Élevé, personnalisez chaque phase et passez du Mode Accents (AMOLED) au Plein Écran Immersif.","🗣️ Langue et Coach Vocal : Choisissez parmi les 7 langues avec drapeaux et appuyez sur « 🔊 Tester » pour écouter la voix.","📖 Manuel d'Utilisation : Ouvre ce guide complet étape par étape dans la langue sélectionnée."]},{id:"and-editor",badge:"App Android · 3",icon:"✏️",title:"Éditeur Mobile et Molette de Temps",summary:"Réglez les durées avec la molette circulaire, les raccourcis rapides et le catalogue de GIFs 3D.",steps:["Appuyez sur le bouton flottant « + » pour créer une routine ou sur « ✏️ » pour en modifier une.","Sélecteur Circulaire (TimeWheelPicker) : Faites défiler heures, minutes et secondes, ou touchez les puces rapides (0s, 10s, 15s, 30s, 45s, 1m).","Bouton « Sans repos » : Touchez-le (ou balayez la carte de repos) pour mettre la pause à 00:00.","Miniature GIF de l'Exercice : Touchez le cadre d'image à gauche du nom pour choisir parmi les 40 GIFs 3D ou importer un GIF/image depuis votre galerie."]},{id:"and-timer",badge:"App Android · 4",icon:"⏱️",title:"Chronomètre Actif, Voix, Musique et Arrière-Plan",summary:"Entraînez-vous avec annonces vocales, couleurs par phase, contrôle musical et service continu.",steps:["Code couleur automatique (thème Classique) : Ambre en Préparation, Vert en Travail actif et Rouge en Repos (personnalisable dans Apparence).","Animation intelligente : Pendant le Travail actif, le GIF 3D s'anime dans l'anneau ; en Préparation, Repos ou Pause, il reste figé en Position A (posture de départ).","Contrôles en direct : Pause/Reprendre (⏯), Intervalle suivant (⏭), Redémarrer (🔄), activer/couper les bips (🔊) et la voix (🗣️) en direct.","Contrôle Média et Cast TV : Pilotez votre musique (précédent, lecture/pause, suivant et volume vertical) ou diffusez sur votre Smart TV avec un audio fluide sans coupures.","Fonctionnement écran verrouillé : Le Service en Arrière-Plan maintient le chrono et la voix actifs avec précision même écran éteint."]},{id:"and-compartir",badge:"App Android · 5",icon:"🔄",title:"Partager et Importer entre Web, WhatsApp et Mobile",summary:"Envoyez des routines complètes avec carte visuelle PNG + fichier .wkt joint.",steps:["Depuis l'App Android vers WhatsApp : Touchez Partager sur une routine et choisissez « Partager carte et .wkt (WhatsApp) » pour envoyer en une fois l'image PNG 3D + le fichier .wkt + le résumé.","Recevoir un fichier .wkt sur mobile : Touchez simplement le fichier .wkt dans WhatsApp ou Téléchargements (ou via « ⋮ → Importer routine (.wkt) ») pour tout importer automatiquement."]}]},de:{langCode:"de",title:"Benutzerhandbuch",subtitle:`Vollständige Schritt-für-Schritt-Anleitung für ${Pt} (Web) & Android-App`,printBtn:"Drucken / PDF",printBtnShort:"PDF",printTitle:"Vollständiges Handbuch drucken oder als PDF speichern",webTab:"Web-App Handbuch",androidTab:"Android-App Handbuch",sectionsWord:"Abschnitte",searchPlaceholder:"🔍 Im Handbuch suchen (z. B. 3D-GIF, auf PC speichern, WhatsApp, Stimme)...",noResults:i=>`Keine Abschnitte für „${i}“ gefunden.`,tipLabel:"Tipp:",footerText:`${Pt} & Android-App • Kompatibel mit`,footerCompat:"Dateien & 3D-GIFs",understoodBtn:"Verstanden",printWebHeading:`Teil 1 · Handbuch der Web-App (${Pt})`,printAndroidHeading:"Teil 2 · Handbuch der Android-App",printFooterNote:`${Pt} — ${pn}`,webSections:[{id:"web-inicio",badge:"Schritt 1",icon:"🚀",title:"Startseite und Erste Schritte",summary:"Erstelle eine Routine von Grund auf, öffne eine .wkt-Datei vom PC, teste Beispiele oder lade die Android-App herunter.",steps:["Klicke auf «+ Neue Routine», um den Editor mit einer leeren Vorlage zu öffnen.","Klicke auf «.wkt-Datei öffnen», um eine zuvor gespeicherte oder per WhatsApp erhaltene Routine zu laden.","Klicke auf «Android-App herunterladen (.apk)», um die native App auf deinem Android-Smartphone oder -Tablet zu installieren.","Unten auf der Startseite kannst du Beispielroutinen (Klassisches Tabata, Boxrunden, Full-Body HIIT) direkt ansehen oder bearbeiten."],tip:"Oben rechts findest du jederzeit die Sprachauswahl mit Länderflaggen sowie die Schaltfläche «📖 Anleitung»."},{id:"web-rutina",badge:"Schritt 2",icon:"📋",title:"Routinedaten und Namensprüfung",summary:"Lege den Pflichtnamen, Autor, Kategorie, Sportart, globale Zyklen und Vorbereitungszeit fest.",steps:["Routinename (* Pflichtfeld): Beim Erstellen einer neuen Routine ist das Feld leer mit dem Hinweis «z. B. HIIT / Tabata».","Prüfung vor dem Speichern: Fehlt der Routinename beim Speichern, Vorschau oder Teilen, wird das Feld rot hervorgehoben und fokussiert.","Autor / Trainer, Kategorie & Sportart: Ordne deine Workouts (z. B. Fitness, HIIT, Boxen, Kraft), um sie später in der Android-App zu filtern.","Globale Zyklen & Zykluspause: Bestimme, wie oft der gesamte Zirkel wiederholt wird, und stelle bei mehr als 1 Zyklus die Pause dazwischen ein.","Vorbereitung (Sek): Bernsteinfarbener Start-Countdown vor der ersten Übung (Standard 5 Sekunden oder 0 für Sofortstart).","Dateien mit mehreren Routinen: Öffnest du eine aus Android exportierte .wkt-Datei mit mehreren Routinen, erlaubt eine Auswahlleiste oben den Wechsel, ohne andere Routinen zu verlieren.","Live-Metrikleiste: Zeigt Gesamtzeit, reine Trainingszeit (TUT), Gesamtpause und Gesamtrunden in Echtzeit."]},{id:"web-ejercicios",badge:"Schritt 3",icon:"💪",title:"Übungsliste, Runden und Zeiten",summary:"Konfiguriere jede Übung mit großer GIF-Vorschau, Runden, Trainings- und Pausenzeiten.",steps:["Jede Karte zeigt links eine große GIF-Miniatur (96×96 / 112×112 px), in der die 3D-Animation klar erkennbar ist.","Runden: Anzahl der Sätze dieser Übung vor dem Wechsel zur nächsten.","Training (Sek): Aktive Belastungszeit pro Satz (grün).","Rundenpause (Sek): Pause zwischen zwei Sätzen derselben Übung (rot).","Endpause (Sek): Pause nach allen Runden vor Beginn der nächsten Übung (bernstein).","Über die Buttons oben rechts auf jeder Karte kannst du Übungen nach oben (↑), unten (↓) verschieben, duplizieren (📋) oder löschen (🗑️). Doppelte Übungsnamen sind erlaubt."]},{id:"web-catalogo-3d",badge:"Schritt 4",icon:"🎨",title:"40-GIF-Katalog, 3D-GIF-Editor und Unter Neuem Namen Speichern",summary:"Wähle aus 40 3D-Animationen, passe Katalog-GIFs unter neuem Namen an oder erstelle Übungen per Text.",steps:["Aus Katalog wählen (40 Übungen): Klicke auf die Miniatur oder «📚 GIF-Katalog», suche nach Name oder Kategorie und wähle eine Karte.","Katalog-GIF bearbeiten und umbenennen: Klicke auf «✏️ 3D-GIF bearbeiten / Umbenennen» (oder «✏️ 3D bearbeiten» im Katalog), um den 3D-Editor mit der Animation zu öffnen.","Gib unter «🏷️ GIF / Übung speichern als:» den neuen Namen ein (z. B. «Sprungkniebeuge» oder «Diamant-Liegestütze»).","Passe Grundhaltung (Stehend, Rückenlage, Bauchlage, Plank, Vierfüßler, Sitzend), Ausrüstung (Kurzhanteln, Langhantel, Kettlebell, Box, Handschuhe, Matte), Kamerawinkel, Geschwindigkeit sowie Pose A und Pose B an.","Neue Übung per Text erstellen: Gib eine Beschreibung unter «✨ Basisbewegung / Beschreibung» ein und klicke auf «Pose generieren».","Klicke auf «🎨 Speichern als ... und anwenden», um das GIF zuzuweisen und in «⭐ Mein persönlicher Katalog» zu sichern."],tip:"Aktiviere «Beide Arme symmetrisch bewegen» oder «Beide Beine symmetrisch bewegen», um bilaterale Übungen doppelt so schnell zu bearbeiten."},{id:"web-guardar-gif-pc",badge:"Schritt 5",icon:"💾",title:"GIFs auf dem PC Speichern für Deinen Eigenen Katalog",summary:"Wähle einen beliebigen Ordner auf deinem PC zum Speichern jeder .gif-Datei und lade sie jederzeit wieder.",steps:["Klicke bei einer Übung mit GIF auf «💾 GIF auf PC speichern...» (auch im Katalog und im 3D-Editor verfügbar).","Der native «Speichern unter...»-Dialog öffnet sich, damit du Ordner und Dateinamen frei wählen kannst.","So kannst du eigene GIF-Ordner nach Muskelgruppe oder Trainingsart auf deiner Festplatte verwalten.","Um ein gespeichertes GIF wiederzuverwenden, öffne die GIF-Auswahl und klicke auf «📂 GIF aus PC-Ordner laden»."]},{id:"web-guardar-whatsapp",badge:"Schritt 6",icon:"📲",title:"Routine (.wkt) Speichern, Vorschau und WhatsApp-Teilen",summary:"Speichere .wkt-Dateien im Wunschordner und teile sie per WhatsApp mit Bildkarte und Symbolen.",steps:["Lokal speichern (.wkt): Klicke auf «Lokal speichern» (oder «Herunterladen (.wkt)» in der Vorschau) und wähle den Zielordner.","Vorschau (👁️): Zeigt die Übersichtskarte mit dem Verhältnis Training vs. Pause sowie alle Übungen mit großen GIF-Vorschauen.","Per WhatsApp vom PC teilen: Ein Klick auf «WhatsApp teilen» erzeugt automatisch die Bildkarte (.png) mit 3D-Miniaturen und kopiert sie in die Zwischenablage.","Im WhatsApp-Fenster kannst du: 1) Die Karte mit Strg + V in den Chat einfügen (oder als .png speichern), 2) die .wkt-Datei zum Anhängen speichern und 3) «WhatsApp mit Nachricht öffnen» klicken."]}],androidSections:[{id:"and-lista",badge:"Android-App · 1",icon:"📱",title:"Hauptbildschirm der Routinen und Filter",summary:"Organisiere, suche, favorisiere und starte deine Routinen mit einem Tipp.",steps:["Nutze die Suchleiste oben, um Routinen nach Name, Kategorie, Sportart oder Autor zu finden.","Tippe auf die horizontalen Filter (Alle, Favoriten ⭐, HIIT, Tabata, Boxen, Kraft), um gezielt zu filtern.","Tippe auf jeder Karte auf «▶ Starten» für den Timer, «⭐» für Favoriten, «✏️» zum Bearbeiten, «📋» zum Duplizieren, «📤» zum Teilen oder «🗑️» zum Löschen.","Tippe oben rechts auf das Serien-Abzeichen («🔥 Xd»), um Statistiken und Trainingsverlauf anzusehen."]},{id:"and-menu",badge:"Android-App · 2",icon:"⚙️",title:"Hauptmenü (⋮ Oben Rechts)",summary:"Zugriff auf Statistiken, .wkt Import/Export, Web-Studio, Design, Sprache/Stimme und dieses Handbuch.",steps:["🔥 Statistiken & Serie: Prüfe deine aufeinanderfolgenden Trainingstage und abgeschlossene Einheiten.","📥 Routine importieren (.wkt): Lade jede im Web erstellte oder über WhatsApp empfangene .wkt-Datei.","📤 Routine exportieren (.wkt): Wähle eine oder mehrere Routinen gleichzeitig zum Export oder Backup.",`🌐 Web-Studio öffnen: Öffnet ${pn} direkt im Browser.`,"🎨 Design & Farben: Wähle zwischen Klassisch, Cyberpunk, Feuer & Eis oder Hoher Kontrast, passe Phasenfarben an und wechsle zwischen Akzent- (AMOLED) und Vollbildmodus.","🗣️ Sprache & Sprachcoach: Wechsle zwischen allen 7 Sprachen mit Flaggen und tippe auf «🔊 Testen» für eine Hörprobe.","📖 Benutzerhandbuch: Öffnet diese komplette Anleitung direkt in der App in deiner gewählten Sprache."]},{id:"and-editor",badge:"Android-App · 3",icon:"✏️",title:"Mobiler Routinen-Editor und Zeitrad",summary:"Stelle Zeiten mit dem runden Zeitrad, Schnell-Chips und dem 3D-GIF-Katalog ein.",steps:["Tippe auf «+» zum Erstellen einer neuen Routine oder auf «✏️» bei einer vorhandenen.","Kreis-Zeitauswahl (TimeWheelPicker): Scrolle Stunden, Minuten und Sekunden oder tippe auf Schnellwerte (0s, 10s, 15s, 30s, 45s, 1m).","Button «Keine Pause»: Tippe darauf (oder wische die Pausenkarte), um die Pause auf 00:00 zu setzen.","Übungs-GIF: Tippe auf das Bildfeld links neben dem Namen, um eines der 40 3D-GIFs zu wählen oder ein GIF/Bild aus deiner Galerie hochzuladen."]},{id:"and-timer",badge:"Android-App · 4",icon:"⏱️",title:"Aktiver Timer, Stimme, Musik und Hintergrundbetrieb",summary:"Trainiere mit Sprachansagen, Phasenfarben, Musiksteuerung und stabilem Hintergrunddienst.",steps:["Automatische Phasenfarben (Klassisch): Bernstein für Vorbereitung, Grün für aktives Training und Rot für Pause (anpassbar unter Design).","Intelligente Animation: Während aktivem Training läuft das 3D-GIF im Ring; bei Vorbereitung, Pause oder Stopp friert es sauber in Position A (Ausgangshaltung) ein.","Live-Steuerung: Pause/Fortsetzen (⏯), Nächstes Intervall (⏭), Neustart (🔄) sowie Signaltöne (🔊) und Sprache (🗣️) jederzeit umschalten.","Mediensteuerung & TV-Cast: Steuere deine Musik (Zurück, Play/Pause, Weiter, vertikale Lautstärke) oder übertrage den Bildschirm ruckelfrei mit klarem Ton auf deinen Smart-TV.","Betrieb bei gesperrtem Bildschirm: Dank Vordergrunddienst laufen Timer und Sprachansagen auch bei ausgeschaltetem Display präzise weiter."]},{id:"and-compartir",badge:"Android-App · 5",icon:"🔄",title:"Teilen und Importieren zwischen Web, WhatsApp & Handy",summary:"Sende komplette Routinen mit PNG-Übersichtskarte + angehängter .wkt-Datei.",steps:["Von Android zu WhatsApp: Tippe auf Teilen und wähle «Karte & .wkt teilen (WhatsApp)». In einem Schritt werden PNG-Karte mit 3D-Miniaturen + .wkt-Datei + Text gesendet.","Eine .wkt-Datei empfangen: Tippe einfach in WhatsApp oder Downloads auf die .wkt-Datei (oder nutze «⋮ → Routine importieren (.wkt)»), um alle Zeiten und GIFs automatisch zu importieren."]}]},it:{langCode:"it",title:"Manuale di Istruzioni",subtitle:`Guida completa passo dopo passo per ${Pt} (Web) e App Android`,printBtn:"Stampa / PDF",printBtnShort:"PDF",printTitle:"Stampa o salva il manuale completo in PDF",webTab:"Manuale App Web",androidTab:"Manuale App Android",sectionsWord:"sezioni",searchPlaceholder:"🔍 Cerca nel manuale (es. GIF 3D, salva su PC, WhatsApp, voce, tempi)...",noResults:i=>`Nessuna sezione trovata per "${i}".`,tipLabel:"Consiglio:",footerText:`${Pt} & App Android • Compatibile con file`,footerCompat:"e GIF 3D",understoodBtn:"Capito",printWebHeading:`Parte 1 · Manuale dell'Applicazione Web (${Pt})`,printAndroidHeading:"Parte 2 · Manuale dell'Applicazione Android",printFooterNote:`${Pt} — ${pn}`,webSections:[{id:"web-inicio",badge:"Passo 1",icon:"🚀",title:"Schermata Iniziale e Primi Passi",summary:"Crea una routine da zero, apri un file .wkt dal PC, esplora gli esempi o scarica l'App Android.",steps:["Clicca su «+ Nuova Routine» per aprire l'editor con un modello vuoto pronto da configurare.","Clicca su «Apri file .wkt» per caricare una routine salvata sul computer o ricevuta su WhatsApp.","Clicca su «Scarica App Android (.apk)» per installare l'app nativa sul tuo telefono o tablet Android.","In basso nella schermata iniziale puoi cliccare su qualsiasi routine di esempio (Tabata Classico, Round di Boxe o HIIT Full Body) per visualizzarla o modificarla."],tip:"In alto a destra trovi sempre il selettore della Lingua con le bandiere e il pulsante «📖 Manuale»."},{id:"web-rutina",badge:"Passo 2",icon:"📋",title:"Dati della Routine e Validazione del Nome",summary:"Imposta il nome obbligatorio, autore, categoria, sport, cicli globali e conto alla rovescia iniziale.",steps:["Nome della Routine (* Obbligatorio): Creando una nuova routine, il campo parte vuoto con il suggerimento «Es: HIIT / Tabata».","Validazione prima del salvataggio: Se provi a salvare, visualizzare o condividere senza nome, il campo si evidenzia in rosso automaticamente.","Autore / Coach, Categoria e Sport: Classifica i tuoi allenamenti (es. Fitness, HIIT, Boxe, Forza) per filtrarli facilmente nell'App Android.","Cicli Globali e Pausa tra Cicli: Imposta quante volte ripetere l'intero circuito e, con più di 1 ciclo, definisci il recupero tra un ciclo e il successivo.","Preparazione (sec): Conto alla rovescia iniziale ambra prima del primo esercizio (5 secondi di default, oppure 0 per iniziare subito).","File multi-routine: Aprendo un file .wkt esportato da Android con più routine, un selettore in alto consente di passare dall'una all'altra conservandole tutte al salvataggio.","Barra delle Metriche: Mostra in tempo reale Tempo Totale, Lavoro netto (TUT), Recupero totale e Round Totali."]},{id:"web-ejercicios",badge:"Passo 3",icon:"💪",title:"Elenco Esercizi, Round e Tempi",summary:"Configura ogni esercizio con miniatura GIF grande, round, lavoro e recuperi.",steps:["Ogni scheda mostra a sinistra una miniatura GIF grande (96×96 / 112×112 px) per vedere chiaramente l'animazione 3D.","Round: Numero di serie per quell'esercizio prima di passare al successivo.","Lavoro (sec): Durata attiva di ogni serie (verde).","Pausa Round (sec): Recupero tra serie consecutive dello stesso esercizio (rosso).","Pausa Finale (sec): Recupero al termine di tutti i round prima dell'esercizio successivo (ambra).","Usa i pulsanti in alto a destra su ogni scheda per spostare su (↑), giù (↓), duplicare (📋) o eliminare (🗑️). I nomi ripetuti sono consentiti."]},{id:"web-catalogo-3d",badge:"Passo 4",icon:"🎨",title:"Catalogo di 40 GIF, Editor GIF 3D e Salva con Nuovo Nome",summary:"Scegli tra 40 animazioni 3D, modifica qualsiasi GIF del catalogo salvandola con un altro nome o crea esercizi da testo.",steps:["Scegli dal Catalogo (40 esercizi): Clicca sulla miniatura o su «📚 Catalogo GIF», cerca per nome o categoria e seleziona una scheda.","Modifica una GIF del Catalogo e rinominala: Clicca su «✏️ Modifica GIF 3D / Rinomina» (o «✏️ Modifica 3D» nel catalogo) per aprire l'Editor 3D precaricato.","Nel campo «🏷️ Salva GIF / Esercizio con il nome:» digita il nuovo nome desiderato (es. «Jump Squat» o «Piegamenti Diamante»).","Personalizza Postura base (In piedi, Supino, Prono, Plank, Quadrupedia, Seduto), Attrezzatura (Manubri, Bilanciere, Kettlebell, Box, Guantoni, Tappetino), Angolo Camera, Velocità e angoli in Posa A e Posa B.","Crea qualsiasi esercizio da testo: Scrivi una descrizione in «✨ Movimento base / Descrizione» e clicca su «Genera posa».","Clicca su «🎨 Salva come ... e applica» per applicare la GIF all'esercizio e aggiungerla a «⭐ Il Mio Catalogo Personale»."],tip:"Attiva «Muovi entrambe le braccia uguali (simmetrico)» o «Muovi entrambe le gambe uguali» per dimezzare i tempi di modifica."},{id:"web-guardar-gif-pc",badge:"Passo 5",icon:"💾",title:"Salva le GIF sul PC per Creare il Tuo Catalogo",summary:"Scegli la cartella del computer dove salvare ogni file .gif e ricaricali quando vuoi.",steps:["Su qualsiasi esercizio con GIF, clicca su «💾 Salva GIF su PC...» (disponibile anche nel catalogo e dentro l'Editor 3D).","Si aprirà la finestra nativa «Salva con nome...» per scegliere liberamente cartella e nome del file .gif.","Potrai così organizzare sul disco le tue cartelle di GIF per gruppo muscolare o tipo di allenamento.","Per riutilizzare una GIF salvata sul PC, apri il selettore GIF e clicca sul pulsante verde «📂 Carica GIF da una cartella del PC»."]},{id:"web-guardar-whatsapp",badge:"Passo 6",icon:"📲",title:"Salva Routine (.wkt), Anteprima e Condivisione WhatsApp",summary:"Salva i file .wkt nella cartella desiderata e condividili su WhatsApp con scheda visiva e icone.",steps:["Salva in locale (.wkt): Clicca su «Salva Locale» nella barra in alto (o «Scarica (.wkt)» in Anteprima) e scegli la cartella di destinazione.","Anteprima (👁️): Mostra la scheda riepilogativa con il grafico Lavoro vs. Recupero e l'elenco completo degli esercizi con miniature GIF grandi.","Condividi su WhatsApp da PC: Cliccando su «Condividi WhatsApp», viene generata la Scheda Visiva (.png) con miniature 3D e copiata negli appunti.","Nella finestra WhatsApp puoi: 1) Incollare la scheda in chat con Ctrl + V (o salvarla in .png), 2) Salvare il file .wkt da allegare e 3) Cliccare su «Apri WhatsApp con il messaggio»."]}],androidSections:[{id:"and-lista",badge:"App Android · 1",icon:"📱",title:"Schermata Principale delle Routine e Filtri",summary:"Organizza, cerca, aggiungi ai preferiti e avvia le tue routine con un solo tocco.",steps:["Usa la barra di ricerca in alto per trovare una routine per nome, categoria, sport o autore.","Tocca i filtri orizzontali (Tutte, Preferiti ⭐, HIIT, Tabata, Boxe, Forza) per filtrare l'elenco.","Su ogni scheda tocca «▶ Avvia» per partire, «⭐» per i preferiti, «✏️» per modificare, «📋» per duplicare, «📤» per condividere o «🗑️» per eliminare.","Tocca il badge della serie («🔥 Xg») in alto a destra per consultare statistiche e cronologia."]},{id:"and-menu",badge:"App Android · 2",icon:"⚙️",title:"Menu Generale (⋮ In Alto a Destra)",summary:"Accedi a Statistiche, Importa/Esporta .wkt, Studio Web, Aspetto, Lingua/Voce e questo Manuale.",steps:["🔥 Statistiche e Serie: Controlla i giorni consecutivi di allenamento e lo storico delle sessioni completate.","📥 Importa routine (.wkt): Carica nell'App qualsiasi file .wkt creato sul Web o ricevuto su WhatsApp.","📤 Esporta routine (.wkt): Seleziona una o più routine contemporaneamente per esportarle o fare un backup.",`🌐 Apri Studio Web: Apre ${pn} direttamente nel browser.`,"🎨 Aspetto e Colori: Scegli tra Classico, Cyberpunk, Fuoco e Ghiaccio o Alto Contrasto, personalizza i colori di ogni fase e alterna tra Modalità Accenti (AMOLED) e Schermo Intero Immersivo.","🗣️ Lingua e Assistente Vocale: Cambia tra le 7 lingue con bandiere e tocca «🔊 Prova» per ascoltare la voce.","📖 Manuale di Istruzioni: Apre questa guida completa passo dopo passo nella lingua selezionata."]},{id:"and-editor",badge:"App Android · 3",icon:"✏️",title:"Editor Routine su Smartphone e Ruota del Tempo",summary:"Regola i tempi con il selettore circolare, i tasti rapidi e il catalogo di GIF 3D.",steps:["Tocca il pulsante flottante «+» per creare una nuova routine o «✏️» su una esistente.","Selettore Circolare del Tempo (TimeWheelPicker): Scorri ore, minuti e secondi oppure tocca i chip rapidi (0s, 10s, 15s, 30s, 45s, 1m).","Pulsante «Nessuna pausa»: Toccalo (o scorri la scheda pausa) per impostare il recupero su 00:00.","Miniatura GIF dell'Esercizio: Tocca il riquadro a sinistra del nome per scegliere una delle 40 GIF 3D o caricare una GIF/immagine dalla galleria."]},{id:"and-timer",badge:"App Android · 4",icon:"⏱️",title:"Timer Attivo, Voce, Musica e Background",summary:"Allenati con guida vocale, colori per fase, controlli musicali e funzionamento continuo.",steps:["Codice colore automatico (tema Classico): Ambra in Preparazione, Verde in Lavoro attivo e Rosso in Pausa (personalizzabili in Aspetto).","Animazione intelligente: Durante il Lavoro attivo la GIF 3D si anima nell'anello; durante Preparazione, Recupero o Pausa resta ferma in Posizione A (postura iniziale).","Controlli live: Pausa/Riprendi (⏯), Salta intervallo (⏭), Riavvia (🔄), attiva/disattiva segnali acustici (🔊) e voce (🗣️) in tempo reale.","Controlli Media e TV Cast: Gestisci la tua musica (precedente, play/pausa, successiva e volume verticale) o trasmetti lo schermo alla Smart TV con audio fluido e senza interruzioni.","Funzionamento a schermo spento: Grazie al Servizio in Background, timer e voce continuano con precisione anche bloccando il telefono."]},{id:"and-compartir",badge:"App Android · 5",icon:"🔄",title:"Condividi e Importa tra Web, WhatsApp e Smartphone",summary:"Invia routine complete con scheda visiva PNG + file .wkt allegato.",steps:["Dall'App Android a WhatsApp: Tocca Condividi su una routine e scegli «Condividi scheda e .wkt (WhatsApp)» per inviare in un solo passo immagine PNG 3D + file .wkt + riepilogo.","Ricevere un file .wkt sul telefono: Tocca il file .wkt in WhatsApp o in Download (oppure usa «⋮ → Importa routine (.wkt)») per importare tempi e animazioni GIF automaticamente."]}]}};function $x(i){const e=(i||"es").split("-")[0].toLowerCase();return oc[e]||oc.es}function on(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Zx(i,e,t){const n=i.steps.map((a,s)=>`<li><span class="step-num">${s+1}</span><span>${on(a)}</span></li>`).join(""),r=i.tip?`<div class="tip"><strong>💡 ${on(t)}</strong> ${on(i.tip)}</div>`:"";return`
    <article class="card card-${e}">
      <div class="card-head">
        <span class="card-icon">${on(i.icon)}</span>
        <div class="card-titles">
          <span class="badge badge-${e}">${on(i.badge)}</span>
          <h3>${on(i.title)}</h3>
          <p class="summary">${on(i.summary)}</p>
        </div>
      </div>
      <ol class="steps">${n}</ol>
      ${r}
    </article>
  `}function Jx(i,e){const t=e==="web",n=t?i.webSections:i.androidSections,r=t?i.webTab:i.androidTab,a=t?"💻":"📱",s=t?"#059669":"#0284c7",o=n.map(d=>Zx(d,e,i.tipLabel)).join("");return`<!DOCTYPE html>
<html lang="${on(i.langCode)}">
<head>
  <meta charset="UTF-8" />
  <title>${on(r)} — ${on(Pt)}</title>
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
    <h1>${a} ${on(r)}</h1>
    <p>${on(i.title)} · ${on(i.subtitle)}</p>
  </header>

  <section>
    ${o}
  </section>

  <footer class="doc-footer">
    ${on(i.printFooterNote)}
  </footer>
</body>
</html>`}const Qx=({open:i,onClose:e,langKey:t})=>{const[n,r]=fe.useState("web"),[a,s]=fe.useState(""),[o,d]=fe.useState({}),c=fe.useMemo(()=>$x(t),[t]),h=n==="web"?c.webSections:c.androidSections,l=fe.useMemo(()=>{const _=a.trim().toLowerCase();return _?h.filter(m=>m.title.toLowerCase().includes(_)||m.summary.toLowerCase().includes(_)||m.steps.some(f=>f.toLowerCase().includes(_))||m.tip&&m.tip.toLowerCase().includes(_)):h},[h,a]);if(!i)return null;const u=_=>{d(m=>({...m,[_]:m[_]===!1}))},p=()=>{var M;const _=Jx(c,n),m=document.createElement("iframe");m.style.position="fixed",m.style.right="0",m.style.bottom="0",m.style.width="0",m.style.height="0",m.style.border="0",m.setAttribute("aria-hidden","true"),document.body.appendChild(m);const f=()=>{m.parentNode&&m.parentNode.removeChild(m)},S=m.contentDocument||((M=m.contentWindow)==null?void 0:M.document),R=m.contentWindow;S&&R?(S.open(),S.write(_),S.close(),R.addEventListener("afterprint",f,{once:!0}),window.setTimeout(()=>{try{R.focus(),R.print()}catch{window.print()}finally{window.setTimeout(f,6e4)}},150)):(f(),window.print())},b=n==="web"?c.webTab:c.androidTab;return g.jsx("div",{className:"manual-print-overlay fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5",onClick:e,children:g.jsxs("div",{className:"manual-print-dialog bg-slate-900 border border-slate-700 rounded-3xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden",onClick:_=>_.stopPropagation(),children:[g.jsxs("div",{className:"flex items-center justify-between px-5 py-4 border-b border-slate-800 bg-slate-950/60",children:[g.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[g.jsx("span",{className:"w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shrink-0",children:g.jsx(uc,{size:20})}),g.jsxs("div",{className:"min-w-0",children:[g.jsx("h2",{className:"text-lg sm:text-xl font-black text-white tracking-tight truncate",children:c.title}),g.jsx("p",{className:"text-xs text-slate-400 truncate sm:whitespace-normal",children:c.subtitle})]})]}),g.jsxs("div",{className:"flex items-center gap-2 shrink-0 no-print",children:[g.jsxs("button",{type:"button",onClick:p,className:"flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition cursor-pointer",title:`${c.printBtn} — ${b}`,children:[g.jsx("span",{children:"🖨️"}),g.jsx("span",{className:"hidden sm:inline",children:c.printBtn}),g.jsx("span",{className:"sm:hidden",children:c.printBtnShort})]}),g.jsx("button",{type:"button",onClick:e,className:"w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold flex items-center justify-center cursor-pointer",children:"×"})]})]}),g.jsxs("div",{className:"no-print px-5 pt-3.5 pb-3 bg-slate-950/80 border-b border-slate-800 space-y-3",children:[g.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[g.jsxs("button",{type:"button",onClick:()=>r("web"),className:`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold border transition flex items-center justify-center gap-2 cursor-pointer ${n==="web"?"bg-emerald-500/15 border-emerald-400 text-emerald-300 shadow-sm":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:[g.jsxs("span",{children:["💻 ",c.webTab]}),g.jsxs("span",{className:"text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300",children:[c.webSections.length," ",c.sectionsWord]})]}),g.jsxs("button",{type:"button",onClick:()=>r("android"),className:`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold border transition flex items-center justify-center gap-2 cursor-pointer ${n==="android"?"bg-cyan-500/15 border-cyan-400 text-cyan-300 shadow-sm":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:[g.jsxs("span",{children:["📱 ",c.androidTab]}),g.jsxs("span",{className:"text-[10px] px-1.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300",children:[c.androidSections.length," ",c.sectionsWord]})]})]}),g.jsx("input",{type:"text",value:a,onChange:_=>s(_.target.value),placeholder:c.searchPlaceholder,className:"w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"})]}),g.jsx("div",{className:"manual-print-body p-5 overflow-y-auto flex-1 space-y-3",children:l.length===0?g.jsx("div",{className:"text-center py-8 text-slate-400 text-sm",children:c.noResults(a)}):l.map(_=>{const m=o[_.id]!==!1;return g.jsxs("div",{className:"manual-print-card bg-slate-950/90 border border-slate-800 rounded-2xl overflow-hidden transition",children:[g.jsxs("button",{type:"button",onClick:()=>u(_.id),className:"w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-slate-900/80 transition cursor-pointer",children:[g.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[g.jsx("span",{className:"text-2xl shrink-0",children:_.icon}),g.jsxs("div",{className:"min-w-0",children:[g.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[g.jsx("span",{className:`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border ${n==="web"?"bg-emerald-500/15 text-emerald-400 border-emerald-500/30":"bg-cyan-500/15 text-cyan-300 border-cyan-500/30"}`,children:_.badge}),g.jsx("h3",{className:"text-sm sm:text-base font-black text-white",children:_.title})]}),g.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:_.summary})]})]}),g.jsx("span",{className:"no-print text-slate-400 text-xs font-bold shrink-0",children:m?"▴":"▾"})]}),m&&g.jsxs("div",{className:"px-4 pb-4 pt-1 border-t border-slate-800/80 space-y-2.5",children:[g.jsx("ol",{className:"space-y-2 text-xs sm:text-sm text-slate-200 list-decimal list-inside",children:_.steps.map((f,S)=>g.jsx("li",{className:"leading-relaxed bg-slate-900/70 border border-slate-800/90 rounded-xl px-3 py-2",children:f},S))}),_.tip&&g.jsxs("div",{className:"bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-3.5 py-2.5 text-xs text-emerald-300 font-medium",children:["💡 ",g.jsx("strong",{children:c.tipLabel})," ",_.tip]})]})]},_.id)})}),g.jsxs("div",{className:"no-print px-5 py-3 border-t border-slate-800 bg-slate-950/70 flex items-center justify-between gap-2",children:[g.jsxs("span",{className:"text-[11px] text-slate-400",children:[c.footerText," ",g.jsx("code",{className:"text-emerald-400 font-mono",children:".wkt"})," ",c.footerCompat]}),g.jsx("button",{type:"button",onClick:e,className:"px-4 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black transition cursor-pointer shrink-0",children:c.understoodBtn})]})]})})},eb=({open:i,initialTab:e,t=Ci.es,onClose:n})=>{const[r,a]=fe.useState(e),[s,o]=fe.useState(""),[d,c]=fe.useState("all"),[h,l]=fe.useState(null),[u,p]=fe.useState(()=>bn()),[b,_]=fe.useState(""),[m,f]=fe.useState(""),[S,R]=fe.useState(null),[M,v]=fe.useState(null),[y,x]=fe.useState(null),w=fe.useRef(!1);fe.useEffect(()=>{i&&(a(e),p(bn()),e==="creator3d"&&(_(""),f(""),R(null),v(null)))},[i,e]);const F=fe.useMemo(()=>{const D=s.trim().toLowerCase();return Un.filter(W=>d!=="all"&&W.discipline!==d?!1:D?W.label.toLowerCase().includes(D)||W.category.toLowerCase().includes(D)||W.key.toLowerCase().includes(D)||ba(W.discipline,t).toLowerCase().includes(D)||va(W.muscleGroup,t).toLowerCase().includes(D)||_a(W.equipment,t).toLowerCase().includes(D):!0)},[s,d,t]),P=fe.useMemo(()=>{const D=s.trim().toLowerCase();return D?u.filter(W=>W.label.toLowerCase().includes(D)||W.category.toLowerCase().includes(D)):u},[u,s]);if(!i)return null;const O=D=>{l(D),setTimeout(()=>l(null),3500)},I=async(D,W)=>{try{const k=await xc(D,W);k&&O(`${t.gifSavedNotice||"💾 GIF guardado"}: ${k}`)}catch(k){console.error(k)}},V=async(D,W,k,j)=>{if(!y){x(k);try{const N=await Id(D),z=mi(W,!0),X=br({label:z,category:"Espejado",mediaData:N.mediaData,sourceQuery:mi(W),spec3D:j?Da(j):void 0});p(X),O(`⇄ Creado en tu catálogo: "${z}"`)}catch{O("⚠️ No se pudo espejar el GIF.")}finally{x(null)}}},L=(D,W,k)=>{_(W||D),f(`${D} (Variante)`),R(k??null),v(D),a("creator3d")};return g.jsx("div",{className:"fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4",onMouseDown:D=>{w.current=D.target===D.currentTarget},onClick:D=>{w.current&&D.target===D.currentTarget&&r!=="creator3d"&&n(),w.current=!1},children:g.jsxs("div",{className:`bg-slate-900 border border-slate-700 rounded-3xl ${r==="creator3d"?"max-w-4xl":"max-w-3xl"} w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden transition-all`,onClick:D=>D.stopPropagation(),children:[g.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-b border-slate-800",children:[g.jsxs("div",{className:"flex items-center gap-2",children:[g.jsx("button",{type:"button",onClick:()=>{p(bn()),a("gallery")},className:`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${r==="gallery"?"bg-cyan-500/20 text-cyan-300 border border-cyan-500/40":"bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-700/60"}`,children:t.gifGalleryBtn||"🖼️ Galería de GIF"}),g.jsx("button",{type:"button",onClick:()=>{_(""),f(""),R(null),v(null),a("creator3d")},className:`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${r==="creator3d"?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/40":"bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-700/60"}`,children:t.gifCreatorDualTab||t.gifEditorBtn||"✨ Estudio 3D (Local + IA)"})]}),g.jsx("button",{type:"button",onClick:n,className:"w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-bold flex items-center justify-center transition cursor-pointer","aria-label":"Cerrar",children:"✕"})]}),g.jsxs("div",{className:"flex-1 overflow-y-auto p-4 sm:p-5 space-y-4",children:[h&&g.jsx("div",{className:"px-3.5 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold",children:h}),r==="creator3d"?g.jsx(Od,{initialExerciseName:b,initialSaveAsName:m,initialSpec:S,editingSourceLabel:M,t,standalone:!0,onApplyGif:()=>{p(bn())}}):g.jsxs(g.Fragment,{children:[g.jsx("input",{type:"text",value:s,onChange:D=>o(D.target.value),placeholder:t.searchExercisePlaceholder||"Buscar ejercicio (ej. burpees, boxeo, plancha)...",className:"w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"}),g.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[g.jsxs("button",{type:"button",onClick:()=>c("all"),className:`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${d==="all"?"bg-cyan-500 text-slate-950":"bg-slate-800/90 text-slate-300 hover:bg-slate-700 border border-slate-700/70"}`,children:[t.allDisciplinesLabel||"Todos"," (",Un.length,")"]}),pc.map(D=>{const W=Un.filter(j=>j.discipline===D).length,k=d===D;return g.jsxs("button",{type:"button",onClick:()=>c(D),className:`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${k?"bg-cyan-500 text-slate-950":"bg-slate-800/90 text-slate-300 hover:bg-slate-700 border border-slate-700/70"}`,children:[ba(D,t)," (",W,")"]},D)})]}),P.length>0&&g.jsxs("div",{className:"space-y-2",children:[g.jsx("div",{className:"flex items-center justify-between",children:g.jsxs("span",{className:"text-xs font-extrabold uppercase tracking-wider text-cyan-400",children:["⭐ ",t.myCatalogTitle||"Mi Catálogo Personal"," (",P.length,")"]})}),g.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3",children:P.map(D=>g.jsxs("div",{className:"rounded-xl p-2.5 border border-cyan-500/40 bg-slate-950/90 flex flex-col items-center justify-between gap-2 relative",children:[g.jsx("button",{type:"button",onClick:()=>{p(mc(D.id))},title:t.deleteFromCatalogTitle||"Eliminar de Mi Catálogo",className:"absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white text-xs font-bold flex items-center justify-center cursor-pointer",children:"×"}),g.jsx("img",{src:D.mediaData,alt:D.label,className:"w-24 h-24 rounded-xl object-contain bg-[#101827] border border-slate-800"}),g.jsx("span",{className:"text-xs font-bold text-cyan-200 leading-tight line-clamp-2 text-center",children:D.label}),g.jsxs("div",{className:"grid grid-cols-3 gap-1 w-full",children:[g.jsx("button",{type:"button",onClick:()=>L(D.label,D.sourceQuery,D.spec3D),className:"py-1 px-1 rounded-lg bg-slate-800 hover:bg-emerald-500/20 text-emerald-300 text-[10px] font-bold transition cursor-pointer",title:"Editar en el Estudio 3D",children:"✏️ 3D"}),g.jsx("button",{type:"button",disabled:y!==null,onClick:()=>void V(D.mediaData,D.label,D.id,D.spec3D),className:"py-1 px-1 rounded-lg bg-slate-800 hover:bg-amber-500/20 text-amber-300 text-[10px] font-bold transition cursor-pointer",title:"Crear versión espejada (Der. ↔ Izq.)",children:y===D.id?"⏳":"⇄"}),g.jsx("button",{type:"button",onClick:()=>void I(D.mediaData,D.label),className:"py-1 px-1 rounded-lg bg-slate-800 hover:bg-cyan-500/20 text-cyan-300 text-[10px] font-bold transition cursor-pointer",title:t.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:"💾"})]})]},D.id))})]}),g.jsxs("div",{children:[g.jsx("div",{className:"flex items-center justify-between mb-2",children:g.jsxs("span",{className:"text-xs font-extrabold uppercase tracking-wider text-slate-400",children:[t.integratedCatalog||"Catálogo integrado"," (",F.length,")"]})}),F.length===0?g.jsx("p",{className:"text-xs text-slate-500 text-center py-6",children:t.noSearchResults||"No se encontraron resultados."}):g.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3",children:F.map(D=>g.jsxs("div",{className:"rounded-xl p-2.5 border border-slate-800 hover:border-slate-700 bg-slate-950/90 flex flex-col items-center justify-between gap-2 transition",children:[g.jsx("img",{src:D.url,alt:D.label,loading:"lazy",className:"w-24 h-24 rounded-xl object-contain bg-[#101827] border border-slate-800"}),g.jsxs("div",{className:"text-center space-y-1",children:[g.jsx("span",{className:"block text-xs font-bold text-slate-100 leading-tight line-clamp-2",children:D.label}),g.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-1",children:[g.jsx("span",{className:"text-[9px] font-semibold px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300",children:va(D.muscleGroup,t)}),g.jsx("span",{className:"text-[9px] font-medium px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800",children:_a(D.equipment,t)})]})]}),g.jsxs("div",{className:"grid grid-cols-3 gap-1 w-full",children:[g.jsx("button",{type:"button",onClick:()=>L(D.label),className:"py-1 px-1 rounded-lg bg-slate-800 hover:bg-emerald-500/20 text-emerald-300 text-[10px] font-bold transition cursor-pointer",title:"Recrear y personalizar en el Estudio 3D",children:"✏️ 3D"}),g.jsx("button",{type:"button",disabled:y!==null,onClick:()=>void V(D.url,D.label,D.key),className:"py-1 px-1 rounded-lg bg-slate-800 hover:bg-amber-500/20 text-amber-300 text-[10px] font-bold transition cursor-pointer",title:"Crear copia espejada (Der. ↔ Izq.) en tu catálogo",children:y===D.key?"⏳":"⇄"}),g.jsx("button",{type:"button",onClick:()=>void I(D.url,D.label),className:"py-1 px-1 rounded-lg bg-slate-800 hover:bg-cyan-500/20 text-cyan-300 text-[10px] font-bold transition cursor-pointer",title:t.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:"💾"})]})]},D.key))})]})]})]})]})})},tb=()=>{const[i,e]=fe.useState(()=>Zo()),[t,n]=fe.useState(0),[r,a]=fe.useState(!1),[s,o]=fe.useState(null),[d,c]=fe.useState("welcome"),[h,l]=fe.useState(()=>localStorage.getItem("timer_lang_tag")||"SYSTEM"),[u,p]=fe.useState(null),[b,_]=fe.useState(!1),[m,f]=fe.useState(null),S=fe.useRef(null),R=fe.useRef("preview"),M=fe.useMemo(()=>Zd(h),[h]),v=Ci[M]||Ci.es,y=N=>{localStorage.setItem("timer_lang_tag",N),l(N)},x=N=>{var re;const X=(((re=N.routines[0])==null?void 0:re.name)||"rutina").toLowerCase().replace(/\s+/g,"_")||"rutina",Y=new Blob([JSON.stringify(N,null,2)],{type:"application/octet-stream"}),Z=URL.createObjectURL(Y),H=document.createElement("a");H.href=Z,H.download=`${X}.wkt`,H.click(),URL.revokeObjectURL(Z)},w=async N=>{var re;const Y=`${(((re=N.routines[0])==null?void 0:re.name)||"rutina").trim().toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"rutina"}.wkt`,Z=JSON.stringify(N,null,2),H=window;if(typeof H.showSaveFilePicker=="function")try{const ue=await H.showSaveFilePicker({suggestedName:Y,types:[{description:"Rutina de entrenamiento (.wkt)",accept:{"application/json":[".wkt"],"application/octet-stream":[".wkt"]}}]}),Ae=await ue.createWritable();return await Ae.write(Z),await Ae.close(),u&&p(se=>se?{...se,wktSavedName:ue.name}:null),!0}catch(ue){if((ue==null?void 0:ue.name)==="AbortError")return!1}return x(N),u&&p(ue=>ue?{...ue,wktSavedName:Y}:null),!0},F=()=>{u!=null&&u.cardObjectUrl&&URL.revokeObjectURL(u.cardObjectUrl),p(null)};fe.useEffect(()=>{const N=new URLSearchParams(window.location.search),z=N.get("wkt"),X=N.get("mode"),Y=N.get("dl");if(z){const Z=X0(z);Z&&(e(Z),n(0),a(!0),c(X==="edit"?"editor":"preview"),q0(Z).then(H=>{e(H),Y==="1"&&setTimeout(()=>x(H),350)}))}},[]);const P=N=>{var z;R.current=N,o(null),(z=S.current)==null||z.click()},O=async N=>{var X;const z=(X=N.target.files)==null?void 0:X[0];if(N.target.value="",!!z){if(!z.name.toLowerCase().endsWith(".wkt")){o(v.invalidWktErr||"El archivo seleccionado no tiene un formato .wkt válido.");return}try{const Y=await z.text(),Z=JSON.parse(Y);if(!yd(Z)){o(v.invalidWktErr||"El archivo seleccionado no tiene un formato .wkt válido.");return}const H=xo(Z);e(H),n(0),a(!1),o(null),c(R.current)}catch{o(v.readWktErr||"No se pudo leer el archivo .wkt seleccionado.")}}},I=()=>{window.location.href=Ad(i)},V=()=>{w(i)},L=(N,z=0)=>{const X=z>=0&&z<N.routines.length?z:0,Y=N.routines[X],Z=Ar(Y),H=K0(Z.totalSeconds),re=Y.exercises.length,ue=v.exercisesWord||"ejercicios",Ae=v.waShareLine||"📎 Toca la tarjeta o este enlace para abrir la rutina y descargar el archivo .wkt:",se=Md(N,dc,!0);return`🔥 ¡${Y.name}! • ⏱️ ${H} • 💪 ${re} ${ue}
${Ae}
${se}`},D=async(N=i)=>{const z=t>=0&&t<N.routines.length?t:0,X=N.routines[z],Y=X.name.toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"rutina",Z=JSON.stringify(N,null,2),H=new File([Z],`${Y}.wkt`,{type:"application/octet-stream"}),re=L(N,z),ue=await wd(N,v,z);if(/Android|iPhone|iPad|iPod/i.test(navigator.userAgent||"")&&ue&&typeof navigator.canShare=="function"){const Ve=new File([ue],`${Y}_card.png`,{type:"image/png"});if(navigator.canShare({files:[Ve,H]}))try{await navigator.share({title:X.name,text:re,files:[Ve,H]});return}catch(Oe){if((Oe==null?void 0:Oe.name)==="AbortError")return}}let se=!1;if(ue&&navigator.clipboard&&typeof ClipboardItem<"u")try{await navigator.clipboard.write([new ClipboardItem({"image/png":ue})]),se=!0}catch{se=!1}u!=null&&u.cardObjectUrl&&URL.revokeObjectURL(u.cardObjectUrl);const Le=ue?URL.createObjectURL(ue):null;p({workout:N,safeName:Y,messageText:re,cardBlob:ue,cardObjectUrl:Le,copiedToClipboard:se,wktSavedName:null})},W=async()=>{if(!(!(u!=null&&u.cardBlob)||!navigator.clipboard||typeof ClipboardItem>"u"))try{await navigator.clipboard.write([new ClipboardItem({"image/png":u.cardBlob})]),p(N=>N?{...N,copiedToClipboard:!0}:null)}catch{}},k=async()=>{if(!(u!=null&&u.cardBlob))return;const N=`${u.safeName}_card.png`,z=window;if(typeof z.showSaveFilePicker=="function")try{const H=await(await z.showSaveFilePicker({suggestedName:N,types:[{description:"Imagen PNG (.png)",accept:{"image/png":[".png"]}}]})).createWritable();await H.write(u.cardBlob),await H.close();return}catch(Z){if((Z==null?void 0:Z.name)==="AbortError")return}const X=URL.createObjectURL(u.cardBlob),Y=document.createElement("a");Y.href=X,Y.download=N,Y.click(),URL.revokeObjectURL(X)},j=()=>{if(!u)return;const N=`https://api.whatsapp.com/send?text=${encodeURIComponent(u.messageText)}`;window.open(N,"_blank")};return g.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950",children:[g.jsx("input",{ref:S,type:"file",accept:".wkt",onChange:O,className:"hidden"}),g.jsxs("header",{className:"max-w-4xl mx-auto w-full px-4 pt-3 flex items-center justify-between gap-2",children:[g.jsx("div",{children:d==="editor"&&g.jsx("button",{type:"button",onClick:()=>c("welcome"),className:"px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/80 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer",children:g.jsx("span",{children:v.homeBtn||"🏠 Inicio"})})}),g.jsxs("div",{className:"flex items-center gap-2",children:[g.jsxs("button",{type:"button",onClick:()=>_(!0),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-emerald-500/50 text-slate-200 text-xs font-bold shadow-sm transition cursor-pointer",title:v.manualBtn||"Manual",children:[g.jsx(uc,{size:15,className:"text-emerald-400 shrink-0"}),g.jsx("span",{children:v.manualBtn||"Manual"})]}),g.jsx(Jd,{langTag:h,resolvedLangKey:M,label:v.languageLabel||"Idioma",systemLanguageName:v.systemLanguage,systemLanguageDesc:v.systemLanguageDesc,onChangeLang:y})]})]}),g.jsx(Qx,{open:b,onClose:()=>_(!1),langKey:M}),g.jsx(eb,{open:m!==null,initialTab:m||"gallery",t:v,onClose:()=>f(null)}),r&&g.jsxs("div",{className:"bg-emerald-500/10 border-b border-emerald-500/20 text-emerald-400 py-2 px-4 mt-2 flex items-center justify-center gap-3 text-xs font-medium",children:[g.jsx("span",{children:v.sharedBanner||"✨ Rutina cargada desde enlace compartido."}),g.jsx("button",{type:"button",onClick:()=>c(d==="preview"?"editor":"preview"),className:"px-2.5 py-0.5 rounded-md bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-bold transition cursor-pointer",children:d==="preview"?v.editRoutineBtn:v.previewModeBtn})]}),g.jsx("main",{className:"flex-1",children:d==="welcome"?g.jsx("div",{className:"max-w-2xl mx-auto px-4 py-8",children:g.jsxs("div",{className:"bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-center",children:[g.jsx("div",{className:"flex justify-center mb-4",children:g.jsx(ma,{className:"w-20 h-20 shadow-xl rounded-2xl"})}),g.jsx("h1",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight",children:v.appTitle}),g.jsx("p",{className:"text-sm sm:text-base text-slate-400 mt-2 max-w-md mx-auto",children:v.welcomeDesc||"Diseña, personaliza y comparte tus rutinas de entrenamiento cronometradas (.wkt)"}),g.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3 mt-7",children:[g.jsx("button",{type:"button",onClick:()=>{e(Zo()),n(0),o(null),c("editor")},className:"w-full py-4 px-5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-2xl text-base shadow-lg shadow-emerald-500/20 transition cursor-pointer",children:v.newRoutineBtn||"+ Nueva Rutina"}),g.jsxs("button",{type:"button",onClick:()=>P("preview"),className:"w-full py-4 px-5 bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 font-bold rounded-2xl text-base transition flex items-center justify-center gap-2 cursor-pointer",children:[g.jsx(lc,{size:20}),g.jsx("span",{children:v.openWktBtn||"Abrir archivo .wkt"})]})]}),g.jsxs("a",{href:`./${xa}`,download:xa,className:"mt-3 w-full py-3.5 px-5 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.99] text-white font-black rounded-2xl text-sm sm:text-base shadow-lg shadow-indigo-500/20 transition flex items-center justify-center gap-2 cursor-pointer text-center",children:[g.jsx(ma,{className:"w-6 h-6 shrink-0"}),g.jsx("span",{children:v.downloadApkBtn||"Descargar App Android (.apk)"})]}),g.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3",children:[g.jsx("button",{type:"button",onClick:()=>f("gallery"),className:"w-full py-2.5 px-4 bg-slate-900/90 hover:bg-slate-800 text-cyan-300 border border-slate-700/80 hover:border-cyan-500/50 font-bold rounded-xl text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer",children:g.jsx("span",{children:v.gifGalleryBtn||"🖼️ Galería de GIF"})}),g.jsx("button",{type:"button",onClick:()=>f("creator3d"),className:"w-full py-2.5 px-4 bg-slate-900/90 hover:bg-slate-800 text-emerald-300 border border-slate-700/80 hover:border-emerald-500/50 font-bold rounded-xl text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer",children:g.jsx("span",{children:v.gifCreatorDualTab||v.gifEditorBtn||"✨ Editor de GIF (IA / 3D)"})})]}),s&&g.jsxs("p",{className:"mt-3 text-xs text-rose-400 font-semibold",children:["⚠️ ",s]}),g.jsxs("div",{className:"mt-8 pt-6 border-t border-slate-800/90 text-left",children:[g.jsx("h2",{className:"text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3",children:v.examplesTitle||"⚡ O explora una rutina de ejemplo:"}),g.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:eu.map(N=>{const z=N.workout.routines[0],X=Ar(z);return g.jsxs("button",{type:"button",onClick:()=>{e(xo(JSON.parse(JSON.stringify(N.workout)))),n(0),c("preview")},className:"text-left bg-slate-950/90 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-4 transition cursor-pointer",children:[g.jsxs("span",{className:"text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",children:[N.badgeIcon," ",N.workout.category]}),g.jsx("h3",{className:"text-base font-black text-white mt-1.5",children:z.name}),g.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:["⏱️ ",It(X.totalSeconds)," • 💪"," ",z.exercises.length," ",v.exercisesWord||"ejercicios"]})]},N.id)})})]})]})}):d==="preview"?g.jsx(Yx,{workout:i,t:v,activeRoutineIndex:t,onSelectRoutineIndex:n,onOpenInApp:I,onEditInWeb:()=>c("editor"),onDownloadWkt:V,onShareWhatsApp:()=>void D(i),onGoHome:()=>c("welcome")}):g.jsx(Kx,{initialWorkout:i,activeRoutineIndex:t,onSelectRoutineIndex:n,t:v,onWorkoutChange:e,onSaveFile:w,onOpenFile:()=>P("editor"),onPreviewRoutine:()=>c("preview"),onShareWhatsApp:D})}),u&&g.jsx("div",{className:"fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4",onClick:F,children:g.jsxs("div",{className:"bg-slate-900 border border-slate-700 rounded-3xl max-w-xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden",onClick:N=>N.stopPropagation(),children:[g.jsxs("div",{className:"flex items-center justify-between px-5 py-4 border-b border-slate-800",children:[g.jsxs("div",{className:"flex items-center gap-2.5",children:[g.jsx("span",{className:"w-8 h-8 rounded-xl bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] flex items-center justify-center",children:g.jsx(ga,{className:"w-4 h-4"})}),g.jsxs("div",{children:[g.jsx("h3",{className:"text-base font-black text-white",children:v.shareWhatsApp}),g.jsx("p",{className:"text-xs text-slate-400",children:v.waCardSubtitle||"Tarjeta visual + archivo .wkt + mensaje con iconos"})]})]}),g.jsx("button",{type:"button",onClick:F,className:"w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold flex items-center justify-center cursor-pointer",children:"×"})]}),g.jsxs("div",{className:"p-5 space-y-4 overflow-y-auto flex-1",children:[u.cardObjectUrl&&g.jsxs("div",{className:"space-y-2",children:[g.jsxs("div",{className:"flex items-center justify-between",children:[g.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-emerald-400",children:v.waStep1||"1. Tarjeta visual de la rutina"}),u.copiedToClipboard&&g.jsx("span",{className:"text-[11px] font-bold text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 rounded-full",children:v.waCopiedBadge||"✓ Copiada al portapapeles (Ctrl + V en WhatsApp)"})]}),g.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-2.5 flex justify-center max-h-64 overflow-y-auto",children:g.jsx("img",{src:u.cardObjectUrl,alt:"Tarjeta de rutina",className:"max-w-full h-auto rounded-xl border border-slate-800"})}),g.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[g.jsx("button",{type:"button",onClick:W,className:"py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition cursor-pointer",children:v.waCopyBtn||"📋 Copiar imagen al portapapeles"}),g.jsx("button",{type:"button",onClick:k,className:"py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition cursor-pointer",children:v.waSavePngBtn||"🖼️ Guardar tarjeta (.png)..."})]})]}),g.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5 space-y-2",children:[g.jsxs("div",{className:"flex items-center justify-between",children:[g.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-cyan-400",children:v.waStep2||"2. Archivo de rutina (.wkt) para adjuntar"}),u.wktSavedName&&g.jsxs("span",{className:"text-[11px] font-bold text-cyan-300",children:["✓ ",v.savedAs||"Guardado",": ",u.wktSavedName]})]}),g.jsxs("button",{type:"button",onClick:()=>void w(u.workout),className:"w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold text-xs border border-cyan-500/30 transition flex items-center justify-center gap-2 cursor-pointer",children:[g.jsx(cc,{size:15}),g.jsxs("span",{children:[v.waSaveWktBtn||"Elegir dónde guardar",' "',u.safeName,'.wkt"...']})]})]}),g.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5 space-y-2",children:[g.jsx("span",{className:"block text-xs font-extrabold uppercase tracking-wider text-slate-400",children:v.waStep3||"3. Mensaje para WhatsApp (con iconos)"}),g.jsx("pre",{className:"text-xs text-slate-200 whitespace-pre-wrap font-sans bg-slate-900/90 border border-slate-800 rounded-xl p-3 leading-relaxed",children:u.messageText})]}),g.jsxs("button",{type:"button",onClick:j,className:"w-full py-3.5 px-5 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 font-black text-sm shadow-lg shadow-[#25D366]/20 transition flex items-center justify-center gap-2 cursor-pointer",children:[g.jsx(ga,{className:"w-5 h-5"}),g.jsx("span",{children:v.waOpenBtn||"Abrir WhatsApp con este mensaje"})]})]})]})}),g.jsxs("footer",{className:"border-t border-slate-900 py-4 text-center text-xs text-slate-500",children:[v.appTitle," • ",v.subtitle]})]})};document.title=Pt;Qd(document.getElementById("root")).render(g.jsx(fe.StrictMode,{children:g.jsx(tb,{})}));
