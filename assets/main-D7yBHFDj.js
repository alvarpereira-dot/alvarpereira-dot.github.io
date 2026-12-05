var jd=Object.defineProperty;var qd=(i,e,t)=>e in i?jd(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var lt=(i,e,t)=>qd(i,typeof e!="symbol"?e+"":e,t);import{B as Xd,a as Rt,S as Kd,j as g,C as nl,T as Fi,F as Yd,r as pe,A as $d,b as Zd,c as Jd,d as Qd,R as eu,e as _a,f as gc,g as xc,W as Sa,D as tu,P as il,h as bc,i as ya,k as pn,l as vc,m as nu,L as iu,n as ru}from"./LanguageSelector-DxFgJELa.js";const _c={id:"",name:"Ejercicio 1",workDurationSeconds:30,roundCount:3,restBetweenRoundsSeconds:15,restAfterExerciseSeconds:30};function rl(){return{format:"wkt",version:1,category:"Fitness",sport:"Fitness",routines:[{name:"",author:"",category:"Fitness",sport:"Fitness",routineCycles:1,restBetweenRoutinesSeconds:0,prepareDurationSeconds:5,exercises:[{..._c,id:"ex-"+Date.now()}]}]}}const au=[{id:"tabata-clasico",badgeIcon:"⚡",workout:{format:"wkt",version:1,category:"Tabata",sport:"HIIT",routines:[{name:"Tabata Clásico (20/10)",author:"",routineCycles:1,restBetweenRoutinesSeconds:0,prepareDurationSeconds:10,exercises:[{id:"ex-tab-1",name:"Flexiones",workDurationSeconds:20,roundCount:4,restBetweenRoundsSeconds:10,restAfterExerciseSeconds:15,mediaRef:"preset:pushups"},{id:"ex-tab-2",name:"Sentadillas",workDurationSeconds:20,roundCount:4,restBetweenRoundsSeconds:10,restAfterExerciseSeconds:0,mediaRef:"preset:squats"}]}]}},{id:"rondas-boxeo",badgeIcon:"🥊",workout:{format:"wkt",version:1,category:"Combate",sport:"Boxeo",routines:[{name:"Rondas de Boxeo",author:"",routineCycles:1,restBetweenRoutinesSeconds:0,prepareDurationSeconds:10,exercises:[{id:"ex-box-1",name:"Sombra de Boxeo",workDurationSeconds:180,roundCount:2,restBetweenRoundsSeconds:60,restAfterExerciseSeconds:60,mediaRef:"preset:shadow_boxing"},{id:"ex-box-2",name:"Saco Pesado",workDurationSeconds:180,roundCount:2,restBetweenRoundsSeconds:60,restAfterExerciseSeconds:0,mediaRef:"preset:heavy_bag"}]}]}},{id:"hiit-full-body",badgeIcon:"🔥",workout:{format:"wkt",version:1,category:"Cardio / HIIT",sport:"Fitness",routines:[{name:"HIIT Full Body",author:"",routineCycles:1,restBetweenRoutinesSeconds:0,prepareDurationSeconds:10,exercises:[{id:"ex-hiit-1",name:"Burpees",workDurationSeconds:30,roundCount:3,restBetweenRoundsSeconds:15,restAfterExerciseSeconds:30,mediaRef:"preset:burpees"},{id:"ex-hiit-2",name:"Zancadas",workDurationSeconds:30,roundCount:3,restBetweenRoundsSeconds:15,restAfterExerciseSeconds:30,mediaRef:"preset:lunges"},{id:"ex-hiit-3",name:"Plancha Isométrica",workDurationSeconds:30,roundCount:3,restBetweenRoundsSeconds:15,restAfterExerciseSeconds:0,mediaRef:"preset:plank"}]}]}}],Sc="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$";function su(i){return i===null||i===""?"":cu(i,6,t=>Sc.charAt(t))}function ou(i){return i===null||i===""?null:(i=i.replace(/ /g,"+"),du(i.length,32,e=>lu(Sc,i.charAt(e))))}function lu(i,e){return i.indexOf(e)}function cu(i,e,t){let n,r;const a={},s={};let o="",d="",c="",h=2,l=3,u=2,m="",x=0,_=0;for(let p=0;p<i.length;p+=1)if(o=i.charAt(p),Object.prototype.hasOwnProperty.call(a,o)||(a[o]=l++,s[o]=!0),d=c+o,Object.prototype.hasOwnProperty.call(a,d))c=d;else{if(Object.prototype.hasOwnProperty.call(s,c)){if(c.charCodeAt(0)<256){for(n=0;n<u;n++)x=x<<1,_===e-1?(_=0,m+=t(x),x=0):_++;for(r=c.charCodeAt(0),n=0;n<8;n++)x=x<<1|r&1,_===e-1?(_=0,m+=t(x),x=0):_++,r=r>>1}else{for(r=1,n=0;n<u;n++)x=x<<1|r,_===e-1?(_=0,m+=t(x),x=0):_++,r=0;for(r=c.charCodeAt(0),n=0;n<16;n++)x=x<<1|r&1,_===e-1?(_=0,m+=t(x),x=0):_++,r=r>>1}h--,h===0&&(h=Math.pow(2,u),u++),delete s[c]}else for(r=a[c],n=0;n<u;n++)x=x<<1|r&1,_===e-1?(_=0,m+=t(x),x=0):_++,r=r>>1;h--,h===0&&(h=Math.pow(2,u),u++),a[d]=l++,c=String(o)}if(c!==""){if(Object.prototype.hasOwnProperty.call(s,c)){if(c.charCodeAt(0)<256){for(n=0;n<u;n++)x=x<<1,_===e-1?(_=0,m+=t(x),x=0):_++;for(r=c.charCodeAt(0),n=0;n<8;n++)x=x<<1|r&1,_===e-1?(_=0,m+=t(x),x=0):_++,r=r>>1}else{for(r=1,n=0;n<u;n++)x=x<<1|r,_===e-1?(_=0,m+=t(x),x=0):_++,r=0;for(r=c.charCodeAt(0),n=0;n<16;n++)x=x<<1|r&1,_===e-1?(_=0,m+=t(x),x=0):_++,r=r>>1}h--,h===0&&(h=Math.pow(2,u),u++),delete s[c]}else for(r=a[c],n=0;n<u;n++)x=x<<1|r&1,_===e-1?(_=0,m+=t(x),x=0):_++,r=r>>1;h--,h===0&&(h=Math.pow(2,u),u++)}for(r=2,n=0;n<u;n++)x=x<<1|r&1,_===e-1?(_=0,m+=t(x),x=0):_++,r=r>>1;for(;;)if(x=x<<1,_===e-1){m+=t(x);break}else _++;return m}function du(i,e,t){const n=[];let r=4,a=4,s=3,o="";const d=[];let c,h=0,l=0,u=Math.pow(2,2),m=1,x="";const _={val:t(0),position:e,index:1};for(let p=0;p<3;p+=1)n[p]=String(p);for(;m!==u;)l=_.val&_.position,_.position>>=1,_.position===0&&(_.position=e,_.val=t(_.index++)),h|=(l>0?1:0)*m,m<<=1;switch(h){case 0:for(h=0,u=Math.pow(2,8),m=1;m!==u;)l=_.val&_.position,_.position>>=1,_.position===0&&(_.position=e,_.val=t(_.index++)),h|=(l>0?1:0)*m,m<<=1;x=String.fromCharCode(h);break;case 1:for(h=0,u=Math.pow(2,16),m=1;m!==u;)l=_.val&_.position,_.position>>=1,_.position===0&&(_.position=e,_.val=t(_.index++)),h|=(l>0?1:0)*m,m<<=1;x=String.fromCharCode(h);break;case 2:return""}for(n[3]=x,c=x,d.push(x);;){if(_.index>i)return"";for(h=0,u=Math.pow(2,s),m=1;m!==u;)l=_.val&_.position,_.position>>=1,_.position===0&&(_.position=e,_.val=t(_.index++)),h|=(l>0?1:0)*m,m<<=1;let p;switch(p=h){case 0:for(h=0,u=Math.pow(2,8),m=1;m!==u;)l=_.val&_.position,_.position>>=1,_.position===0&&(_.position=e,_.val=t(_.index++)),h|=(l>0?1:0)*m,m<<=1;n[a++]=String.fromCharCode(h),p=a-1,r--;break;case 1:for(h=0,u=Math.pow(2,16),m=1;m!==u;)l=_.val&_.position,_.position>>=1,_.position===0&&(_.position=e,_.val=t(_.index++)),h|=(l>0?1:0)*m,m<<=1;n[a++]=String.fromCharCode(h),p=a-1,r--;break;case 2:return d.join("")}if(r===0&&(r=Math.pow(2,s),s++),n[p])o=n[p];else if(p===a)o=c+c.charAt(0);else return null;d.push(o),n[a++]=c+o.charAt(0),r--,c=o,r===0&&(r=Math.pow(2,s),s++)}}const yc=["fuerza","calistenia","cardio","hiit","combate","movilidad"];function Ma(i,e){const t={fuerza:"Fuerza",calistenia:"Calistenia",cardio:"Cardio",hiit:"HIIT",combate:"Combate",movilidad:"Movilidad"};return(e==null?void 0:e[`disc_${i}`])||t[i]}function Aa(i,e){const t={pecho:"Pecho",espalda:"Espalda",hombros:"Hombros",brazos:"Brazos",piernas:"Piernas",gluteos:"Glúteos",core:"Core",cuerpo_completo:"Cuerpo Completo"};return(e==null?void 0:e[`muscle_${i}`])||t[i]}function wa(i,e){const t={sin_equipo:"Sin equipo",mancuernas:"Mancuernas",barra:"Barra",kettlebell:"Kettlebell",soga:"Soga",saco:"Saco",cajon:"Cajón",banda:"Banda"};return(e==null?void 0:e[`equip_${i}`])||t[i]}const Ea="timer_custom_gifs_v1";function bn(){try{const i=localStorage.getItem(Ea);if(!i)return[];const e=JSON.parse(i);return Array.isArray(e)?e.filter(t=>!!t&&typeof t.id=="string"&&typeof t.label=="string"&&typeof t.mediaData=="string"&&t.mediaData.startsWith("data:image/")):[]}catch{return[]}}function _r(i){var s,o;const e=i.label.trim()||"Ejercicio Personalizado",t=bn(),n=t.findIndex(d=>d.label.toLowerCase()===e.toLowerCase()),r={id:n>=0?t[n].id:`custom-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,label:e,category:((s=i.category)==null?void 0:s.trim())||"Personalizado",mediaData:i.mediaData,sourceQuery:((o=i.sourceQuery)==null?void 0:o.trim())||e,spec3D:i.spec3D,createdAt:Date.now()},a=n>=0?t.map((d,c)=>c===n?r:d):[r,...t].slice(0,30);try{localStorage.setItem(Ea,JSON.stringify(a))}catch{try{localStorage.setItem(Ea,JSON.stringify(a.slice(0,10)))}catch{}}return a}function Mc(i){const e=bn().filter(t=>t.id!==i);try{localStorage.setItem(Ea,JSON.stringify(e))}catch{}return e}function uu(i){return i.trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9_-]+/g,"_").replace(/^_+|_+$/g,"")||"ejercicio_gif"}async function Ac(i,e){const t=uu(e),n=t.endsWith(".gif")?t:`${t}.gif`,r=window;if(typeof r.showSaveFilePicker=="function")try{const o=await r.showSaveFilePicker({suggestedName:n,types:[{description:"Animación GIF (.gif)",accept:{"image/gif":[".gif"]}}]}),d=await o.createWritable();return await d.write(i),await d.close(),o.name||n}catch(o){if((o==null?void 0:o.name)==="AbortError")return null}const a=URL.createObjectURL(i),s=document.createElement("a");return s.href=a,s.download=n,document.body.appendChild(s),s.click(),document.body.removeChild(s),URL.revokeObjectURL(a),n}async function wc(i,e){const n=await(await fetch(i)).blob();return Ac(n,e)}const hu=[["jumping_jacks","Jumping Jacks","Cardio",!0,"cardio","cuerpo_completo","sin_equipo"],["burpees","Burpees","HIIT",!0,"hiit","cuerpo_completo","sin_equipo"],["pushups","Flexiones","Fuerza",!0,"calistenia","pecho","sin_equipo"],["squats","Sentadillas","Fuerza",!0,"calistenia","piernas","sin_equipo"],["lunges","Zancadas","Fuerza",!0,"calistenia","piernas","sin_equipo"],["plank","Plancha","Core",!0,"calistenia","core","sin_equipo"],["mountain_climbers","Escaladores","HIIT",!0,"hiit","core","sin_equipo"],["high_knees","Rodillas Arriba","Cardio",!0,"cardio","piernas","sin_equipo"],["crunches","Abdominales","Core",!0,"calistenia","core","sin_equipo"],["bicycle_crunches","Bicicleta Abd.","Core",!0,"calistenia","core","sin_equipo"],["russian_twists","Giros Rusos","Core",!0,"calistenia","core","sin_equipo"],["leg_raises","Elev. Piernas","Core",!0,"calistenia","core","sin_equipo"],["jumping_rope","Saltar Soga","Cardio",!0,"cardio","cuerpo_completo","soga"],["box_jumps","Saltos Cajón","HIIT",!0,"hiit","piernas","cajon"],["kettlebell_swing","Kettlebell Swing","Fuerza",!0,"fuerza","gluteos","kettlebell"],["dumbbell_curl","Curl Bíceps","Fuerza",!0,"fuerza","brazos","mancuernas"],["shoulder_press","Press Hombros","Fuerza",!0,"fuerza","hombros","mancuernas"],["tricep_dips","Fondos Tríceps","Fuerza",!0,"calistenia","brazos","sin_equipo"],["pullups","Dominadas","Fuerza",!0,"calistenia","espalda","barra"],["deadlift","Peso Muerto","Fuerza",!0,"fuerza","espalda","barra"],["bench_press","Press Banca","Fuerza",!0,"fuerza","pecho","barra"],["shadow_boxing","Sombra Boxeo","Boxeo",!0,"combate","cuerpo_completo","sin_equipo"],["heavy_bag","Saco Boxeo","Boxeo",!0,"combate","cuerpo_completo","saco"],["stretch_cool","Estiramiento","Movilidad",!0,"movilidad","cuerpo_completo","sin_equipo"],["calf_raises","Elev. Talones","Fuerza",!1,"calistenia","piernas","sin_equipo"],["glute_bridge","Puente Glúteos","Fuerza",!1,"calistenia","gluteos","sin_equipo"],["side_plank","Plancha Lateral","Core",!1,"calistenia","core","sin_equipo"],["superman","Superman","Core",!1,"calistenia","espalda","sin_equipo"],["wall_sit","Sentadilla Pared","Fuerza",!1,"calistenia","piernas","sin_equipo"],["sumo_squat","Sentadilla Sumo","Fuerza",!1,"fuerza","piernas","kettlebell"],["bent_over_row","Remo Barra","Fuerza",!1,"fuerza","espalda","barra"],["lateral_raises","Elev. Laterales","Fuerza",!1,"fuerza","hombros","mancuernas"],["tricep_kickback","Patada Tríceps","Fuerza",!1,"fuerza","brazos","mancuernas"],["arnold_press","Press Arnold","Fuerza",!1,"fuerza","hombros","mancuernas"],["front_kick","Patada Frontal","Boxeo",!1,"combate","piernas","sin_equipo"],["uppercut_hook","Uppercut y Gancho","Boxeo",!1,"combate","brazos","sin_equipo"],["skater_jumps","Saltos Patinador","Cardio",!1,"cardio","piernas","sin_equipo"],["butt_kicks","Talones al Glúteo","Cardio",!1,"cardio","piernas","sin_equipo"],["flutter_kicks","Patadas Tijera","Core",!1,"calistenia","core","sin_equipo"],["cat_cow","Gato - Vaca","Movilidad",!1,"movilidad","espalda","sin_equipo"],["child_pose","Postura del Niño","Movilidad",!1,"movilidad","espalda","sin_equipo"],["cobra_stretch","Estiramiento Cobra","Movilidad",!1,"movilidad","core","sin_equipo"],["hip_opener","Apertura de Cadera","Movilidad",!1,"movilidad","piernas","sin_equipo"],["jump_squats","Sentadilla con Salto","HIIT",!1,"hiit","piernas","sin_equipo"],["plank_jacks","Plank Jacks","HIIT",!1,"hiit","core","sin_equipo"],["tuck_jumps","Saltos Rodillas al Pecho","HIIT",!1,"hiit","piernas","sin_equipo"],["roundhouse_kick","Patada Circular","Combate",!1,"combate","piernas","sin_equipo"],["knee_strike","Rodillazo Muay Thai","Combate",!1,"combate","cuerpo_completo","sin_equipo"],["slip_weave","Esquive de Boxeo","Combate",!1,"combate","core","sin_equipo"],["sprint_in_place","Sprint en el Lugar","Cardio",!1,"cardio","cuerpo_completo","sin_equipo"],["goblet_squat","Sentadilla Goblet","Fuerza",!1,"fuerza","piernas","kettlebell"],["romanian_deadlift","Peso Muerto Rumano","Fuerza",!1,"fuerza","gluteos","mancuernas"]],wn=hu.map(([i,e,t,n,r,a,s])=>({key:i,label:e,category:t,discipline:r,muscleGroup:a,equipment:s,mediaRef:`preset:${i}`,url:`./exercises/${i}.gif`,bundled:n}));function Oa(i){if(!i)return;const e=i.startsWith("preset:")?i.slice(7):i;return wn.find(t=>t.key.toLowerCase()===e.toLowerCase())}function fu(i){const e={...i},t=e.mediaRef||e.mediaId;if(delete e.mediaId,typeof e.mediaData=="string"&&e.mediaData.startsWith("data:image/")?e.mediaData=e.mediaData:delete e.mediaData,t&&typeof t=="string"){const n=Oa(t);n?e.mediaRef=n.mediaRef:t.startsWith("preset:")?e.mediaRef=t:delete e.mediaRef}else delete e.mediaRef;return e}function Ro(i){if(!i)return null;if(typeof i.mediaData=="string"&&i.mediaData.startsWith("data:image/"))return i.mediaData;const e=Oa(i.mediaRef||i.mediaId);return e?e.url:null}function pu(i){if(!i||!i.includes("base64,"))return null;const e=i.slice(i.indexOf("base64,")+7);if(!e)return null;const t=e.endsWith("==")?2:e.endsWith("=")?1:0,n=Math.max(0,Math.floor(e.length*3/4)-t);return Math.max(1,Math.round(n/1024))}const Si={x:0,y:0,z:0,yawDeg:0},Fn={pelvisOffsetX:0,pelvisOffsetY:0,pelvisOffsetZ:0,pelvisPitch:0,pelvisRoll:0,torsoPitch:0,torsoTwist:0,torsoRoll:0,headPitch:0,leftArmLift:8,rightArmLift:8,leftArmOut:8,rightArmOut:8,leftArmRot:0,rightArmRot:0,leftElbowFlex:12,rightElbowFlex:12,leftWristRot:0,rightWristRot:0,leftHipFlex:0,rightHipFlex:0,leftHipOut:4,rightHipOut:4,leftHipRot:0,rightHipRot:0,leftKneeFlex:4,rightKneeFlex:4,leftAnkleFlex:0,rightAnkleFlex:0};function Ec(i){return i==="supine"||i==="prone"||i==="plank"||i==="quadruped"||i==="kneeling"}function Po(i){return i?i==="hands"?"hands_front":i==="back"?"full_back":i:"none"}function nr(i,e){const t=Po(e);if(t!=="none")return{orientation:["upper_back","forearms","hands_front","hands_behind","rear_foot","both_feet","hips_prone","step_top"].includes(t)?"transverse":"longitudinal",inclineDeg:0,support:t};switch(i){case"supine":return{orientation:"longitudinal",inclineDeg:0,support:"full_back"};case"prone":return{orientation:"longitudinal",inclineDeg:30,support:"chest_prone"};case"plank":return{orientation:"transverse",inclineDeg:0,support:"hands_front"};case"quadruped":case"kneeling":return{orientation:"transverse",inclineDeg:0,support:"forearms"};case"seated_bench":case"seated":return{orientation:"longitudinal",inclineDeg:0,support:"seat"};case"standing":default:return{orientation:"transverse",inclineDeg:0,support:"rear_foot"}}}function Ci(i,e){return e!=="none"?e:i!=="none"?i:"none"}function In(i){var l,u,m,x,_,p,f,y;const e=i.prop||"none",t=i.benchSupport!==void 0&&i.benchSupport!=="none";let n=i.station??"none";i.station===void 0&&(e==="bench"||i.posture==="seated_bench"||t?n="bench":e==="box"?n="box":e==="pullup_bar"||i.posture==="hanging"?n="pullup_bar":(e==="mat"||e==="ab_wheel"||i.posture==="supine"||i.posture==="prone"||i.posture==="plank"||i.posture==="side_plank"||i.posture==="quadruped"||i.posture==="kneeling"||i.posture==="seated_row"||i.posture==="seated")&&(n="mat"));let r=i.load??"none";i.load===void 0&&(["dumbbells","barbell","kettlebell","plate","jump_rope","cable_low","cable_mid","cable_high","ab_wheel","gloves"].includes(e)?r=e:e==="bench"&&i.posture==="supine"&&!t&&(i.poseB.leftArmLift+i.poseB.rightArmLift)*.5>55&&(r="barbell"));const a=nr(i.posture,((l=i.benchConfig)==null?void 0:l.support)??i.benchSupport),s={orientation:((u=i.benchConfig)==null?void 0:u.orientation)??a.orientation,inclineDeg:((m=i.benchConfig)==null?void 0:m.inclineDeg)??a.inclineDeg,support:Po(((x=i.benchConfig)==null?void 0:x.support)??i.benchSupport??a.support)},o={x:((_=i.stationOffset)==null?void 0:_.x)??0,y:((p=i.stationOffset)==null?void 0:p.y)??0,z:((f=i.stationOffset)==null?void 0:f.z)??0,yawDeg:((y=i.stationOffset)==null?void 0:y.yawDeg)??0},d=i.weightSize??"medium",c=i.loadPlacement??"both_hands",h=i.extraProp??"none";return{station:n,benchConfig:s,stationOffset:o,load:r,weightSize:d,loadPlacement:c,extraProp:h}}function Qi(i){return{...i,pelvisOffsetX:-(i.pelvisOffsetX??0),pelvisRoll:-i.pelvisRoll,torsoTwist:-i.torsoTwist,torsoRoll:-i.torsoRoll,leftArmLift:i.rightArmLift,rightArmLift:i.leftArmLift,leftArmOut:i.rightArmOut,rightArmOut:i.leftArmOut,leftArmRot:i.rightArmRot,rightArmRot:i.leftArmRot,leftElbowFlex:i.rightElbowFlex,rightElbowFlex:i.leftElbowFlex,leftWristRot:i.rightWristRot??0,rightWristRot:i.leftWristRot??0,leftHipFlex:i.rightHipFlex,rightHipFlex:i.leftHipFlex,leftHipOut:i.rightHipOut,rightHipOut:i.leftHipOut,leftHipRot:i.rightHipRot??0,rightHipRot:i.leftHipRot??0,leftKneeFlex:i.rightKneeFlex,rightKneeFlex:i.leftKneeFlex,leftAnkleFlex:i.rightAnkleFlex??0,rightAnkleFlex:i.leftAnkleFlex??0}}function mu(i,e){const t=e==="supine"||e==="prone"||e==="plank"||e==="side_plank"||e==="quadruped"||e==="kneeling"||e==="seated_row"||e==="seated";switch(i){case"front":return 0;case"side":return t?.12:Math.PI/2-.05;case"low_side":return .72;case"overhead":return .24;case"three_quarter":default:return .56}}function mi(i,e=!1){if(!i)return i;const t=[[/\bderecha\b/g,"izquierda",/\bizquierda\b/g,"derecha"],[/\bDerecha\b/g,"Izquierda",/\bIzquierda\b/g,"Derecha"],[/\bDERECHA\b/g,"IZQUIERDA",/\bIZQUIERDA\b/g,"DERECHA"],[/\bderecho\b/g,"izquierdo",/\bizquierdo\b/g,"derecho"],[/\bDerecho\b/g,"Izquierdo",/\bIzquierdo\b/g,"Derecho"],[/\bDERECHO\b/g,"IZQUIERDO",/\bIZQUIERDO\b/g,"DERECHO"],[/\bder\./g,"izq.",/\bizq\./g,"der."],[/\bDer\./g,"Izq.",/\bIzq\./g,"Der."],[/\bder\b/g,"izq",/\bizq\b/g,"der"],[/\bDer\b/g,"Izq",/\bIzq\b/g,"Der"],[/\bDER\b/g,"IZQ",/\bIZQ\b/g,"DER"],[/\bright\b/g,"left",/\bleft\b/g,"right"],[/\bRight\b/g,"Left",/\bLeft\b/g,"Right"],[/\bRIGHT\b/g,"LEFT",/\bLEFT\b/g,"RIGHT"],[/\bdireita\b/g,"esquerda",/\besquerda\b/g,"direita"],[/\bDireita\b/g,"Esquerda",/\bEsquerda\b/g,"Direita"],[/\bdireito\b/g,"esquerdo",/\besquerdo\b/g,"direito"],[/\bDireito\b/g,"Esquerdo",/\bEsquerdo\b/g,"Direito"],[/\bdroite\b/g,"gauche",/\bgauche\b/g,"droite"],[/\bDroite\b/g,"Gauche",/\bGauche\b/g,"Droite"],[/\brechts\b/g,"links",/\blinks\b/g,"rechts"],[/\bRechts\b/g,"Links",/\bLinks\b/g,"Rechts"],[/\bdestra\b/g,"sinistra",/\bsinistra\b/g,"destra"],[/\bDestra\b/g,"Sinistra",/\bSinistra\b/g,"Destra"]];let n=i,r=!1;return t.forEach(([a,s,o,d],c)=>{const h=`__SWAP_LR_${c}__`;n=n.replace(a,()=>(r=!0,h)).replace(o,()=>(r=!0,d)).split(h).join(s)}),!r&&e?/\s*\(Espejo\)$/i.test(n)?n.replace(/\s*\(Espejo\)$/i,"").trim():`${n.trim()} (Espejo)`:n}function Ua(i){const e=i.loadPlacement==="left_hand"?"right_hand":i.loadPlacement==="right_hand"?"left_hand":i.loadPlacement,t=i.orbitYaw??mu(i.camera,i.posture),r=Ec(i.posture)?Math.PI-t:-t,a=i.stationOffset?{...i.stationOffset,x:-i.stationOffset.x,yawDeg:-i.stationOffset.yawDeg}:void 0;return{...i,title:mi(i.title),loadPlacement:e,stationOffset:a,orbitYaw:r,poseA:Qi(i.poseA),poseM:i.poseM?Qi(i.poseM):void 0,poseB:Qi(i.poseB)}}function Ke(i){switch(i){case"supine":return{...Fn,headPitch:15,leftArmLift:0,rightArmLift:0,leftArmOut:12,rightArmOut:12,leftHipFlex:10,rightHipFlex:10,leftKneeFlex:10,rightKneeFlex:10};case"prone":return{...Fn,headPitch:-22,leftArmLift:165,rightArmLift:165,leftArmOut:8,rightArmOut:8,leftHipFlex:-5,rightHipFlex:-5};case"plank":return{...Fn,headPitch:-15,leftArmLift:88,rightArmLift:88,leftElbowFlex:6,rightElbowFlex:6,leftHipFlex:0,rightHipFlex:0,leftAnkleFlex:-15,rightAnkleFlex:-15};case"side_plank":return{...Fn,headPitch:0,leftArmLift:0,leftArmOut:80,leftArmRot:0,leftElbowFlex:90,rightArmLift:4,rightArmOut:8,rightArmRot:0,rightElbowFlex:12,leftHipOut:2,rightHipOut:4,leftKneeFlex:4,rightKneeFlex:4};case"quadruped":return{...Fn,headPitch:-18,leftArmLift:88,rightArmLift:88,leftElbowFlex:4,rightElbowFlex:4,leftHipFlex:88,rightHipFlex:88,leftKneeFlex:90,rightKneeFlex:90};case"kneeling":return{...Fn,torsoPitch:4,leftArmLift:20,rightArmLift:20,leftElbowFlex:25,rightElbowFlex:25,leftHipFlex:4,rightHipFlex:4,leftKneeFlex:92,rightKneeFlex:92};case"seated_row":case"seated":return{...Fn,torsoPitch:4,leftArmLift:68,rightArmLift:68,leftArmRot:18,rightArmRot:18,leftElbowFlex:18,rightElbowFlex:18,leftHipFlex:88,rightHipFlex:88,leftHipOut:6,rightHipOut:6,leftKneeFlex:18,rightKneeFlex:18};case"seated_bench":return{...Fn,torsoPitch:0,leftArmLift:22,rightArmLift:22,leftElbowFlex:55,rightElbowFlex:55,leftHipFlex:88,rightHipFlex:88,leftHipOut:12,rightHipOut:12,leftKneeFlex:90,rightKneeFlex:90};case"hanging":return{...Fn,leftArmLift:174,rightArmLift:174,leftArmOut:22,rightArmOut:22,leftElbowFlex:8,rightElbowFlex:8,leftWristRot:80,rightWristRot:80,leftHipFlex:6,rightHipFlex:6,leftKneeFlex:18,rightKneeFlex:18,leftAnkleFlex:20,rightAnkleFlex:20};case"standing":default:return{...Fn}}}function Tc(i){switch(i){case"seated_bench":return"bench";case"hanging":return"pullup_bar";case"supine":case"prone":case"plank":case"side_plank":case"quadruped":case"kneeling":case"seated_row":case"seated":return"mat";case"standing":default:return"none"}}function Cc(i){switch(i){case"side_plank":case"hanging":return"front";case"supine":case"prone":case"plank":case"quadruped":case"kneeling":return"low_side";case"seated_row":case"seated_bench":case"seated":case"standing":default:return"three_quarter"}}function Rc(i,e="Ejercicio personalizado"){const t=Ke(i),n=Tc(i),r=i==="seated_row"?"cable_low":"none";return{title:e,posture:i,prop:Ci(n,r),station:n,benchConfig:n==="bench"?nr(i):void 0,load:r,weightSize:"medium",loadPlacement:"both_hands",extraProp:"none",camera:Cc(i),frameDelayMs:80,isometricPulse:!1,autoGround:i!=="hanging",poseA:{...t},poseB:{...t}}}function gu(i){return i.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim()}function te(i,e){return e.some(t=>i.includes(t))}const al=[{id:"hip_thrust_barbell",family:"Banco (Longitudinal y Transversal)",label:"Hip thrust transversal con barra y banda",query:"Hip thrust transversal en banco con barra pesada y banda"},{id:"bench_press_flat",family:"Banco (Longitudinal y Transversal)",label:"Press banca plano con barra",query:"Press banca plano con barra"},{id:"incline_db_press",family:"Banco (Longitudinal y Transversal)",label:"Press inclinado 35° con mancuernas",query:"Press inclinado en banco con mancuernas"},{id:"incline_db_fly",family:"Banco (Longitudinal y Transversal)",label:"Aperturas con mancuernas en banco",query:"Aperturas en banco con mancuernas"},{id:"pullover_transverse",family:"Banco (Longitudinal y Transversal)",label:"Pull-over transversal en banco con mancuerna",query:"Pull-over transversal en banco con mancuerna"},{id:"db_bench_row_3pt",family:"Banco (Longitudinal y Transversal)",label:"Remo unilateral en banco (mano + rodilla)",query:"Remo unilateral con mancuerna apoyando mano y rodilla en banco"},{id:"chest_supported_row",family:"Banco (Longitudinal y Transversal)",label:"Remo pecho apoyado en banco inclinado",query:"Remo con mancuernas pecho apoyado en banco inclinado"},{id:"incline_rear_delt",family:"Banco (Longitudinal y Transversal)",label:"Pájaros pecho apoyado en banco inclinado",query:"Pájaros con mancuernas pecho apoyado en banco inclinado"},{id:"seated_shoulder_press_backrest",family:"Banco (Longitudinal y Transversal)",label:"Press militar sentado con respaldo 80°",query:"Press militar sentado en banco con respaldo y mancuernas"},{id:"concentration_curl",family:"Banco (Longitudinal y Transversal)",label:"Curl concentrado sentado transversal",query:"Curl concentrado sentado en banco con mancuerna derecha"},{id:"incline_bicep_curl",family:"Banco (Longitudinal y Transversal)",label:"Curl de bíceps en banco inclinado",query:"Curl de bíceps en banco inclinado con mancuernas"},{id:"preacher_curl",family:"Banco (Longitudinal y Transversal)",label:"Curl predicador apoyando brazos en banco",query:"Curl predicador en banco con barra"},{id:"skullcrusher_bench",family:"Banco (Longitudinal y Transversal)",label:"Press francés (Skullcrusher) en banco",query:"Press francés tumbado en banco con barra"},{id:"bench_dips",family:"Banco (Longitudinal y Transversal)",label:"Fondos de tríceps en banco (Bench Dips)",query:"Fondos de tríceps apoyando manos atrás en banco"},{id:"bench_glute_kickback",family:"Banco (Longitudinal y Transversal)",label:"Patada de glúteo con antebrazos en banco",query:"Patada de glúteo pierna derecha con antebrazos en banco"},{id:"incline_pushup_bench",family:"Banco (Longitudinal y Transversal)",label:"Flexiones inclinadas manos en banco",query:"Flexiones inclinadas apoyando manos en banco"},{id:"decline_pushup_bench",family:"Banco (Longitudinal y Transversal)",label:"Flexiones declinadas pies en banco",query:"Flexiones declinadas con pies elevados en banco"},{id:"reverse_hyper_bench",family:"Banco (Longitudinal y Transversal)",label:"Reverse Hyper / Lumbar cadera en banco",query:"Reverse hyper apoyando cadera en banco"},{id:"barbell_back_squat",family:"Piernas, Glúteos y Cajón",label:"Sentadilla trasera con barra olímpica",query:"Sentadilla trasera con barra pesada"},{id:"goblet_squat_kb",family:"Piernas, Glúteos y Cajón",label:"Sentadilla Goblet con kettlebell",query:"Sentadilla goblet con kettlebell"},{id:"bulgarian_split_db",family:"Piernas, Glúteos y Cajón",label:"Sentadilla búlgara con mancuernas",query:"Sentadilla búlgara pierna izquierda con mancuernas"},{id:"db_lunges",family:"Piernas, Glúteos y Cajón",label:"Zancada / Estocada con mancuernas",query:"Zancada pierna derecha con mancuernas"},{id:"side_lunge",family:"Piernas, Glúteos y Cajón",label:"Zancada lateral (Cossack / Side lunge)",query:"Zancada lateral derecha"},{id:"box_step_up",family:"Piernas, Glúteos y Cajón",label:"Subida al cajón (Step-up) con mancuernas",query:"Subida al cajón pierna derecha con mancuernas"},{id:"box_jump",family:"Piernas, Glúteos y Cajón",label:"Salto pliométrico al cajón (Box jump)",query:"Salto al cajón"},{id:"deadlift_heavy",family:"Piernas, Glúteos y Cajón",label:"Peso muerto convencional con barra XL",query:"Peso muerto con barra olímpica muy pesada"},{id:"rdl_dumbbells",family:"Piernas, Glúteos y Cajón",label:"Peso muerto rumano con mancuernas",query:"Peso muerto rumano con mancuernas"},{id:"single_leg_rdl",family:"Piernas, Glúteos y Cajón",label:"Peso muerto unilateral a 1 pierna con kettlebell",query:"Peso muerto unilateral a una pierna con kettlebell"},{id:"glute_bridge_band",family:"Piernas, Glúteos y Cajón",label:"Puente de glúteo con banda en rodillas",query:"Puente de glúteo con banda elástica"},{id:"clamshell_band",family:"Piernas, Glúteos y Cajón",label:"Clamshell (Almeja) lateral con banda",query:"Clamshell almeja lateral con banda"},{id:"standing_calf_raise",family:"Piernas, Glúteos y Cajón",label:"Elevación de gemelos de pie con mancuernas",query:"Elevación de talones gemelos con mancuernas"},{id:"seated_calf_raise",family:"Piernas, Glúteos y Cajón",label:"Elevación de gemelos sentado en banco",query:"Elevación de gemelos sentado en banco con barra"},{id:"lat_pulldown_bench",family:"Poleas, Barra y Tren Superior",label:"Jalón al pecho sentado en banco (Polea alta)",query:"Jalón al pecho en polea alta sentado en banco"},{id:"seated_cable_row",family:"Poleas, Barra y Tren Superior",label:"Remo bajo con polea (Gironda)",query:"Remo bajo con polea"},{id:"straight_arm_pulldown",family:"Poleas, Barra y Tren Superior",label:"Pull-over en polea alta brazos rectos",query:"Pullover en polea alta con brazos rectos"},{id:"tricep_pushdown",family:"Poleas, Barra y Tren Superior",label:"Extensión de tríceps en polea alta",query:"Extensión de tríceps en polea alta"},{id:"face_pull",family:"Poleas, Barra y Tren Superior",label:"Face pull en polea media",query:"Face pull en polea"},{id:"cable_glute_kickback",family:"Poleas, Barra y Tren Superior",label:"Patada de glúteo en polea baja",query:"Patada de glúteo en polea baja pierna derecha"},{id:"pullups_pronated",family:"Poleas, Barra y Tren Superior",label:"Dominadas pronas en barra",query:"Dominadas en barra"},{id:"arnold_press",family:"Poleas, Barra y Tren Superior",label:"Press Arnold con giro de muñecas",query:"Press Arnold con mancuernas"},{id:"lateral_raises",family:"Poleas, Barra y Tren Superior",label:"Elevaciones laterales con mancuernas",query:"Elevaciones laterales con mancuernas livianas"},{id:"hammer_curl",family:"Poleas, Barra y Tren Superior",label:"Curl martillo alternado",query:"Curl martillo con mancuernas"},{id:"side_plank_dips",family:"Planchas, Core y Movilidad",label:"Plancha lateral con elevación de cadera",query:"Plancha lateral con elevación de cadera"},{id:"side_plank_star",family:"Planchas, Core y Movilidad",label:"Plancha lateral estrella (abducción)",query:"Plancha lateral estrella con abducción de pierna"},{id:"ab_wheel",family:"Planchas, Core y Movilidad",label:"Rueda abdominal de rodillas",query:"Rueda abdominal de rodillas"},{id:"russian_twist_plate",family:"Planchas, Core y Movilidad",label:"Giro ruso sentado con disco",query:"Giro ruso sentado con disco"},{id:"dead_bug",family:"Planchas, Core y Movilidad",label:"Bicho muerto alternado (Dead bug)",query:"Bicho muerto alternado"},{id:"bird_dog",family:"Planchas, Core y Movilidad",label:"Bird dog en cuatro apoyos",query:"Bird dog perro de caza"},{id:"pallof_press",family:"Planchas, Core y Movilidad",label:"Press Pallof / Giro leñador en polea",query:"Press Pallof en polea media"},{id:"hanging_leg_raise",family:"Planchas, Core y Movilidad",label:"Elevación de piernas colgado en barra",query:"Elevación de piernas colgado en barra"},{id:"jump_rope_basic",family:"Soga, Cardio, HIIT y Combate",label:"Saltar la soga básico",query:"Saltar la soga"},{id:"jump_rope_boxer",family:"Soga, Cardio, HIIT y Combate",label:"Saltar la soga paso boxeador alternado",query:"Saltar la soga alternado boxeador"},{id:"kettlebell_swing",family:"Soga, Cardio, HIIT y Combate",label:"Kettlebell Swing potente",query:"Kettlebell swing"},{id:"db_thruster",family:"Soga, Cardio, HIIT y Combate",label:"Thruster (Sentadilla + Press) 3 fases",query:"Thruster sentadilla y press con mancuernas"},{id:"burpee_3phase",family:"Soga, Cardio, HIIT y Combate",label:"Burpee completo (3 tiempos)",query:"Burpees"},{id:"shadow_boxing",family:"Soga, Cardio, HIIT y Combate",label:"Boxeo Jab-Cross con guantes",query:"Sombra boxeo con guantes"}];function qe(i){var a;const e=i.station??"none",t=i.load??"none",n=i.prop??Ci(e,t),r=((a=i.benchConfig)==null?void 0:a.support)??i.benchSupport??"none";return{...i,prop:n,station:e,benchSupport:r,weightSize:i.weightSize??"medium",loadPlacement:i.loadPlacement??"both_hands",extraProp:i.extraProp??"none"}}function Ei(i){const e=i.trim()||"Ejercicio personalizado",t=gu(e),n=[],r=te(t,["izquierd","left"," izq"])&&!te(t,["derech","right"," der"]),a=te(t,["derech","right"," der"])&&!te(t,["izquierd","left"," izq"]),s=te(t,["una pierna","un brazo","una mano","unilateral","single leg","single arm","concentrad","izquierd","derech","left","right"]),o=te(t,["alternad","alterno","alterna","boxeador"]),d=te(t,["isometric","mantener","hold","estatic","aguantar","pared","wall sit"]);let c="medium";te(t,["muy pesad","olimpic","maximo","xl","extra pesad"])?(c="xl",n.push("Carga XL olímpica")):te(t,["pesad","grande","heavy","alta carga"])?(c="heavy",n.push("Pesas grandes (L)")):te(t,["livian","pequen","chica","liger","light","2kg","3kg"])&&(c="light",n.push("Pesas livianas (S)"));let h="none";te(t,["miniband","banda","liga","elastica"])&&(h=te(t,["tobillo","ankle"])?"miniband_ankles":"miniband_knees",n.push(h==="miniband_ankles"?"Banda en tobillos":"Banda en rodillas"));let l=null;te(t,["soga","cuerda de saltar","jump rope","jumping rope","saltar cuerda","comba","double under"])?l="jump_rope":te(t,["rueda abdominal","ab wheel","ab rollout","rodillo abdominal"])?l="ab_wheel":te(t,["polea alta","jalon","pulldown","pushdown"])?l="cable_high":te(t,["polea media","pallof","lenador","woodchop","face pull","facepull"])?l="cable_mid":te(t,["polea baja","polea","cable","gironda"])?l="cable_low":te(t,["mancuerna","dumbbell","pesa ","pesas"])?l="dumbbells":te(t,["kettlebell","pesa rusa"])?l="kettlebell":te(t,["disco","plate"])?l="plate":te(t,["barra","barbell"])&&!te(t,["dominada","pullup","pull-up","chin-up","colgado","barra fija"])?l="barbell":te(t,["guante","boxeo","jab","cross","gancho","hook","uppercut","sombra"])&&(l="gloves");const u=te(t,["banco","bench","predicador","banca"]),m=te(t,["cajon","box","step","escalon","silla"]),x=te(t,["transversal","cruzad","perpendicular","horcajadas"]),_=te(t,["longitudinal","a lo largo"]);let p=null;te(t,["declinad","decline"])?p=-15:te(t,["respaldo","80 grados","vertical"])?p=80:te(t,["45 grados","45°"])?p=45:te(t,["inclinad","incline","30 grados","35 grados"])?p=35:te(t,["plano","flat"])&&(p=0);const f=(v,S="neutral")=>{let b={...v,title:e,weightSize:c!=="medium"?c:v.weightSize??"medium",extraProp:h!=="none"?h:v.extraProp??"none"};return l&&b.load!==l&&(b.load=l,l==="kettlebell"&&b.loadPlacement==="both_hands"&&b.posture==="standing"&&te(t,["goblet","copa","pecho"])&&(b.loadPlacement="goblet")),u&&b.station!=="bench"?(b.station="bench",b.benchConfig=b.benchConfig??nr(b.posture)):m&&b.station!=="box"&&(b.station="box"),b.station==="bench"&&b.benchConfig&&(b.benchConfig={...b.benchConfig,orientation:x?"transverse":_?"longitudinal":b.benchConfig.orientation,inclineDeg:p!==null?p:b.benchConfig.inclineDeg},b.benchSupport=b.benchConfig.support),b.prop=Ci(b.station??"none",b.load??"none"),S==="right"&&r||S==="left"&&a?(b=Ua(b),b.title=e,n.push(r?"Lado izquierdo activo":"Lado derecho activo")):S!=="neutral"&&(a?n.push("Lado derecho activo"):r&&n.push("Lado izquierdo activo")),{spec:b,matchedNotes:n,confidence:"high"}};if(l==="jump_rope"){const v=te(t,["doble","double","rapido"]);n.push("Soga de saltar 3D animada",o?"Paso alternado de boxeador":"Salto reactivo sobre puntas");const S=Ke("standing");return f(qe({title:e,posture:"standing",station:"none",load:"jump_rope",camera:"three_quarter",frameDelayMs:v?58:68,isometricPulse:!1,autoGround:!1,poseA:{...S,pelvisOffsetY:-.03,leftArmLift:8,rightArmLift:8,leftArmOut:22,rightArmOut:22,leftElbowFlex:78,rightElbowFlex:78,leftHipFlex:o?18:6,rightHipFlex:6,leftKneeFlex:o?28:16,rightKneeFlex:16,leftAnkleFlex:18,rightAnkleFlex:18},poseB:{...S,pelvisOffsetY:v?.16:.1,leftArmLift:12,rightArmLift:12,leftArmOut:26,rightArmOut:26,leftElbowFlex:86,rightElbowFlex:86,leftHipFlex:o?4:8,rightHipFlex:o?20:8,leftKneeFlex:o?10:12,rightKneeFlex:o?32:12,leftAnkleFlex:38,rightAnkleFlex:38}}))}if(te(t,["clamshell","almeja"])){n.push("Tumbado lateral","Apertura externa de cadera (Clamshell)");const v=Ke("side_plank");return f(qe({title:e,posture:"side_plank",station:"mat",load:"none",extraProp:h!=="none"?h:"miniband_knees",camera:"front",frameDelayMs:82,isometricPulse:!1,autoGround:!0,poseA:{...v,pelvisOffsetY:-.18,leftArmLift:0,leftArmOut:78,leftElbowFlex:95,rightArmLift:25,rightElbowFlex:95,leftHipFlex:48,rightHipFlex:48,leftKneeFlex:92,rightKneeFlex:92,rightHipOut:4,rightHipRot:0},poseB:{...v,pelvisOffsetY:-.18,leftArmLift:0,leftArmOut:78,leftElbowFlex:95,rightArmLift:25,rightElbowFlex:95,leftHipFlex:48,rightHipFlex:46,leftKneeFlex:92,rightKneeFlex:92,rightHipOut:36,rightHipRot:45}}),"right")}if(te(t,["plancha","plank"])&&te(t,["lateral","side","estrella","star"])||te(t,["hip dip"])){const v=te(t,["cadera","hip dip","subir","bajar","elevacion","dinamic"])&&!te(t,["pierna","estrella","star","abduccion"]),S=te(t,["estrella","star","pierna","abduccion"]),b=te(t,["rotacion","giro","twist","aguja","thread"]);n.push("Plancha lateral 90°",v?"Elevación de cadera":S?"Abducción estrella":b?"Rotación torácica":"Isométrico sobre antebrazo");const w=Ke("side_plank");let R={...w,rightArmLift:0,rightArmOut:90,rightElbowFlex:6},F={...R,pelvisOffsetY:.025,rightArmOut:94};return v?(R={...w,rightArmOut:22,rightElbowFlex:95,pelvisOffsetY:-.14,pelvisRoll:-10,torsoRoll:12},F={...R,pelvisOffsetY:.08,pelvisRoll:8,torsoRoll:-8}):S?(R={...w,rightArmOut:95,rightElbowFlex:10,rightHipOut:8},F={...w,pelvisOffsetY:.03,rightArmOut:162,rightElbowFlex:6,rightHipOut:48}):b&&(R={...w,rightArmOut:155,rightArmLift:12,rightElbowFlex:8,torsoTwist:-15},F={...w,torsoTwist:52,torsoPitch:18,rightArmLift:75,rightArmOut:-15,rightArmRot:45,rightElbowFlex:35}),f(qe({title:e,posture:"side_plank",station:"mat",load:"none",camera:"front",frameDelayMs:v||S||b?80:95,isometricPulse:!v&&!S&&!b,autoGround:!0,poseA:R,poseB:F}),"left")}if(te(t,["hip thrust","puente","glute bridge","elevacion de cadera"])){const v=te(t,["hip thrust","banco","bench"])&&!te(t,["pies en banco","pies elevados"]),S=te(t,["pies en banco","pies elevados"]),b=l??(te(t,["hip thrust"])?"barbell":"none");n.push(v?"Banco transversal bajo escápulas":S?"Talones elevados sobre banco":"Puente de glúteo en colchoneta");const w=Ke("supine");return f(qe({title:e,posture:"supine",station:v||S?"bench":"mat",benchConfig:v?{orientation:"transverse",inclineDeg:0,support:"upper_back"}:S?{orientation:"transverse",inclineDeg:0,support:"both_feet"}:void 0,load:b,loadPlacement:b!=="none"?"hips":"both_hands",weightSize:b==="barbell"?"heavy":"medium",camera:"low_side",frameDelayMs:84,isometricPulse:d,autoGround:!v,poseA:{...w,pelvisOffsetY:v?.07:0,pelvisPitch:v?18:0,torsoPitch:v?24:0,leftHipFlex:S?78:62,rightHipFlex:s?92:S?78:62,leftKneeFlex:S?88:112,rightKneeFlex:s?25:S?88:112,leftArmLift:b!=="none"?32:0,rightArmLift:b!=="none"?32:0,leftArmOut:v&&b==="none"?58:18,rightArmOut:v&&b==="none"?58:18,leftElbowFlex:b!=="none"?35:10,rightElbowFlex:b!=="none"?35:10},poseB:{...w,pelvisOffsetY:v?.31:S?.28:.22,pelvisPitch:0,torsoPitch:v?6:20,headPitch:18,leftHipFlex:S?22:2,rightHipFlex:s?65:S?22:2,leftKneeFlex:S?85:92,rightKneeFlex:s?20:S?85:92,leftArmLift:b!=="none"?24:-10,rightArmLift:b!=="none"?24:-10,leftArmOut:v&&b==="none"?58:18,rightArmOut:v&&b==="none"?58:18,leftElbowFlex:b!=="none"?28:10,rightElbowFlex:b!=="none"?28:10}}),s?"left":"neutral")}if(te(t,["pullover","pull-over","pull over"])){if(l==="cable_high"||te(t,["polea","cable","brazos rectos"])){n.push("De pie frente a polea alta","Pull-over con brazos extendidos");const S=Ke("standing");return f(qe({title:e,posture:"standing",station:"none",load:"cable_high",camera:"side",frameDelayMs:82,isometricPulse:!1,autoGround:!0,poseA:{...S,torsoPitch:24,leftHipFlex:26,rightHipFlex:26,leftKneeFlex:16,rightKneeFlex:16,leftArmLift:135,rightArmLift:135,leftElbowFlex:14,rightElbowFlex:14},poseB:{...S,torsoPitch:28,leftHipFlex:28,rightHipFlex:28,leftKneeFlex:16,rightKneeFlex:16,leftArmLift:8,rightArmLift:8,leftElbowFlex:12,rightElbowFlex:12}}))}n.push("Escápulas en banco transversal","Pull-over con mancuerna");const v=Ke("supine");return f(qe({title:e,posture:"supine",station:"bench",benchConfig:{orientation:_?"longitudinal":"transverse",inclineDeg:0,support:_?"full_back":"upper_back"},load:l??"dumbbells",loadPlacement:"goblet",camera:"side",frameDelayMs:86,isometricPulse:!1,autoGround:!1,poseA:{...v,pelvisOffsetY:.28,leftHipFlex:12,rightHipFlex:12,leftKneeFlex:92,rightKneeFlex:92,leftArmLift:92,rightArmLift:92,leftElbowFlex:18,rightElbowFlex:18},poseB:{...v,pelvisOffsetY:.26,leftHipFlex:14,rightHipFlex:14,leftKneeFlex:92,rightKneeFlex:92,leftArmLift:172,rightArmLift:172,leftElbowFlex:26,rightElbowFlex:26}}))}if(te(t,["pecho apoyado","chest supported","seal row","curl arana","spider curl"])||te(t,["pajaro","posterior"])&&u){const v=te(t,["pajaro","posterior","vuelo"]),S=te(t,["curl","arana","spider"]);n.push("Pecho apoyado sobre banco inclinado 35°");const b=Ke("prone");return f(qe({title:e,posture:"prone",station:"bench",benchConfig:{orientation:"longitudinal",inclineDeg:p??35,support:"chest_prone"},load:l??"dumbbells",loadPlacement:"both_hands",camera:"three_quarter",frameDelayMs:82,isometricPulse:!1,autoGround:!1,poseA:{...b,pelvisOffsetY:.34,torsoPitch:-28,headPitch:-12,leftHipFlex:22,rightHipFlex:22,leftKneeFlex:25,rightKneeFlex:25,leftArmLift:78,rightArmLift:78,leftArmOut:12,rightArmOut:12,leftElbowFlex:12,rightElbowFlex:12,leftWristRot:S?-80:0,rightWristRot:S?-80:0},poseB:{...b,pelvisOffsetY:.34,torsoPitch:-30,headPitch:-14,leftHipFlex:22,rightHipFlex:22,leftKneeFlex:25,rightKneeFlex:25,leftArmLift:S?82:v?65:-12,rightArmLift:S?82:v?65:-12,leftArmOut:v?86:22,rightArmOut:v?86:22,leftElbowFlex:S?128:v?18:102,rightElbowFlex:S?128:v?18:102,leftWristRot:S?-80:0,rightWristRot:S?-80:0}}))}if(te(t,["remo","row"])&&u&&!te(t,["polea","cable"])){n.push("Banco longitudinal (mano + rodilla de apoyo)","1 mancuerna en mano activa");const v=Ke("standing");return f(qe({title:e,posture:"standing",station:"bench",benchConfig:{orientation:"longitudinal",inclineDeg:0,support:"hand_and_knee"},load:l??"dumbbells",loadPlacement:"right_hand",camera:"side",orbitYaw:-1.25,orbitPitch:.18,frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:{...v,pelvisOffsetY:-.08,torsoPitch:68,headPitch:-26,leftHipFlex:68,leftKneeFlex:86,rightHipFlex:22,rightKneeFlex:16,leftArmLift:74,leftElbowFlex:8,rightArmLift:74,rightElbowFlex:10},poseB:{...v,pelvisOffsetY:-.08,torsoPitch:68,torsoTwist:-14,headPitch:-26,leftHipFlex:68,leftKneeFlex:86,rightHipFlex:22,rightKneeFlex:16,leftArmLift:74,leftElbowFlex:8,rightArmLift:-20,rightArmOut:14,rightElbowFlex:106}}),"right")}if(te(t,["reverse hyper","hiperextension","lumbar en banco"])){const v=te(t,["reverse","piernas"]);n.push("Cadera apoyada sobre banco transversal",v?"Elevación posterior de piernas":"Extensión lumbar");const S=Ke("prone");return f(qe({title:e,posture:"prone",station:"bench",benchConfig:{orientation:"transverse",inclineDeg:0,support:"hips_prone"},load:"none",camera:"side",frameDelayMs:86,isometricPulse:!1,autoGround:!1,poseA:{...S,pelvisOffsetY:.34,torsoPitch:v?5:42,leftArmLift:v?78:130,rightArmLift:v?78:130,leftElbowFlex:v?75:115,rightElbowFlex:v?75:115,leftHipFlex:v?68:8,rightHipFlex:v?68:8,leftKneeFlex:v?18:10,rightKneeFlex:v?18:10},poseB:{...S,pelvisOffsetY:.34,torsoPitch:v?5:-16,headPitch:-22,leftArmLift:v?78:130,rightArmLift:v?78:130,leftElbowFlex:v?75:115,rightElbowFlex:v?75:115,leftHipFlex:v?-18:4,rightHipFlex:v?-18:4,leftKneeFlex:8,rightKneeFlex:8}}))}if(te(t,["fondo","dip","bench dip"])){n.push("Manos apoyadas atrás sobre banco transversal","Fondos de tríceps");const v=Ke("standing");return f(qe({title:e,posture:"standing",station:m?"box":"bench",benchConfig:{orientation:"transverse",inclineDeg:0,support:"hands_behind"},load:l==="plate"?"plate":"none",loadPlacement:"hips",camera:"side",frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:{...v,pelvisOffsetY:-.34,pelvisOffsetZ:.22,leftArmLift:-32,rightArmLift:-32,leftElbowFlex:12,rightElbowFlex:12,leftHipFlex:76,rightHipFlex:76,leftKneeFlex:38,rightKneeFlex:38,leftAnkleFlex:-15,rightAnkleFlex:-15},poseB:{...v,pelvisOffsetY:-.52,pelvisOffsetZ:.24,leftArmLift:-48,rightArmLift:-48,leftElbowFlex:96,rightElbowFlex:96,leftHipFlex:88,rightHipFlex:88,leftKneeFlex:48,rightKneeFlex:48,leftAnkleFlex:-15,rightAnkleFlex:-15}}))}if(te(t,["press banca","bench press","press inclinado","press declinado","press de pecho","aperturas","press frances","skullcrusher","rompecraneos"])){const v=te(t,["apertura","fly"]),S=te(t,["frances","skullcrusher","rompecraneos"]),b=p??(te(t,["inclinad"])?35:0),w=l??(v||b>0?"dumbbells":"barbell");n.push(b>0?`Banco longitudinal inclinado ${b}°`:b<0?"Banco longitudinal declinado":"Banco plano longitudinal",S?"Extensión de codos (Press francés)":v?"Aperturas pectorales":"Empuje pectoral");const R=Ke("supine"),F=b>0?Math.round(b*.75):b<0?-10:0;return f(qe({title:e,posture:"supine",station:"bench",benchConfig:{orientation:"longitudinal",inclineDeg:b,support:"full_back"},load:w,loadPlacement:"both_hands",camera:"three_quarter",frameDelayMs:82,isometricPulse:!1,autoGround:!1,poseA:{...R,pelvisOffsetY:.28,torsoPitch:F,leftHipFlex:28,rightHipFlex:28,leftHipOut:16,rightHipOut:16,leftKneeFlex:95,rightKneeFlex:95,leftArmLift:S?96:v?78:48,rightArmLift:S?96:v?78:48,leftArmOut:S?12:v?82:56,rightArmOut:S?12:v?82:56,leftElbowFlex:S?112:v?20:105,rightElbowFlex:S?112:v?20:105,leftWristRot:v?0:80,rightWristRot:v?0:80},poseB:{...R,pelvisOffsetY:.28,torsoPitch:F,leftHipFlex:28,rightHipFlex:28,leftHipOut:16,rightHipOut:16,leftKneeFlex:95,rightKneeFlex:95,leftArmLift:92,rightArmLift:92,leftArmOut:10,rightArmOut:10,leftElbowFlex:8,rightElbowFlex:8,leftWristRot:v?0:80,rightWristRot:v?0:80}}))}if(te(t,["curl","bicep","predicador"])){if(te(t,["concentrad"])){n.push("Sentado transversal en banco","Curl concentrado unilateral");const R=Ke("seated_bench");return f(qe({title:e,posture:"seated_bench",station:"bench",benchConfig:{orientation:"transverse",inclineDeg:0,support:"seat"},load:l??"dumbbells",loadPlacement:"right_hand",camera:"three_quarter",frameDelayMs:82,isometricPulse:!1,autoGround:!0,poseA:{...R,torsoPitch:32,torsoTwist:10,leftHipOut:32,rightHipOut:32,leftArmLift:45,leftElbowFlex:65,rightArmLift:58,rightArmOut:-10,rightElbowFlex:16,rightWristRot:-80},poseB:{...R,torsoPitch:32,torsoTwist:10,leftHipOut:32,rightHipOut:32,leftArmLift:45,leftElbowFlex:65,rightArmLift:58,rightArmOut:-10,rightElbowFlex:132,rightWristRot:-80}}),"right")}if(te(t,["predicador","scott"])){n.push("Brazos apoyados en respaldo inclinado","Curl predicador");const R=Ke("seated_bench");return f(qe({title:e,posture:"seated_bench",station:"bench",benchConfig:{orientation:"transverse",inclineDeg:45,support:"forearms"},load:l??"barbell",camera:"side",frameDelayMs:82,isometricPulse:!1,autoGround:!0,poseA:{...R,torsoPitch:22,leftArmLift:68,rightArmLift:68,leftElbowFlex:18,rightElbowFlex:18,leftWristRot:-80,rightWristRot:-80},poseB:{...R,torsoPitch:22,leftArmLift:68,rightArmLift:68,leftElbowFlex:128,rightElbowFlex:128,leftWristRot:-80,rightWristRot:-80}}))}if(u&&te(t,["inclinad","incline"])){n.push("Recostado en banco inclinado 45°","Estiramiento completo de bíceps");const R=Ke("supine");return f(qe({title:e,posture:"supine",station:"bench",benchConfig:{orientation:"longitudinal",inclineDeg:45,support:"full_back"},load:l??"dumbbells",camera:"three_quarter",frameDelayMs:82,isometricPulse:!1,autoGround:!1,poseA:{...R,pelvisOffsetY:.26,torsoPitch:36,leftHipFlex:35,rightHipFlex:35,leftKneeFlex:92,rightKneeFlex:92,leftArmLift:-22,rightArmLift:-22,leftElbowFlex:12,rightElbowFlex:12,leftWristRot:0,rightWristRot:0},poseB:{...R,pelvisOffsetY:.26,torsoPitch:36,leftHipFlex:35,rightHipFlex:35,leftKneeFlex:92,rightKneeFlex:92,leftArmLift:-12,rightArmLift:-12,leftElbowFlex:132,rightElbowFlex:132,leftWristRot:-80,rightWristRot:-80}}))}const v=te(t,["martillo","hammer","neutro"]),S=l??"dumbbells";n.push(v?"Agarre neutro (Curl martillo)":"Curl de bíceps");const b=Ke(te(t,["sentado"])?"seated_bench":"standing"),w=te(t,["sentado"]);return f(qe({title:e,posture:w?"seated_bench":"standing",station:w?"bench":"none",benchConfig:w?{orientation:"longitudinal",inclineDeg:80,support:"seat"}:void 0,load:S,loadPlacement:s&&!o?"right_hand":"both_hands",camera:"three_quarter",frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:{...b,leftArmLift:S==="cable_low"?22:8,rightArmLift:S==="cable_low"?22:8,leftElbowFlex:o?128:12,rightElbowFlex:12,leftWristRot:v?0:-80,rightWristRot:v?0:-80},poseB:{...b,leftArmLift:S==="cable_low"?24:12,rightArmLift:S==="cable_low"?24:12,leftElbowFlex:s&&!o||o?12:130,rightElbowFlex:130,leftWristRot:v?0:-80,rightWristRot:v?0:-80}}),s&&!o?"right":"neutral")}if(te(t,["remo","row","gironda"])&&te(t,["polea","cable","sentado","seated","bajo","gironda"])){n.push("Remo bajo sentado (Gironda)","Cable dinámico en polea baja");const v=Ke("seated_row");return f(qe({title:e,posture:"seated_row",station:"mat",load:"cable_low",camera:"three_quarter",frameDelayMs:80,isometricPulse:d,autoGround:!0,poseA:{...v,pelvisOffsetZ:.07,torsoPitch:18,headPitch:-8,leftArmLift:78,rightArmLift:78,leftArmRot:22,rightArmRot:22,leftElbowFlex:10,rightElbowFlex:10},poseB:{...v,pelvisOffsetZ:-.05,torsoPitch:-8,headPitch:4,leftArmLift:s?76:-18,rightArmLift:-18,leftArmOut:12,rightArmOut:12,leftArmRot:28,rightArmRot:28,leftElbowFlex:s?12:104,rightElbowFlex:104,torsoTwist:s?18:0}}),s?"right":"neutral")}if(te(t,["jalon","pulldown","polea alta"])&&!te(t,["tricep","cuerda","pushdown","abdominal","crunch","pullover"])){n.push("Sentado en banco + Polea alta combinados","Tracción dorsal");const v=Ke("seated_bench");return f(qe({title:e,posture:"seated_bench",station:"bench",benchConfig:{orientation:"longitudinal",inclineDeg:0,support:"seat"},load:"cable_high",camera:"three_quarter",frameDelayMs:82,isometricPulse:d,autoGround:!0,poseA:{...v,torsoPitch:-4,leftArmLift:162,rightArmLift:162,leftArmOut:32,rightArmOut:32,leftElbowFlex:12,rightElbowFlex:12,leftWristRot:80,rightWristRot:80},poseB:{...v,torsoPitch:-14,headPitch:-10,leftArmLift:58,rightArmLift:58,leftArmOut:62,rightArmOut:62,leftArmRot:-15,rightArmRot:-15,leftElbowFlex:118,rightElbowFlex:118,leftWristRot:80,rightWristRot:80}}))}if(te(t,["tricep","pushdown","extension en polea"])&&te(t,["polea","cable","cuerda","pushdown"])){n.push("De pie frente a polea alta","Extensión de tríceps");const v=Ke("standing");return f(qe({title:e,posture:"standing",station:"none",load:"cable_high",camera:"three_quarter",frameDelayMs:78,isometricPulse:!1,autoGround:!0,poseA:{...v,torsoPitch:12,leftHipFlex:12,rightHipFlex:12,leftKneeFlex:14,rightKneeFlex:14,leftArmLift:14,rightArmLift:14,leftArmRot:22,rightArmRot:22,leftElbowFlex:118,rightElbowFlex:118},poseB:{...v,torsoPitch:12,leftHipFlex:12,rightHipFlex:12,leftKneeFlex:14,rightKneeFlex:14,leftArmLift:6,rightArmLift:6,leftArmOut:14,rightArmOut:14,leftElbowFlex:8,rightElbowFlex:8}}))}if(te(t,["face pull","facepull","jalon a la cara"])){n.push("Polea media","Face pull con rotación externa");const v=Ke("standing");return f(qe({title:e,posture:"standing",station:"none",load:"cable_mid",camera:"three_quarter",frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:{...v,torsoPitch:-4,leftArmLift:88,rightArmLift:88,leftArmOut:14,rightArmOut:14,leftElbowFlex:12,rightElbowFlex:12},poseB:{...v,torsoPitch:-8,leftArmLift:82,rightArmLift:82,leftArmOut:78,rightArmOut:78,leftArmRot:-55,rightArmRot:-55,leftElbowFlex:108,rightElbowFlex:108}}))}if(te(t,["pallof","lenador","woodchop"])){const v=te(t,["lenador","woodchop","giro"]);n.push("Core anti-rotación en polea media");const S=Ke("standing");return f(qe({title:e,posture:"standing",station:"none",load:"cable_mid",camera:"three_quarter",frameDelayMs:82,isometricPulse:!1,autoGround:!0,poseA:{...S,leftKneeFlex:18,rightKneeFlex:18,leftHipOut:16,rightHipOut:16,torsoTwist:v?-36:0,leftArmLift:68,rightArmLift:68,leftArmRot:35,rightArmRot:35,leftElbowFlex:v?25:105,rightElbowFlex:v?25:105},poseB:{...S,leftKneeFlex:18,rightKneeFlex:18,leftHipOut:16,rightHipOut:16,torsoTwist:v?38:0,leftArmLift:86,rightArmLift:86,leftArmRot:22,rightArmRot:22,leftElbowFlex:10,rightElbowFlex:10}}))}if(te(t,["dominada","pullup","pull-up","chin-up"])){const v=te(t,["supin","chin-up","chinup","bicep"]);n.push("Barra de dominadas",v?"Agarre supino (Chin-up)":"Agarre prono");const S=Ke("hanging");return f(qe({title:e,posture:"hanging",station:"pullup_bar",load:"none",camera:"front",frameDelayMs:85,isometricPulse:!1,autoGround:!1,poseA:{...S,pelvisOffsetY:-.04,leftArmLift:172,rightArmLift:172,leftArmOut:v?12:24,rightArmOut:v?12:24,leftElbowFlex:10,rightElbowFlex:10,leftWristRot:v?-80:80,rightWristRot:v?-80:80,leftKneeFlex:32,rightKneeFlex:32},poseB:{...S,pelvisOffsetY:.28,torsoPitch:-8,leftArmLift:122,rightArmLift:122,leftArmOut:v?26:56,rightArmOut:v?26:56,leftElbowFlex:122,rightElbowFlex:122,leftWristRot:v?-80:80,rightWristRot:v?-80:80,leftKneeFlex:42,rightKneeFlex:42}}))}if(te(t,["gemelo","pantorrilla","calf raise","talon"])&&!te(t,["toque","gluteo","butt kick"])){const v=te(t,["sentado","seated"])||u;n.push(v?"Sentado en banco":"De pie","Flexión plantar de tobillos (Gemelos)");const S=Ke(v?"seated_bench":"standing");return f(qe({title:e,posture:v?"seated_bench":"standing",station:v?"bench":"none",benchConfig:v?{orientation:"transverse",inclineDeg:0,support:"seat"}:void 0,load:l??(v?"barbell":"dumbbells"),loadPlacement:v?"hips":"both_hands",camera:"side",frameDelayMs:80,isometricPulse:!1,autoGround:!v,poseA:{...S,leftAnkleFlex:-8,rightAnkleFlex:s?25:-8,rightKneeFlex:!v&&s?65:S.rightKneeFlex},poseB:{...S,pelvisOffsetY:v?0:.07,leftAnkleFlex:44,rightAnkleFlex:s?25:44,rightKneeFlex:!v&&s?65:S.rightKneeFlex,leftKneeFlex:v?84:4}}),s?"left":"neutral")}if(te(t,["patada de gluteo","donkey kick","glute kick","hidrante","cuatro apoyos","cuadrupedia"])){if(u){n.push("Antebrazos apoyados sobre banco transversal","Patada de glúteo a 90°");const b=Ke("standing");return f(qe({title:e,posture:"standing",station:"bench",benchConfig:{orientation:"transverse",inclineDeg:0,support:"forearms"},load:"none",camera:"side",orbitYaw:-1.18,orbitPitch:.16,frameDelayMs:82,isometricPulse:!1,autoGround:!0,poseA:{...b,torsoPitch:74,headPitch:-20,leftArmLift:80,rightArmLift:80,leftElbowFlex:90,rightElbowFlex:90,leftHipFlex:10,leftKneeFlex:14,rightHipFlex:38,rightKneeFlex:90,rightAnkleFlex:-15},poseB:{...b,torsoPitch:74,headPitch:-20,leftArmLift:80,rightArmLift:80,leftElbowFlex:90,rightElbowFlex:90,leftHipFlex:10,leftKneeFlex:14,rightHipFlex:-46,rightKneeFlex:90,rightAnkleFlex:-20}}),"right")}if(l==="cable_low"||te(t,["polea","cable"])){n.push("Frente a polea baja","Extensión posterior de cadera");const b=Ke("standing");return f(qe({title:e,posture:"standing",station:"none",load:"cable_low",camera:"side",orbitYaw:-1.2,frameDelayMs:82,isometricPulse:!1,autoGround:!0,poseA:{...b,torsoPitch:28,leftArmLift:72,rightArmLift:72,leftElbowFlex:25,rightElbowFlex:25,leftKneeFlex:12,rightHipFlex:18,rightKneeFlex:14},poseB:{...b,torsoPitch:32,leftArmLift:72,rightArmLift:72,leftElbowFlex:25,rightElbowFlex:25,leftKneeFlex:12,rightHipFlex:-42,rightKneeFlex:10,rightAnkleFlex:20}}),"right")}const v=te(t,["hidrante","lateral","abduccion"]);n.push("Cuatro apoyos en colchoneta",v?"Abducción lateral (Fire Hydrant)":"Patada al techo");const S=Ke("quadruped");return f(qe({title:e,posture:"quadruped",station:"mat",load:"none",camera:"low_side",orbitYaw:.28,orbitPitch:.22,frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:S,poseB:{...S,rightHipFlex:v?85:-32,rightHipOut:v?55:0,rightKneeFlex:88,rightAnkleFlex:-18}}),"right")}if(m||te(t,["step up","step-up","subida al cajon","box jump","salto al cajon","saltos cajon"])){const v=te(t,["salto","jump"]);n.push("Cajón pliométrico",v?"Salto explosivo al cajón":"Subida unilateral al cajón");const S=Ke("standing");return v?f(qe({title:e,posture:"standing",station:"box",benchConfig:{orientation:"transverse",inclineDeg:0,support:"step_top"},load:"none",camera:"side",frameDelayMs:78,isometricPulse:!1,autoGround:!1,poseA:{...S,pelvisOffsetY:-.26,pelvisOffsetZ:-.32,torsoPitch:36,leftHipFlex:78,rightHipFlex:78,leftKneeFlex:88,rightKneeFlex:88,leftArmLift:-32,rightArmLift:-32,leftElbowFlex:25,rightElbowFlex:25},poseB:{...S,pelvisOffsetY:.34,pelvisOffsetZ:.14,torsoPitch:12,leftHipFlex:36,rightHipFlex:36,leftKneeFlex:44,rightKneeFlex:44,leftArmLift:88,rightArmLift:88,leftElbowFlex:65,rightElbowFlex:65}})):f(qe({title:e,posture:"standing",station:"box",benchConfig:{orientation:"transverse",inclineDeg:0,support:"step_top"},load:l??"none",camera:"side",orbitYaw:-1.18,frameDelayMs:84,isometricPulse:!1,autoGround:!1,poseA:{...S,pelvisOffsetZ:-.22,torsoPitch:16,rightHipFlex:78,rightKneeFlex:86,leftHipFlex:4,leftKneeFlex:8},poseB:{...S,pelvisOffsetY:.38,pelvisOffsetZ:.12,torsoPitch:4,rightHipFlex:6,rightKneeFlex:8,leftHipFlex:65,leftKneeFlex:82}}),"right")}if(te(t,["thruster","clean","cargada","sentadilla y press"])){n.push("Ejercicio compuesto de 3 fases (A → M → B)","Sentadilla profunda + Empuje vertical");const v=Ke("standing");return f(qe({title:e,posture:"standing",station:"none",load:l??"dumbbells",camera:"three_quarter",frameDelayMs:74,isometricPulse:!1,autoGround:!0,poseA:{...v,pelvisOffsetY:-.34,torsoPitch:18,leftHipFlex:84,rightHipFlex:84,leftHipOut:14,rightHipOut:14,leftKneeFlex:96,rightKneeFlex:96,leftArmLift:52,rightArmLift:52,leftElbowFlex:118,rightElbowFlex:118},poseM:{...v,pelvisOffsetY:-.04,torsoPitch:4,leftHipFlex:12,rightHipFlex:12,leftKneeFlex:14,rightKneeFlex:14,leftArmLift:68,rightArmLift:68,leftElbowFlex:105,rightElbowFlex:105},poseB:{...v,pelvisOffsetY:.02,torsoPitch:-3,leftArmLift:174,rightArmLift:174,leftArmOut:12,rightArmOut:12,leftElbowFlex:8,rightElbowFlex:8,leftWristRot:80,rightWristRot:80}}))}if(te(t,["arnold"])){const v=te(t,["sentado","banco"]);n.push("Press Arnold","Rotación de muñecas de supino a prono");const S=Ke(v?"seated_bench":"standing");return f(qe({title:e,posture:v?"seated_bench":"standing",station:v?"bench":"none",benchConfig:v?{orientation:"longitudinal",inclineDeg:80,support:"seat"}:void 0,load:"dumbbells",camera:"three_quarter",frameDelayMs:84,isometricPulse:!1,autoGround:!0,poseA:{...S,leftArmLift:68,rightArmLift:68,leftArmOut:12,rightArmOut:12,leftArmRot:32,rightArmRot:32,leftElbowFlex:118,rightElbowFlex:118,leftWristRot:-85,rightWristRot:-85},poseB:{...S,leftArmLift:172,rightArmLift:172,leftArmOut:14,rightArmOut:14,leftArmRot:0,rightArmRot:0,leftElbowFlex:10,rightElbowFlex:10,leftWristRot:85,rightWristRot:85}}))}if(l==="ab_wheel"||te(t,["rueda abdominal","ab wheel","rollout"])){n.push("De rodillas en colchoneta","Extensión con rueda abdominal");const v=Ke("kneeling");return f(qe({title:e,posture:"kneeling",station:"mat",load:"ab_wheel",camera:"low_side",frameDelayMs:88,isometricPulse:!1,autoGround:!0,poseA:{...v,pelvisOffsetZ:-.15,pelvisPitch:25,torsoPitch:32,leftHipFlex:52,rightHipFlex:52,leftKneeFlex:105,rightKneeFlex:105,leftArmLift:65,rightArmLift:65,leftArmRot:18,rightArmRot:18,leftElbowFlex:12,rightElbowFlex:12},poseB:{...v,pelvisOffsetZ:.24,pelvisOffsetY:-.18,pelvisPitch:56,torsoPitch:22,headPitch:-20,leftHipFlex:12,rightHipFlex:12,leftKneeFlex:98,rightKneeFlex:98,leftArmLift:148,rightArmLift:148,leftArmRot:18,rightArmRot:18,leftElbowFlex:8,rightElbowFlex:8}}))}if(te(t,["bicho muerto","dead bug","deadbug"])){n.push("Boca arriba en colchoneta","Extensión cruzada Dead bug");const v=Ke("supine");return f(qe({title:e,posture:"supine",station:"mat",load:"none",camera:"low_side",frameDelayMs:90,isometricPulse:d,autoGround:!0,poseA:{...v,leftArmLift:165,rightArmLift:90,leftHipFlex:90,rightHipFlex:12,leftKneeFlex:90,rightKneeFlex:10},poseB:{...v,leftArmLift:90,rightArmLift:165,leftHipFlex:12,rightHipFlex:90,leftKneeFlex:10,rightKneeFlex:90}}))}if(te(t,["bird dog","birddog","perro de caza","perro pajaro"])){n.push("Cuatro apoyos","Extensión cruzada brazo y pierna");const v=Ke("quadruped");return f(qe({title:e,posture:"quadruped",station:"mat",load:"none",camera:"low_side",frameDelayMs:90,isometricPulse:!1,autoGround:!0,poseA:{...v,leftArmLift:170,rightArmLift:88,leftHipFlex:88,rightHipFlex:-12,leftKneeFlex:90,rightKneeFlex:8},poseB:{...v,leftArmLift:88,rightArmLift:170,leftHipFlex:-12,rightHipFlex:88,leftKneeFlex:8,rightKneeFlex:90}}))}if(te(t,["escalador","mountain climber","climber"])){n.push(u?"Plancha inclinada sobre banco":"Plancha dinámica","Rodillas alternadas al pecho");const v=Ke("plank");return f(qe({title:e,posture:"plank",station:u?"bench":"mat",benchConfig:u?{orientation:"transverse",inclineDeg:0,support:"hands_front"}:void 0,load:"none",camera:"low_side",frameDelayMs:70,isometricPulse:!1,autoGround:!0,poseA:{...v,leftHipFlex:75,leftKneeFlex:95,rightHipFlex:0,rightKneeFlex:5},poseB:{...v,leftHipFlex:0,leftKneeFlex:5,rightHipFlex:75,rightKneeFlex:95}}))}if(te(t,["burpee"])){n.push("HIIT Completo (3 tiempos)","Plancha → Agrupado → Salto vertical");const v=Ke("standing");return f(qe({title:e,posture:"standing",station:"mat",load:"none",camera:"three_quarter",frameDelayMs:72,isometricPulse:!1,autoGround:!1,poseA:{...v,pelvisOffsetY:-.44,torsoPitch:52,leftHipFlex:108,rightHipFlex:108,leftKneeFlex:118,rightKneeFlex:118,leftArmLift:78,rightArmLift:78},poseM:{...v,pelvisOffsetY:-.22,torsoPitch:24,leftHipFlex:68,rightHipFlex:68,leftKneeFlex:75,rightKneeFlex:75,leftArmLift:45,rightArmLift:45},poseB:{...v,pelvisOffsetY:.2,torsoPitch:-5,leftArmLift:172,rightArmLift:172,leftArmOut:18,rightArmOut:18,leftAnkleFlex:35,rightAnkleFlex:35}}))}if(te(t,["bicicleta","bicycle"])){n.push("Core","Bicicleta abdominal alternada");const v=Ke("supine");return f(qe({title:e,posture:"supine",station:"mat",load:"none",camera:"low_side",frameDelayMs:75,isometricPulse:!1,autoGround:!0,poseA:{...v,torsoPitch:28,torsoTwist:-28,headPitch:20,leftArmLift:85,rightArmLift:85,leftElbowFlex:115,rightElbowFlex:115,leftHipFlex:88,leftKneeFlex:95,rightHipFlex:20,rightKneeFlex:10},poseB:{...v,torsoPitch:28,torsoTwist:28,headPitch:20,leftArmLift:85,rightArmLift:85,leftElbowFlex:115,rightElbowFlex:115,leftHipFlex:20,leftKneeFlex:10,rightHipFlex:88,rightKneeFlex:95}}))}if(te(t,["patadas tijera","flutter kick","elev. piernas","elevacion de piernas","leg raise"])){if(te(t,["colgado","barra","hanging"])){n.push("Colgado en barra","Elevación de piernas");const b=Ke("hanging");return f(qe({title:e,posture:"hanging",station:"pullup_bar",load:"none",camera:"three_quarter",frameDelayMs:82,isometricPulse:!1,autoGround:!1,poseA:b,poseB:{...b,pelvisPitch:-15,leftHipFlex:92,rightHipFlex:92,leftKneeFlex:12,rightKneeFlex:12}}))}const v=te(t,["tijera","flutter","altern"]);n.push(u?"Tumbado en banco":"Core inferior en colchoneta",v?"Patadas tijera alternadas":"Elevación de piernas");const S=Ke("supine");return f(qe({title:e,posture:"supine",station:u?"bench":"mat",benchConfig:u?{orientation:"longitudinal",inclineDeg:0,support:"full_back"}:void 0,load:"none",camera:"low_side",frameDelayMs:v?70:85,isometricPulse:!1,autoGround:!u,poseA:{...S,pelvisOffsetY:u?.28:0,leftHipFlex:v?55:12,rightHipFlex:12,leftKneeFlex:6,rightKneeFlex:6},poseB:{...S,pelvisOffsetY:u?.28:0,leftHipFlex:v?12:84,rightHipFlex:v?55:84,leftKneeFlex:6,rightKneeFlex:6}}))}if(te(t,["giro ruso","russian twist"])){const v=l??"plate";n.push("Sentado en V",`Rotación oblicua con ${v==="plate"?"disco":"pesa"}`);const S=Ke("seated_row");return f(qe({title:e,posture:"seated_row",station:"mat",load:v,loadPlacement:"goblet",camera:"three_quarter",frameDelayMs:78,isometricPulse:!1,autoGround:!0,poseA:{...S,torsoPitch:-24,torsoTwist:-44,leftHipFlex:105,rightHipFlex:105,leftKneeFlex:68,rightKneeFlex:68,leftArmLift:58,rightArmLift:58,leftArmRot:32,rightArmRot:32,leftElbowFlex:75,rightElbowFlex:75},poseB:{...S,torsoPitch:-24,torsoTwist:44,leftHipFlex:105,rightHipFlex:105,leftKneeFlex:68,rightKneeFlex:68,leftArmLift:58,rightArmLift:58,leftArmRot:32,rightArmRot:32,leftElbowFlex:75,rightElbowFlex:75}}))}if(te(t,["swing","balanceo"])){n.push("Potencia de cadera","Kettlebell Swing");const v=Ke("standing");return f(qe({title:e,posture:"standing",station:"none",load:l??"kettlebell",camera:"side",frameDelayMs:75,isometricPulse:!1,autoGround:!0,poseA:{...v,pelvisOffsetY:-.18,torsoPitch:48,leftHipFlex:65,rightHipFlex:65,leftKneeFlex:38,rightKneeFlex:38,leftArmLift:20,rightArmLift:20,leftHipOut:16,rightHipOut:16},poseB:{...v,pelvisOffsetY:0,torsoPitch:-4,leftArmLift:92,rightArmLift:92,leftHipOut:16,rightHipOut:16}}))}if(te(t,["gato","vaca","cat cow","cat-cow"])){n.push("Movilidad espinal en cuatro apoyos");const v=Ke("quadruped");return f(qe({title:e,posture:"quadruped",station:"mat",load:"none",camera:"low_side",frameDelayMs:90,isometricPulse:!1,autoGround:!0,poseA:{...v,torsoPitch:18,headPitch:25,pelvisOffsetY:.04},poseB:{...v,torsoPitch:-16,headPitch:-28,pelvisOffsetY:-.04}}))}if(te(t,["superman","espinal"])&&!te(t,["plancha","plank"])){n.push("Boca abajo","Extensión lumbar Superman");const v=Ke("prone");return f(qe({title:e,posture:"prone",station:"mat",load:"none",camera:"low_side",frameDelayMs:85,isometricPulse:!1,autoGround:!1,poseA:v,poseB:{...v,torsoPitch:-24,headPitch:-32,leftArmLift:178,rightArmLift:178,leftHipFlex:-24,rightHipFlex:-24}}))}if(te(t,["plancha","plank"])){if(te(t,["toque de hombro","shoulder tap","hombros"])){n.push("Plancha","Toques de hombro alternados");const S=Ke("plank");return f(qe({title:e,posture:"plank",station:"mat",load:"none",camera:"three_quarter",frameDelayMs:75,isometricPulse:!1,autoGround:!0,poseA:{...S,leftArmLift:105,leftArmOut:-20,leftArmRot:35,leftElbowFlex:120},poseB:{...S,rightArmLift:105,rightArmOut:-20,rightArmRot:35,rightElbowFlex:120}}))}n.push(u?"Plancha con antebrazos en banco":"Plancha abdominal en antebrazos");const v=Ke("plank");return f(qe({title:e,posture:"plank",station:u?"bench":"mat",benchConfig:u?{orientation:"transverse",inclineDeg:0,support:"forearms"}:void 0,load:"none",camera:"low_side",frameDelayMs:95,isometricPulse:!0,autoGround:!0,poseA:{...v,leftArmLift:90,rightArmLift:90,leftArmRot:20,rightArmRot:20,leftElbowFlex:88,rightElbowFlex:88,pelvisOffsetY:u?.08:-.18},poseB:{...v,leftArmLift:90,rightArmLift:90,leftArmRot:20,rightArmRot:20,leftElbowFlex:88,rightElbowFlex:88,pelvisOffsetY:u?.1:-.15,torsoPitch:3}}))}if(te(t,["sombra boxeo","saco boxeo","shadow boxing","heavy bag","uppercut","gancho","jab","boxeo"])){n.push("Combate / Boxeo","Guardia y golpeo alternado");const v=Ke("standing");return f(qe({title:e,posture:"standing",station:"none",load:"gloves",camera:"three_quarter",frameDelayMs:70,isometricPulse:!1,autoGround:!0,poseA:{...v,torsoPitch:8,torsoTwist:-22,leftArmLift:92,leftElbowFlex:12,rightArmLift:65,rightElbowFlex:112,leftHipFlex:18,rightHipFlex:-12,leftKneeFlex:18,rightKneeFlex:18},poseB:{...v,torsoPitch:10,torsoTwist:26,leftArmLift:65,leftElbowFlex:112,rightArmLift:95,rightElbowFlex:14,leftHipFlex:-12,rightHipFlex:18,leftKneeFlex:18,rightKneeFlex:18}}))}if(te(t,["sentadilla","squat","silla"])){if(te(t,["bulgara","bulgarian"])){n.push("Banco transversal trasero (Sentadilla búlgara)");const D=Ke("standing"),V=l??"none";return f(qe({title:e,posture:"standing",station:"bench",benchConfig:{orientation:"transverse",inclineDeg:0,support:"rear_foot"},load:V,loadPlacement:V==="kettlebell"?"goblet":"both_hands",camera:"side",orbitYaw:1.25,frameDelayMs:82,isometricPulse:d,autoGround:!0,poseA:{...D,leftHipFlex:12,rightHipFlex:-28,rightKneeFlex:64,leftArmLift:V==="none"?25:10,rightArmLift:V==="none"?25:10,leftElbowFlex:V==="kettlebell"?110:14,rightElbowFlex:V==="kettlebell"?110:14},poseB:{...D,pelvisOffsetY:-.28,torsoPitch:14,leftHipFlex:84,leftKneeFlex:92,rightHipFlex:-22,rightKneeFlex:98,leftArmLift:V==="none"?62:V==="kettlebell"?45:12,rightArmLift:V==="none"?62:V==="kettlebell"?45:12,leftElbowFlex:V==="kettlebell"?115:16,rightElbowFlex:V==="kettlebell"?115:16}}),"left")}const v=te(t,["goblet","copa"])||l==="kettlebell"||l==="plate",S=l==="barbell"||te(t,["trasera","back squat","olimpic"]),b=te(t,["sumo","abierta"]),w=S?"barbell":v?l??"kettlebell":l??"none",R=S?"back_rack":v?"goblet":"both_hands";n.push(S?"Sentadilla con barra trasnuca":v?"Sentadilla Goblet al pecho":b?"Sentadilla Sumo amplia":"Sentadilla profunda");const N={...Ke("standing"),...S?{leftArmLift:18,rightArmLift:18,leftArmOut:58,rightArmOut:58,leftArmRot:-45,rightArmRot:-45,leftElbowFlex:122,rightElbowFlex:122,leftWristRot:80,rightWristRot:80}:v?{leftArmLift:52,rightArmLift:52,leftArmRot:28,rightArmRot:28,leftElbowFlex:112,rightElbowFlex:112}:{},leftHipOut:b?30:8,rightHipOut:b?30:8,leftHipRot:b?28:6,rightHipRot:b?28:6},W={...N,pelvisOffsetY:-.34,torsoPitch:18,leftHipFlex:84,rightHipFlex:84,leftHipOut:b?36:12,rightHipOut:b?36:12,leftKneeFlex:96,rightKneeFlex:96,leftAnkleFlex:-12,rightAnkleFlex:-12,...w==="none"?{leftArmLift:68,rightArmLift:68}:{}};return f(qe(d?{title:e,posture:"standing",station:"none",load:w,loadPlacement:R,camera:"three_quarter",frameDelayMs:95,isometricPulse:!0,autoGround:!0,poseA:W,poseB:{...W,pelvisOffsetY:-.32}}:{title:e,posture:"standing",station:"none",load:w,loadPlacement:R,camera:b?"front":"three_quarter",frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:N,poseB:W}))}if(te(t,["zancada","estocada","lunge","cossack","patinador","skater"])){const v=te(t,["lateral","side","cossack","patinador","skater"]),S=Ke("standing");if(v)return n.push("Desplazamiento lateral de cadera (Side lunge)"),f(qe({title:e,posture:"standing",station:"none",load:l??"none",loadPlacement:l==="kettlebell"?"goblet":"both_hands",camera:"front",frameDelayMs:82,isometricPulse:!1,autoGround:!0,poseA:{...S,leftHipOut:18,rightHipOut:18},poseB:{...S,pelvisOffsetX:-.26,pelvisOffsetY:-.24,torsoPitch:20,rightHipFlex:78,rightHipOut:22,rightKneeFlex:92,leftHipOut:38,leftKneeFlex:6,leftArmLift:l?35:68,rightArmLift:l?35:68}}),"right");n.push("Zancada unilateral");const b=l??"none";return f(qe({title:e,posture:"standing",station:"none",load:b,loadPlacement:b==="barbell"?"back_rack":"both_hands",camera:"side",orbitYaw:-1.25,frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:S,poseB:{...S,pelvisOffsetY:-.26,torsoPitch:10,rightHipFlex:80,rightKneeFlex:88,leftHipFlex:-24,leftKneeFlex:88,leftAnkleFlex:-20,leftArmLift:b==="none"?52:12,rightArmLift:b==="none"?52:12}}),"right")}if(te(t,["flexion","pushup","push-up","lagartija"])){const v=te(t,["declinad","pies en banco","pies elevados"]),S=!v&&(u||m||te(t,["inclinad"]));n.push(v?"Flexiones declinadas (pies sobre banco)":S?"Flexiones inclinadas (manos sobre banco)":"Flexiones en colchoneta");const b=Ke("plank");return f(qe({title:e,posture:"plank",station:v||S?m?"box":"bench":"mat",benchConfig:v?{orientation:"transverse",inclineDeg:0,support:"both_feet"}:S?{orientation:"transverse",inclineDeg:0,support:"hands_front"}:void 0,load:"none",camera:"low_side",frameDelayMs:80,isometricPulse:!1,autoGround:!v,poseA:{...b,pelvisOffsetY:v?.14:S?.12:0},poseB:{...b,pelvisOffsetY:v||S?-.06:-.2,leftArmLift:58,rightArmLift:58,leftArmOut:28,rightArmOut:28,leftElbowFlex:105,rightElbowFlex:105}}))}if(te(t,["peso muerto","deadlift","buenos dias","good morning","bisagra","rumano"])){const v=l??(te(t,["rumano"])?"dumbbells":"barbell"),S=s;n.push(S?"Peso muerto rumano a 1 pierna":"Bisagra de cadera (Peso muerto)");const b=Ke("standing");return S?f(qe({title:e,posture:"standing",station:"none",load:l??"kettlebell",loadPlacement:"right_hand",camera:"side",orbitYaw:-1.25,frameDelayMs:86,isometricPulse:!1,autoGround:!0,poseA:b,poseB:{...b,torsoPitch:72,headPitch:-24,leftHipFlex:14,leftKneeFlex:16,rightHipFlex:-54,rightKneeFlex:10,rightAnkleFlex:18,rightArmLift:78,leftArmLift:25}}),"right"):f(qe({title:e,posture:"standing",station:"none",load:v,weightSize:v==="barbell"&&c==="medium"?"heavy":c,camera:"side",frameDelayMs:84,isometricPulse:!1,autoGround:!0,poseA:{...b,leftWristRot:80,rightWristRot:80},poseB:{...b,pelvisOffsetY:te(t,["rumano"])?-.05:-.16,torsoPitch:62,headPitch:-28,leftHipFlex:64,rightHipFlex:64,leftKneeFlex:te(t,["rumano"])?20:48,rightKneeFlex:te(t,["rumano"])?20:48,leftArmLift:62,rightArmLift:62,leftWristRot:80,rightWristRot:80}}))}if(te(t,["press","hombro","militar","empuje arriba"])){const v=te(t,["sentado","seated"])||u,S=l??"dumbbells";n.push(v?"Sentado en banco con respaldo 80°":"De pie","Empuje vertical de hombros");const b=Ke(v?"seated_bench":"standing");return f(qe({title:e,posture:v?"seated_bench":"standing",station:v?"bench":"none",benchConfig:v?{orientation:"longitudinal",inclineDeg:80,support:"seat"}:void 0,load:S,loadPlacement:s?"right_hand":"both_hands",camera:"three_quarter",frameDelayMs:82,isometricPulse:!1,autoGround:!0,poseA:{...b,leftArmLift:s?10:42,rightArmLift:42,leftArmOut:s?12:34,rightArmOut:34,leftElbowFlex:s?15:108,rightElbowFlex:108,leftWristRot:80,rightWristRot:80},poseB:{...b,leftArmLift:s?10:172,rightArmLift:172,leftArmOut:12,rightArmOut:12,leftElbowFlex:s?15:8,rightElbowFlex:8,leftWristRot:80,rightWristRot:80}}),s?"right":"neutral")}if(te(t,["lateral","frontal","vuelo","pajaro","abduccion brazo"])){const v=te(t,["frontal"]),S=te(t,["pajaro","posterior"]);n.push(S?"Pájaros inclinados":v?"Elevaciones frontales":"Elevaciones laterales");const b=Ke("standing");return f(qe({title:e,posture:"standing",station:"none",load:l??"dumbbells",camera:v||S?"three_quarter":"front",frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:{...b,torsoPitch:S?55:0,leftHipFlex:S?45:0,rightHipFlex:S?45:0,leftKneeFlex:S?24:4,rightKneeFlex:S?24:4,leftArmLift:S?65:8,rightArmLift:S?65:8,leftWristRot:v?80:0,rightWristRot:v?80:0},poseB:{...b,torsoPitch:S?55:0,leftHipFlex:S?45:0,rightHipFlex:S?45:0,leftKneeFlex:S?24:4,rightKneeFlex:S?24:4,leftArmLift:v?92:S?58:10,rightArmLift:v?92:S?58:10,leftArmOut:v?10:88,rightArmOut:v?10:88,leftElbowFlex:16,rightElbowFlex:16,leftWristRot:v?80:0,rightWristRot:v?80:0}}))}if(te(t,["remo","row"])){const v=l??"barbell";n.push("Remo inclinado a 45°");const S=Ke("standing");return f(qe({title:e,posture:"standing",station:"none",load:v,loadPlacement:s?"right_hand":"both_hands",camera:"three_quarter",frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:{...S,pelvisOffsetY:-.06,torsoPitch:44,headPitch:-24,leftHipFlex:44,rightHipFlex:44,leftKneeFlex:24,rightKneeFlex:24,leftArmLift:52,rightArmLift:52,leftWristRot:v==="barbell"?80:0,rightWristRot:v==="barbell"?80:0},poseB:{...S,pelvisOffsetY:-.06,torsoPitch:44,headPitch:-24,leftHipFlex:44,rightHipFlex:44,leftKneeFlex:24,rightKneeFlex:24,leftArmLift:s?52:-14,rightArmLift:-14,leftElbowFlex:s?12:98,rightElbowFlex:98,leftWristRot:v==="barbell"?80:0,rightWristRot:v==="barbell"?80:0}}),s?"right":"neutral")}if(te(t,["tricep","kickback","trasnuca"])){const v=te(t,["trasnuca","overhead","copa"]),S=Ke("standing");return v?(n.push("Extensión de tríceps sobre cabeza"),f(qe({title:e,posture:"standing",station:"none",load:l??"dumbbells",loadPlacement:"goblet",camera:"three_quarter",frameDelayMs:82,isometricPulse:!1,autoGround:!0,poseA:{...S,leftArmLift:172,rightArmLift:172,leftElbowFlex:128,rightElbowFlex:128},poseB:{...S,leftArmLift:174,rightArmLift:174,leftElbowFlex:10,rightElbowFlex:10}}))):(n.push("Patada de tríceps inclinada"),f(qe({title:e,posture:"standing",station:"none",load:l??"dumbbells",camera:"side",frameDelayMs:80,isometricPulse:!1,autoGround:!0,poseA:{...S,torsoPitch:48,leftHipFlex:46,rightHipFlex:46,leftKneeFlex:24,rightKneeFlex:24,leftArmLift:-22,rightArmLift:-22,leftElbowFlex:112,rightElbowFlex:112},poseB:{...S,torsoPitch:48,leftHipFlex:46,rightHipFlex:46,leftKneeFlex:24,rightKneeFlex:24,leftArmLift:-38,rightArmLift:-38,leftElbowFlex:6,rightElbowFlex:6}})))}if(te(t,["abdominal","crunch","encogimiento","sit up","v-up"])){const v=te(t,["v-up","navaja"]);n.push(u?"Crunch sobre banco":"Flexión abdominal en colchoneta");const S=Ke("supine");return f(qe({title:e,posture:"supine",station:u?"bench":"mat",benchConfig:u?{orientation:"longitudinal",inclineDeg:0,support:"full_back"}:void 0,load:l??"none",loadPlacement:"goblet",camera:"low_side",frameDelayMs:80,isometricPulse:!1,autoGround:!u,poseA:{...S,pelvisOffsetY:u?.28:0,leftHipFlex:v?12:58,rightHipFlex:v?12:58,leftKneeFlex:v?8:112,rightKneeFlex:v?8:112,leftArmLift:v?168:90,rightArmLift:v?168:90,leftElbowFlex:v?12:110,rightElbowFlex:v?12:110},poseB:{...S,pelvisOffsetY:u?.28:0,torsoPitch:v?48:36,headPitch:25,leftHipFlex:v?78:58,rightHipFlex:v?78:58,leftKneeFlex:v?10:112,rightKneeFlex:v?10:112,leftArmLift:88,rightArmLift:88,leftElbowFlex:v?12:110,rightElbowFlex:v?12:110}}))}if(te(t,["jumping jack","tijera","salto","skipping","rodillas arriba","high knee","butt kick","talones al gluteo"])){const v=te(t,["skipping","rodillas arriba","high knee"]),S=te(t,["butt kick","talones al gluteo"]),b=Ke("standing");return v||S?(n.push(S?"Talones al glúteo":"Skipping rodillas arriba"),f(qe({title:e,posture:"standing",station:"none",load:"none",camera:"side",frameDelayMs:68,isometricPulse:!1,autoGround:!1,poseA:{...b,pelvisOffsetY:.05,leftHipFlex:S?8:92,leftKneeFlex:S?132:98,rightHipFlex:-12,rightKneeFlex:14,leftArmLift:-24,rightArmLift:68,leftElbowFlex:92,rightElbowFlex:92},poseB:{...b,pelvisOffsetY:.05,leftHipFlex:-12,leftKneeFlex:14,rightHipFlex:S?8:92,rightKneeFlex:S?132:98,leftArmLift:68,rightArmLift:-24,leftElbowFlex:92,rightElbowFlex:92}}))):(n.push("Jumping Jacks"),f(qe({title:e,posture:"standing",station:"none",load:"none",camera:"front",frameDelayMs:72,isometricPulse:!1,autoGround:!1,poseA:b,poseB:{...b,pelvisOffsetY:.14,leftArmOut:152,rightArmOut:152,leftHipOut:28,rightHipOut:28,leftAnkleFlex:28,rightAnkleFlex:28}})))}let y="standing";te(t,["boca arriba","tumbado","acostado"])?y="supine":te(t,["boca abajo"])?y="prone":te(t,["rodillas","arrodillado"])?y="kneeling":te(t,["sentado","seated"])&&(y="seated_bench");const C=Rc(y,e);return C.poseB={...C.poseA,rightArmLift:95,leftArmLift:s?C.poseA.leftArmLift:95},{spec:f(C,s?"right":"neutral").spec,matchedNotes:n.length>0?n:["Postura base sugerida (ajusta equipo, banco o articulaciones)"],confidence:n.length>0?"medium":"low"}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fo="187",xu=0,sl=1,bu=2,da=1,Pc=2,pr=3,Di=0,cn=1,En=2,er=0,gr=1,ol=2,ll=3,cl=4,vu=5,Zi=100,_u=101,Su=102,yu=103,Mu=104,Au=200,wu=201,Eu=202,Tu=203,Fc=204,Dc=205,Cu=206,Ru=207,Pu=208,Fu=209,Du=210,Lu=211,Nu=212,Iu=213,Ou=214,Is=0,Os=1,Us=2,Sr=3,Bs=4,ks=5,zs=6,Gs=7,Lc=0,Uu=1,Bu=2,Qn=0,Nc=1,Ic=2,Oc=3,Do=4,Uc=5,Bc=6,kc=7,zc=300,ir=301,yr=302,Xa=303,Ka=304,Hs=1e3,Jn=1001,Ws=1002,Zt=1003,ku=1004,Ur=1005,ln=1006,Ya=1007,hi=1008,fn=1009,Gc=1010,Hc=1011,Mr=1012,Lo=1013,zn=1014,Un=1015,Gn=1016,No=1017,Io=1018,rr=1020,Wc=35902,Vc=35899,jc=1021,qc=1022,Bn=1023,gi=1026,fi=1027,Xc=1028,Oo=1029,Li=1030,Uo=1031,Bo=1033,ua=33776,ha=33777,fa=33778,pa=33779,Vs=35840,js=35841,qs=35842,Xs=35843,Ks=36196,Ys=37492,$s=37496,Zs=37488,Js=37489,Ta=37490,Qs=37491,eo=37808,to=37809,no=37810,io=37811,ro=37812,ao=37813,so=37814,oo=37815,lo=37816,co=37817,uo=37818,ho=37819,fo=37820,po=37821,mo=36492,go=36494,xo=36495,bo=36283,vo=36284,Ca=36285,_o=36286,zu=3200,So=0,Gu=1,ui="",xn="srgb",Ra="srgb-linear",Pa="linear",Tt="srgb",$a=7680,Hu=519,Wu=512,Vu=513,ju=514,Kc=515,qu=516,Xu=517,Yc=518,$c=519,Ku=35044,dl="300 es",Rn=2e3,Ar=2001;function Yu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $u(){const i=Fa("canvas");return i.style.display="block",i}const ul={};function hl(...i){const e="THREE."+i.shift();console.log(e,...i)}function Zc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qe(...i){i=Zc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function At(...i){i=Zc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ma(...i){const e=i.join(" ");e in ul||(ul[e]=!0,Qe(...i))}function Zu(i,e,t){return new Promise(function(n,r){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const Ju={[Is]:Is,[Us]:zs,[Bs]:Bs,[Sr]:ks,[Os]:Os,[zs]:Us,[Gs]:Gs,[ks]:Sr};class Ii{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Za=Math.PI/180,yo=180/Math.PI;function Tr(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function Qu(i,e){return(i%e+e)%e}function Ja(i,e,t){return(1-t)*i+t*e}function eh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ko(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function th(i,e){if(e.constructor===Float32Array)return i;const t=ko(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function nh(i,e){if(e.constructor===Float32Array)return i;const t=ko(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const Zo=class Zo{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Zo.prototype.isVector2=!0;let $e=Zo;class Oi{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,o){let d=n[r+0],c=n[r+1],h=n[r+2],l=n[r+3],u=a[s+0],m=a[s+1],x=a[s+2],_=a[s+3];if(l!==_||d!==u||c!==m||h!==x){let p=d*u+c*m+h*x+l*_;p<0&&(u=-u,m=-m,x=-x,_=-_,p=-p);let f=1-o;if(p<.9995){const y=Math.acos(p),C=Math.sin(y);f=Math.sin(f*y)/C,o=Math.sin(o*y)/C,d=d*f+u*o,c=c*f+m*o,h=h*f+x*o,l=l*f+_*o}else{d=d*f+u*o,c=c*f+m*o,h=h*f+x*o,l=l*f+_*o;const y=1/Math.sqrt(d*d+c*c+h*h+l*l);d*=y,c*=y,h*=y,l*=y}}e[t]=d,e[t+1]=c,e[t+2]=h,e[t+3]=l}static multiplyQuaternionsFlat(e,t,n,r,a,s){const o=n[r],d=n[r+1],c=n[r+2],h=n[r+3],l=a[s],u=a[s+1],m=a[s+2],x=a[s+3];return e[t]=o*x+h*l+d*m-c*u,e[t+1]=d*x+h*u+c*l-o*m,e[t+2]=c*x+h*m+o*u-d*l,e[t+3]=h*x-o*l-d*u-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,d=Math.sin,c=o(n/2),h=o(r/2),l=o(a/2),u=d(n/2),m=d(r/2),x=d(a/2);switch(s){case"XYZ":this._x=u*h*l+c*m*x,this._y=c*m*l-u*h*x,this._z=c*h*x+u*m*l,this._w=c*h*l-u*m*x;break;case"YXZ":this._x=u*h*l+c*m*x,this._y=c*m*l-u*h*x,this._z=c*h*x-u*m*l,this._w=c*h*l+u*m*x;break;case"ZXY":this._x=u*h*l-c*m*x,this._y=c*m*l+u*h*x,this._z=c*h*x+u*m*l,this._w=c*h*l-u*m*x;break;case"ZYX":this._x=u*h*l-c*m*x,this._y=c*m*l+u*h*x,this._z=c*h*x-u*m*l,this._w=c*h*l+u*m*x;break;case"YZX":this._x=u*h*l+c*m*x,this._y=c*m*l+u*h*x,this._z=c*h*x-u*m*l,this._w=c*h*l-u*m*x;break;case"XZY":this._x=u*h*l-c*m*x,this._y=c*m*l-u*h*x,this._z=c*h*x+u*m*l,this._w=c*h*l+u*m*x;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],o=t[5],d=t[9],c=t[2],h=t[6],l=t[10],u=n+o+l;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-d)*m,this._y=(a-c)*m,this._z=(s-r)*m}else if(n>o&&n>l){const m=2*Math.sqrt(1+n-o-l);this._w=(h-d)/m,this._x=.25*m,this._y=(r+s)/m,this._z=(a+c)/m}else if(o>l){const m=2*Math.sqrt(1+o-n-l);this._w=(a-c)/m,this._x=(r+s)/m,this._y=.25*m,this._z=(d+h)/m}else{const m=2*Math.sqrt(1+l-n-o);this._w=(s-r)/m,this._x=(a+c)/m,this._y=(d+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,a=e._z,s=e._w,o=t._x,d=t._y,c=t._z,h=t._w;return this._x=n*h+s*o+r*c-a*d,this._y=r*h+s*d+a*o-n*c,this._z=a*h+s*c+n*d-r*o,this._w=s*h-n*o-r*d-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,a=-a,s=-s,o=-o);let d=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);d=Math.sin(d*c)/h,t=Math.sin(t*c)/h,this._x=this._x*d+n*t,this._y=this._y*d+r*t,this._z=this._z*d+a*t,this._w=this._w*d+s*t,this._onChangeCallback()}else this._x=this._x*d+n*t,this._y=this._y*d+r*t,this._z=this._z*d+a*t,this._w=this._w*d+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Jo=class Jo{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,o=e.z,d=e.w,c=2*(s*r-o*n),h=2*(o*t-a*r),l=2*(a*n-s*t);return this.x=t+d*c+s*l-o*h,this.y=n+d*h+o*c-a*l,this.z=r+d*l+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,a=e.z,s=t.x,o=t.y,d=t.z;return this.x=r*d-a*o,this.y=a*s-n*d,this.z=n*o-r*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qa.copy(this).projectOnVector(e),this.sub(Qa)}reflect(e){return this.sub(Qa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Jo.prototype.isVector3=!0;let j=Jo;const Qa=new j,fl=new Oi,Qo=class Qo{constructor(e,t,n,r,a,s,o,d,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,d,c)}set(e,t,n,r,a,s,o,d,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=d,h[6]=n,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[3],d=n[6],c=n[1],h=n[4],l=n[7],u=n[2],m=n[5],x=n[8],_=r[0],p=r[3],f=r[6],y=r[1],C=r[4],M=r[7],v=r[2],S=r[5],b=r[8];return a[0]=s*_+o*y+d*v,a[3]=s*p+o*C+d*S,a[6]=s*f+o*M+d*b,a[1]=c*_+h*y+l*v,a[4]=c*p+h*C+l*S,a[7]=c*f+h*M+l*b,a[2]=u*_+m*y+x*v,a[5]=u*p+m*C+x*S,a[8]=u*f+m*M+x*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],d=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-n*a*h+n*o*d+r*a*c-r*s*d}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],d=e[6],c=e[7],h=e[8],l=h*s-o*c,u=o*d-h*a,m=c*a-s*d,x=t*l+n*u+r*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/x;return e[0]=l*_,e[1]=(r*c-h*n)*_,e[2]=(o*n-r*s)*_,e[3]=u*_,e[4]=(h*t-r*d)*_,e[5]=(r*a-o*t)*_,e[6]=m*_,e[7]=(n*d-c*t)*_,e[8]=(s*t-n*a)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,o){const d=Math.cos(a),c=Math.sin(a);return this.set(n*d,n*c,-n*(d*s+c*o)+s+e,-r*c,r*d,-r*(-c*s+d*o)+o+t,0,0,1),this}scale(e,t){return ma("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(es.makeScale(e,t)),this}rotate(e){return ma("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(es.makeRotation(-e)),this}translate(e,t){return ma("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(es.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Qo.prototype.isMatrix3=!0;let tt=Qo;const es=new tt,pl=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ml=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ih(){const i={enabled:!0,workingColorSpace:Ra,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===Tt&&(r.r=ei(r.r),r.g=ei(r.g),r.b=ei(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Tt&&(r.r=tr(r.r),r.g=tr(r.g),r.b=tr(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ui?Pa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ra]:{primaries:e,whitePoint:n,transfer:Pa,toXYZ:pl,fromXYZ:ml,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:pl,fromXYZ:ml,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}const mt=ih();function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ki;class rh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ki===void 0&&(ki=Fa("canvas")),ki.width=e.width,ki.height=e.height;const r=ki.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ki}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Fa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=ei(a[s]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ah=0;class zo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ah++}),this.uuid=Tr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(ts(r[s].image)):a.push(ts(r[s]))}else a=ts(r);n.url=a}return t||(e.images[this.uuid]=n),n}}function ts(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}let sh=0;const ns=new j;class sn extends Ii{constructor(e=sn.DEFAULT_IMAGE,t=sn.DEFAULT_MAPPING,n=Jn,r=Jn,a=ln,s=hi,o=Bn,d=fn,c=sn.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sh++}),this.uuid=Tr(),this.name="",this.source=new zo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=d,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ns).x}get height(){return this.source.getSize(ns).y}get depth(){return this.source.getSize(ns).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hs:e.x=e.x-Math.floor(e.x);break;case Jn:e.x=e.x<0?0:1;break;case Ws:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hs:e.y=e.y-Math.floor(e.y);break;case Jn:e.y=e.y<0?0:1;break;case Ws:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=zc;sn.DEFAULT_ANISOTROPY=1;const el=class el{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a;const d=e.elements,c=d[0],h=d[4],l=d[8],u=d[1],m=d[5],x=d[9],_=d[2],p=d[6],f=d[10];if(Math.abs(h-u)<.01&&Math.abs(l-_)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(l+_)<.1&&Math.abs(x+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const C=(c+1)/2,M=(m+1)/2,v=(f+1)/2,S=(h+u)/4,b=(l+_)/4,w=(x+p)/4;return C>M&&C>v?C<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(C),r=S/n,a=b/n):M>v?M<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(M),n=S/r,a=w/r):v<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(v),n=b/a,r=w/a),this.set(n,r,a,t),this}let y=Math.sqrt((p-x)*(p-x)+(l-_)*(l-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-x)/y,this.y=(l-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};el.prototype.isVector4=!0;let Ot=el;class oh extends Ii{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=new sn({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new zo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class kn extends oh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Jc extends sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class lh extends sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ia=class Ia{constructor(e,t,n,r,a,s,o,d,c,h,l,u,m,x,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,d,c,h,l,u,m,x,_,p)}set(e,t,n,r,a,s,o,d,c,h,l,u,m,x,_,p){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=a,f[5]=s,f[9]=o,f[13]=d,f[2]=c,f[6]=h,f[10]=l,f[14]=u,f[3]=m,f[7]=x,f[11]=_,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ia().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/zi.setFromMatrixColumn(e,0).length(),a=1/zi.setFromMatrixColumn(e,1).length(),s=1/zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),d=Math.cos(r),c=Math.sin(r),h=Math.cos(a),l=Math.sin(a);if(e.order==="XYZ"){const u=s*h,m=s*l,x=o*h,_=o*l;t[0]=d*h,t[4]=-d*l,t[8]=c,t[1]=m+x*c,t[5]=u-_*c,t[9]=-o*d,t[2]=_-u*c,t[6]=x+m*c,t[10]=s*d}else if(e.order==="YXZ"){const u=d*h,m=d*l,x=c*h,_=c*l;t[0]=u+_*o,t[4]=x*o-m,t[8]=s*c,t[1]=s*l,t[5]=s*h,t[9]=-o,t[2]=m*o-x,t[6]=_+u*o,t[10]=s*d}else if(e.order==="ZXY"){const u=d*h,m=d*l,x=c*h,_=c*l;t[0]=u-_*o,t[4]=-s*l,t[8]=x+m*o,t[1]=m+x*o,t[5]=s*h,t[9]=_-u*o,t[2]=-s*c,t[6]=o,t[10]=s*d}else if(e.order==="ZYX"){const u=s*h,m=s*l,x=o*h,_=o*l;t[0]=d*h,t[4]=x*c-m,t[8]=u*c+_,t[1]=d*l,t[5]=_*c+u,t[9]=m*c-x,t[2]=-c,t[6]=o*d,t[10]=s*d}else if(e.order==="YZX"){const u=s*d,m=s*c,x=o*d,_=o*c;t[0]=d*h,t[4]=_-u*l,t[8]=x*l+m,t[1]=l,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*l+x,t[10]=u-_*l}else if(e.order==="XZY"){const u=s*d,m=s*c,x=o*d,_=o*c;t[0]=d*h,t[4]=-l,t[8]=c*h,t[1]=u*l+_,t[5]=s*h,t[9]=m*l-x,t[2]=x*l-m,t[6]=o*h,t[10]=_*l+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ch,e,dh)}lookAt(e,t,n){const r=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),ri.crossVectors(n,un),ri.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),ri.crossVectors(n,un)),ri.normalize(),Br.crossVectors(un,ri),r[0]=ri.x,r[4]=Br.x,r[8]=un.x,r[1]=ri.y,r[5]=Br.y,r[9]=un.y,r[2]=ri.z,r[6]=Br.z,r[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[4],d=n[8],c=n[12],h=n[1],l=n[5],u=n[9],m=n[13],x=n[2],_=n[6],p=n[10],f=n[14],y=n[3],C=n[7],M=n[11],v=n[15],S=r[0],b=r[4],w=r[8],R=r[12],F=r[1],O=r[5],N=r[9],W=r[13],D=r[2],V=r[6],$=r[10],z=r[14],q=r[3],B=r[7],L=r[11],X=r[15];return a[0]=s*S+o*F+d*D+c*q,a[4]=s*b+o*O+d*V+c*B,a[8]=s*w+o*N+d*$+c*L,a[12]=s*R+o*W+d*z+c*X,a[1]=h*S+l*F+u*D+m*q,a[5]=h*b+l*O+u*V+m*B,a[9]=h*w+l*N+u*$+m*L,a[13]=h*R+l*W+u*z+m*X,a[2]=x*S+_*F+p*D+f*q,a[6]=x*b+_*O+p*V+f*B,a[10]=x*w+_*N+p*$+f*L,a[14]=x*R+_*W+p*z+f*X,a[3]=y*S+C*F+M*D+v*q,a[7]=y*b+C*O+M*V+v*B,a[11]=y*w+C*N+M*$+v*L,a[15]=y*R+C*W+M*z+v*X,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],o=e[5],d=e[9],c=e[13],h=e[2],l=e[6],u=e[10],m=e[14],x=e[3],_=e[7],p=e[11],f=e[15],y=d*m-c*u,C=o*m-c*l,M=o*u-d*l,v=s*m-c*h,S=s*u-d*h,b=s*l-o*h;return t*(_*y-p*C+f*M)-n*(x*y-p*v+f*S)+r*(x*C-_*v+f*b)-a*(x*M-_*S+p*b)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],a=e[1],s=e[5],o=e[9],d=e[2],c=e[6],h=e[10];return t*(s*h-o*c)-n*(a*h-o*d)+r*(a*c-s*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],d=e[6],c=e[7],h=e[8],l=e[9],u=e[10],m=e[11],x=e[12],_=e[13],p=e[14],f=e[15],y=t*o-n*s,C=t*d-r*s,M=t*c-a*s,v=n*d-r*o,S=n*c-a*o,b=r*c-a*d,w=h*_-l*x,R=h*p-u*x,F=h*f-m*x,O=l*p-u*_,N=l*f-m*_,W=u*f-m*p,D=y*W-C*N+M*O+v*F-S*R+b*w;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/D;return e[0]=(o*W-d*N+c*O)*V,e[1]=(r*N-n*W-a*O)*V,e[2]=(_*b-p*S+f*v)*V,e[3]=(u*S-l*b-m*v)*V,e[4]=(d*F-s*W-c*R)*V,e[5]=(t*W-r*F+a*R)*V,e[6]=(p*M-x*b-f*C)*V,e[7]=(h*b-u*M+m*C)*V,e[8]=(s*N-o*F+c*w)*V,e[9]=(n*F-t*N-a*w)*V,e[10]=(x*S-_*M+f*y)*V,e[11]=(l*M-h*S-m*y)*V,e[12]=(o*R-s*O-d*w)*V,e[13]=(t*O-n*R+r*w)*V,e[14]=(_*C-x*v-p*y)*V,e[15]=(h*v-l*C+u*y)*V,this}scale(e){const t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,o=e.y,d=e.z,c=a*s,h=a*o;return this.set(c*s+n,c*o-r*d,c*d+r*o,0,c*o+r*d,h*o+n,h*d-r*s,0,c*d-r*o,h*d+r*s,a*d*d+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,a=t._x,s=t._y,o=t._z,d=t._w,c=a+a,h=s+s,l=o+o,u=a*c,m=a*h,x=a*l,_=s*h,p=s*l,f=o*l,y=d*c,C=d*h,M=d*l,v=n.x,S=n.y,b=n.z;return r[0]=(1-(_+f))*v,r[1]=(m+M)*v,r[2]=(x-C)*v,r[3]=0,r[4]=(m-M)*S,r[5]=(1-(u+f))*S,r[6]=(p+y)*S,r[7]=0,r[8]=(x+C)*b,r[9]=(p-y)*b,r[10]=(1-(u+_))*b,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let s=zi.set(r[0],r[1],r[2]).length();const o=zi.set(r[4],r[5],r[6]).length(),d=zi.set(r[8],r[9],r[10]).length();a<0&&(s=-s),_n.copy(this);const c=1/s,h=1/o,l=1/d;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=l,_n.elements[9]*=l,_n.elements[10]*=l,t.setFromRotationMatrix(_n),n.x=s,n.y=o,n.z=d,this}makePerspective(e,t,n,r,a,s,o=Rn,d=!1){const c=this.elements,h=2*a/(t-e),l=2*a/(n-r),u=(t+e)/(t-e),m=(n+r)/(n-r);let x,_;if(d)x=a/(s-a),_=s*a/(s-a);else if(o===Rn)x=-(s+a)/(s-a),_=-2*s*a/(s-a);else if(o===Ar)x=-s/(s-a),_=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=l,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,a,s,o=Rn,d=!1){const c=this.elements,h=2/(t-e),l=2/(n-r),u=-(t+e)/(t-e),m=-(n+r)/(n-r);let x,_;if(d)x=1/(s-a),_=s/(s-a);else if(o===Rn)x=-2/(s-a),_=-(s+a)/(s-a);else if(o===Ar)x=-1/(s-a),_=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=l,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ia.prototype.isMatrix4=!0;let Dt=Ia;const zi=new j,_n=new Dt,ch=new j(0,0,0),dh=new j(1,1,1),ri=new j,Br=new j,un=new j,gl=new Dt,xl=new Oi;class xi{constructor(e=0,t=0,n=0,r=xi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,a=r[0],s=r[4],o=r[8],d=r[1],c=r[5],h=r[9],l=r[2],u=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(d,c)):(this._y=Math.atan2(-l,a),this._z=0);break;case"ZXY":this._x=Math.asin(ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-l,m),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(d,a));break;case"ZYX":this._y=Math.asin(-ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(d,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-l,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ct(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xl.setFromEuler(this),this.setFromQuaternion(xl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xi.DEFAULT_ORDER="XYZ";class Qc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let uh=0;const bl=new j,Gi=new Oi,jn=new Dt,kr=new j,cr=new j,hh=new j,fh=new Oi,vl=new j(1,0,0),_l=new j(0,1,0),Sl=new j(0,0,1),yl={type:"added"},ph={type:"removed"},Hi={type:"childadded",child:null},is={type:"childremoved",child:null};class Jt extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uh++}),this.uuid=Tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Jt.DEFAULT_UP.clone();const e=new j,t=new xi,n=new Oi,r=new j(1,1,1);function a(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Dt},normalMatrix:{value:new tt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=Jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.premultiply(Gi),this}rotateX(e){return this.rotateOnAxis(vl,e)}rotateY(e){return this.rotateOnAxis(_l,e)}rotateZ(e){return this.rotateOnAxis(Sl,e)}translateOnAxis(e,t){return bl.copy(e).applyQuaternion(this.quaternion),this.position.add(bl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vl,e)}translateY(e){return this.translateOnAxis(_l,e)}translateZ(e){return this.translateOnAxis(Sl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?kr.copy(e):kr.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(cr,kr,this.up):jn.lookAt(kr,cr,this.up),this.quaternion.setFromRotationMatrix(jn),r&&(jn.extractRotation(r.matrixWorld),Gi.setFromRotationMatrix(jn),this.quaternion.premultiply(Gi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(At("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yl),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null):At("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ph),is.child=e,this.dispatchEvent(is),is.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yl),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,e,hh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,fh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*r,a[13]+=n-a[1]*t-a[5]*n-a[9]*r,a[14]+=r-a[2]*t-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,d){return o[d.uuid]===void 0&&(o[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const d=o.shapes;if(Array.isArray(d))for(let c=0,h=d.length;c<h;c++){const l=d[c];a(e.shapes,l)}else a(e.shapes,d)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let d=0,c=this.material.length;d<c;d++)o.push(a(e.materials,this.material[d]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const d=this.animations[o];r.animations.push(a(e.animations,d))}}if(t){const o=s(e.geometries),d=s(e.materials),c=s(e.textures),h=s(e.images),l=s(e.shapes),u=s(e.skeletons),m=s(e.animations),x=s(e.nodes);o.length>0&&(n.geometries=o),d.length>0&&(n.materials=d),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),l.length>0&&(n.shapes=l),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=r,n;function s(o){const d=[];for(const c in o){const h=o[c];delete h.metadata,d.push(h)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Jt.DEFAULT_UP=new j(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class St extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mh={type:"move"};class rs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null;const o=this._targetRay,d=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,n),f=this._getHandJoint(c,_);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}const h=c.joints["index-finger-tip"],l=c.joints["thumb-tip"],u=h.position.distanceTo(l.position),m=.02,x=.005;c.inputState.pinching&&u>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mh)))}return o!==null&&(o.visible=r!==null),d!==null&&(d.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new St;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},zr={h:0,s:0,l:0};function as(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class gt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=mt.workingColorSpace){if(e=Qu(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=as(s,a,e+1/3),this.g=as(s,a,e),this.b=as(s,a,e-1/3)}return mt.colorSpaceToWorking(this,r),this}setStyle(e,t=xn){function n(a){a!==void 0&&parseFloat(a)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xn){const n=ed[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xn){return mt.workingToColorSpace(nn.copy(this),e),Math.round(ct(nn.r*255,0,255))*65536+Math.round(ct(nn.g*255,0,255))*256+Math.round(ct(nn.b*255,0,255))}getHexString(e=xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(nn.copy(this),t);const n=nn.r,r=nn.g,a=nn.b,s=Math.max(n,r,a),o=Math.min(n,r,a);let d,c;const h=(o+s)/2;if(o===s)d=0,c=0;else{const l=s-o;switch(c=h<=.5?l/(s+o):l/(2-s-o),s){case n:d=(r-a)/l+(r<a?6:0);break;case r:d=(a-n)/l+2;break;case a:d=(n-r)/l+4;break}d/=6}return e.h=d,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=xn){mt.workingToColorSpace(nn.copy(this),e);const t=nn.r,n=nn.g,r=nn.b;return e!==xn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(zr);const n=Ja(ai.h,zr.h,t),r=Ja(ai.s,zr.s,t),a=Ja(ai.l,zr.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new gt;gt.NAMES=ed;class gh extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Sn=new j,qn=new j,ss=new j,Xn=new j,Wi=new j,Vi=new j,Ml=new j,os=new j,ls=new j,cs=new j,ds=new Ot,us=new Ot,hs=new Ot;class Tn{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Sn.subVectors(e,t),r.cross(Sn);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){Sn.subVectors(r,t),qn.subVectors(n,t),ss.subVectors(e,t);const s=Sn.dot(Sn),o=Sn.dot(qn),d=Sn.dot(ss),c=qn.dot(qn),h=qn.dot(ss),l=s*c-o*o;if(l===0)return a.set(0,0,0),null;const u=1/l,m=(c*d-o*h)*u,x=(s*h-o*d)*u;return a.set(1-m-x,x,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,r,a,s,o,d){return this.getBarycoord(e,t,n,r,Xn)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(a,Xn.x),d.addScaledVector(s,Xn.y),d.addScaledVector(o,Xn.z),d)}static getInterpolatedAttribute(e,t,n,r,a,s){return ds.setScalar(0),us.setScalar(0),hs.setScalar(0),ds.fromBufferAttribute(e,t),us.fromBufferAttribute(e,n),hs.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(ds,a.x),s.addScaledVector(us,a.y),s.addScaledVector(hs,a.z),s}static isFrontFacing(e,t,n,r){return Sn.subVectors(n,t),qn.subVectors(e,t),Sn.cross(qn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),Sn.cross(qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Tn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Tn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return Tn.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return Tn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Tn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,a=this.c;let s,o;Wi.subVectors(r,n),Vi.subVectors(a,n),os.subVectors(e,n);const d=Wi.dot(os),c=Vi.dot(os);if(d<=0&&c<=0)return t.copy(n);ls.subVectors(e,r);const h=Wi.dot(ls),l=Vi.dot(ls);if(h>=0&&l<=h)return t.copy(r);const u=d*l-h*c;if(u<=0&&d>=0&&h<=0&&d-h>0)return s=d/(d-h),t.copy(n).addScaledVector(Wi,s);cs.subVectors(e,a);const m=Wi.dot(cs),x=Vi.dot(cs);if(x>=0&&m<=x)return t.copy(a);const _=m*c-d*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(Vi,o);const p=h*x-m*l;if(p<=0&&l-h>=0&&m-x>=0)return Ml.subVectors(a,r),o=(l-h)/(l-h+(m-x)),t.copy(r).addScaledVector(Ml,o);const f=1/(p+_+u);return s=_*f,o=u*f,t.copy(n).addScaledVector(Wi,s).addScaledVector(Vi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Cr{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=yn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,yn):yn.fromBufferAttribute(a,s),yn.applyMatrix4(e.matrixWorld),this.expandByPoint(yn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(e.matrixWorld),this.union(Gr)}const r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yn),yn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),Hr.subVectors(this.max,dr),ji.subVectors(e.a,dr),qi.subVectors(e.b,dr),Xi.subVectors(e.c,dr),si.subVectors(qi,ji),oi.subVectors(Xi,qi),yi.subVectors(ji,Xi);let t=[0,-si.z,si.y,0,-oi.z,oi.y,0,-yi.z,yi.y,si.z,0,-si.x,oi.z,0,-oi.x,yi.z,0,-yi.x,-si.y,si.x,0,-oi.y,oi.x,0,-yi.y,yi.x,0];return!fs(t,ji,qi,Xi,Hr)||(t=[1,0,0,0,1,0,0,0,1],!fs(t,ji,qi,Xi,Hr))?!1:(Wr.crossVectors(si,oi),t=[Wr.x,Wr.y,Wr.z],fs(t,ji,qi,Xi,Hr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Kn=[new j,new j,new j,new j,new j,new j,new j,new j],yn=new j,Gr=new Cr,ji=new j,qi=new j,Xi=new j,si=new j,oi=new j,yi=new j,dr=new j,Hr=new j,Wr=new j,Mi=new j;function fs(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){Mi.fromArray(i,a);const o=r.x*Math.abs(Mi.x)+r.y*Math.abs(Mi.y)+r.z*Math.abs(Mi.z),d=e.dot(Mi),c=t.dot(Mi),h=n.dot(Mi);if(Math.max(-Math.max(d,c,h),Math.min(d,c,h))>o)return!1}return!0}const Gt=new j,Vr=new $e;let xh=0;class Ri extends Ii{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ku,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=e!==void 0?ko(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vr.fromBufferAttribute(this,t),Vr.applyMatrix3(e),this.setXY(t,Vr.x,Vr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):th(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):nh(e,this.array)}}class td extends Ri{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class nd extends Ri{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Et extends Ri{constructor(e,t,n){super(new Float32Array(e),t,n)}}const bh=new Cr,ur=new j,ps=new j;class Go{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):bh.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ur.subVectors(e,this.center);const t=ur.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ur,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ps.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ur.copy(e.center).add(ps)),this.expandByPoint(ur.copy(e.center).sub(ps))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let vh=0;const mn=new Dt,ms=new Jt,Ki=new j,hn=new Cr,hr=new Cr,Xt=new j;class dn extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=Tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yu(e)?nd:td)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new tt().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return ms.lookAt(e),ms.updateMatrix(),this.applyMatrix4(ms.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,a=e.length;r<a;r++){const s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Et(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const a=t[n];hn.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&At('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Go);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){const n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){const o=t[a];hr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(hn.min,hr.min),hn.expandByPoint(Xt),Xt.addVectors(hn.max,hr.max),hn.expandByPoint(Xt)):(hn.expandByPoint(hr.min),hn.expandByPoint(hr.max))}hn.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)Xt.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(Xt));if(t)for(let a=0,s=t.length;a<s;a++){const o=t[a],d=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Xt.fromBufferAttribute(o,c),d&&(Ki.fromBufferAttribute(e,c),Xt.add(Ki)),r=Math.max(r,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&At('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){At("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,a=t.uv;let s=this.getAttribute("tangent");(s===void 0||s.count!==n.count)&&(s=new Ri(new Float32Array(4*n.count),4),this.setAttribute("tangent",s));const o=[],d=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new j,d[R]=new j;const h=new j,l=new j,u=new j,m=new $e,x=new $e,_=new $e,p=new j,f=new j;function y(R,F,O){c[R]=c[F]=c[O]=1,h.fromBufferAttribute(n,R),l.fromBufferAttribute(n,F),u.fromBufferAttribute(n,O),m.fromBufferAttribute(a,R),x.fromBufferAttribute(a,F),_.fromBufferAttribute(a,O),l.sub(h),u.sub(h),x.sub(m),_.sub(m);const N=1/(x.x*_.y-_.x*x.y);isFinite(N)&&(p.copy(l).multiplyScalar(_.y).addScaledVector(u,-x.y).multiplyScalar(N),f.copy(u).multiplyScalar(x.x).addScaledVector(l,-_.x).multiplyScalar(N),o[R].add(p),o[F].add(p),o[O].add(p),d[R].add(f),d[F].add(f),d[O].add(f))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let R=0,F=C.length;R<F;++R){const O=C[R],N=O.start,W=O.count;for(let D=N,V=N+W;D<V;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const M=new j,v=new j,S=new j,b=new j;function w(R){S.fromBufferAttribute(r,R),b.copy(S);const F=o[R];M.copy(F),M.sub(S.multiplyScalar(S.dot(F))).normalize(),v.crossVectors(b,F);const N=v.dot(d[R])<0?-1:1;s.setXYZW(R,M.x,M.y,M.z,N)}for(let R=0,F=n.count;R<F;++R)c[R]&&w(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ri(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);const r=new j,a=new j,s=new j,o=new j,d=new j,c=new j,h=new j,l=new j;if(e)for(let u=0,m=e.count;u<m;u+=3){const x=e.getX(u+0),_=e.getX(u+1),p=e.getX(u+2);r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,_),s.fromBufferAttribute(t,p),h.subVectors(s,a),l.subVectors(r,a),h.cross(l),o.fromBufferAttribute(n,x),d.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),d.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,d.x,d.y,d.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=t.count;u<m;u+=3)r.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),h.subVectors(s,a),l.subVectors(r,a),h.cross(l),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,d){const c=o.array,h=o.itemSize,l=o.normalized,u=new c.constructor(d.length*h);let m=0,x=0;for(let _=0,p=d.length;_<p;_++){o.isInterleavedBufferAttribute?m=d[_]*o.data.stride+o.offset:m=d[_]*h;for(let f=0;f<h;f++)u[x++]=c[m++]}return new Ri(u,h,l)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new dn,n=this.index.array,r=this.attributes;for(const o in r){const d=r[o],c=e(d,n);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const d=[],c=a[o];for(let h=0,l=c.length;h<l;h++){const u=c[h],m=e(u,n);d.push(m)}t.morphAttributes[o]=d}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,d=s.length;o<d;o++){const c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const d=this.parameters;for(const c in d)d[c]!==void 0&&(e[c]=d[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const d in n){const c=n[d];e.data.attributes[d]=c.toJSON(e.data)}const r={};let a=!1;for(const d in this.morphAttributes){const c=this.morphAttributes[d],h=[];for(let l=0,u=c.length;l<u;l++){const m=c[l];h.push(m.toJSON(e.data))}h.length>0&&(r[d]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const a=e.morphAttributes;for(const c in a){const h=[],l=a[c];for(let u=0,m=l.length;u<m;u++)h.push(l[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let c=0,h=s.length;c<h;c++){const l=s[c];this.addGroup(l.start,l.count,l.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gs=new j,_h=new j,Sh=new tt;class di{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=gs.subVectors(n,t).cross(_h.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(gs),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Sh.getNormalMatrix(e),r=this.coplanarPoint(gs).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let yh=0;class Rr extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=Tr(),this.name="",this.type="Material",this.blending=gr,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fc,this.blendDst=Dc,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$a,this.stencilZFail=$a,this.stencilZPass=$a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){const s=[];for(const o in a){const d=a[o];delete d.metadata,s.push(d)}return s}if(t){const a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new di().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Yn=new j,xs=new j,jr=new j,qr=new j;class Mh{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yn.copy(this.origin).addScaledVector(this.direction,t),Yn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xs.copy(e).add(t).multiplyScalar(.5),jr.copy(t).sub(e).normalize(),qr.copy(this.origin).sub(xs);const a=e.distanceTo(t)*.5,s=-this.direction.dot(jr),o=qr.dot(this.direction),d=-qr.dot(jr),c=qr.lengthSq(),h=Math.abs(1-s*s);let l,u,m,x;if(h>0)if(l=s*d-o,u=s*o-d,x=a*h,l>=0)if(u>=-x)if(u<=x){const _=1/h;l*=_,u*=_,m=l*(l+s*u+2*o)+u*(s*l+u+2*d)+c}else u=a,l=Math.max(0,-(s*u+o)),m=-l*l+u*(u+2*d)+c;else u=-a,l=Math.max(0,-(s*u+o)),m=-l*l+u*(u+2*d)+c;else u<=-x?(l=Math.max(0,-(-s*a+o)),u=l>0?-a:Math.min(Math.max(-a,-d),a),m=-l*l+u*(u+2*d)+c):u<=x?(l=0,u=Math.min(Math.max(-a,-d),a),m=u*(u+2*d)+c):(l=Math.max(0,-(s*a+o)),u=l>0?a:Math.min(Math.max(-a,-d),a),m=-l*l+u*(u+2*d)+c);else u=s>0?-a:a,l=Math.max(0,-(s*u+o)),m=-l*l+u*(u+2*d)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,l),r&&r.copy(xs).addScaledVector(jr,u),m}intersectSphere(e,t){if(e.radius<0)return null;Yn.subVectors(e.center,this.origin);const n=Yn.dot(this.direction),r=Yn.dot(Yn)-n*n,a=e.radius*e.radius;if(r>a)return null;const s=Math.sqrt(a-r),o=n-s,d=n+s;return d<0?null:o<0?this.at(d,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,o,d;const c=1/this.direction.x,h=1/this.direction.y,l=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(a=(e.min.y-u.y)*h,s=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,s=(e.min.y-u.y)*h),n>s||a>r||((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),l>=0?(o=(e.min.z-u.z)*l,d=(e.max.z-u.z)*l):(o=(e.max.z-u.z)*l,d=(e.min.z-u.z)*l),n>d||o>r)||((o>n||n!==n)&&(n=o),(d<r||r!==r)&&(r=d),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Yn)!==null}intersectTriangle(e,t,n,r,a){const s=this.origin,o=this.direction,d=o.x,c=o.y,h=o.z,l=e.x-s.x,u=e.y-s.y,m=e.z-s.z,x=t.x-s.x,_=t.y-s.y,p=t.z-s.z,f=n.x-s.x,y=n.y-s.y,C=n.z-s.z,M=Math.abs(d),v=Math.abs(c),S=Math.abs(h);let b,w,R,F,O,N,W,D,V,$,z,q;if(M>=v&&M>=S?(R=d,N=l,V=x,q=f,d>=0?(b=c,w=h,F=u,O=m,W=_,D=p,$=y,z=C):(b=h,w=c,F=m,O=u,W=p,D=_,$=C,z=y)):v>=S?(R=c,N=u,V=_,q=y,c>=0?(b=h,w=d,F=m,O=l,W=p,D=x,$=C,z=f):(b=d,w=h,F=l,O=m,W=x,D=p,$=f,z=C)):(R=h,N=m,V=p,q=C,h>=0?(b=d,w=c,F=l,O=u,W=x,D=_,$=f,z=y):(b=c,w=d,F=u,O=l,W=_,D=x,$=y,z=f)),R===0)return null;const B=b/R,L=w/R,X=1/R,Y=F-B*N,G=O-L*N,H=W-B*V,ie=D-L*V,de=$-B*q,fe=z-L*q,le=de*ie-fe*H,Re=Y*fe-G*de,Te=H*G-ie*Y;if(r){if(le<0||Re<0||Te<0)return null}else if((le<0||Re<0||Te<0)&&(le>0||Re>0||Te>0))return null;const Pe=le+Re+Te;if(Pe===0)return null;const Ye=X*(le*N+Re*V+Te*q);return(Pe>0?Ye<0:Ye>0)?null:this.at(Ye/Pe,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Mo extends Rr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Al=new Dt,Ai=new Mh,Xr=new Go,wl=new j,Kr=new j,Yr=new j,$r=new j,bs=new j,Zr=new j,El=new j,Jr=new j;class Be extends Jt{constructor(e=new dn,t=new Mo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(a&&o){Zr.set(0,0,0);for(let d=0,c=a.length;d<c;d++){const h=o[d],l=a[d];h!==0&&(bs.fromBufferAttribute(l,e),s?Zr.addScaledVector(bs,h):Zr.addScaledVector(bs.sub(t),h))}t.add(Zr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(a),Ai.copy(e.ray).recast(e.near),!(Xr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Xr,wl)===null||Ai.origin.distanceToSquared(wl)>(e.far-e.near)**2))&&(Al.copy(a).invert(),Ai.copy(e.ray).applyMatrix4(Al),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ai)))}_computeIntersections(e,t,n){let r;const a=this.geometry,s=this.material,o=a.index,d=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,l=a.attributes.normal,u=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(s))for(let x=0,_=u.length;x<_;x++){const p=u[x],f=s[p.materialIndex],y=Math.max(p.start,m.start),C=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let M=y,v=C;M<v;M+=3){const S=o.getX(M),b=o.getX(M+1),w=o.getX(M+2);r=Qr(this,f,e,n,c,h,l,S,b,w),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const x=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=x,f=_;p<f;p+=3){const y=o.getX(p),C=o.getX(p+1),M=o.getX(p+2);r=Qr(this,s,e,n,c,h,l,y,C,M),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(d!==void 0)if(Array.isArray(s))for(let x=0,_=u.length;x<_;x++){const p=u[x],f=s[p.materialIndex],y=Math.max(p.start,m.start),C=Math.min(d.count,Math.min(p.start+p.count,m.start+m.count));for(let M=y,v=C;M<v;M+=3){const S=M,b=M+1,w=M+2;r=Qr(this,f,e,n,c,h,l,S,b,w),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const x=Math.max(0,m.start),_=Math.min(d.count,m.start+m.count);for(let p=x,f=_;p<f;p+=3){const y=p,C=p+1,M=p+2;r=Qr(this,s,e,n,c,h,l,y,C,M),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function Ah(i,e,t,n,r,a,s,o){let d;if(e.side===cn?d=n.intersectTriangle(s,a,r,!0,o):d=n.intersectTriangle(r,a,s,e.side===Di,o),d===null)return null;Jr.copy(o),Jr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Jr);return c<t.near||c>t.far?null:{distance:c,point:Jr.clone(),object:i}}function Qr(i,e,t,n,r,a,s,o,d,c){i.getVertexPosition(o,Kr),i.getVertexPosition(d,Yr),i.getVertexPosition(c,$r);const h=Ah(i,e,t,n,Kr,Yr,$r,El);if(h){const l=new j;Tn.getBarycoord(El,Kr,Yr,$r,l),r&&(h.uv=Tn.getInterpolatedAttribute(r,o,d,c,l,new $e)),a&&(h.uv1=Tn.getInterpolatedAttribute(a,o,d,c,l,new $e)),s&&(h.normal=Tn.getInterpolatedAttribute(s,o,d,c,l,new j),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:d,c,normal:new j,materialIndex:0};Tn.getNormal(Kr,Yr,$r,u.normal),h.face=u,h.barycoord=l}return h}class wh extends sn{constructor(e=null,t=1,n=1,r,a,s,o,d,c=Zt,h=Zt,l,u){super(null,s,o,d,c,h,r,a,l,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const wi=new Go,Eh=new $e(.5,.5),ea=new j;class wr{constructor(e=new di,t=new di,n=new di,r=new di,a=new di,s=new di){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Rn,n=!1){const r=this.planes,a=e.elements,s=a[0],o=a[1],d=a[2],c=a[3],h=a[4],l=a[5],u=a[6],m=a[7],x=a[8],_=a[9],p=a[10],f=a[11],y=a[12],C=a[13],M=a[14],v=a[15];if(r[0].setComponents(c-s,m-h,f-x,v-y).normalize(),r[1].setComponents(c+s,m+h,f+x,v+y).normalize(),r[2].setComponents(c+o,m+l,f+_,v+C).normalize(),r[3].setComponents(c-o,m-l,f-_,v-C).normalize(),n)r[4].setComponents(d,u,p,M).normalize(),r[5].setComponents(c-d,m-u,f-p,v-M).normalize();else if(r[4].setComponents(c-d,m-u,f-p,v-M).normalize(),t===Rn)r[5].setComponents(c+d,m+u,f+p,v+M).normalize();else if(t===Ar)r[5].setComponents(d,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(e){wi.center.set(0,0,0);const t=Eh.distanceTo(e.center);return wi.radius=.7071067811865476+t,wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(ea.x=r.normal.x>0?e.max.x:e.min.x,ea.y=r.normal.y>0?e.max.y:e.min.y,ea.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ea)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Tl=new Dt;class Ho{constructor(){this.coordinateSystem=Rn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){const a=t[r];Tl.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new wr),n[r].setFromProjectionMatrix(Tl,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new wr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new Ho().copy(this)}}class id extends sn{constructor(e=[],t=ir,n,r,a,s,o,d,c,h){super(e,t,n,r,a,s,o,d,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ar extends sn{constructor(e,t,n=zn,r,a,s,o=Zt,d=Zt,c,h=gi,l=1){if(h!==gi&&h!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:l};super(u,r,a,s,o,d,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class rd extends ar{constructor(e,t=zn,n=ir,r,a,s=Zt,o=Zt,d,c=gi){const h={width:e,height:e,depth:1},l=[h,h,h,h,h,h];super(e,e,t,n,r,a,s,o,d,c),this.image=l,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ad extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ht extends dn{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};const o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);const d=[],c=[],h=[],l=[];let u=0,m=0;x("z","y","x",-1,-1,n,t,e,s,a,0),x("z","y","x",1,-1,n,t,-e,s,a,1),x("x","z","y",1,1,e,n,t,r,s,2),x("x","z","y",1,-1,e,n,-t,r,s,3),x("x","y","z",1,-1,e,t,n,r,a,4),x("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(d),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(l,2));function x(_,p,f,y,C,M,v,S,b,w,R){const F=M/b,O=v/w,N=M/2,W=v/2,D=S/2,V=b+1,$=w+1;let z=0,q=0;const B=new j;for(let L=0;L<$;L++){const X=L*O-W;for(let Y=0;Y<V;Y++){const G=Y*F-N;B[_]=G*y,B[p]=X*C,B[f]=D,c.push(B.x,B.y,B.z),B[_]=0,B[p]=0,B[f]=S>0?1:-1,h.push(B.x,B.y,B.z),l.push(Y/b),l.push(1-L/w),z+=1}}for(let L=0;L<w;L++)for(let X=0;X<b;X++){const Y=u+X+V*L,G=u+X+V*(L+1),H=u+(X+1)+V*(L+1),ie=u+(X+1)+V*L;d.push(Y,G,ie),d.push(G,H,ie),q+=6}o.addGroup(m,q,R),m+=q,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ht(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Da extends dn{constructor(e=1,t=1,n=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:a},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));const s=[],o=[],d=[],c=[],h=t/2,l=Math.PI/2*e,u=t,m=2*l+u,x=n*2+a,_=r+1,p=new j,f=new j;for(let y=0;y<=x;y++){let C=0,M=0,v=0,S=0;if(y<=n){const R=y/n,F=R*Math.PI/2;M=-h-e*Math.cos(F),v=e*Math.sin(F),S=-e*Math.cos(F),C=R*l}else if(y<=n+a){const R=(y-n)/a;M=-h+R*t,v=e,S=0,C=l+R*u}else{const R=(y-n-a)/n,F=R*Math.PI/2;M=h+e*Math.sin(F),v=e*Math.cos(F),S=e*Math.sin(F),C=l+u+R*l}const b=Math.max(0,Math.min(1,C/m));let w=0;y===0?w=.5/r:y===x&&(w=-.5/r);for(let R=0;R<=r;R++){const F=R/r,O=F*Math.PI*2,N=Math.sin(O),W=Math.cos(O);f.x=-v*W,f.y=M,f.z=v*N,o.push(f.x,f.y,f.z),p.set(-v*W,S,v*N),p.normalize(),d.push(p.x,p.y,p.z),c.push(F+w,b)}if(y>0){const R=(y-1)*_;for(let F=0;F<r;F++){const O=R+F,N=R+F+1,W=y*_+F,D=y*_+F+1;s.push(O,N,W),s.push(N,D,W)}}}this.setIndex(s),this.setAttribute("position",new Et(o,3)),this.setAttribute("normal",new Et(d,3)),this.setAttribute("uv",new Et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Da(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Wo extends dn{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const a=[],s=[],o=[],d=[],c=new j,h=new $e;s.push(0,0,0),o.push(0,0,1),d.push(.5,.5);for(let l=0,u=3;l<=t;l++,u+=3){const m=n+l/t*r;c.x=e*Math.cos(m),c.y=e*Math.sin(m),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[u]/e+1)/2,h.y=(s[u+1]/e+1)/2,d.push(h.x,h.y)}for(let l=1;l<=t;l++)a.push(l,l+1,0);this.setIndex(a),this.setAttribute("position",new Et(s,3)),this.setAttribute("normal",new Et(o,3)),this.setAttribute("uv",new Et(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ft extends dn{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,o=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:d};const c=this;r=Math.floor(r),a=Math.floor(a);const h=[],l=[],u=[],m=[];let x=0;const _=[],p=n/2;let f=0;y(),s===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(m,2));function y(){const M=new j,v=new j;let S=0;const b=(t-e)/n;for(let w=0;w<=a;w++){const R=[],F=w/a,O=F*(t-e)+e;for(let N=0;N<=r;N++){const W=N/r,D=W*d+o,V=Math.sin(D),$=Math.cos(D);v.x=O*V,v.y=-F*n+p,v.z=O*$,l.push(v.x,v.y,v.z),M.set(V,b,$).normalize(),u.push(M.x,M.y,M.z),m.push(W,1-F),R.push(x++)}_.push(R)}for(let w=0;w<r;w++)for(let R=0;R<a;R++){const F=_[R][w],O=_[R+1][w],N=_[R+1][w+1],W=_[R][w+1];(e>0||R!==0)&&(h.push(F,O,W),S+=3),(t>0||R!==a-1)&&(h.push(O,N,W),S+=3)}c.addGroup(f,S,0),f+=S}function C(M){const v=x,S=new $e,b=new j;let w=0;const R=M===!0?e:t,F=M===!0?1:-1;for(let N=1;N<=r;N++)l.push(0,p*F,0),u.push(0,F,0),m.push(.5,.5),x++;const O=x;for(let N=0;N<=r;N++){const D=N/r*d+o,V=Math.cos(D),$=Math.sin(D);b.x=R*$,b.y=p*F,b.z=R*V,l.push(b.x,b.y,b.z),u.push(0,F,0),S.x=V*.5+.5,S.y=$*.5*F+.5,m.push(S.x,S.y),x++}for(let N=0;N<r;N++){const W=v+N,D=O+N;M===!0?h.push(D,D+1,W):h.push(D+1,D,W),w+=3}c.addGroup(f,w,M===!0?1:2),f+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ft(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Th{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),a+=n.distanceTo(r),t.push(a),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const a=n.length;let s;t?s=t:s=e*n[a-1];let o=0,d=a-1,c;for(;o<=d;)if(r=Math.floor(o+(d-o)/2),c=n[r]-s,c<0)o=r+1;else if(c>0)d=r-1;else{d=r;break}if(r=d,n[r]===s)return r/(a-1);const h=n[r],u=n[r+1]-h,m=(s-h)/u;return(r+m)/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);const s=this.getPoint(r),o=this.getPoint(a),d=t||(s.isVector2?new $e:new j);return d.copy(o).sub(s).normalize(),d}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new j,r=[],a=[],s=[],o=new j,d=new Dt;for(let m=0;m<=e;m++){const x=m/e;r[m]=this.getTangentAt(x,new j)}a[0]=new j,s[0]=new j;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),l=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),l<=c&&(c=l,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let m=1;m<=e;m++){if(a[m]=a[m-1].clone(),s[m]=s[m-1].clone(),o.crossVectors(r[m-1],r[m]),o.length()>Number.EPSILON){o.normalize();const x=Math.acos(ct(r[m-1].dot(r[m]),-1,1));a[m].applyMatrix4(d.makeRotationAxis(o,x))}s[m].crossVectors(r[m],a[m])}if(t===!0){let m=Math.acos(ct(a[0].dot(a[e]),-1,1));m/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(m=-m);for(let x=1;x<=e;x++)a[x].applyMatrix4(d.makeRotationAxis(r[x],m*x)),s[x].crossVectors(r[x],a[x])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}function Vo(){let i=0,e=0,t=0,n=0;function r(a,s,o,d){i=a,e=o,t=-3*a+3*s-2*o-d,n=2*a-2*s+o+d}return{initCatmullRom:function(a,s,o,d,c){r(s,o,c*(o-a),c*(d-s))},initNonuniformCatmullRom:function(a,s,o,d,c,h,l){let u=(s-a)/c-(o-a)/(c+h)+(o-s)/h,m=(o-s)/h-(d-s)/(h+l)+(d-o)/l;u*=h,m*=h,r(s,o,u,m)},calc:function(a){const s=a*a,o=s*a;return i+e*a+t*s+n*o}}}const Cl=new j,Rl=new j,vs=new Vo,_s=new Vo,Ss=new Vo;class Ch extends Th{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new j){const n=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e;let o=Math.floor(s),d=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:d===0&&o===a-1&&(o=a-2,d=1);let c,h;this.closed||o>0?c=r[(o-1)%a]:(Rl.subVectors(r[0],r[1]).add(r[0]),c=Rl);const l=r[o%a],u=r[(o+1)%a];if(this.closed||o+2<a?h=r[(o+2)%a]:(Cl.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=Cl),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let x=Math.pow(c.distanceToSquared(l),m),_=Math.pow(l.distanceToSquared(u),m),p=Math.pow(u.distanceToSquared(h),m);_<1e-4&&(_=1),x<1e-4&&(x=_),p<1e-4&&(p=_),vs.initNonuniformCatmullRom(c.x,l.x,u.x,h.x,x,_,p),_s.initNonuniformCatmullRom(c.y,l.y,u.y,h.y,x,_,p),Ss.initNonuniformCatmullRom(c.z,l.z,u.z,h.z,x,_,p)}else this.curveType==="catmullrom"&&(vs.initCatmullRom(c.x,l.x,u.x,h.x,this.tension),_s.initCatmullRom(c.y,l.y,u.y,h.y,this.tension),Ss.initCatmullRom(c.z,l.z,u.z,h.z,this.tension));return n.set(vs.calc(d),_s.calc(d),Ss.calc(d)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new j().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class Ba extends dn{constructor(e=[new $e(0,-.5),new $e(.5,0),new $e(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ct(r,0,Math.PI*2);const a=[],s=[],o=[],d=[],c=[],h=1/t,l=new j,u=new $e,m=new j,x=new j,_=new j;let p=0,f=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,m.x=f*1,m.y=-p,m.z=f*0,_.copy(m),m.normalize(),d.push(m.x,m.y,m.z);break;case e.length-1:_.normalize(),d.push(_.x,_.y,_.z);break;default:p=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,m.x=f*1,m.y=-p,m.z=f*0,x.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),d.push(m.x,m.y,m.z),_.copy(x)}for(let y=0;y<=t;y++){const C=n+y*h*r,M=Math.sin(C),v=Math.cos(C);for(let S=0;S<=e.length-1;S++){l.x=e[S].x*M,l.y=e[S].y,l.z=e[S].x*v,s.push(l.x,l.y,l.z),u.x=y/t,u.y=S/(e.length-1),o.push(u.x,u.y);const b=d[3*S+0]*M,w=d[3*S+1],R=d[3*S+0]*v;c.push(b,w,R)}}for(let y=0;y<t;y++)for(let C=0;C<e.length-1;C++){const M=C+y*e.length,v=M,S=M+e.length,b=M+e.length+1,w=M+1;a.push(v,S,w),a.push(b,w,S)}this.setIndex(a),this.setAttribute("position",new Et(s,3)),this.setAttribute("uv",new Et(o,2)),this.setAttribute("normal",new Et(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ba(e.points,e.segments,e.phiStart,e.phiLength)}}class ka extends dn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const a=e/2,s=t/2,o=Math.floor(n),d=Math.floor(r),c=o+1,h=d+1,l=e/o,u=t/d,m=[],x=[],_=[],p=[];for(let f=0;f<h;f++){const y=f*u-s;for(let C=0;C<c;C++){const M=C*l-a;x.push(M,-y,0),_.push(0,0,1),p.push(C/o),p.push(1-f/d)}}for(let f=0;f<d;f++)for(let y=0;y<o;y++){const C=y+c*f,M=y+c*(f+1),v=y+1+c*(f+1),S=y+1+c*f;m.push(C,M,S),m.push(M,v,S)}this.setIndex(m),this.setAttribute("position",new Et(x,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ka(e.width,e.height,e.widthSegments,e.heightSegments)}}class xr extends dn{constructor(e=.5,t=1,n=32,r=1,a=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:a,thetaLength:s},n=Math.max(3,n),r=Math.max(1,r);const o=[],d=[],c=[],h=[];let l=e;const u=(t-e)/r,m=new j,x=new $e;for(let _=0;_<=r;_++){for(let p=0;p<=n;p++){const f=a+p/n*s;m.x=l*Math.cos(f),m.y=l*Math.sin(f),d.push(m.x,m.y,m.z),c.push(0,0,1),x.x=(m.x/t+1)/2,x.y=(m.y/t+1)/2,h.push(x.x,x.y)}l+=u}for(let _=0;_<r;_++){const p=_*(n+1);for(let f=0;f<n;f++){const y=f+p,C=y,M=y+n+1,v=y+n+2,S=y+1;o.push(C,M,S),o.push(M,v,S)}}this.setIndex(o),this.setAttribute("position",new Et(d,3)),this.setAttribute("normal",new Et(c,3)),this.setAttribute("uv",new Et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Nn extends dn{constructor(e=1,t=32,n=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const d=Math.min(s+o,Math.PI);let c=0;const h=[],l=new j,u=new j,m=[],x=[],_=[],p=[];for(let f=0;f<=n;f++){const y=[],C=f/n,M=s+C*o,v=e*Math.cos(M),S=Math.sqrt(e*e-v*v);let b=0;f===0&&s===0?b=.5/t:f===n&&d===Math.PI&&(b=-.5/t);for(let w=0;w<=t;w++){const R=w/t,F=r+R*a;l.x=-S*Math.cos(F),l.y=v,l.z=S*Math.sin(F),x.push(l.x,l.y,l.z),u.copy(l).normalize(),_.push(u.x,u.y,u.z),p.push(R+b,1-C),y.push(c++)}h.push(y)}for(let f=0;f<n;f++)for(let y=0;y<t;y++){const C=h[f][y+1],M=h[f][y],v=h[f+1][y],S=h[f+1][y+1];(f!==0||s>0)&&m.push(C,M,S),(f!==n-1||d<Math.PI)&&m.push(M,v,S)}this.setIndex(m),this.setAttribute("position",new Et(x,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class jo extends dn{constructor(e=1,t=.4,n=12,r=48,a=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a,thetaStart:s,thetaLength:o},n=Math.floor(n),r=Math.floor(r);const d=[],c=[],h=[],l=[],u=new j,m=new j,x=new j;for(let _=0;_<=n;_++){const p=s+_/n*o;for(let f=0;f<=r;f++){const y=f/r*a;m.x=(e+t*Math.cos(p))*Math.cos(y),m.y=(e+t*Math.cos(p))*Math.sin(y),m.z=t*Math.sin(p),c.push(m.x,m.y,m.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),x.subVectors(m,u).normalize(),h.push(x.x,x.y,x.z),l.push(f/r),l.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=r;p++){const f=(r+1)*_+p-1,y=(r+1)*(_-1)+p-1,C=(r+1)*(_-1)+p,M=(r+1)*_+p;d.push(f,y,M),d.push(y,C,M)}this.setIndex(d),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function sr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(Pl(r))r.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Pl(r[0])){const a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][n]=a}else e[t][n]=r.slice();else e[t][n]=r}}return e}function an(i){const e={};for(let t=0;t<i.length;t++){const n=sr(i[t]);for(const r in n)e[r]=n[r]}return e}function Pl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Rh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function sd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const Ph={clone:sr,merge:an};var Fh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ni extends Rr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fh,this.fragmentShader=Dh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=Rh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new gt().setHex(r.value);break;case"v2":this.uniforms[n].value=new $e().fromArray(r.value);break;case"v3":this.uniforms[n].value=new j().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Ot().fromArray(r.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Dt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Lh extends Ni{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Kt extends Rr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=So,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Nh extends Rr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ih extends Rr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class od extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Oh extends od{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ys=new Dt,Fl=new j,Dl=new j;class Uh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Fl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fl),Dl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dl),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ys.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ys,e.coordinateSystem,e.reversedDepth);const a=this._frameExtents,s=r?r.z/a.x:1,o=r?r.w/a.y:1,d=r?r.x/a.x:0,c=r?r.y/a.y:0;e.coordinateSystem===Ar||e.reversedDepth?t.set(.5*s,0,0,.5*s+d,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*s,0,0,.5*s+d,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ys)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ta=new j,na=new Oi,Dn=new j;class ld extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=Rn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ta,na,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,Dn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ta,na,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,Dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const li=new j,Ll=new $e,Nl=new $e;class An extends ld{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=yo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Za*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(Za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,Ll,Nl),t.subVectors(Nl,Ll)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Za*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const d=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/d,t-=s.offsetY*n/c,r*=s.width/d,n*=s.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class cd extends ld{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=n-e,s=n+e,o=r+t,d=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,d=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Bh extends Uh{constructor(){super(new cd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ms extends od{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new Bh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Yi=-90,$i=1;class Ao extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new An(Yi,$i,e,t);r.layers=this.layers,this.add(r);const a=new An(Yi,$i,e,t);a.layers=this.layers,this.add(a);const s=new An(Yi,$i,e,t);s.layers=this.layers,this.add(s);const o=new An(Yi,$i,e,t);o.layers=this.layers,this.add(o);const d=new An(Yi,$i,e,t);d.layers=this.layers,this.add(d);const c=new An(Yi,$i,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,o,d]=t;for(const c of t)this.remove(c);if(e===Rn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,s,o,d,c,h]=this.children,l=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(n,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(l,u,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class kh extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Il(i,e,t,n){const r=zh(n);switch(t){case jc:return i*e;case Xc:return i*e/r.components*r.byteLength;case Oo:return i*e/r.components*r.byteLength;case Li:return i*e*2/r.components*r.byteLength;case Uo:return i*e*2/r.components*r.byteLength;case qc:return i*e*3/r.components*r.byteLength;case Bn:return i*e*4/r.components*r.byteLength;case Bo:return i*e*4/r.components*r.byteLength;case ua:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fa:case pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case js:case Xs:return Math.max(i,16)*Math.max(e,8)/4;case Vs:case qs:return Math.max(i,8)*Math.max(e,8)/2;case Ks:case Ys:case Zs:case Js:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $s:case Ta:case Qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case to:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case no:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case io:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ro:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ao:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case so:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case oo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case lo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case co:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case uo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ho:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case fo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case po:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case mo:case go:case xo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bo:case vo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ca:case _o:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zh(i){switch(i){case fn:case Gc:return{byteLength:1,components:1};case Mr:case Hc:case Gn:return{byteLength:2,components:1};case No:case Io:return{byteLength:2,components:4};case zn:case Lo:case Un:return{byteLength:4,components:1};case Wc:case Vc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fo}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function dd(){let i=null,e=!1,t=null,n=null;function r(a,s){n=i.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Gh(i){const e=new WeakMap;function t(o,d){const c=o.array,h=o.usage,l=c.byteLength,u=i.createBuffer();i.bindBuffer(d,u),i.bufferData(d,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:l}}function n(o,d,c){const h=d.array,l=d.updateRanges;if(i.bindBuffer(c,o),l.length===0)i.bufferSubData(c,0,h);else{l.sort((m,x)=>m.start-x.start);let u=0;for(let m=1;m<l.length;m++){const x=l[u],_=l[m];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++u,l[u]=_)}l.length=u+1;for(let m=0,x=l.length;m<x;m++){const _=l[m];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}d.clearUpdateRanges()}d.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const d=e.get(o);d&&(i.deleteBuffer(d.buffer),e.delete(o))}function s(o,d){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,d));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,d),c.version=o.version}}return{get:r,remove:a,update:s}}var Hh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wh=`#ifdef USE_ALPHAHASH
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
#endif`,Vh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kh=`#ifdef USE_AOMAP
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
#endif`,Yh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$h=`#ifdef USE_BATCHING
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
#endif`,Zh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ef=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tf=`#ifdef USE_IRIDESCENCE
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
#endif`,nf=`#ifdef USE_BUMPMAP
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
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,uf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hf=`#define PI 3.141592653589793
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
} // validated`,ff=`vec3 transformedNormal = objectNormal;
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
#endif`,pf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bf="gl_FragColor = linearToOutputTexel( gl_FragColor );",vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_f=`#ifdef USE_ENVMAP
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
#endif`,Sf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yf=`#ifdef USE_ENVMAP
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
#endif`,Mf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Af=`#ifdef USE_ENVMAP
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
#endif`,wf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ef=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rf=`#ifdef USE_GRADIENTMAP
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
}`,Pf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ff=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Nf=`#ifdef USE_ENVMAP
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
#endif`,If=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kf=`PhysicalMaterial material;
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
#endif`,zf=`uniform sampler2D dfgLUT;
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
}`,Gf=`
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
#endif`,Hf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,jf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jf=`#if defined( USE_POINTS_UV )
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
#endif`,Qf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ep=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,np=`#if defined( USE_MORPHCOLORS )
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
#endif`,ip=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`#ifdef USE_MORPHTARGETS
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
#endif`,ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,up=`#ifdef USE_NORMALMAP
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
#endif`,hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ep=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Tp=`float getShadowMask() {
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
}`,Cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Pp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fp=`#ifdef USE_SKINNING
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
#endif`,Dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ip=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Op=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#ifdef USE_TRANSMISSION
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Hp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wp=`uniform sampler2D t2D;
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
}`,Vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jp=`uniform float backgroundBlurriness;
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kp=`#include <common>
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
}`,Yp=`#if DEPTH_PACKING == 3200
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
}`,$p=`#define DISTANCE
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
}`,Zp=`#define DISTANCE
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
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`uniform float scale;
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
}`,tm=`uniform vec3 diffuse;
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
}`,nm=`#include <common>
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
}`,im=`uniform vec3 diffuse;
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
}`,rm=`#define LAMBERT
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
}`,am=`#define LAMBERT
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
}`,sm=`#define MATCAP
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
}`,om=`#define MATCAP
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
}`,lm=`#define NORMAL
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
}`,cm=`#define NORMAL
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
}`,dm=`#define PHONG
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
}`,um=`#define PHONG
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
}`,hm=`#define STANDARD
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
}`,fm=`#define STANDARD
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
}`,pm=`#define TOON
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
}`,mm=`#define TOON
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
}`,gm=`uniform float size;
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
}`,xm=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,vm=`uniform vec3 color;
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
}`,_m=`uniform float rotation;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Hh,alphahash_pars_fragment:Wh,alphamap_fragment:Vh,alphamap_pars_fragment:jh,alphatest_fragment:qh,alphatest_pars_fragment:Xh,aomap_fragment:Kh,aomap_pars_fragment:Yh,batching_pars_vertex:$h,batching_vertex:Zh,begin_vertex:Jh,beginnormal_vertex:Qh,bsdfs:ef,iridescence_fragment:tf,bumpmap_pars_fragment:nf,clipping_planes_fragment:rf,clipping_planes_pars_fragment:af,clipping_planes_pars_vertex:sf,clipping_planes_vertex:of,color_fragment:lf,color_pars_fragment:cf,color_pars_vertex:df,color_vertex:uf,common:hf,defaultnormal_vertex:ff,displacementmap_pars_vertex:pf,displacementmap_vertex:mf,emissivemap_fragment:gf,emissivemap_pars_fragment:xf,colorspace_fragment:bf,colorspace_pars_fragment:vf,envmap_fragment:_f,envmap_common_pars_fragment:Sf,envmap_pars_fragment:yf,envmap_pars_vertex:Mf,envmap_physical_pars_fragment:Nf,envmap_vertex:Af,fog_vertex:wf,fog_pars_vertex:Ef,fog_fragment:Tf,fog_pars_fragment:Cf,gradientmap_pars_fragment:Rf,lightmap_pars_fragment:Pf,lights_lambert_fragment:Ff,lights_lambert_pars_fragment:Df,lights_pars_begin:Lf,lights_toon_fragment:If,lights_toon_pars_fragment:Of,lights_phong_fragment:Uf,lights_phong_pars_fragment:Bf,lights_physical_fragment:kf,lights_physical_pars_fragment:zf,lights_fragment_begin:Gf,lights_fragment_maps:Hf,lights_fragment_end:Wf,lightprobes_pars_fragment:Vf,logdepthbuf_fragment:jf,logdepthbuf_pars_fragment:qf,logdepthbuf_pars_vertex:Xf,logdepthbuf_vertex:Kf,map_fragment:Yf,map_pars_fragment:$f,map_particle_fragment:Zf,map_particle_pars_fragment:Jf,metalnessmap_fragment:Qf,metalnessmap_pars_fragment:ep,morphinstance_vertex:tp,morphcolor_vertex:np,morphnormal_vertex:ip,morphtarget_pars_vertex:rp,morphtarget_vertex:ap,normal_fragment_begin:sp,normal_fragment_maps:op,normal_pars_fragment:lp,normal_pars_vertex:cp,normal_vertex:dp,normalmap_pars_fragment:up,clearcoat_normal_fragment_begin:hp,clearcoat_normal_fragment_maps:fp,clearcoat_pars_fragment:pp,iridescence_pars_fragment:mp,opaque_fragment:gp,packing:xp,premultiplied_alpha_fragment:bp,project_vertex:vp,dithering_fragment:_p,dithering_pars_fragment:Sp,roughnessmap_fragment:yp,roughnessmap_pars_fragment:Mp,shadowmap_pars_fragment:Ap,shadowmap_pars_vertex:wp,shadowmap_vertex:Ep,shadowmask_pars_fragment:Tp,skinbase_vertex:Cp,skinning_pars_vertex:Rp,skinning_vertex:Pp,skinnormal_vertex:Fp,specularmap_fragment:Dp,specularmap_pars_fragment:Lp,tonemapping_fragment:Np,tonemapping_pars_fragment:Ip,transmission_fragment:Op,transmission_pars_fragment:Up,uv_pars_fragment:Bp,uv_pars_vertex:kp,uv_vertex:zp,worldpos_vertex:Gp,background_vert:Hp,background_frag:Wp,backgroundCube_vert:Vp,backgroundCube_frag:jp,cube_vert:qp,cube_frag:Xp,depth_vert:Kp,depth_frag:Yp,distance_vert:$p,distance_frag:Zp,equirect_vert:Jp,equirect_frag:Qp,linedashed_vert:em,linedashed_frag:tm,meshbasic_vert:nm,meshbasic_frag:im,meshlambert_vert:rm,meshlambert_frag:am,meshmatcap_vert:sm,meshmatcap_frag:om,meshnormal_vert:lm,meshnormal_frag:cm,meshphong_vert:dm,meshphong_frag:um,meshphysical_vert:hm,meshphysical_frag:fm,meshtoon_vert:pm,meshtoon_frag:mm,points_vert:gm,points_frag:xm,shadow_vert:bm,shadow_frag:vm,sprite_vert:_m,sprite_frag:Sm},Le={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},On={basic:{uniforms:an([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:an([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new gt(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:an([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:an([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:an([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new gt(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:an([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:an([Le.points,Le.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:an([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:an([Le.common,Le.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:an([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:an([Le.sprite,Le.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:an([Le.common,Le.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:an([Le.lights,Le.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};On.physical={uniforms:an([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const ia={r:0,b:0,g:0},ym=new Dt,ud=new tt;ud.set(-1,0,0,0,1,0,0,0,1);function Mm(i,e,t,n,r,a){const s=new gt(0);let o=r===!0?0:1,d,c,h=null,l=0,u=null;function m(y){let C=y.isScene===!0?y.background:null;if(C&&C.isTexture){const M=y.backgroundBlurriness>0;C=e.get(C,M)}return C}function x(y){let C=!1;const M=m(y);M===null?p(s,o):M&&M.isColor&&(p(M,1),C=!0);const v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||C)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,C){const M=m(C);M&&M.isCubeTexture?(c===void 0&&(c=new Be(new Ht(1,1,1),new Ni({name:"BackgroundCubeMaterial",uniforms:sr(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,S,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ym.makeRotationFromEuler(C.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ud),c.material.toneMapped=mt.getTransfer(M.colorSpace)!==Tt,(h!==M||l!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,l=M.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(d===void 0&&(d=new Be(new ka(2,2),new Ni({name:"BackgroundMaterial",uniforms:sr(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(d)),d.material.uniforms.t2D.value=M,d.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,d.material.toneMapped=mt.getTransfer(M.colorSpace)!==Tt,M.matrixAutoUpdate===!0&&M.updateMatrix(),d.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||l!==M.version||u!==i.toneMapping)&&(d.material.needsUpdate=!0,h=M,l=M.version,u=i.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null))}function p(y,C){y.getRGB(ia,sd(i)),t.buffers.color.setClear(ia.r,ia.g,ia.b,C,a)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return s},setClearColor:function(y,C=1){s.set(y),o=C,p(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(s,o)},render:x,addToRenderList:_,dispose:f}}function Am(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null);let a=r,s=!1;function o(O,N,W,D,V){let $=!1;const z=l(O,D,W,N);a!==z&&(a=z,c(a.object)),$=m(O,D,W,V),$&&x(O,D,W,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),($||s)&&(s=!1,M(O,N,W,D),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function d(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function l(O,N,W,D){const V=D.wireframe===!0;let $=n[N.id];$===void 0&&($={},n[N.id]=$);const z=O.isInstancedMesh===!0?O.id:0;let q=$[z];q===void 0&&(q={},$[z]=q);let B=q[W.id];B===void 0&&(B={},q[W.id]=B);let L=B[V];return L===void 0&&(L=u(d()),B[V]=L),L}function u(O){const N=[],W=[],D=[];for(let V=0;V<t;V++)N[V]=0,W[V]=0,D[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:W,attributeDivisors:D,object:O,attributes:{},index:null}}function m(O,N,W,D){const V=a.attributes,$=N.attributes;let z=0;const q=W.getAttributes();for(const B in q)if(q[B].location>=0){const X=V[B];let Y=$[B];if(Y===void 0&&(B==="instanceMatrix"&&O.instanceMatrix&&(Y=O.instanceMatrix),B==="instanceColor"&&O.instanceColor&&(Y=O.instanceColor)),X===void 0||X.attribute!==Y||Y&&X.data!==Y.data)return!0;z++}return a.attributesNum!==z||a.index!==D}function x(O,N,W,D){const V={},$=N.attributes;let z=0;const q=W.getAttributes();for(const B in q)if(q[B].location>=0){let X=$[B];X===void 0&&(B==="instanceMatrix"&&O.instanceMatrix&&(X=O.instanceMatrix),B==="instanceColor"&&O.instanceColor&&(X=O.instanceColor));const Y={};Y.attribute=X,X&&X.data&&(Y.data=X.data),V[B]=Y,z++}a.attributes=V,a.attributesNum=z,a.index=D}function _(){const O=a.newAttributes;for(let N=0,W=O.length;N<W;N++)O[N]=0}function p(O){f(O,0)}function f(O,N){const W=a.newAttributes,D=a.enabledAttributes,V=a.attributeDivisors;W[O]=1,D[O]===0&&(i.enableVertexAttribArray(O),D[O]=1),V[O]!==N&&(i.vertexAttribDivisor(O,N),V[O]=N)}function y(){const O=a.newAttributes,N=a.enabledAttributes;for(let W=0,D=N.length;W<D;W++)N[W]!==O[W]&&(i.disableVertexAttribArray(W),N[W]=0)}function C(O,N,W,D,V,$,z){z===!0?i.vertexAttribIPointer(O,N,W,V,$):i.vertexAttribPointer(O,N,W,D,V,$)}function M(O,N,W,D){_();const V=D.attributes,$=W.getAttributes(),z=N.defaultAttributeValues;for(const q in $){const B=$[q];if(B.location>=0){let L=V[q];if(L===void 0&&(q==="instanceMatrix"&&O.instanceMatrix&&(L=O.instanceMatrix),q==="instanceColor"&&O.instanceColor&&(L=O.instanceColor)),L!==void 0){const X=L.normalized,Y=L.itemSize,G=e.get(L);if(G===void 0)continue;const H=G.buffer,ie=G.type,de=G.bytesPerElement,fe=ie===i.INT||ie===i.UNSIGNED_INT||L.gpuType===Lo;if(L.isInterleavedBufferAttribute){const le=L.data,Re=le.isInterleavedBuffer===!0?le.stride:le.itemSize,Te=L.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Pe=0;Pe<B.locationSize;Pe++)f(B.location+Pe,le.meshPerAttribute);O.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Pe=0;Pe<B.locationSize;Pe++)p(B.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Pe=0;Pe<B.locationSize;Pe++)C(B.location+Pe,Y/B.locationSize,ie,X,Re*de,(Te+Y/B.locationSize*Pe)*de,fe)}else{if(L.isInstancedBufferAttribute){for(let le=0;le<B.locationSize;le++)f(B.location+le,L.meshPerAttribute);O.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let le=0;le<B.locationSize;le++)p(B.location+le);i.bindBuffer(i.ARRAY_BUFFER,H);for(let le=0;le<B.locationSize;le++)C(B.location+le,Y/B.locationSize,ie,X,Y*de,Y/B.locationSize*le*de,fe)}}else if(z!==void 0){const X=z[q];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(B.location,X);break;case 3:i.vertexAttrib3fv(B.location,X);break;case 4:i.vertexAttrib4fv(B.location,X);break;default:i.vertexAttrib1fv(B.location,X)}}}}y()}function v(){R();for(const O in n){const N=n[O];for(const W in N){const D=N[W];for(const V in D){const $=D[V];for(const z in $)h($[z].object),delete $[z];delete D[V]}}delete n[O]}}function S(O){if(n[O.id]===void 0)return;const N=n[O.id];for(const W in N){const D=N[W];for(const V in D){const $=D[V];for(const z in $)h($[z].object),delete $[z];delete D[V]}}delete n[O.id]}function b(O){for(const N in n){const W=n[N];for(const D in W){const V=W[D];if(V[O.id]===void 0)continue;const $=V[O.id];for(const z in $)h($[z].object),delete $[z];delete V[O.id]}}}function w(O){for(const N in n){const W=n[N],D=O.isInstancedMesh===!0?O.id:0,V=W[D];if(V!==void 0){for(const $ in V){const z=V[$];for(const q in z)h(z[q].object),delete z[q];delete V[$]}delete W[D],Object.keys(W).length===0&&delete n[N]}}}function R(){F(),s=!0,a!==r&&(a=r,c(a.object))}function F(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:F,dispose:v,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function wm(i,e,t){let n;function r(d){n=d}function a(d,c){i.drawArrays(n,d,c),t.update(c,n,1)}function s(d,c,h){h!==0&&(i.drawArraysInstanced(n,d,c,h),t.update(c,n,h))}function o(d,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];t.update(u,n,1)}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function Em(i,e,t,n){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(b){return!(b!==Bn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){const w=b===Gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==fn&&b!==Un&&!w&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function d(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=d(c);h!==c&&(Qe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&l===!1;t.reversedDepthBuffer===!0&&l===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:d,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:l,maxTextures:m,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:y,maxVaryings:C,maxFragmentUniforms:M,maxSamples:v,samples:S}}function Tm(i){const e=this;let t=null,n=0,r=!1,a=!1;const s=new di,o=new tt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(l,u){const m=l.length!==0||u||n!==0||r;return r=u,n=l.length,m},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(l,u){t=h(l,u,0)},this.setState=function(l,u,m){const x=l.clippingPlanes,_=l.clipIntersection,p=l.clipShadows,f=i.get(l);if(!r||x===null||x.length===0||a&&!p)a?h(null):c();else{const y=a?0:n,C=y*4;let M=f.clippingState||null;d.value=M,M=h(x,u,C,m);for(let v=0;v!==C;++v)M[v]=t[v];f.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){d.value!==t&&(d.value=t,d.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(l,u,m,x){const _=l!==null?l.length:0;let p=null;if(_!==0){if(p=d.value,x!==!0||p===null){const f=m+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<f)&&(p=new Float32Array(f));for(let C=0,M=m;C!==_;++C,M+=4)s.copy(l[C]).applyMatrix4(y,o),s.normal.toArray(p,M),p[M+3]=s.constant}d.value=p,d.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}class qo extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new id(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ht(5,5,5),a=new Ni({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:er});a.uniforms.tEquirect.value=t;const s=new Be(r,a),o=t.minFilter;return t.minFilter===hi&&(t.minFilter=ln),new Ao(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}}const Ol=256,Cm=3,Rm=20,hd=256,fd=16,Pm=3,Fm=new j,Dm=new gt;class La{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ao(1,10,null),this._boxMesh=new Be(new Ht(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,a={}){const{size:s=256,position:o=Fm}=a,d=this._renderer;this._setSize(s);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const l=d.autoClear,u=d.autoClearColor,m=d.autoClearDepth,x=d.autoClearStencil,_=e.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,_===null&&(e.background=d.getClearColor(Dm));const p=new Ao(n,r,h);return p.position.copy(o),p.update(d,e),d.autoClear=l,d.autoClearColor=u,d.autoClearDepth=m,d.autoClearStencil=x,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ol,eh(e))}_fromTexture(e,t){e.mapping===ir||e.mapping===yr?this._setSize(e.image.length===0?Ol:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Ul(e,!1,!1),n=Math.log2(e)-Cm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ul(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=e,a.activeMipmapLevel=t;const s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ir||e.mapping===yr?(this._cubemapMaterial===null&&(this._cubemapMaterial=kl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Lm(),this._integrationMaterial=Nm());const t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/fd);for(let s=0;s<=n;s++){const o=La.lodToRoughness(s,n);if(s>n-Pm)a.roughness.value=o,this._renderCube(e,s,this._integrationMaterial);else{const d=o>0?Math.log2(t)+.5*Math.log2(6/(hd*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=d,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Im());const n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(a,0,n)}}function Ul(i,e,t){return new qo(i,{minFilter:hi,generateMipmaps:e,type:Gn,colorSpace:Ra,depthBuffer:t})}function Pr(i,e,t){return new Ni({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:cn,blending:er,depthTest:!1,depthWrite:!1})}function Lm(){return Pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hd}u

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
	`)}function Nm(){return Pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fd}},`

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
	`)}function Im(){return Pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rm}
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
	`)}function Bl(){return Pr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kl(){return Pr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Om(i){let e=new WeakMap,t=new WeakMap,n=null;function r(u,m=!1){return u==null?null:m?s(u):a(u)}function a(u){if(u&&u.isTexture){const m=u.mapping;if(m===Xa||m===Ka)if(e.has(u)){const x=e.get(u).texture;return o(x,u.mapping)}else{const x=u.image;if(x&&x.height>0){const _=new qo(x.height);return _.fromEquirectangularTexture(i,u),e.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const m=u.mapping,x=m===Xa||m===Ka,_=m===ir||m===yr;if(x||_){let p=t.get(u);const f=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new La(i)),p=x?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{const y=u.image;return x&&y&&y.height>0||_&&y&&d(y)?(n===null&&(n=new La(i)),p=x?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,m){return m===Xa?u.mapping=ir:m===Ka&&(u.mapping=yr),u}function d(u){let m=0;const x=6;for(let _=0;_<x;_++)u[_]!==void 0&&m++;return m===x}function c(u){const m=u.target;m.removeEventListener("dispose",c);const x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function h(u){const m=u.target;m.removeEventListener("dispose",h);const x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function l(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:l}}function Um(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&ma("WebGLRenderer: "+n+" extension not supported."),r}}}function Bm(i,e,t,n){const r={},a=new WeakMap,s=new FinalizationRegistry(x=>delete r[x]);function o(x){d(x.target)}function d(x){x.index!==null&&e.remove(x.index);for(const p in x.attributes)e.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete r[x.id],s.unregister(x);const _=a.get(x);_&&(e.remove(_),a.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,_){return r[_.id]!==void 0||(_.addEventListener("dispose",o),r[_.id]=new WeakRef(_),s.register(_,_.id,_),t.memory.geometries++),_}function h(x){const _=x.attributes;for(const p in _)e.update(_[p],i.ARRAY_BUFFER)}function l(x){const _=x.index,p=x.attributes.position;let f=0;if(p===void 0)return;const y=_!==null?_.array.length:p.array.length/3-1,C=p.count>=65535?nd:td,M=new C(Math.ceil(y/3)*6,1),v=M.array;if(_!==null){const b=_.array;f=_.version;for(let w=0,R=0;w<y;w+=3){const F=b[w+0],O=b[w+1],N=b[w+2];v[R++]=F,v[R++]=O,v[R++]=O,v[R++]=N,v[R++]=N,v[R++]=F}}else{f=p.version;for(let b=0,w=0;b<y;b+=3){const R=b+0,F=b+1,O=b+2;v[w++]=R,v[w++]=F,v[w++]=F,v[w++]=O,v[w++]=O,v[w++]=R}}M.version=f;const S=a.get(x);S&&e.remove(S),a.set(x,M)}function u(x){const _=a.get(x);if(_){const p=x.index;p!==null&&_.version<p.version&&l(x)}else l(x);return a.get(x)}function m(){for(const x in r){const _=r[x].deref();_!==void 0&&d(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function km(i,e,t){let n;function r(l){n=l}let a,s;function o(l){a=l.type,s=l.bytesPerElement}function d(l,u){i.drawElements(n,u,a,l*s),t.update(u,n,1)}function c(l,u,m){m!==0&&(i.drawElementsInstanced(n,u,a,l*s,m),t.update(u,n,m))}function h(l,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,a,l,0,m);let _=0;for(let p=0;p<m;p++)_+=u[p];t.update(_,n,1)}this.setMode=r,this.setIndex=o,this.render=d,this.renderInstances=c,this.renderMultiDraw=h}function zm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,s,o){switch(t.calls++,s){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:At("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Gm(i,e,t){const n=new WeakMap,r=new Ot;function a(s,o,d){const c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,l=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==l){let R=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();const m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let C=0;m===!0&&(C=1),x===!0&&(C=2),_===!0&&(C=3);let M=o.attributes.position.count*C,v=1;M>e.maxTextureSize&&(v=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const S=new Float32Array(M*v*4*l),b=new Jc(S,M,v,l);b.type=Un,b.needsUpdate=!0;const w=C*4;for(let F=0;F<l;F++){const O=p[F],N=f[F],W=y[F],D=M*v*4*F;for(let V=0;V<O.count;V++){const $=V*w;m===!0&&(r.fromBufferAttribute(O,V),S[D+$+0]=r.x,S[D+$+1]=r.y,S[D+$+2]=r.z,S[D+$+3]=0),x===!0&&(r.fromBufferAttribute(N,V),S[D+$+4]=r.x,S[D+$+5]=r.y,S[D+$+6]=r.z,S[D+$+7]=0),_===!0&&(r.fromBufferAttribute(W,V),S[D+$+8]=r.x,S[D+$+9]=r.y,S[D+$+10]=r.z,S[D+$+11]=W.itemSize===4?r.w:1)}}u={count:l,texture:b,size:new $e(M,v)},n.set(o,u),o.addEventListener("dispose",R)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)d.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];const x=o.morphTargetsRelative?1:1-m;d.getUniforms().setValue(i,"morphTargetBaseInfluence",x),d.getUniforms().setValue(i,"morphTargetInfluences",c)}d.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function Hm(i,e,t,n,r){let a=new WeakMap;function s(c){const h=r.render.frame,l=c.geometry,u=e.get(c,l);if(a.get(u)!==h&&(e.update(u),a.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",d)===!1&&c.addEventListener("dispose",d),a.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){const m=c.skeleton;a.get(m)!==h&&(m.update(),a.set(m,h))}return u}function o(){a=new WeakMap}function d(c){const h=c.target;h.removeEventListener("dispose",d),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:o}}const Wm={[Nc]:"LINEAR_TONE_MAPPING",[Ic]:"REINHARD_TONE_MAPPING",[Oc]:"CINEON_TONE_MAPPING",[Do]:"ACES_FILMIC_TONE_MAPPING",[Bc]:"AGX_TONE_MAPPING",[kc]:"NEUTRAL_TONE_MAPPING",[Uc]:"CUSTOM_TONE_MAPPING"};function Vm(i,e,t,n,r,a){const s=new kn(e,t,{type:i,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,d=null,c=null;const h=new dn;h.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Et([0,2,0,0,2,0],2));const l=new Lh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Be(h,l),m=new cd(-1,1,1,-1,0,1);let x=null,_=null,p=!1,f,y=null,C=[],M=!1;this.setSize=function(v,S){s.setSize(v,S),o!==null&&o.setSize(v,S),d!==null&&d.setSize(v,S);for(let b=0;b<C.length;b++){const w=C[b];w.setSize&&w.setSize(v,S)}},this.setEffects=function(v){C=v,M=C.length>0&&C[0].isRenderPass===!0;const S=s.width,b=s.height;C.length>0&&o===null&&(o=new kn(S,b,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),d=new kn(S,b,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));const w=r===!0&&C.some(R=>R.needsDepthTexture===!0);w!==(s.depthTexture!==null)&&(w===!0&&c===null&&(c=new ar(S,b),a===!0&&(c.format=fi,c.type=rr)),s.dispose(),s.depthTexture=w?c:null,s.resolveDepthBuffer=w,s.storeMultisampledDepthBuffer=w);for(let R=0;R<C.length;R++){const F=C[R];F.setSize&&F.setSize(S,b),w&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(v,S){if(p||v.toneMapping===Qn&&C.length===0)return!1;if(y=S,S!==null){const b=S.width,w=S.height;(s.width!==b||s.height!==w)&&this.setSize(b,w)}return M===!1&&v.setRenderTarget(s),f=v.toneMapping,v.toneMapping=Qn,!0},this.hasRenderPass=function(){return M},this.end=function(v,S){v.toneMapping=f,p=!0;let b=s,w=o;for(let R=0;R<C.length;R++){const F=C[R];F.enabled!==!1&&(F.render(v,w,b,S),F.needsSwap!==!1&&(b=w,w=w===o?d:o))}if(x!==v.outputColorSpace||_!==v.toneMapping){x=v.outputColorSpace,_=v.toneMapping,l.defines={},mt.getTransfer(x)===Tt&&(l.defines.SRGB_TRANSFER="");const R=Wm[_];R&&(l.defines[R]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=b.texture,v.setRenderTarget(y),v.render(u,m),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),d!==null&&d.dispose(),h.dispose(),l.dispose()}}const pd=new sn,md=new ar(1,1),gd=new rd(1),xd=new Jc,bd=new lh,vd=new id,zl=[],Gl=[],Hl=new Float32Array(16),Wl=new Float32Array(9),Vl=new Float32Array(4);function or(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let a=zl[r];if(a===void 0&&(a=new Float32Array(r),zl[r]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(a,o)}return a}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function za(i,e){let t=Gl[e];t===void 0&&(t=new Int32Array(e),Gl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function jm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function Xm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function Km(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function Ym(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Vt(t,n))return;Vl.set(n),i.uniformMatrix2fv(this.addr,!1,Vl),jt(t,n)}}function $m(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Vt(t,n))return;Wl.set(n),i.uniformMatrix3fv(this.addr,!1,Wl),jt(t,n)}}function Zm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Vt(t,n))return;Hl.set(n),i.uniformMatrix4fv(this.addr,!1,Hl),jt(t,n)}}function Jm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Qm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function eg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function tg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function ng(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ig(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function rg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function ag(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function Ga(i){return i.version===0&&(i.compareFunction=$c,i.needsUpdate=!0),i}function sg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_2D_SHADOW?a=Ga(md):a=pd,t.setTexture2D(e||a,r)}function og(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||bd,r)}function lg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ga(gd):a=vd,t.setTextureCube(e||a,r)}function cg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||xd,r)}function dg(i){switch(i){case 5126:return jm;case 35664:return qm;case 35665:return Xm;case 35666:return Km;case 35674:return Ym;case 35675:return $m;case 35676:return Zm;case 5124:case 35670:return Jm;case 35667:case 35671:return Qm;case 35668:case 35672:return eg;case 35669:case 35673:return tg;case 5125:return ng;case 36294:return ig;case 36295:return rg;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return sg;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}function ug(i,e){i.uniform1fv(this.addr,e)}function hg(i,e){const t=or(e,this.size,2);i.uniform2fv(this.addr,t)}function fg(i,e){const t=or(e,this.size,3);i.uniform3fv(this.addr,t)}function pg(i,e){const t=or(e,this.size,4);i.uniform4fv(this.addr,t)}function mg(i,e){const t=or(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function gg(i,e){const t=or(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function xg(i,e){const t=or(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function bg(i,e){i.uniform1iv(this.addr,e)}function vg(i,e){i.uniform2iv(this.addr,e)}function _g(i,e){i.uniform3iv(this.addr,e)}function Sg(i,e){i.uniform4iv(this.addr,e)}function yg(i,e){i.uniform1uiv(this.addr,e)}function Mg(i,e){i.uniform2uiv(this.addr,e)}function Ag(i,e){i.uniform3uiv(this.addr,e)}function wg(i,e){i.uniform4uiv(this.addr,e)}function Eg(i,e,t){const n=this.cache,r=e.length,a=za(t,r);Vt(n,a)||(i.uniform1iv(this.addr,a),jt(n,a));let s;this.type===i.SAMPLER_2D_SHADOW?s=Ga(md):s=pd;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function Tg(i,e,t){const n=this.cache,r=e.length,a=za(t,r);Vt(n,a)||(i.uniform1iv(this.addr,a),jt(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||bd,a[s])}function Cg(i,e,t){const n=this.cache,r=e.length,a=za(t,r);Vt(n,a)||(i.uniform1iv(this.addr,a),jt(n,a));let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Ga(gd):s=vd;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||s,a[o])}function Rg(i,e,t){const n=this.cache,r=e.length,a=za(t,r);Vt(n,a)||(i.uniform1iv(this.addr,a),jt(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||xd,a[s])}function Pg(i){switch(i){case 5126:return ug;case 35664:return hg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return xg;case 5124:case 35670:return bg;case 35667:case 35671:return vg;case 35668:case 35672:return _g;case 35669:case 35673:return Sg;case 5125:return yg;case 36294:return Mg;case 36295:return Ag;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Rg}}class Fg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dg(t.type)}}class Dg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Pg(t.type)}}class Lg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let a=0,s=r.length;a!==s;++a){const o=r[a];o.setValue(e,t[o.id],n)}}}const As=/(\w+)(\])?(\[|\.)?/g;function jl(i,e){i.seq.push(e),i.map[e.id]=e}function Ng(i,e,t){const n=i.name,r=n.length;for(As.lastIndex=0;;){const a=As.exec(n),s=As.lastIndex;let o=a[1];const d=a[2]==="]",c=a[3];if(d&&(o=o|0),c===void 0||c==="["&&s+2===r){jl(t,c===void 0?new Fg(o,i,e):new Dg(o,i,e));break}else{let l=t.map[o];l===void 0&&(l=new Lg(o),jl(t,l)),t=l}}}class ga{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=e.getActiveUniform(t,s),d=e.getUniformLocation(t,o.name);Ng(o,d,this)}const r=[],a=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,n,r){const a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){const o=t[a],d=n[o.id];d.needsUpdate!==!1&&o.setValue(e,d.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,a=e.length;r!==a;++r){const s=e[r];s.id in t&&n.push(s)}return n}}function ql(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Ig=37297;let Og=0;function Ug(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){const o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}const Xl=new tt;function Bg(i){mt._getMatrix(Xl,mt.workingColorSpace,i);const e=`mat3( ${Xl.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case Pa:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Kl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+Ug(i.getShaderSource(e),o)}else return a}function kg(i,e){const t=Bg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const zg={[Nc]:"Linear",[Ic]:"Reinhard",[Oc]:"Cineon",[Do]:"ACESFilmic",[Bc]:"AgX",[kc]:"Neutral",[Uc]:"Custom"};function Gg(i,e){const t=zg[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ra=new j;function Hg(){mt.getLuminanceCoefficients(ra);const i=ra.x.toFixed(4),e=ra.y.toFixed(4),t=ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function Vg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const a=i.getActiveAttrib(e,r),s=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function mr(i){return i!==""}function Yl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $l(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function wo(i){return i.replace(qg,Xg)}function Xg(i,e){const t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wo(t)}const Kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zl(i){return i.replace(Kg,Yg)}function Yg(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Jl(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const $g={[da]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function Zg(i){return $g[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Jg={[yr]:"ENVMAP_MODE_REFRACTION"};function Qg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Jg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const e0={[Lc]:"ENVMAP_BLENDING_MULTIPLY",[Uu]:"ENVMAP_BLENDING_MIX",[Bu]:"ENVMAP_BLENDING_ADD"};function t0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":e0[i.combine]||"ENVMAP_BLENDING_NONE"}function n0(i,e,t,n){const r=i.getContext(),a=t.defines;let s=t.vertexShader,o=t.fragmentShader;const d=Zg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Qg(t),l=t0(t),u=Wg(t),m=Vg(a),x=r.createProgram();let _,p,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(mr).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(mr).join(`
`),p.length>0&&(p+=`
`)):(_=[Jl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),p=[Jl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+l:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?ot.tonemapping_pars_fragment:"",t.toneMapping!==Qn?Gg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,kg("linearToOutputTexel",t.outputColorSpace),Hg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mr).join(`
`)),s=wo(s),s=Yl(s,t),s=$l(s,t),o=wo(o),o=Yl(o,t),o=$l(o,t),s=Zl(s),o=Zl(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=f+_+s,C=f+p+o,M=ql(r,r.VERTEX_SHADER,y),v=ql(r,r.FRAGMENT_SHADER,C);r.attachShader(x,M),r.attachShader(x,v),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function S(F){if(i.debug.checkShaderErrors){const O=r.getProgramInfoLog(x)||"",N=r.getShaderInfoLog(M)||"",W=r.getShaderInfoLog(v)||"",D=O.trim(),V=N.trim(),$=W.trim();let z=!0,q=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,M,v);else{const B=Kl(r,M,"vertex"),L=Kl(r,v,"fragment");At("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+D+`
`+B+`
`+L)}else D!==""?Qe("WebGLProgram: Program Info Log:",D):(V===""||$==="")&&(q=!1);q&&(F.diagnostics={runnable:z,programLog:D,vertexShader:{log:V,prefix:_},fragmentShader:{log:$,prefix:p}})}r.deleteShader(M),r.deleteShader(v),b=new ga(r,x),w=jg(r,x)}let b;this.getUniforms=function(){return b===void 0&&S(this),b};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(x,Ig)),R},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Og++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=v,this}let i0=0;class r0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new a0(e),t.set(e,n)),n}}class a0{constructor(e){this.id=i0++,this.code=e,this.usedTimes=0}}function s0(i){return i===Li||i===Ta||i===Ca}function o0(i,e,t,n,r,a){const s=new Qc,o=new r0,d=new Set,c=[],h=new Map,l=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(b){return d.add(b),b===0?"uv":`uv${b}`}function x(b,w,R,F,O,N){const W=F.fog,D=O.geometry,V=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,$=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,z=e.get(b.envMap||V,$),q=u[b.type];let B=n.precision;b.precision!==null&&(B=n.getMaxPrecision(b.precision),B!==b.precision&&Qe("WebGLProgram.getParameters:",b.precision,"not supported, using",B,"instead."));const L=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,X=L!==void 0?L.length:0;let Y=0;D.morphAttributes.position!==void 0&&(Y=1),D.morphAttributes.normal!==void 0&&(Y=2),D.morphAttributes.color!==void 0&&(Y=3);let G,H,ie,de;if(q){const Fe=On[q];G=Fe.vertexShader,H=Fe.fragmentShader}else{G=b.vertexShader,H=b.fragmentShader;const Fe=o.getVertexShaderStage(b),yt=o.getFragmentShaderStage(b);o.update(b,Fe,yt),ie=Fe.id,de=yt.id}const fe=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),Re=O.isInstancedMesh===!0,Te=O.isBatchedMesh===!0,Pe=!!b.map,Ye=!!b.matcap,rt=!!z,ze=rt&&z.isPMREMTexture===!0,ft=!!b.aoMap,et=!!b.lightMap,Ut=!!b.bumpMap&&b.wireframe===!1,xt=!!b.normalMap,ue=!!b.displacementMap,Ue=!!b.emissiveMap,at=!!b.metalnessMap,Ie=!!b.roughnessMap,ge=b.anisotropy>0,I=b.clearcoat>0,Ze=b.diffuseRoughness>0,ke=b.dispersion>0,Ve=b.retroreflectivity>0,he=b.iridescence>0,Je=b.sheen>0,Oe=b.transmission>0,be=ge&&!!b.anisotropyMap,P=I&&!!b.clearcoatMap,A=I&&!!b.clearcoatNormalMap,K=I&&!!b.clearcoatRoughnessMap,me=Ze&&!!b.diffuseRoughnessMap,ee=he&&!!b.iridescenceMap,ye=he&&!!b.iridescenceThicknessMap,we=Je&&!!b.sheenColorMap,re=Je&&!!b.sheenRoughnessMap,ae=!!b.specularMap,Me=!!b.specularColorMap,U=!!b.specularIntensityMap,oe=Oe&&!!b.transmissionMap,ne=Oe&&!!b.thicknessMap,ve=!!b.gradientMap,xe=!!b.alphaMap,_e=b.alphaTest>0,Xe=!!b.alphaHash,st=!!b.extensions;let ce=Qn;b.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(ce=i.toneMapping);const Se=ze?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,it={shaderID:q,shaderType:b.type,shaderName:b.name,vertexShader:G,fragmentShader:H,defines:b.defines,customVertexShaderID:ie,customFragmentShaderID:de,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:B,batching:Te,batchingColor:Te&&O._colorsTexture!==null,instancing:Re,instancingColor:Re&&O.instanceColor!==null,instancingMorph:Re&&O.morphTexture!==null,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Pe,matcap:Ye,envMap:rt,envMapMode:rt&&z.mapping,envMapPMREM:ze,envMapMaxLod:ze?Se.length-1:null,envMapSize:ze?Se[0].width:null,aoMap:ft,lightMap:et,bumpMap:Ut,normalMap:xt,displacementMap:ue,emissiveMap:Ue,normalMapObjectSpace:xt&&b.normalMapType===Gu,normalMapTangentSpace:xt&&b.normalMapType===So,packedNormalMap:xt&&b.normalMapType===So&&s0(b.normalMap.format),metalnessMap:at,roughnessMap:Ie,anisotropy:ge,anisotropyMap:be,clearcoat:I,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:K,diffuseRoughness:Ze,diffuseRoughnessMap:me,dispersion:ke,retroreflection:Ve,iridescence:he,iridescenceMap:ee,iridescenceThicknessMap:ye,sheen:Je,sheenColorMap:we,sheenRoughnessMap:re,specularMap:ae,specularColorMap:Me,specularIntensityMap:U,transmission:Oe,transmissionMap:oe,thicknessMap:ne,gradientMap:ve,opaque:b.transparent===!1&&b.blending===gr&&b.alphaToCoverage===!1,alphaMap:xe,alphaTest:_e,alphaHash:Xe,combine:b.combine,mapUv:Pe&&m(b.map.channel),aoMapUv:ft&&m(b.aoMap.channel),lightMapUv:et&&m(b.lightMap.channel),bumpMapUv:Ut&&m(b.bumpMap.channel),normalMapUv:xt&&m(b.normalMap.channel),displacementMapUv:ue&&m(b.displacementMap.channel),emissiveMapUv:Ue&&m(b.emissiveMap.channel),metalnessMapUv:at&&m(b.metalnessMap.channel),roughnessMapUv:Ie&&m(b.roughnessMap.channel),anisotropyMapUv:be&&m(b.anisotropyMap.channel),clearcoatMapUv:P&&m(b.clearcoatMap.channel),clearcoatNormalMapUv:A&&m(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&m(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&m(b.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&m(b.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&m(b.iridescenceThicknessMap.channel),sheenColorMapUv:we&&m(b.sheenColorMap.channel),sheenRoughnessMapUv:re&&m(b.sheenRoughnessMap.channel),specularMapUv:ae&&m(b.specularMap.channel),specularColorMapUv:Me&&m(b.specularColorMap.channel),specularIntensityMapUv:U&&m(b.specularIntensityMap.channel),transmissionMapUv:oe&&m(b.transmissionMap.channel),thicknessMapUv:ne&&m(b.thicknessMap.channel),alphaMapUv:xe&&m(b.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(xt||ge),vertexNormals:!!D.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!D.attributes.uv&&(Pe||xe),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||D.attributes.normal===void 0&&xt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:le,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:Y,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:N.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:Pe&&b.map.isVideoTexture===!0&&mt.getTransfer(b.map.colorSpace)===Tt,decodeVideoTextureEmissive:Ue&&b.emissiveMap.isVideoTexture===!0&&mt.getTransfer(b.emissiveMap.colorSpace)===Tt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===En,flipSided:b.side===cn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:st&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&b.extensions.multiDraw===!0||Te)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return it.vertexUv1s=d.has(1),it.vertexUv2s=d.has(2),it.vertexUv3s=d.has(3),d.clear(),it}function _(b){const w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)w.push(R),w.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(p(w,b),f(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function p(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapPMREM),b.push(w.envMapMaxLod),b.push(w.envMapSize),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.diffuseRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.numSunLights),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numSunLightShadows),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.numLightProbeGrids),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function f(b,w){s.disableAll(),w.instancing&&s.enable(0),w.instancingColor&&s.enable(1),w.instancingMorph&&s.enable(2),w.matcap&&s.enable(3),w.envMap&&s.enable(4),w.normalMapObjectSpace&&s.enable(5),w.normalMapTangentSpace&&s.enable(6),w.clearcoat&&s.enable(7),w.iridescence&&s.enable(8),w.alphaTest&&s.enable(9),w.vertexColors&&s.enable(10),w.vertexAlphas&&s.enable(11),w.vertexUv1s&&s.enable(12),w.vertexUv2s&&s.enable(13),w.vertexUv3s&&s.enable(14),w.vertexTangents&&s.enable(15),w.anisotropy&&s.enable(16),w.alphaHash&&s.enable(17),w.batching&&s.enable(18),w.dispersion&&s.enable(19),w.retroreflection&&s.enable(24),w.diffuseRoughness&&s.enable(25),w.batchingColor&&s.enable(20),w.gradientMap&&s.enable(21),w.packedNormalMap&&s.enable(22),w.vertexNormals&&s.enable(23),b.push(s.mask),s.disableAll(),w.fog&&s.enable(0),w.useFog&&s.enable(1),w.flatShading&&s.enable(2),w.logarithmicDepthBuffer&&s.enable(3),w.reversedDepthBuffer&&s.enable(4),w.skinning&&s.enable(5),w.morphTargets&&s.enable(6),w.morphNormals&&s.enable(7),w.morphColors&&s.enable(8),w.premultipliedAlpha&&s.enable(9),w.shadowMapEnabled&&s.enable(10),w.doubleSided&&s.enable(11),w.flipSided&&s.enable(12),w.useDepthPacking&&s.enable(13),w.dithering&&s.enable(14),w.transmission&&s.enable(15),w.sheen&&s.enable(16),w.opaque&&s.enable(17),w.pointsUvs&&s.enable(18),w.decodeVideoTexture&&s.enable(19),w.decodeVideoTextureEmissive&&s.enable(20),w.alphaToCoverage&&s.enable(21),w.numLightProbeGrids>0&&s.enable(22),w.hasPositionAttribute&&s.enable(23),b.push(s.mask)}function y(b){const w=u[b.type];let R;if(w){const F=On[w];R=Ph.clone(F.uniforms)}else R=b.uniforms;return R}function C(b,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new n0(i,w,b,r),c.push(R),h.set(w,R)),R}function M(b){if(--b.usedTimes===0){const w=c.indexOf(b);c[w]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function v(b){o.remove(b)}function S(){o.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:y,acquireProgram:C,releaseProgram:M,releaseShaderCache:v,programs:c,dispose:S}}function l0(){let i=new WeakMap;function e(s){return i.has(s)}function t(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function r(s,o,d){i.get(s)[o]=d}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:a}}function c0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ql(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ec(){const i=[];let e=0;const t=[],n=[],r=[];function a(){e=0,t.length=0,n.length=0,r.length=0}function s(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,x,_,p,f){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:m,material:x,materialVariant:s(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:f},i[e]=y):(y.id=u.id,y.object=u,y.geometry=m,y.material=x,y.materialVariant=s(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=p,y.group=f),e++,y}function d(u,m,x,_,p,f,y){y.reversedDepth===!0&&(p=-p);const C=o(u,m,x,_,p,f);x.transmission>0?n.push(C):x.transparent===!0?r.push(C):t.push(C)}function c(u,m,x,_,p,f){const y=o(u,m,x,_,p,f);x.transmission>0?n.unshift(y):x.transparent===!0?r.unshift(y):t.unshift(y)}function h(u,m){t.length>1&&t.sort(u||c0),n.length>1&&n.sort(m||Ql),r.length>1&&r.sort(m||Ql)}function l(){for(let u=e,m=i.length;u<m;u++){const x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:r,init:a,push:d,unshift:c,finish:l,sort:h}}function d0(){let i=new WeakMap;function e(n,r){const a=i.get(n);let s;return a===void 0?(s=new ec,i.set(n,[s])):r>=a.length?(s=new ec,a.push(s)):s=a[r],s}function t(){i=new WeakMap}return{get:e,dispose:t}}function u0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new j,color:new gt};break;case"SpotLight":t={position:new j,direction:new j,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new gt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":t={color:new gt,position:new j,halfWidth:new j,halfHeight:new j};break}return i[e.id]=t,t}}}function h0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let f0=0;function p0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function m0(i){const e=new u0,t=h0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new j);const r=new j,a=new Dt,s=new Dt;function o(c){let h=0,l=0,u=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let m=0,x=0,_=0,p=0,f=0,y=0,C=0,M=0,v=0,S=0,b=0,w=0,R=0,F=0;c.sort(p0);for(let N=0,W=c.length;N<W;N++){const D=c[N],V=D.color,$=D.intensity,z=D.distance;let q=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Li?q=D.shadow.map.texture:q=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=V.r*$,l+=V.g*$,u+=V.b*$;else if(D.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(D.sh.coefficients[B],$);F++}else if(D.isSunLight){const B=e.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const L=D.shadow,X=t.get(D);X.shadowIntensity=L.intensity,X.shadowBias=L.bias,X.shadowNormalBias=L.normalBias,X.shadowRadius=L.radius,X.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),n.sunShadow[x]=X,n.sunShadowMap[x]=q;const Y=L.getViewportCount();for(let G=0;G<Y;G++)n.sunShadowMatrix[_+G]=L.getMatrix(G),n.sunShadowCascade[_+G]=L._cascadeData[G];_+=Y,x++}n.sun[m]=B,m++}else if(D.isDirectionalLight){const B=e.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const L=D.shadow,X=t.get(D);X.shadowIntensity=L.intensity,X.shadowBias=L.bias,X.shadowNormalBias=L.normalBias,X.shadowRadius=L.radius,X.shadowMapSize=L.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=D.shadow.matrix,v++}n.directional[p]=B,p++}else if(D.isSpotLight){const B=e.get(D);B.position.setFromMatrixPosition(D.matrixWorld),B.color.copy(V).multiplyScalar($),B.distance=z,B.coneCos=Math.cos(D.angle),B.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),B.decay=D.decay,n.spot[y]=B;const L=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,L.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[y]=L.matrix,D.castShadow){const X=t.get(D);X.shadowIntensity=L.intensity,X.shadowBias=L.bias,X.shadowNormalBias=L.normalBias,X.shadowRadius=L.radius,X.shadowMapSize=L.mapSize,n.spotShadow[y]=X,n.spotShadowMap[y]=q,b++}y++}else if(D.isRectAreaLight){const B=e.get(D);B.color.copy(V).multiplyScalar($),B.halfWidth.set(D.width*.5,0,0),B.halfHeight.set(0,D.height*.5,0),n.rectArea[C]=B,C++}else if(D.isPointLight){const B=e.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),B.distance=D.distance,B.decay=D.decay,D.castShadow){const L=D.shadow,X=t.get(D);X.shadowIntensity=L.intensity,X.shadowBias=L.bias,X.shadowNormalBias=L.normalBias,X.shadowRadius=L.radius,X.shadowMapSize=L.mapSize,X.shadowCameraNear=L.camera.near,X.shadowCameraFar=L.camera.far,n.pointShadow[f]=X,n.pointShadowMap[f]=q,n.pointShadowMatrix[f]=D.shadow.matrix,S++}n.point[f]=B,f++}else if(D.isHemisphereLight){const B=e.get(D);B.skyColor.copy(D.color).multiplyScalar($),B.groundColor.copy(D.groundColor).multiplyScalar($),n.hemi[M]=B,M++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=l,n.ambient[2]=u;const O=n.hash;(O.sunLength!==m||O.directionalLength!==p||O.pointLength!==f||O.spotLength!==y||O.rectAreaLength!==C||O.hemiLength!==M||O.numSunShadows!==x||O.numDirectionalShadows!==v||O.numPointShadows!==S||O.numSpotShadows!==b||O.numSpotMaps!==w||O.numLightProbes!==F)&&(n.sun.length=m,n.directional.length=p,n.spot.length=y,n.rectArea.length=C,n.point.length=f,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+w-R,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=F,O.sunLength=m,O.directionalLength=p,O.pointLength=f,O.spotLength=y,O.rectAreaLength=C,O.hemiLength=M,O.numSunShadows=x,O.numDirectionalShadows=v,O.numPointShadows=S,O.numSpotShadows=b,O.numSpotMaps=w,O.numLightProbes=F,n.version=f0++)}function d(c,h){let l=0,u=0,m=0,x=0,_=0,p=0;const f=h.matrixWorldInverse;for(let y=0,C=c.length;y<C;y++){const M=c[y];if(M.isSunLight){const v=n.sun[l];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(f),l++}else if(M.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(f),u++}else if(M.isSpotLight){const v=n.spot[x];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(f),x++}else if(M.isRectAreaLight){const v=n.rectArea[_];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(f),s.identity(),a.copy(M.matrixWorld),a.premultiply(f),s.extractRotation(a),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(s),v.halfHeight.applyMatrix4(s),_++}else if(M.isPointLight){const v=n.point[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(f),m++}else if(M.isHemisphereLight){const v=n.hemi[p];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(f),p++}}}return{setup:o,setupView:d,state:n}}function tc(i){const e=new m0(i),t=[],n=[],r=[];function a(l){h.camera=l,t.length=0,n.length=0,r.length=0}function s(l){l.isLightProbeGrid?r.push(l):t.push(l)}function o(l){n.push(l)}function d(){e.setup(t),r.sort((l,u)=>l.priority-u.priority||l.id-u.id)}function c(l){e.setupView(t,l)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:d,setupLightsView:c,pushLight:s,pushShadow:o}}function g0(i){let e=new WeakMap;function t(r,a=0){const s=e.get(r);let o;return s===void 0?(o=new tc(i),e.set(r,[o])):a>=s.length?(o=new tc(i),s.push(o)):o=s[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const x0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b0=`uniform sampler2D shadow_pass;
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
}`,v0=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],_0=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],nc=new Dt,fr=new j,ws=new j;function S0(i,e,t){let n=new wr;const r=new $e,a=new $e,s=new Ot,o=new Nh,d=new Ih,c={},h=t.maxTextureSize,l={[Di]:cn,[cn]:Di,[En]:En},u=new Ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:x0,fragmentShader:b0}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const x=new dn;x.setAttribute("position",new Ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Be(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=da;let f=this.type;this.render=function(S,b,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Pc&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=da);const R=i.getRenderTarget(),F=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),N=i.state;N.setBlending(er),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const W=f!==this.type;W&&b.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(V=>V.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,V=S.length;D<V;D++){const $=S[D],z=$.shadow;if(z===void 0){Qe("WebGLShadowMap:",$,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const q=z.getFrameExtents();r.multiply(q),a.copy(z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/q.x),r.x=a.x*q.x,z.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/q.y),r.y=a.y*q.y,z.mapSize.y=a.y));const B=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=B,z.map===null||W===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===pr){if($.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new kn(r.x,r.y,{format:Li,type:Gn,minFilter:ln,magFilter:ln,generateMipmaps:!1}),z.map.texture.name=$.name+".shadowMap",z.map.depthTexture=new ar(r.x,r.y,Un),z.map.depthTexture.name=$.name+".shadowMapDepth",z.map.depthTexture.format=gi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Zt,z.map.depthTexture.magFilter=Zt}else $.isPointLight?(z.map=new qo(r.x),z.map.depthTexture=new rd(r.x,zn)):(z.map=new kn(r.x,r.y),z.map.depthTexture=new ar(r.x,r.y,zn)),z.map.depthTexture.name=$.name+".shadowMap",z.map.depthTexture.format=gi,this.type===da?(z.map.depthTexture.compareFunction=B?Yc:Kc,z.map.depthTexture.minFilter=ln,z.map.depthTexture.magFilter=ln):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Zt,z.map.depthTexture.magFilter=Zt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);const L=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();$.isPointLight!==!0&&z.updateMatrices($,w);const X=z.camera.layers.mask&4294967294?z.camera.layers:w.layers;for(let Y=0;Y<L;Y++){const G=z.getCamera(Y);if($.isPointLight){const H=z.camera,ie=z.matrix,de=$.distance||H.far;de!==H.far&&(H.far=de,H.updateProjectionMatrix()),fr.setFromMatrixPosition($.matrixWorld),H.position.copy(fr),ws.copy(H.position),ws.add(v0[Y]),H.up.copy(_0[Y]),H.lookAt(ws),H.updateMatrixWorld(),ie.makeTranslation(-fr.x,-fr.y,-fr.z),nc.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),z._frustum.setFromProjectionMatrix(nc,H.coordinateSystem,H.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(z.map),i.clear());const H=z.getViewport(Y);s.set(a.x*H.x,a.y*H.y,a.x*H.z,a.y*H.w),N.viewport(s)}n=z.getFrustum(Y),M(b,w,G,$,X,this.type)}z.isPointLightShadow!==!0&&this.type===pr&&y(z,w),z.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(R,F,O)};function y(S,b){const w=e.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null?S.mapPass=new kn(r.x,r.y,{format:Li,type:Gn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(b,null,w,u,_,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(b,null,w,m,_,null)}function C(S,b,w,R){let F=null;const O=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(O!==void 0)F=O;else if(F=w.isPointLight===!0?d:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const N=F.uuid,W=b.uuid;let D=c[N];D===void 0&&(D={},c[N]=D);let V=D[W];V===void 0&&(V=F.clone(),D[W]=V,b.addEventListener("dispose",v)),F=V}if(F.visible=b.visible,F.wireframe=b.wireframe,R===pr?F.side=b.shadowSide!==null?b.shadowSide:b.side:F.side=b.shadowSide!==null?b.shadowSide:l[b.side],F.alphaMap=b.alphaMap,F.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,F.map=b.map,F.clipShadows=b.clipShadows,F.clippingPlanes=b.clippingPlanes,F.clipIntersection=b.clipIntersection,F.displacementMap=b.displacementMap,F.displacementScale=b.displacementScale,F.displacementBias=b.displacementBias,F.wireframeLinewidth=b.wireframeLinewidth,F.linewidth=b.linewidth,w.isPointLight===!0&&F.isMeshDistanceMaterial===!0){const N=i.properties.get(F);N.light=w}return F}function M(S,b,w,R,F,O){if(S.visible===!1)return;if(S.layers.test(F)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&O===pr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);const D=e.update(S),V=S.material;if(Array.isArray(V)){const $=D.groups;for(let z=0,q=$.length;z<q;z++){const B=$[z],L=V[B.materialIndex];if(L&&L.visible){const X=C(S,L,R,O);S.onBeforeShadow(i,S,b,w,D,X,B),i.renderBufferDirect(w,null,D,X,S,B),S.onAfterShadow(i,S,b,w,D,X,B)}}}else if(V.visible){const $=C(S,V,R,O);S.onBeforeShadow(i,S,b,w,D,$,null),i.renderBufferDirect(w,null,D,$,S,null),S.onAfterShadow(i,S,b,w,D,$,null)}}const W=S.children;for(let D=0,V=W.length;D<V;D++)M(W[D],b,w,R,F,O)}function v(S){S.target.removeEventListener("dispose",v);for(const w in c){const R=c[w],F=S.target.uuid;F in R&&(R[F].dispose(),delete R[F])}}}function y0(i,e){function t(){let U=!1;const oe=new Ot;let ne=null;const ve=new Ot(0,0,0,0);return{setMask:function(xe){ne!==xe&&!U&&(i.colorMask(xe,xe,xe,xe),ne=xe)},setLocked:function(xe){U=xe},setClear:function(xe,_e,Xe,st,ce){ce===!0&&(xe*=st,_e*=st,Xe*=st),oe.set(xe,_e,Xe,st),ve.equals(oe)===!1&&(i.clearColor(xe,_e,Xe,st),ve.copy(oe))},reset:function(){U=!1,ne=null,ve.set(-1,0,0,0)}}}function n(){let U=!1,oe=!1,ne=null,ve=null,xe=null;return{setReversed:function(_e){if(oe!==_e){const Xe=e.get("EXT_clip_control");_e?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),oe=_e;const st=xe;xe=null,this.setClear(st)}},getReversed:function(){return oe},setTest:function(_e){_e?le(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(_e){ne!==_e&&!U&&(i.depthMask(_e),ne=_e)},setFunc:function(_e){if(oe&&(_e=Ju[_e]),ve!==_e){switch(_e){case Is:i.depthFunc(i.NEVER);break;case Os:i.depthFunc(i.ALWAYS);break;case Us:i.depthFunc(i.LESS);break;case Sr:i.depthFunc(i.LEQUAL);break;case Bs:i.depthFunc(i.EQUAL);break;case ks:i.depthFunc(i.GEQUAL);break;case zs:i.depthFunc(i.GREATER);break;case Gs:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=_e}},setLocked:function(_e){U=_e},setClear:function(_e){xe!==_e&&(xe=_e,oe&&(_e=1-_e),i.clearDepth(_e))},reset:function(){U=!1,ne=null,ve=null,xe=null,oe=!1}}}function r(){let U=!1,oe=null,ne=null,ve=null,xe=null,_e=null,Xe=null,st=null,ce=null;return{setTest:function(Se){U||(Se?le(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(Se){oe!==Se&&!U&&(i.stencilMask(Se),oe=Se)},setFunc:function(Se,it,Fe){(ne!==Se||ve!==it||xe!==Fe)&&(i.stencilFunc(Se,it,Fe),ne=Se,ve=it,xe=Fe)},setOp:function(Se,it,Fe){(_e!==Se||Xe!==it||st!==Fe)&&(i.stencilOp(Se,it,Fe),_e=Se,Xe=it,st=Fe)},setLocked:function(Se){U=Se},setClear:function(Se){ce!==Se&&(i.clearStencil(Se),ce=Se)},reset:function(){U=!1,oe=null,ne=null,ve=null,xe=null,_e=null,Xe=null,st=null,ce=null}}}const a=new t,s=new n,o=new r;let d={};const c=new WeakMap;let h={},l={},u={},m=new WeakMap,x=[],_=null,p=!1,f=null,y=null,C=null,M=null,v=null,S=null,b=null,w=new gt(0,0,0),R=0,F=!1,O=null,N=null,W=null,D=null,V=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,q=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=q>=1):B.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=q>=2);let L=null,X={};const Y=i.getParameter(i.SCISSOR_BOX),G=i.getParameter(i.VIEWPORT),H=new Ot().fromArray(Y),ie=new Ot().fromArray(G);function de(U,oe,ne,ve){const xe=new Uint8Array(4),_e=i.createTexture();i.bindTexture(U,_e),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<ne;Xe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(oe+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return _e}const fe={};fe[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),le(i.DEPTH_TEST),s.setFunc(Sr),Ut(!1),xt(sl),le(i.CULL_FACE),ft(er);function le(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Re(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Te(U,oe){return u[U]!==oe?(i.bindFramebuffer(U,oe),u[U]=oe,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=oe),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function Pe(U,oe){let ne=x,ve=!1;if(U){ne=m.get(oe),ne===void 0&&(ne=[],m.set(oe,ne));const xe=U.textures;if(ne.length!==xe.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Xe=xe.length;_e<Xe;_e++)ne[_e]=i.COLOR_ATTACHMENT0+_e;ne.length=xe.length,ve=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,ve=!0);ve&&i.drawBuffers(ne)}function Ye(U){return _!==U?(i.useProgram(U),_=U,!0):!1}const rt={[Zi]:i.FUNC_ADD,[_u]:i.FUNC_SUBTRACT,[Su]:i.FUNC_REVERSE_SUBTRACT};rt[yu]=i.MIN,rt[Mu]=i.MAX;const ze={[Au]:i.ZERO,[wu]:i.ONE,[Eu]:i.SRC_COLOR,[Fc]:i.SRC_ALPHA,[Du]:i.SRC_ALPHA_SATURATE,[Pu]:i.DST_COLOR,[Cu]:i.DST_ALPHA,[Tu]:i.ONE_MINUS_SRC_COLOR,[Dc]:i.ONE_MINUS_SRC_ALPHA,[Fu]:i.ONE_MINUS_DST_COLOR,[Ru]:i.ONE_MINUS_DST_ALPHA,[Lu]:i.CONSTANT_COLOR,[Nu]:i.ONE_MINUS_CONSTANT_COLOR,[Iu]:i.CONSTANT_ALPHA,[Ou]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(U,oe,ne,ve,xe,_e,Xe,st,ce,Se){if(U===er){p===!0&&(Re(i.BLEND),p=!1);return}if(p===!1&&(le(i.BLEND),p=!0),U!==vu){if(U!==f||Se!==F){if((y!==Zi||v!==Zi)&&(i.blendEquation(i.FUNC_ADD),y=Zi,v=Zi),Se)switch(U){case gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ol:i.blendFunc(i.ONE,i.ONE);break;case ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:At("WebGLState: Invalid blending: ",U);break}else switch(U){case gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ol:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ll:At("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cl:At("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:At("WebGLState: Invalid blending: ",U);break}C=null,M=null,S=null,b=null,w.set(0,0,0),R=0,f=U,F=Se}return}xe=xe||oe,_e=_e||ne,Xe=Xe||ve,(oe!==y||xe!==v)&&(i.blendEquationSeparate(rt[oe],rt[xe]),y=oe,v=xe),(ne!==C||ve!==M||_e!==S||Xe!==b)&&(i.blendFuncSeparate(ze[ne],ze[ve],ze[_e],ze[Xe]),C=ne,M=ve,S=_e,b=Xe),(st.equals(w)===!1||ce!==R)&&(i.blendColor(st.r,st.g,st.b,ce),w.copy(st),R=ce),f=U,F=!1}function et(U,oe){U.side===En?Re(i.CULL_FACE):le(i.CULL_FACE);let ne=U.side===cn;oe&&(ne=!ne),Ut(ne),U.blending===gr&&U.transparent===!1?ft(er):ft(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),a.setMask(U.colorWrite);const ve=U.stencilWrite;o.setTest(ve),ve&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ue(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?le(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(U){O!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),O=U)}function xt(U){U!==xu?(le(i.CULL_FACE),U!==N&&(U===sl?i.cullFace(i.BACK):U===bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),N=U}function ue(U){U!==W&&(z&&i.lineWidth(U),W=U)}function Ue(U,oe,ne){U?(le(i.POLYGON_OFFSET_FILL),(D!==oe||V!==ne)&&(D=oe,V=ne,s.getReversed()&&(oe=-oe,ne=-ne),i.polygonOffset(oe,ne))):Re(i.POLYGON_OFFSET_FILL)}function at(U){U?le(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function Ie(U){U===void 0&&(U=i.TEXTURE0+$-1),L!==U&&(i.activeTexture(U),L=U)}function ge(U,oe,ne){ne===void 0&&(L===null?ne=i.TEXTURE0+$-1:ne=L);let ve=X[ne];ve===void 0&&(ve={type:void 0,texture:void 0},X[ne]=ve),(ve.type!==U||ve.texture!==oe)&&(L!==ne&&(i.activeTexture(ne),L=ne),i.bindTexture(U,oe||fe[U]),ve.type=U,ve.texture=oe)}function I(){const U=X[L];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ze(){try{i.compressedTexImage2D(...arguments)}catch(U){At("WebGLState:",U)}}function ke(){try{i.compressedTexImage3D(...arguments)}catch(U){At("WebGLState:",U)}}function Ve(){try{i.texSubImage2D(...arguments)}catch(U){At("WebGLState:",U)}}function he(){try{i.texSubImage3D(...arguments)}catch(U){At("WebGLState:",U)}}function Je(){try{i.compressedTexSubImage2D(...arguments)}catch(U){At("WebGLState:",U)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(U){At("WebGLState:",U)}}function be(){try{i.texStorage2D(...arguments)}catch(U){At("WebGLState:",U)}}function P(){try{i.texStorage3D(...arguments)}catch(U){At("WebGLState:",U)}}function A(){try{i.texImage2D(...arguments)}catch(U){At("WebGLState:",U)}}function K(){try{i.texImage3D(...arguments)}catch(U){At("WebGLState:",U)}}function me(U){return l[U]!==void 0?l[U]:i.getParameter(U)}function ee(U,oe){l[U]!==oe&&(i.pixelStorei(U,oe),l[U]=oe)}function ye(U){H.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),H.copy(U))}function we(U){ie.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ie.copy(U))}function re(U,oe){let ne=c.get(oe);ne===void 0&&(ne=new WeakMap,c.set(oe,ne));let ve=ne.get(U);ve===void 0&&(ve=i.getUniformBlockIndex(oe,U.name),i.uniformBlockBinding(oe,ve,ve),ne.set(U,ve))}function ae(U,oe,ne){const xe=c.get(oe).get(U);d[xe]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,ne),d[xe]=ne)}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},l={},L=null,X={},u={},d={},m=new WeakMap,x=[],_=null,p=!1,f=null,y=null,C=null,M=null,v=null,S=null,b=null,w=new gt(0,0,0),R=0,F=!1,O=null,N=null,W=null,D=null,V=null,H.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:le,disable:Re,bindFramebuffer:Te,drawBuffers:Pe,useProgram:Ye,setBlending:ft,setMaterial:et,setFlipSided:Ut,setCullFace:xt,setLineWidth:ue,setPolygonOffset:Ue,setScissorTest:at,activeTexture:Ie,bindTexture:ge,unbindTexture:I,compressedTexImage2D:Ze,compressedTexImage3D:ke,texImage2D:A,texImage3D:K,pixelStorei:ee,getParameter:me,updateUBOMapping:re,uniformBlockBinding:ae,texStorage2D:be,texStorage3D:P,texSubImage2D:Ve,texSubImage3D:he,compressedTexSubImage2D:Je,compressedTexSubImage3D:Oe,scissor:ye,viewport:we,reset:Me}}function M0(i,e,t,n,r,a,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $e,h=new WeakMap,l=new Set;let u;const m=new WeakMap,x=new Set,_=new FinalizationRegistry(P=>x.delete(P));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,A){return p?new OffscreenCanvas(P,A):Fa("canvas")}function y(P,A,K){let me=1;const ee=be(P);if((ee.width>K||ee.height>K)&&(me=K/Math.max(ee.width,ee.height)),me<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ye=Math.floor(me*ee.width),we=Math.floor(me*ee.height);u===void 0&&(u=f(ye,we));const re=A?f(ye,we):u;return re.width=ye,re.height=we,re.getContext("2d").drawImage(P,0,0,ye,we),Qe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ye+"x"+we+")."),re}else return"data"in P&&Qe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),P;return P}function C(P){return P.generateMipmaps}function M(P){i.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(P,A,K,me,ee,ye=!1){if(P!==null){if(i[P]!==void 0)return i[P];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let we;me&&(we=e.get("EXT_texture_norm16"),we||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=A;if(A===i.RED&&(K===i.FLOAT&&(re=i.R32F),K===i.HALF_FLOAT&&(re=i.R16F),K===i.UNSIGNED_BYTE&&(re=i.R8),K===i.UNSIGNED_SHORT&&we&&(re=we.R16_EXT),K===i.SHORT&&we&&(re=we.R16_SNORM_EXT)),A===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(re=i.R8UI),K===i.UNSIGNED_SHORT&&(re=i.R16UI),K===i.UNSIGNED_INT&&(re=i.R32UI),K===i.BYTE&&(re=i.R8I),K===i.SHORT&&(re=i.R16I),K===i.INT&&(re=i.R32I)),A===i.RG&&(K===i.FLOAT&&(re=i.RG32F),K===i.HALF_FLOAT&&(re=i.RG16F),K===i.UNSIGNED_BYTE&&(re=i.RG8),K===i.UNSIGNED_SHORT&&we&&(re=we.RG16_EXT),K===i.SHORT&&we&&(re=we.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(re=i.RG8UI),K===i.UNSIGNED_SHORT&&(re=i.RG16UI),K===i.UNSIGNED_INT&&(re=i.RG32UI),K===i.BYTE&&(re=i.RG8I),K===i.SHORT&&(re=i.RG16I),K===i.INT&&(re=i.RG32I)),A===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(re=i.RGB8UI),K===i.UNSIGNED_SHORT&&(re=i.RGB16UI),K===i.UNSIGNED_INT&&(re=i.RGB32UI),K===i.BYTE&&(re=i.RGB8I),K===i.SHORT&&(re=i.RGB16I),K===i.INT&&(re=i.RGB32I)),A===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),K===i.UNSIGNED_INT&&(re=i.RGBA32UI),K===i.BYTE&&(re=i.RGBA8I),K===i.SHORT&&(re=i.RGBA16I),K===i.INT&&(re=i.RGBA32I)),A===i.RGB&&(K===i.UNSIGNED_SHORT&&we&&(re=we.RGB16_EXT),K===i.SHORT&&we&&(re=we.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),A===i.RGBA){const ae=ye?Pa:mt.getTransfer(ee);K===i.FLOAT&&(re=i.RGBA32F),K===i.HALF_FLOAT&&(re=i.RGBA16F),K===i.UNSIGNED_BYTE&&(re=ae===Tt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&we&&(re=we.RGBA16_EXT),K===i.SHORT&&we&&(re=we.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function b(P,A){let K;return P?A===null||A===zn||A===rr?K=i.DEPTH24_STENCIL8:A===Un?K=i.DEPTH32F_STENCIL8:A===Mr&&(K=i.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===zn||A===rr?K=i.DEPTH_COMPONENT24:A===Un?K=i.DEPTH_COMPONENT32F:A===Mr&&(K=i.DEPTH_COMPONENT16),K}function w(P,A){return C(P)===!0||P.isFramebufferTexture&&P.minFilter!==Zt&&P.minFilter!==ln?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function R(P){const A=new WeakRef(P);n.get(P).__ref=A,x.add(A),_.register(P,A,A)}function F(P){const A=n.get(P).__ref;A!==void 0&&(x.delete(A),_.unregister(A))}function O(P){W(P.target)}function N(P){D(P.target)}function W(P){P.removeEventListener("dispose",O),F(P),$(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&l.delete(P)}function D(P){P.removeEventListener("dispose",N),F(P),q(P)}function V(){for(const P of x){const A=P.deref();A!==void 0&&(A.isRenderTarget===!0?D(A):W(A))}x.clear(),l.clear()}function $(P){const A=n.get(P);if(A.__webglInit===void 0)return;const K=P.source,me=m.get(K);if(me){const ee=me[A.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&z(P),Object.keys(me).length===0&&m.delete(K)}n.remove(P)}function z(P){const A=n.get(P);i.deleteTexture(A.__webglTexture);const K=P.source,me=m.get(K);delete me[A.__cacheKey],s.memory.textures--}function q(P){const A=n.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();const K=P.depthTexture;if(K&&K.renderTarget===P&&W(K),P.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(A.__webglFramebuffer[ee]))for(let ye=0;ye<A.__webglFramebuffer[ee].length;ye++)i.deleteFramebuffer(A.__webglFramebuffer[ee][ye]);else i.deleteFramebuffer(A.__webglFramebuffer[ee]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ee])}else{if(Array.isArray(A.__webglFramebuffer))for(let ee=0;ee<A.__webglFramebuffer.length;ee++)i.deleteFramebuffer(A.__webglFramebuffer[ee]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ee=0;ee<A.__webglColorRenderbuffer.length;ee++)A.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ee]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const me=P.textures;for(let ee=0,ye=me.length;ee<ye;ee++){const we=n.get(me[ee]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),s.memory.textures--),n.remove(me[ee])}n.remove(P)}let B=0;function L(){B=0}function X(){return B}function Y(P){B=P}function G(){const P=B;return P>=r.maxTextures&&Qe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,P}function H(P){const A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function ie(P,A){const K=n.get(P);if(P.isVideoTexture&&Je(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&K.__version!==P.version){const me=P.image;if(me===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{et(K,P,A);return}}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+A)}function de(P,A){const K=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){et(K,P,A);return}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+A)}function fe(P,A){const K=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){et(K,P,A);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+A)}function le(P,A){const K=n.get(P);if(P.version>0&&K.__version!==P.version){Ut(K,P,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+A)}const Re={[Hs]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[Ws]:i.MIRRORED_REPEAT},Te={[Zt]:i.NEAREST,[ku]:i.NEAREST_MIPMAP_NEAREST,[Ur]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[Ya]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},Pe={[Wu]:i.NEVER,[$c]:i.ALWAYS,[Vu]:i.LESS,[Kc]:i.LEQUAL,[ju]:i.EQUAL,[Yc]:i.GEQUAL,[qu]:i.GREATER,[Xu]:i.NOTEQUAL};function Ye(P,A){if(A.type===Un&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===ln||A.magFilter===Ya||A.magFilter===Ur||A.magFilter===hi||A.minFilter===ln||A.minFilter===Ya||A.minFilter===Ur||A.minFilter===hi)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Re[A.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Re[A.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Re[A.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Te[A.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Te[A.minFilter]),A.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Pe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Zt||A.minFilter!==Ur&&A.minFilter!==hi||A.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function rt(P,A){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",O),R(A));const me=A.source;let ee=m.get(me);ee===void 0&&(ee={},m.set(me,ee));const ye=H(A);if(ye!==P.__cacheKey){ee[ye]===void 0&&(ee[ye]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,K=!0),ee[ye].usedTimes++;const we=ee[P.__cacheKey];we!==void 0&&(ee[P.__cacheKey].usedTimes--,we.usedTimes===0&&z(A)),P.__cacheKey=ye,P.__webglTexture=ee[ye].texture}return K}function ze(P,A,K){return Math.floor(Math.floor(P/K)/A)}function ft(P,A,K,me){const ye=P.updateRanges;if(ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,K,me,A.data);else{ye.sort((U,oe)=>U.start-oe.start);let we=0;for(let U=1;U<ye.length;U++){const oe=ye[we],ne=ye[U],ve=oe.start+oe.count,xe=ze(ne.start,A.width,4),_e=ze(oe.start,A.width,4);ne.start<=ve+1&&xe===_e&&ze(ne.start+ne.count-1,A.width,4)===xe?oe.count=Math.max(oe.count,ne.start+ne.count-oe.start):(++we,ye[we]=ne)}ye.length=we+1;const re=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let U=0,oe=ye.length;U<oe;U++){const ne=ye[U],ve=Math.floor(ne.start/4),xe=Math.ceil(ne.count/4),_e=ve%A.width,Xe=Math.floor(ve/A.width),st=xe,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,Xe),t.texSubImage2D(i.TEXTURE_2D,0,_e,Xe,st,ce,K,me,A.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function et(P,A,K){let me=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(me=i.TEXTURE_3D);const ee=rt(P,A),ye=A.source;t.bindTexture(me,P.__webglTexture,i.TEXTURE0+K);const we=n.get(ye);if(ye.version!==we.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const ce=mt.getPrimaries(mt.workingColorSpace),Se=A.colorSpace===ui?null:mt.getPrimaries(A.colorSpace),it=A.colorSpace===ui||ce===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ae=y(A.image,!1,r.maxTextureSize);ae=Oe(A,ae);const Me=a.convert(A.format,A.colorSpace),U=a.convert(A.type);let oe=S(A.internalFormat,Me,U,A.normalized,A.colorSpace,A.isVideoTexture);Ye(me,A);let ne;const ve=A.mipmaps,xe=A.isVideoTexture!==!0,_e=we.__version===void 0||ee===!0,Xe=ye.dataReady,st=w(A,ae);if(A.isDepthTexture)oe=b(A.format===fi,A.type),_e&&(xe?t.texStorage2D(i.TEXTURE_2D,1,oe,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,oe,ae.width,ae.height,0,Me,U,null));else if(A.isDataTexture)if(ve.length>0){xe&&_e&&t.texStorage2D(i.TEXTURE_2D,st,oe,ve[0].width,ve[0].height);for(let ce=0,Se=ve.length;ce<Se;ce++)ne=ve[ce],xe?Xe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ne.width,ne.height,Me,U,ne.data):t.texImage2D(i.TEXTURE_2D,ce,oe,ne.width,ne.height,0,Me,U,ne.data);A.generateMipmaps=!1}else xe?(_e&&t.texStorage2D(i.TEXTURE_2D,st,oe,ae.width,ae.height),Xe&&ft(A,ae,Me,U)):t.texImage2D(i.TEXTURE_2D,0,oe,ae.width,ae.height,0,Me,U,ae.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){xe&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,oe,ve[0].width,ve[0].height,ae.depth);for(let ce=0,Se=ve.length;ce<Se;ce++)if(ne=ve[ce],A.format!==Bn)if(Me!==null)if(xe){if(Xe)if(A.layerUpdates.size>0){const it=Il(ne.width,ne.height,A.format,A.type);for(const Fe of A.layerUpdates){const yt=ne.data.subarray(Fe*it/ne.data.BYTES_PER_ELEMENT,(Fe+1)*it/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Fe,ne.width,ne.height,1,Me,yt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,ne.width,ne.height,ae.depth,Me,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,oe,ne.width,ne.height,ae.depth,0,ne.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,ne.width,ne.height,ae.depth,Me,U,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,oe,ne.width,ne.height,ae.depth,0,Me,U,ne.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{xe&&_e&&t.texStorage2D(i.TEXTURE_2D,st,oe,ve[0].width,ve[0].height);for(let ce=0,Se=ve.length;ce<Se;ce++)ne=ve[ce],A.format!==Bn?Me!==null?xe?Xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,ne.width,ne.height,Me,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,oe,ne.width,ne.height,0,ne.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Xe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,ne.width,ne.height,Me,U,ne.data):t.texImage2D(i.TEXTURE_2D,ce,oe,ne.width,ne.height,0,Me,U,ne.data)}else if(A.isDataArrayTexture)if(xe){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,oe,ae.width,ae.height,ae.depth),Xe)if(A.layerUpdates.size>0){const ce=Il(ae.width,ae.height,A.format,A.type);for(const Se of A.layerUpdates){const it=ae.data.subarray(Se*ce/ae.data.BYTES_PER_ELEMENT,(Se+1)*ce/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Se,ae.width,ae.height,1,Me,U,it)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Me,U,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,oe,ae.width,ae.height,ae.depth,0,Me,U,ae.data);else if(A.isData3DTexture)xe?(_e&&t.texStorage3D(i.TEXTURE_3D,st,oe,ae.width,ae.height,ae.depth),Xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Me,U,ae.data)):t.texImage3D(i.TEXTURE_3D,0,oe,ae.width,ae.height,ae.depth,0,Me,U,ae.data);else if(A.isFramebufferTexture){if(_e)if(xe)t.texStorage2D(i.TEXTURE_2D,st,oe,ae.width,ae.height);else{let ce=ae.width,Se=ae.height;for(let it=0;it<st;it++)t.texImage2D(i.TEXTURE_2D,it,oe,ce,Se,0,Me,U,null),ce>>=1,Se>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){const ce=i.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),ae.parentNode!==ce){ce.appendChild(ae),l.add(A),ce.onpaint=Se=>{const it=Se.changedElements;for(const Fe of l)it.includes(Fe.image)&&(Fe.needsUpdate=!0)},ce.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ae);else{const it=i.RGBA,Fe=i.RGBA,yt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,it,Fe,yt,ae)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ve.length>0){if(xe&&_e){const ce=be(ve[0]);t.texStorage2D(i.TEXTURE_2D,st,oe,ce.width,ce.height)}for(let ce=0,Se=ve.length;ce<Se;ce++)ne=ve[ce],xe?Xe&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Me,U,ne):t.texImage2D(i.TEXTURE_2D,ce,oe,Me,U,ne);A.generateMipmaps=!1}else if(xe){if(_e){const ce=be(ae);t.texStorage2D(i.TEXTURE_2D,st,oe,ce.width,ce.height)}Xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,U,ae)}else t.texImage2D(i.TEXTURE_2D,0,oe,Me,U,ae);C(A)&&A.mipmapsAutoUpdate===!0&&M(me),we.__version=ye.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Ut(P,A,K){if(A.image.length!==6)return;const me=rt(P,A),ee=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+K);const ye=n.get(ee);if(ee.version!==ye.__version||me===!0){t.activeTexture(i.TEXTURE0+K);const we=mt.getPrimaries(mt.workingColorSpace),re=A.colorSpace===ui?null:mt.getPrimaries(A.colorSpace),ae=A.colorSpace===ui||we===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);const Me=A.isCompressedTexture||A.image[0].isCompressedTexture,U=A.image[0]&&A.image[0].isDataTexture,oe=[];for(let Fe=0;Fe<6;Fe++)!Me&&!U?oe[Fe]=y(A.image[Fe],!0,r.maxCubemapSize):oe[Fe]=U?A.image[Fe].image:A.image[Fe],oe[Fe]=Oe(A,oe[Fe]);const ne=oe[0],ve=a.convert(A.format,A.colorSpace),xe=a.convert(A.type);let _e=S(A.internalFormat,ve,xe,A.normalized,A.colorSpace);const Xe=A.isVideoTexture!==!0,st=ye.__version===void 0||me===!0,ce=ee.dataReady;let Se=w(A,ne);Ye(i.TEXTURE_CUBE_MAP,A);let it;if(A.isDepthTexture){if(_e=b(A.format===fi,A.type),st)if(Xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,ne.width,ne.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,_e,ne.width,ne.height,0,ve,xe,null)}else if(Me){Xe&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,_e,ne.width,ne.height);for(let Fe=0;Fe<6;Fe++){it=oe[Fe].mipmaps;for(let yt=0;yt<it.length;yt++){const kt=it[yt];A.format!==Bn?ve!==null?Xe?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,yt,0,0,kt.width,kt.height,ve,kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,yt,_e,kt.width,kt.height,0,kt.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,yt,0,0,kt.width,kt.height,ve,xe,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,yt,_e,kt.width,kt.height,0,ve,xe,kt.data)}}}else{if(it=A.mipmaps,Xe&&st){it.length>0&&Se++;const Fe=be(oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,_e,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(U){Xe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,oe[Fe].width,oe[Fe].height,ve,xe,oe[Fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,_e,oe[Fe].width,oe[Fe].height,0,ve,xe,oe[Fe].data);for(let yt=0;yt<it.length;yt++){const Pn=it[yt].image[Fe].image;Xe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,yt+1,0,0,Pn.width,Pn.height,ve,xe,Pn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,yt+1,_e,Pn.width,Pn.height,0,ve,xe,Pn.data)}}else{Xe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,ve,xe,oe[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,_e,ve,xe,oe[Fe]);for(let yt=0;yt<it.length;yt++){const kt=it[yt];Xe?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,yt+1,0,0,ve,xe,kt.image[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,yt+1,_e,ve,xe,kt.image[Fe])}}}C(A)&&A.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ye.__version=ee.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function xt(P,A,K,me,ee,ye){const we=a.convert(K.format,K.colorSpace),re=a.convert(K.type),ae=S(K.internalFormat,we,re,K.normalized,K.colorSpace),Me=n.get(A),U=n.get(K);if(U.__renderTarget=A,!Me.__hasExternalTextures){const oe=Math.max(1,A.width>>ye),ne=Math.max(1,A.height>>ye);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,ye,ae,oe,ne,A.depth,0,we,re,null):t.texImage2D(ee,ye,ae,oe,ne,0,we,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),he(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,ee,U.__webglTexture,0,Ve(A)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,ee,U.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(P,A,K){if(i.bindRenderbuffer(i.RENDERBUFFER,P),A.depthBuffer){const me=A.depthTexture,ee=me&&me.isDepthTexture?me.type:null,ye=b(A.stencilBuffer,ee),we=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve(A),ye,A.width,A.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve(A),ye,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ye,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,P)}else{const me=A.textures;for(let ee=0;ee<me.length;ee++){const ye=me[ee],we=a.convert(ye.format,ye.colorSpace),re=a.convert(ye.type),ae=S(ye.internalFormat,we,re,ye.normalized,ye.colorSpace);he(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve(A),ae,A.width,A.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve(A),ae,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ae,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(P,A,K){const me=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=n.get(A.depthTexture);ee.__renderTarget=A;const ye=me?A.depthTexture.image[0]:A.depthTexture.image;(!ee.__webglTexture||ye.width!==A.width||ye.height!==A.height)&&(ye.width=A.width,ye.height=A.height,A.depthTexture.needsUpdate=!0),me?le(A.depthTexture,0):ie(A.depthTexture,0);const we=ee.__webglTexture,re=Ve(A),ae=me?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Me=A.depthTexture.format===fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===gi)he(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ae,we,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Me,ae,we,0);else if(A.depthTexture.format===fi)he(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ae,we,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Me,ae,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function at(P){const A=n.get(P),K=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){const me=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),me){const ee=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,me.removeEventListener("dispose",ee)};me.addEventListener("dispose",ee),A.__depthDisposeCallback=ee}A.__boundDepthTexture=me}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(K)for(let me=0;me<6;me++)Ue(A.__webglFramebuffer[me],P,me);else P.texture.mipmaps.length>0?Ue(A.__webglFramebuffer[0],P,0):Ue(A.__webglFramebuffer,P,0);else if(K){A.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[me]),A.__webglDepthbuffer[me]===void 0)A.__webglDepthbuffer[me]=i.createRenderbuffer(),ue(A.__webglDepthbuffer[me],P,!1);else{const ee=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=A.__webglDepthbuffer[me];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ye)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ue(A.__webglDepthbuffer,P,!1);else{const ee=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(P,A,K){const me=n.get(P);A!==void 0&&xt(me.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&at(P)}function ge(P){const A=P.texture,K=n.get(P),me=n.get(A);P.addEventListener("dispose",N),R(P);const ee=P.textures,ye=P.isWebGLCubeRenderTarget===!0,we=ee.length>1;if(we||(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=A.version,s.memory.textures++),ye){K.__webglFramebuffer=[];for(let re=0;re<6;re++)if(A.mipmaps.length>0){K.__webglFramebuffer[re]=[];for(let ae=0;ae<A.mipmaps.length;ae++)K.__webglFramebuffer[re][ae]=i.createFramebuffer()}else K.__webglFramebuffer[re]=i.createFramebuffer()}else{if(A.mipmaps.length>0){K.__webglFramebuffer=[];for(let re=0;re<A.mipmaps.length;re++)K.__webglFramebuffer[re]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(we)for(let re=0,ae=ee.length;re<ae;re++){const Me=n.get(ee[re]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),s.memory.textures++)}if(P.samples>0&&he(P)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let re=0;re<ee.length;re++){const ae=ee[re];K.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[re]);const Me=a.convert(ae.format,ae.colorSpace),U=a.convert(ae.type),oe=S(ae.internalFormat,Me,U,ae.normalized,ae.colorSpace,P.isXRRenderTarget===!0),ne=Ve(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,oe,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,K.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(K.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,A);for(let re=0;re<6;re++)if(A.mipmaps.length>0)for(let ae=0;ae<A.mipmaps.length;ae++)xt(K.__webglFramebuffer[re][ae],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ae);else xt(K.__webglFramebuffer[re],P,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);C(A)?M(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(we){for(let re=0,ae=ee.length;re<ae;re++){const Me=ee[re],U=n.get(Me);let oe=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(oe=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,U.__webglTexture),Ye(oe,Me),xt(K.__webglFramebuffer,P,Me,i.COLOR_ATTACHMENT0+re,oe,0),C(Me)&&M(oe)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(re=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,me.__webglTexture),Ye(re,A),A.mipmaps.length>0)for(let ae=0;ae<A.mipmaps.length;ae++)xt(K.__webglFramebuffer[ae],P,A,i.COLOR_ATTACHMENT0,re,ae);else xt(K.__webglFramebuffer,P,A,i.COLOR_ATTACHMENT0,re,0);C(A)?M(re):A.mipmaps.length>0&&i.texParameteri(re,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&at(P)}function I(P){const A=P.textures;for(let K=0,me=A.length;K<me;K++){const ee=A[K];if(C(ee)&&ee.mipmapsAutoUpdate===!0){const ye=v(P),we=n.get(ee).__webglTexture;t.bindTexture(ye,we),M(ye),t.unbindTexture()}}}const Ze=[];function ke(P){if(P.samples>0){if(he(P)===!1){const A=P.textures,K=P.width,me=P.height;let ee=i.COLOR_BUFFER_BIT;const ye=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(P),re=A.length>1;if(re)for(let Me=0;Me<A.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Me=0;Me<A.length;Me++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Me]);const U=n.get(A[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,K,me,0,0,K,me,ee,i.NEAREST),d===!0&&(Ze.length=0,Ze.push(i.COLOR_ATTACHMENT0+Me),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ze.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ze))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let Me=0;Me<A.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,we.__webglColorRenderbuffer[Me]);const U=n.get(A[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&d){const A=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Ve(P){return Math.min(r.maxSamples,P.samples)}function he(P){const A=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Je(P){const A=s.render.frame;h.get(P)!==A&&(h.set(P,A),P.update())}function Oe(P,A){const K=P.colorSpace,me=P.format,ee=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==Ra&&K!==ui&&(mt.getTransfer(K)===Tt?(me!==Bn||ee!==fn)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):At("WebGLTextures: Unsupported texture color space:",K)),A}function be(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=L,this.getTextureUnits=X,this.setTextureUnits=Y,this.setTexture2D=ie,this.setTexture2DArray=de,this.setTexture3D=fe,this.setTextureCube=le,this.rebindTextures=Ie,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=he,this.dispose=V}function A0(i,e){function t(n,r=ui){let a;const s=mt.getTransfer(r);if(n===fn)return i.UNSIGNED_BYTE;if(n===No)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Io)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gc)return i.BYTE;if(n===Hc)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===Lo)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Gn)return i.HALF_FLOAT;if(n===jc)return i.ALPHA;if(n===qc)return i.RGB;if(n===Bn)return i.RGBA;if(n===gi)return i.DEPTH_COMPONENT;if(n===fi)return i.DEPTH_STENCIL;if(n===Xc)return i.RED;if(n===Oo)return i.RED_INTEGER;if(n===Li)return i.RG;if(n===Uo)return i.RG_INTEGER;if(n===Bo)return i.RGBA_INTEGER;if(n===ua||n===ha||n===fa||n===pa)if(s===Tt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===ua)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===ua)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fa)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vs||n===js||n===qs||n===Xs)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Vs)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===js)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qs)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xs)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ks||n===Ys||n===$s||n===Zs||n===Js||n===Ta||n===Qs)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Ks||n===Ys)return s===Tt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===$s)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Zs)return a.COMPRESSED_R11_EAC;if(n===Js)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Ta)return a.COMPRESSED_RG11_EAC;if(n===Qs)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===eo||n===to||n===no||n===io||n===ro||n===ao||n===so||n===oo||n===lo||n===co||n===uo||n===ho||n===fo||n===po)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===eo)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===to)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===no)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===io)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ro)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ao)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===so)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oo)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lo)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===co)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uo)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ho)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fo)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===po)return s===Tt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mo||n===go||n===xo)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===mo)return s===Tt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===go)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xo)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bo||n===vo||n===Ca||n===_o)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===bo)return a.COMPRESSED_RED_RGTC1_EXT;if(n===vo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_o)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const w0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E0=`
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

}`;class T0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new ad(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Ni({vertexShader:w0,fragmentShader:E0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Be(new ka(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class C0 extends Ii{constructor(e,t){super();const n=this;let r=null,a=1,s=null,o="local-floor",d=1,c=null,h=null,l=null,u=null,m=null,x=null;const _=typeof XRWebGLBinding<"u",p=new T0,f={},y=t.getContextAttributes();let C=null,M=null;const v=[],S=[],b=new $e;let w=null,R=null;const F=new An;F.viewport=new Ot;const O=new An;O.viewport=new Ot;const N=[F,O],W=new kh;let D=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ie=v[H];return ie===void 0&&(ie=new rs,v[H]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(H){let ie=v[H];return ie===void 0&&(ie=new rs,v[H]=ie),ie.getGripSpace()},this.getHand=function(H){let ie=v[H];return ie===void 0&&(ie=new rs,v[H]=ie),ie.getHandSpace()};function $(H){const ie=S.indexOf(H.inputSource);if(ie===-1)return;const de=v[ie];de!==void 0&&(de.update(H.inputSource,H.frame,c||s),de.dispatchEvent({type:H.type,data:H.inputSource}))}function z(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",q);for(let H=0;H<v.length;H++){const ie=S[H];ie!==null&&(S[H]=null,v[H].disconnect(ie))}D=null,V=null,p.reset();for(const H in f)delete f[H];if(e.setRenderTarget(C),m=null,u=null,l=null,r=null,M=null,G.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(b.width,b.height,!1),R!==null){const H=R.camera;H.fov=R.fov,H.zoom=R.zoom,H.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){a=H,n.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return l===null&&_&&(l=new XRWebGLBinding(r,t)),l},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(C=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",z),r.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(b),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,fe=null,le=null;y.depth&&(le=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=y.stencil?fi:gi,fe=y.stencil?rr:zn);const Re={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:a};l=this.getBinding(),u=l.createProjectionLayer(Re),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new kn(u.textureWidth,u.textureHeight,{format:Bn,type:fn,depthTexture:new ar(u.textureWidth,u.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const de={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(r,t,de),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new kn(m.framebufferWidth,m.framebufferHeight,{format:Bn,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(d),c=null,s=await r.requestReferenceSpace(o),G.setContext(r),G.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(H){for(let ie=0;ie<H.removed.length;ie++){const de=H.removed[ie],fe=S.indexOf(de);fe>=0&&(S[fe]=null,v[fe].disconnect(de))}for(let ie=0;ie<H.added.length;ie++){const de=H.added[ie];let fe=S.indexOf(de);if(fe===-1){for(let Re=0;Re<v.length;Re++)if(Re>=S.length){S.push(de),fe=Re;break}else if(S[Re]===null){S[Re]=de,fe=Re;break}if(fe===-1)break}const le=v[fe];le&&le.connect(de)}}function B(H,ie){ie===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ie.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let ie=H.near,de=H.far;p.texture!==null&&(p.depthNear>0&&(ie=p.depthNear),p.depthFar>0&&(de=p.depthFar)),W.near=O.near=F.near=ie,W.far=O.far=F.far=de,(D!==W.near||V!==W.far)&&(r.updateRenderState({depthNear:W.near,depthFar:W.far}),D=W.near,V=W.far),W.layers.mask=H.layers.mask|6,F.layers.mask=W.layers.mask&-5,O.layers.mask=W.layers.mask&-3;const fe=H.parent,le=W.cameras;B(W,fe);for(let Re=0;Re<le.length;Re++)B(le[Re],fe);W.projectionMatrix.copy(F.projectionMatrix),W.projectionMatrixInverse.copy(F.projectionMatrixInverse),R===null&&H.isPerspectiveCamera&&(R={camera:H,fov:H.fov,zoom:H.zoom}),L(H,W,fe)};function L(H,ie,de){de===null?H.matrix.copy(ie.matrixWorld):(H.matrix.copy(de.matrixWorld),H.matrix.invert(),H.matrix.multiply(ie.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ie.projectionMatrix),H.projectionMatrixInverse.copy(ie.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=yo*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(u===null&&m===null))return d},this.setFoveation=function(H){d=H,u!==null&&(u.fixedFoveation=H),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=H)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(W)},this.getCameraTexture=function(H){return f[H]};let X=null;function Y(H,ie){if(h=ie.getViewerPose(c||s),x=ie,h!==null){const de=h.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let fe=!1;de.length!==W.cameras.length&&(W.cameras.length=0,fe=!0);for(let Pe=0;Pe<de.length;Pe++){const Ye=de[Pe];let rt=null;if(m!==null)rt=m.getViewport(Ye);else{const ft=l.getViewSubImage(u,Ye);rt=ft.viewport,Pe===0&&(e.setRenderTargetTextures(M,ft.colorTexture,ft.depthStencilTexture),e.setRenderTarget(M))}let ze=N[Pe];ze===void 0&&(ze=new An,ze.layers.enable(Pe),ze.viewport=new Ot,N[Pe]=ze),ze.matrix.fromArray(Ye.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Ye.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(rt.x,rt.y,rt.width,rt.height),Pe===0&&(W.matrix.copy(ze.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),fe===!0&&W.cameras.push(ze)}const le=r.enabledFeatures;if(le&&le.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){l=n.getBinding();const Pe=l.getDepthInformation(de[0]);Pe&&Pe.isValid&&Pe.texture&&p.init(Pe,r.renderState)}if(le&&le.includes("camera-access")&&_){e.state.unbindTexture(),l=n.getBinding();for(let Pe=0;Pe<de.length;Pe++){const Ye=de[Pe].camera;if(Ye){let rt=f[Ye];rt||(rt=new ad,f[Ye]=rt);const ze=l.getCameraImage(Ye);rt.sourceTexture=ze}}}}for(let de=0;de<v.length;de++){const fe=S[de],le=v[de];fe!==null&&le!==void 0&&le.update(fe,ie,c||s)}X&&X(H,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),x=null}const G=new dd;G.setAnimationLoop(Y),this.setAnimationLoop=function(H){X=H},this.dispose=function(){}}}const R0=new Dt,_d=new tt;_d.set(-1,0,0,0,1,0,0,0,1);function P0(i,e){function t(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,sd(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function r(p,f,y,C,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?a(p,f):f.isMeshLambertMaterial?(a(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(a(p,f),l(p,f)):f.isMeshPhongMaterial?(a(p,f),h(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(a(p,f),u(p,f),f.isMeshPhysicalMaterial&&m(p,f,M)):f.isMeshMatcapMaterial?(a(p,f),x(p,f)):f.isMeshDepthMaterial?a(p,f):f.isMeshDistanceMaterial?(a(p,f),_(p,f)):f.isMeshNormalMaterial?a(p,f):f.isLineBasicMaterial?(s(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?d(p,f,y,C):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,t(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===cn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,t(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===cn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,t(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,t(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const y=e.get(f),C=y.envMap,M=y.envMapRotation;C&&(p.envMap.value=C,p.envMapRotation.value.setFromMatrix4(R0.makeRotationFromEuler(M)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(_d),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,p.aoMapTransform))}function s(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function d(p,f,y,C){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*y,p.scale.value=C*.5,f.map&&(p.map.value=f.map,t(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,t(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,t(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function l(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,y){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===cn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,f){f.matcap&&(p.matcap.value=f.matcap)}function _(p,f){const y=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function F0(i,e,t,n){let r={},a={};function s(y,C){const M=C.program;n.uniformBlockBinding(y,M,r[y.id])}function o(y,C){let M=r[y.id];M===void 0&&(x(y),M=d(y),r[y.id]=M,y.addEventListener("dispose",p));const v=C.program;n.updateUBOMapping(y,v);const S=e.render.frame;a[y.id]!==S&&(c(y),a[y.id]=S)}function d(y){const C=i.createBuffer(),M=y.__size,v=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,M,v),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(y){const C=r[y.id],M=y.uniforms,v=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let S=0,b=M.length;S<b;S++){const w=M[S];if(Array.isArray(w))for(let R=0,F=w.length;R<F;R++)h(w[R],S,R,v);else h(w,S,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,C,M,v){if(u(y,C,M,v)===!0){const S=y.__offset,b=y.value;if(Array.isArray(b)){let w=0;for(let R=0;R<b.length;R++){const F=b[R],O=_(F,!0);l(F,y.__data,w),w+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else l(b,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function l(y,C,M){typeof y=="number"||typeof y=="boolean"?C[M]=y:y.isMatrix3?(C[M]=y.elements[0],C[M+1]=y.elements[1],C[M+2]=y.elements[2],C[M+3]=0,C[M+4]=y.elements[3],C[M+5]=y.elements[4],C[M+6]=y.elements[5],C[M+7]=0,C[M+8]=y.elements[6],C[M+9]=y.elements[7],C[M+10]=y.elements[8],C[M+11]=0):ArrayBuffer.isView(y)?C.set(y.subarray(0,C.length-M),M):y.toArray(C,M)}function u(y,C,M,v){const S=y.value,b=C+"_"+M;if(Array.isArray(S)){v[b]===void 0&&(v[b]=[]);const w=v[b];let R=!1;for(let F=0;F<S.length;F++)m(S[F],w,F)===!0&&(R=!0);return R}return m(S,v,b)}function m(y,C,M){if(C[M]===void 0)return typeof y=="number"||typeof y=="boolean"?C[M]=y:ArrayBuffer.isView(y)?C[M]=y.slice():C[M]=y.clone(),!0;{const v=C[M];if(typeof y=="number"||typeof y=="boolean"){if(v!==y)return C[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(v.equals(y)===!1)return v.copy(y),!0}}return!1}function x(y){const C=y.uniforms;let M=0;const v=16;for(let b=0,w=C.length;b<w;b++){const R=Array.isArray(C[b])?C[b]:[C[b]];for(let F=0,O=R.length;F<O;F++){const N=R[F],W=Array.isArray(N.value)?N.value:[N.value],D=Array.isArray(C[b])||Array.isArray(N.value);let V=M;for(let z=0,q=W.length;z<q;z++){const B=W[z],L=_(B,D),X=M%v,Y=X%L.boundary,G=X+Y;M+=Y,G!==0&&v-G<L.storage&&(M+=v-G),z===0&&(V=M),M+=L.storage}const $=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new $((M-V)/Float32Array.BYTES_PER_ELEMENT),N.__offset=V}}const S=M%v;return S>0&&(M+=v-S),y.__size=M,y.__cache={},this}function _(y,C){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",y),C===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(y){const C=y.target;C.removeEventListener("dispose",p),i.deleteBuffer(r[C.id]),delete r[C.id],delete a[C.id]}function f(){for(const y in r)i.deleteBuffer(r[y]);r={},a={}}return{bind:s,update:o,dispose:f}}const D0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ln=null;function L0(){return Ln===null&&(Ln=new wh(D0,16,16,Li,Gn),Ln.name="DFG_LUT",Ln.minFilter=ln,Ln.magFilter=ln,Ln.wrapS=Jn,Ln.wrapT=Jn,Ln.generateMipmaps=!1,Ln.needsUpdate=!0),Ln}class N0{constructor(e={}){const{canvas:t=$u(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:u=!1,outputBufferType:m=fn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=s;const _=m,p=new Set([Bo,Uo,Oo]),f=new Set([fn,zn,Mr,rr,No,Io]),y=new Uint32Array(4),C=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let v=null,S=null;const b=[],w=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const F=this;let O=!1,N=null,W=null,D=null,V=null;this._outputColorSpace=xn;let $=0,z=0,q=null,B=-1,L=null;const X=new Ot,Y=new Ot;let G=null;const H=new gt(0);let ie=0,de=t.width,fe=t.height,le=1,Re=null,Te=null;const Pe=new Ot(0,0,de,fe),Ye=new Ot(0,0,de,fe);let rt=!1;const ze=new wr,ft=new Ho;let et=!1,Ut=!1;const xt=new Dt,ue=new j,Ue=new Ot,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ie=!1;function ge(){return q===null?le:1}let I=n;function Ze(E,k){return t.getContext(E,k)}let ke,Ve,he,Je,Oe,be,P,A,K,me,ee,ye,we,re,ae,Me,U,oe,ne,ve,xe,_e,Xe;try{const E={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:d,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Fo}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),I===null){const k="webgl2";if(I=Ze(k,E),I===null)throw Ze(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(E){throw t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),At("WebGLRenderer: "+E.message),E}function st(){ke=new Um(I),ke.init(),xe=new A0(I,ke),Ve=new Em(I,ke,e,xe),he=new y0(I,ke),Ve.reversedDepthBuffer&&u&&he.buffers.depth.setReversed(!0),W=I.createFramebuffer(),D=I.createFramebuffer(),V=I.createFramebuffer(),Je=new zm(I),Oe=new l0,be=new M0(I,ke,he,Oe,Ve,xe,Je),P=new Om(F),A=new Gh(I),_e=new Am(I,A),K=new Bm(I,A,Je,_e),me=new Hm(I,K,A,_e,Je),oe=new Gm(I,Ve,be),ae=new Tm(Oe),ee=new o0(F,P,ke,Ve,_e,ae),ye=new P0(F,Oe),we=new d0,re=new g0(ke),U=new Mm(F,P,he,me,x,d),Me=new S0(F,me,Ve),Xe=new F0(I,Je,Ve,he),ne=new wm(I,ke,Je),ve=new km(I,ke,Je),Je.programs=ee.programs,F.capabilities=Ve,F.extensions=ke,F.properties=Oe,F.renderLists=we,F.shadowMap=Me,F.state=he,F.info=Je}_!==fn&&(R=new Vm(_,t.width,t.height,o,r,a));const ce=new C0(F,I);this.xr=ce,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const E=ke.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ke.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(E){E!==void 0&&(le=E,this.setSize(de,fe,!1))},this.getSize=function(E){return E.set(de,fe)},this.setSize=function(E,k,Q=!0){if(ce.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}de=E,fe=k,t.width=Math.floor(E*le),t.height=Math.floor(k*le),Q===!0&&(t.style.width=E+"px",t.style.height=k+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(de*le,fe*le).floor()},this.setDrawingBufferSize=function(E,k,Q){de=E,fe=k,le=Q,t.width=Math.floor(E*Q),t.height=Math.floor(k*Q),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(_===fn){At("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(X)},this.getViewport=function(E){return E.copy(Pe)},this.setViewport=function(E,k,Q,Z){E.isVector4?Pe.set(E.x,E.y,E.z,E.w):Pe.set(E,k,Q,Z),he.viewport(X.copy(Pe).multiplyScalar(ge()).round())},this.getScissor=function(E){return E.copy(Ye)},this.setScissor=function(E,k,Q,Z){E.isVector4?Ye.set(E.x,E.y,E.z,E.w):Ye.set(E,k,Q,Z),he.scissor(Y.copy(Ye).multiplyScalar(ge()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(E){he.setScissorTest(rt=E)},this.setOpaqueSort=function(E){Re=E},this.setTransparentSort=function(E){Te=E},this.getClearColor=function(E){return E.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,Q=!0){let Z=0;if(E){let J=!1;if(q!==null){const Ce=q.texture.format;J=p.has(Ce)}if(J){const Ce=q.texture.type,Ge=f.has(Ce),Ee=U.getClearColor(),Ne=U.getClearAlpha(),je=Ee.r,nt=Ee.g,dt=Ee.b;Ge?(y[0]=je,y[1]=nt,y[2]=dt,y[3]=Ne,I.clearBufferuiv(I.COLOR,0,y)):(C[0]=je,C[1]=nt,C[2]=dt,C[3]=Ne,I.clearBufferiv(I.COLOR,0,C))}else Z|=I.COLOR_BUFFER_BIT}k&&(Z|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&I.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),U.dispose(),we.dispose(),re.dispose(),be.dispose(),Oe.dispose(),P.dispose(),me.dispose(),K.dispose(),_e.dispose(),Xe.dispose(),ee.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Dr),ce.removeEventListener("sessionend",Lr),Hn.stop()};function Se(E){E.preventDefault(),hl("WebGLRenderer: Context Lost."),O=!0}function it(){hl("WebGLRenderer: Context Restored."),O=!1;const E=Je.autoReset,k=Me.enabled,Q=Me.autoUpdate,Z=Me.needsUpdate,J=Me.type;st(),Je.autoReset=E,Me.enabled=k,Me.autoUpdate=Q,Me.needsUpdate=Z,Me.type=J}function Fe(E){At("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function yt(E){const k=E.target;k.removeEventListener("dispose",yt),kt(k)}function kt(E){Pn(E),Oe.remove(E)}function Pn(E){const k=Oe.get(E).programs;k!==void 0&&(k.forEach(function(Q){ee.releaseProgram(Q)}),E.isShaderMaterial&&ee.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,Q,Z,J,Ce){k===null&&(k=at);const Ge=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ee=Yt(E,k,Q,Z,J);he.setMaterial(Z,Ge);let Ne=Q.index,je=1;if(Z.wireframe===!0){if(Ne=K.getWireframeAttribute(Q),Ne===void 0)return;je=2}const nt=Q.drawRange,dt=Q.attributes.position;let He=nt.start*je,ut=(nt.start+nt.count)*je;Ce!==null&&(He=Math.max(He,Ce.start*je),ut=Math.min(ut,(Ce.start+Ce.count)*je)),Ne!==null?(He=Math.max(He,0),ut=Math.min(ut,Ne.count)):dt!=null&&(He=Math.max(He,0),ut=Math.min(ut,dt.count));const zt=ut-He;if(zt<0||zt===1/0)return;_e.setup(J,Z,Ee,Q,Ne);let Pt,Ct=ne;if(Ne!==null&&(Pt=A.get(Ne),Ct=ve,Ct.setIndex(Pt)),J.isMesh)Z.wireframe===!0?(he.setLineWidth(Z.wireframeLinewidth*ge()),Ct.setMode(I.LINES)):Ct.setMode(I.TRIANGLES);else if(J.isLine){let Qt=Z.linewidth;Qt===void 0&&(Qt=1),he.setLineWidth(Qt*ge()),J.isLineSegments?Ct.setMode(I.LINES):J.isLineLoop?Ct.setMode(I.LINE_LOOP):Ct.setMode(I.LINE_STRIP)}else J.isPoints?Ct.setMode(I.POINTS):J.isSprite&&Ct.setMode(I.TRIANGLES);if(J.isBatchedMesh)if(ke.get("WEBGL_multi_draw"))Ct.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const Qt=J._multiDrawStarts,We=J._multiDrawCounts,rn=J._multiDrawCount,Mt=Ne?A.get(Ne).bytesPerElement:1,vi=Oe.get(Z).currentProgram.getUniforms();for(let en=0;en<rn;en++)vi.setValue(I,"_gl_DrawID",en),Ct.render(Qt[en]/Mt,We[en])}else if(J.isInstancedMesh)Ct.renderInstances(He,zt,J.count);else if(Q.isInstancedBufferGeometry){const Qt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,We=Math.min(Q.instanceCount,Qt);Ct.renderInstances(He,zt,We)}else Ct.render(He,zt)};function Fr(E,k,Q,Z){N!==null&&E.isNodeMaterial&&N.setObject(Z,E),et===!0&&ae.setState(E,Q,!1),E.transparent===!0&&E.side===En&&E.forceSinglePass===!1?(E.side=cn,E.needsUpdate=!0,se(E,k,Z),E.side=Di,E.needsUpdate=!0,se(E,k,Z),E.side=En):se(E,k,Z)}this.compile=function(E,k,Q=null){Q===null&&(Q=E),N!==null&&N.renderStart(E,k,Q),S=re.get(Q),S.init(k),w.push(S),Q.traverseVisible(function(J){J.isLight&&J.layers.test(k.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),E!==Q&&E.traverseVisible(function(J){J.isLight&&J.layers.test(k.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),Ut=this.localClippingEnabled,et=ae.init(this.clippingPlanes,Ut),et===!0&&ae.setGlobalState(this.clippingPlanes,k),N!==null&&Me.render(S.state.shadowsArray,Q,k);const Z=new Set;return E.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Ce=J.material;if(Ce)if(Array.isArray(Ce))for(let Ge=0;Ge<Ce.length;Ge++){const Ee=Ce[Ge];Fr(Ee,Q,k,J),Z.add(Ee)}else Fr(Ce,Q,k,J),Z.add(Ce)}),S=w.pop(),N!==null&&N.renderEnd(),Z},this.compileAsync=function(E,k,Q=null){const Z=this.compile(E,k,Q);return new Promise(J=>{function Ce(){if(Z.forEach(function(Ge){const Ne=Oe.get(Ge).currentProgram;(Ne===void 0||Ne.isReady())&&Z.delete(Ge)}),Z.size===0){J(E);return}setTimeout(Ce,10)}ke.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let lr=null;function qa(E){lr&&lr(E)}function Dr(){Hn.stop()}function Lr(){Hn.start()}const Hn=new dd;Hn.setAnimationLoop(qa),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(E){lr=E,ce.setAnimationLoop(E),E===null?Hn.stop():Hn.start()},ce.addEventListener("sessionstart",Dr),ce.addEventListener("sessionend",Lr),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){At("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;N!==null&&N.renderStart(E,k);const Q=ce.enabled===!0&&ce.isPresenting===!0,Z=R!==null&&(q===null||Q)&&R.begin(F,q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(k),k=ce.getCamera()),E.isScene===!0&&E.onBeforeRender(F,E,k,q),S=re.get(E,w.length),S.init(k),S.state.textureUnits=be.getTextureUnits(),w.push(S),xt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ft.setFromArrayCamera(k):ze.setFromProjectionMatrix(xt,Rn,k.reversedDepth),Ut=this.localClippingEnabled,et=ae.init(this.clippingPlanes,Ut),v=we.get(E,b.length),v.init(),b.push(v),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){const Ge=F.xr.getDepthSensingMesh();Ge!==null&&Ui(Ge,k,-1/0,F.sortObjects)}Ui(E,k,0,F.sortObjects),v.finish(),N!==null&&N.updateLights(S.state.lightsArray),F.sortObjects===!0&&v.sort(Re,Te),Ie=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Ie&&U.addToRenderList(v,E),this.info.autoReset===!0&&this.info.reset(),et===!0&&ae.beginShadows();const J=S.state.shadowsArray;if(Me.render(J,E,k),et===!0&&ae.endShadows(),(Z&&R.hasRenderPass())===!1){const Ge=v.opaque,Ee=v.transmissive;if(S.setupLights(),k.isArrayCamera){const Ne=k.cameras;if(Ee.length>0)for(let je=0,nt=Ne.length;je<nt;je++){const dt=Ne[je];Ir(Ge,Ee,E,dt)}Ie&&U.render(E);for(let je=0,nt=Ne.length;je<nt;je++){const dt=Ne[je];Nr(v,E,dt,dt.viewport)}}else Ee.length>0&&Ir(Ge,Ee,E,k),Ie&&U.render(E),Nr(v,E,k)}q!==null&&z===0&&(be.updateMultisampleRenderTarget(q),be.updateRenderTargetMipmap(q)),Z&&R.end(F),E.isScene===!0&&E.onAfterRender(F,E,k),_e.resetDefaultState(),B=-1,L=null,w.pop(),w.length>0?(S=w[w.length-1],be.setTextureUnits(S.state.textureUnits),et===!0&&ae.setGlobalState(F.clippingPlanes,S.state.camera)):S=null,b.pop(),b.length>0?v=b[b.length-1]:v=null,N!==null&&N.renderEnd()};function Ui(E,k,Q,Z){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){const Ge=k.isArrayCamera?ft:ze;if(!E.frustumCulled||E.intersectsFrustum(Ge)){Z&&Ue.setFromMatrixPosition(E.matrixWorld).applyMatrix4(xt);const Ee=me.update(E),Ne=E.material;Ne.visible&&v.push(E,Ee,Ne,Q,Ue.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){const Ge=k.isArrayCamera?ft:ze;if(!E.frustumCulled||E.intersectsFrustum(Ge)){const Ee=me.update(E),Ne=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ue.copy(E.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Ue.copy(Ee.boundingSphere.center)),Ue.applyMatrix4(E.matrixWorld).applyMatrix4(xt)),Array.isArray(Ne)){const je=Ee.groups;for(let nt=0,dt=je.length;nt<dt;nt++){const He=je[nt],ut=Ne[He.materialIndex];ut&&ut.visible&&v.push(E,Ee,ut,Q,Ue.z,He,k)}}else Ne.visible&&v.push(E,Ee,Ne,Q,Ue.z,null,k)}}}const Ce=E.children;for(let Ge=0,Ee=Ce.length;Ge<Ee;Ge++)Ui(Ce[Ge],k,Q,Z)}function Nr(E,k,Q,Z){const{opaque:J,transmissive:Ce,transparent:Ge}=E;S.setupLightsView(Q),et===!0&&ae.setGlobalState(F.clippingPlanes,Q),Z&&he.viewport(X.copy(Z)),J.length>0&&bi(J,k,Q),Ce.length>0&&bi(Ce,k,Q),Ge.length>0&&bi(Ge,k,Q),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Ir(E,k,Q,Z){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){const He=ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new kn(1,1,{generateMipmaps:!0,type:He?Gn:fn,minFilter:hi,samples:Math.max(4,Ve.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}const Ce=S.state.transmissionRenderTarget[Z.id],Ge=Z.viewport||X;Ce.setSize(Ge.z*F.transmissionResolutionScale,Ge.w*F.transmissionResolutionScale);const Ee=F.getRenderTarget(),Ne=F.getActiveCubeFace(),je=F.getActiveMipmapLevel();F.setRenderTarget(Ce),F.getClearColor(H),ie=F.getClearAlpha(),ie<1&&F.setClearColor(16777215,.5),F.clear(),Ie&&U.render(Q);const nt=F.toneMapping;F.toneMapping=Qn;const dt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),et===!0&&ae.setGlobalState(F.clippingPlanes,Z),bi(E,Q,Z),be.updateMultisampleRenderTarget(Ce),be.updateRenderTargetMipmap(Ce),ke.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let ut=0,zt=k.length;ut<zt;ut++){const Pt=k[ut],{object:Ct,geometry:Qt,material:We,group:rn}=Pt;if(We.side===En&&Ct.layers.test(Z.layers)){const Mt=We.side;We.side=cn,We.needsUpdate=!0,ni(Ct,Q,Z,Qt,We,rn),We.side=Mt,We.needsUpdate=!0,He=!0}}He===!0&&(be.updateMultisampleRenderTarget(Ce),be.updateRenderTargetMipmap(Ce))}F.setRenderTarget(Ee,Ne,je),F.setClearColor(H,ie),dt!==void 0&&(Z.viewport=dt),F.toneMapping=nt}function bi(E,k,Q){const Z=k.isScene===!0?k.overrideMaterial:null;for(let J=0,Ce=E.length;J<Ce;J++){const Ge=E[J],{object:Ee,geometry:Ne,group:je}=Ge;let nt=Ge.material;nt.allowOverride===!0&&Z!==null&&(nt=Z),Ee.layers.test(Q.layers)&&ni(Ee,k,Q,Ne,nt,je)}}function ni(E,k,Q,Z,J,Ce){N!==null&&J.isNodeMaterial&&N.setObject(E,J),E.onBeforeRender(F,k,Q,Z,J,Ce),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),J.onBeforeRender(F,k,Q,Z,E,Ce),J.transparent===!0&&J.side===En&&J.forceSinglePass===!1?(J.side=cn,J.needsUpdate=!0,F.renderBufferDirect(Q,k,Z,J,E,Ce),J.side=Di,J.needsUpdate=!0,F.renderBufferDirect(Q,k,Z,J,E,Ce),J.side=En):F.renderBufferDirect(Q,k,Z,J,E,Ce),E.onAfterRender(F,k,Q,Z,J,Ce)}function T(E){let k=0;for(const Q of E)Q.texture!==null&&k++;return k}function se(E,k,Q){k.isScene!==!0&&(k=at);const Z=Oe.get(E),J=S.state.lights,Ce=S.state.shadowsArray,Ge=J.state.version,Ee=ee.getParameters(E,J.state,Ce,k,Q,S.state.lightProbeGridArray),Ne=ee.getProgramCacheKey(Ee);let je=Z.programs;Z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,Z.fog=k.fog;const nt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Z.envMap=P.get(E.envMap||Z.environment,nt),Z.envMapRotation=Z.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,je===void 0&&(E.addEventListener("dispose",yt),je=new Map,Z.programs=je,Z.programVariants=new Map);let dt=je.get(Ne);if(dt!==void 0){if(Z.currentProgram===dt&&Z.lightsStateVersion===Ge)return _t(E,Ee),dt}else Ee.uniforms=ee.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,Q,Ee),E.onBeforeCompile(Ee,F),dt=ee.acquireProgram(Ee,Ne),je.set(Ne,dt),Z.uniforms=Ee.uniforms;const He=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(He.clippingPlanes=ae.uniform),_t(E,Ee),Z.needsLights=Wn(E),Z.lightsStateVersion=Ge,Z.needsLights&&(He.ambientLightColor.value=J.state.ambient,He.lightProbe.value=J.state.probe,He.sunLights.value=J.state.sun,He.sunLightShadows.value=J.state.sunShadow,He.directionalLights.value=J.state.directional,He.directionalLightShadows.value=J.state.directionalShadow,He.spotLights.value=J.state.spot,He.spotLightShadows.value=J.state.spotShadow,He.rectAreaLights.value=J.state.rectArea,He.ltc_1.value=J.state.rectAreaLTC1,He.ltc_2.value=J.state.rectAreaLTC2,He.pointLights.value=J.state.point,He.pointLightShadows.value=J.state.pointShadow,He.hemisphereLights.value=J.state.hemi,He.sunShadowMatrix.value=J.state.sunShadowMatrix,He.sunShadowCascade.value=J.state.sunShadowCascade,He.directionalShadowMatrix.value=J.state.directionalShadowMatrix,He.spotLightMatrix.value=J.state.spotLightMatrix,He.spotLightMap.value=J.state.spotLightMap,He.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=T(S.state.lightProbeGridArray),Z.currentProgram=dt,Z.uniformsList=null,dt}function Ae(E,k,Q,Z,J){const Ce=Oe.get(E),Ge=Ce.currentProgram.id+","+Z+","+J;let Ee=Ce.programVariants.get(Ge);return Ee===void 0?(Ee=se(E,k,Q),Ce.programVariants.set(Ge,Ee)):(Ce.currentProgram=Ee,Ce.uniformsList=null,Ce.outputColorSpace=Z,Ce.toneMapping=J),Ee}function De(E){if(E.uniformsList===null){const k=E.currentProgram.getUniforms();E.uniformsList=ga.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function _t(E,k){const Q=Oe.get(E);Q.outputColorSpace=k.outputColorSpace,Q.batching=k.batching,Q.batchingColor=k.batchingColor,Q.instancing=k.instancing,Q.instancingColor=k.instancingColor,Q.instancingMorph=k.instancingMorph,Q.skinning=k.skinning,Q.morphTargets=k.morphTargets,Q.morphNormals=k.morphNormals,Q.morphColors=k.morphColors,Q.morphTargetsCount=k.morphTargetsCount,Q.numClippingPlanes=k.numClippingPlanes,Q.numIntersection=k.numClipIntersection,Q.vertexAlphas=k.vertexAlphas,Q.vertexTangents=k.vertexTangents,Q.toneMapping=k.toneMapping}function Yt(E,k,Q,Z,J){k.isScene!==!0&&(k=at),be.resetTextureUnits();const Ce=k.fog,Ge=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?k.environment:null,Ee=q===null?F.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:mt.workingColorSpace,Ne=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,je=P.get(Z.envMap||Ge,Ne),nt=Z.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,dt=!!Q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),He=!!Q.morphAttributes.position,ut=!!Q.morphAttributes.normal,zt=!!Q.morphAttributes.color;let Pt=Qn;Z.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Pt=F.toneMapping);const Ct=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Qt=Ct!==void 0?Ct.length:0,We=Oe.get(Z),rn=S.state.lights;if(et===!0&&(Ut===!0||E!==L)){const Lt=E===L&&Z.id===B;ae.setState(Z,E,Lt)}let Mt=!1,vi=!1;Z.version===We.__version?We.needsLights&&We.lightsStateVersion!==rn.state.version||J.isBatchedMesh&&We.batching===!1||!J.isBatchedMesh&&We.batching===!0||J.isBatchedMesh&&We.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&We.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&We.instancing===!1||!J.isInstancedMesh&&We.instancing===!0||J.isSkinnedMesh&&We.skinning===!1||!J.isSkinnedMesh&&We.skinning===!0||J.isInstancedMesh&&We.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&We.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&We.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&We.instancingMorph===!1&&J.morphTexture!==null||We.envMap!==je||Z.fog===!0&&We.fog!==Ce||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ae.numPlanes||We.numIntersection!==ae.numIntersection)||We.vertexAlphas!==nt||We.vertexTangents!==dt||We.morphTargets!==He||We.morphNormals!==ut||We.morphColors!==zt||We.morphTargetsCount!==Qt||We.numLightProbeGrids!==T(S.state.lightProbeGridArray)?Mt=!0:(We.outputColorSpace!==Ee||We.toneMapping!==Pt)&&(vi=!0):(Mt=!0,We.__version=Z.version);let en=We.currentProgram;(Mt===!0||vi===!0)&&(en=vi===!0?Ae(Z,k,J,Ee,Pt):se(Z,k,J),N&&Z.isNodeMaterial&&N.onUpdateProgram(Z,en,We));let Or=!1,ii=!1,_i=!1;const vt=en.getUniforms(),$t=We.uniforms;if(he.useProgram(en.program)&&(Or=!0,ii=!0,_i=!0),Z.id!==B&&(B=Z.id,ii=!0),Or||L!==E){he.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),vt.setValue(I,"projectionMatrix",E.projectionMatrix),vt.setValue(I,"viewMatrix",E.matrixWorldInverse);const qt=vt.map.cameraPosition;qt!==void 0&&qt.setValue(I,ue.setFromMatrixPosition(E.matrixWorld)),Ve.logarithmicDepthBuffer&&vt.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&vt.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),L!==E&&(L=E,ii=!0,_i=!0)}if(We.needsLights&&(rn.state.sunShadowMap.length>0&&vt.setValue(I,"sunShadowMap",rn.state.sunShadowMap,be),rn.state.directionalShadowMap.length>0&&vt.setValue(I,"directionalShadowMap",rn.state.directionalShadowMap,be),rn.state.spotShadowMap.length>0&&vt.setValue(I,"spotShadowMap",rn.state.spotShadowMap,be),rn.state.pointShadowMap.length>0&&vt.setValue(I,"pointShadowMap",rn.state.pointShadowMap,be)),J.isSkinnedMesh){vt.setOptional(I,J,"bindMatrix"),vt.setOptional(I,J,"bindMatrixInverse");const Lt=J.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),vt.setValue(I,"boneTexture",Lt.boneTexture,be))}J.isBatchedMesh&&(vt.setOptional(I,J,"batchingTexture"),vt.setValue(I,"batchingTexture",J._matricesTexture,be),vt.setOptional(I,J,"batchingIdTexture"),vt.setValue(I,"batchingIdTexture",J._indirectTexture,be),vt.setOptional(I,J,"batchingColorTexture"),J._colorsTexture!==null&&vt.setValue(I,"batchingColorTexture",J._colorsTexture,be));const vn=Q.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&oe.update(J,Q,en),(ii||We.receiveShadow!==J.receiveShadow)&&(We.receiveShadow=J.receiveShadow,vt.setValue(I,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&k.environment!==null&&($t.envMapIntensity.value=k.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=L0()),ii){if(vt.setValue(I,"toneMappingExposure",F.toneMappingExposure),We.needsLights&&Wt($t,_i),Ce&&Z.fog===!0&&ye.refreshFogUniforms($t,Ce),ye.refreshMaterialUniforms($t,Z,le,fe,S.state.transmissionRenderTarget[E.id]),We.needsLights&&We.numLightProbeGrids>0){const Lt=M;let qt=0;for(const Vn of S.state.lightProbeGridArray)Vn.texture!==null&&(Lt.textures[qt]=Vn.texture,Lt.min[qt]=Vn.boundingBox.min,Lt.max[qt]=Vn.boundingBox.max,Lt.resolution[qt]=Vn.resolution,qt++);for(const Vn in Lt)Lt[Vn].length=qt;$t.probesSH.value=Lt.textures,$t.probesMin.value=Lt.min,$t.probesMax.value=Lt.max,$t.probesResolution.value=Lt.resolution}ga.upload(I,De(We),$t,be)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ga.upload(I,De(We),$t,be),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&vt.setValue(I,"center",J.center),vt.setValue(I,"modelViewMatrix",J.modelViewMatrix),vt.setValue(I,"normalMatrix",J.normalMatrix),vt.setValue(I,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){const Lt=Z.uniformsGroups;for(let qt=0,Vn=Lt.length;qt<Vn;qt++){const tl=Lt[qt];Xe.update(tl,en),Xe.bind(tl,en)}}return en}function Wt(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Wn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(E,k,Q){const Z=Oe.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Oe.get(E.texture).__webglTexture=k,Oe.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){const Q=Oe.get(E);Q.__webglFramebuffer=k,Q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,Q=0){q=E,$=k,z=Q;let Z=null,J=!1,Ce=!1;if(E){const Ee=Oe.get(E);if(Ee.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(I.FRAMEBUFFER,Ee.__webglFramebuffer),X.copy(E.viewport),Y.copy(E.scissor),G=E.scissorTest,he.viewport(X),he.scissor(Y),he.setScissorTest(G),B=-1;return}else if(Ee.__webglFramebuffer===void 0)be.setupRenderTarget(E);else if(Ee.__hasExternalTextures)be.rebindTextures(E,Oe.get(E.texture).__webglTexture,Oe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const nt=E.depthTexture;if(Ee.__boundDepthTexture!==nt){if(nt!==null&&Oe.has(nt)&&(E.width!==nt.image.width||E.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(E)}}const Ne=E.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Ce=!0);const je=Oe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(je[k])?Z=je[k][Q]:Z=je[k],J=!0):E.samples>0&&be.useMultisampledRTT(E)===!1?Z=Oe.get(E).__webglMultisampledFramebuffer:Array.isArray(je)?Z=je[Q]:Z=je,X.copy(E.viewport),Y.copy(E.scissor),G=E.scissorTest}else X.copy(Pe).multiplyScalar(le).floor(),Y.copy(Ye).multiplyScalar(le).floor(),G=rt;if(Q!==0&&(Z=W),he.bindFramebuffer(I.FRAMEBUFFER,Z)&&he.drawBuffers(E,Z),he.viewport(X),he.scissor(Y),he.setScissorTest(G),J){const Ee=Oe.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ee.__webglTexture,Q)}else if(Ce){const Ee=k;for(let Ne=0;Ne<E.textures.length;Ne++){const je=Oe.get(E.textures[Ne]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ne,je.__webglTexture,Q,Ee)}}else if(E!==null&&Q!==0){const Ee=Oe.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ee.__webglTexture,Q)}B=-1};function Bi(E){const k=Oe.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=Ve.textureFormatReadable(E.format),k.__typeReadable=Ve.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,Q,Z,J,Ce,Ge,Ee=0){if(!(E&&E.isWebGLRenderTarget)){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Oe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ne=Ne[Ge],Array.isArray(Ne)&&(Ne=Ne[0])),Ne){he.bindFramebuffer(I.FRAMEBUFFER,Ne);try{const je=E.textures[Ee],nt=je.format,dt=je.type;E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ee);const He=Bi(je);if(He.__formatReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-Z&&Q>=0&&Q<=E.height-J&&I.readPixels(k,Q,Z,J,xe.convert(nt),xe.convert(dt),Ce)}finally{const je=q!==null?Oe.get(q).__webglFramebuffer:null;he.bindFramebuffer(I.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(E,k,Q,Z,J,Ce,Ge,Ee=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Oe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ne=Ne[Ge],Array.isArray(Ne)&&(Ne=Ne[0])),Ne)if(k>=0&&k<=E.width-Z&&Q>=0&&Q<=E.height-J){he.bindFramebuffer(I.FRAMEBUFFER,Ne);const je=E.textures[Ee],nt=je.format,dt=je.type;E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ee);const He=Bi(je);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ut),I.bufferData(I.PIXEL_PACK_BUFFER,Ce.byteLength,I.STREAM_READ),I.readPixels(k,Q,Z,J,xe.convert(nt),xe.convert(dt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);const zt=q!==null?Oe.get(q).__webglFramebuffer:null;he.bindFramebuffer(I.FRAMEBUFFER,zt);const Pt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Zu(I,Pt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ut),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ce),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(ut),I.deleteSync(Pt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,Q=0){const Z=Math.pow(2,-Q),J=Math.floor(E.image.width*Z),Ce=Math.floor(E.image.height*Z),Ge=k!==null?k.x:0,Ee=k!==null?k.y:0;be.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,Q,0,0,Ge,Ee,J,Ce),he.unbindTexture()},this.copyTextureToTexture=function(E,k,Q=null,Z=null,J=0,Ce=0){let Ge,Ee,Ne,je,nt,dt,He,ut,zt;const Pt=E.isCompressedTexture?E.mipmaps[Ce]:E.image;if(Q!==null)Ge=Q.max.x-Q.min.x,Ee=Q.max.y-Q.min.y,Ne=Q.isBox3?Q.max.z-Q.min.z:1,je=Q.min.x,nt=Q.min.y,dt=Q.isBox3?Q.min.z:0;else{const vt=Math.pow(2,-J);Ge=Math.floor(Pt.width*vt),Ee=Math.floor(Pt.height*vt),E.isDataArrayTexture?Ne=Pt.depth:E.isData3DTexture?Ne=Math.floor(Pt.depth*vt):Ne=1,je=0,nt=0,dt=0}Z!==null?(He=Z.x,ut=Z.y,zt=Z.z):(He=0,ut=0,zt=0);const Ct=xe.convert(k.format),Qt=xe.convert(k.type);let We;k.isData3DTexture?(be.setTexture3D(k,0),We=I.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(be.setTexture2DArray(k,0),We=I.TEXTURE_2D_ARRAY):(be.setTexture2D(k,0),We=I.TEXTURE_2D),he.activeTexture(I.TEXTURE0),he.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,k.flipY),he.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),he.pixelStorei(I.UNPACK_ALIGNMENT,k.unpackAlignment);const rn=he.getParameter(I.UNPACK_ROW_LENGTH),Mt=he.getParameter(I.UNPACK_IMAGE_HEIGHT),vi=he.getParameter(I.UNPACK_SKIP_PIXELS),en=he.getParameter(I.UNPACK_SKIP_ROWS),Or=he.getParameter(I.UNPACK_SKIP_IMAGES);he.pixelStorei(I.UNPACK_ROW_LENGTH,Pt.width),he.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Pt.height),he.pixelStorei(I.UNPACK_SKIP_PIXELS,je),he.pixelStorei(I.UNPACK_SKIP_ROWS,nt),he.pixelStorei(I.UNPACK_SKIP_IMAGES,dt);const ii=E.isDataArrayTexture||E.isData3DTexture,_i=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){const vt=Oe.get(E),$t=Oe.get(k),vn=Oe.get(vt.__renderTarget),Lt=Oe.get($t.__renderTarget);he.bindFramebuffer(I.READ_FRAMEBUFFER,vn.__webglFramebuffer),he.bindFramebuffer(I.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let qt=0;qt<Ne;qt++)ii&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Oe.get(E).__webglTexture,J,dt+qt),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Oe.get(k).__webglTexture,Ce,zt+qt)),I.blitFramebuffer(je,nt,je+Ge,nt+Ee,He,ut,He+Ge,ut+Ee,I.DEPTH_BUFFER_BIT,I.NEAREST);he.bindFramebuffer(I.READ_FRAMEBUFFER,null),he.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(J!==0||E.isRenderTargetTexture||Oe.has(E)){const vt=Oe.get(E),$t=Oe.get(k);he.bindFramebuffer(I.READ_FRAMEBUFFER,D),he.bindFramebuffer(I.DRAW_FRAMEBUFFER,V);for(let vn=0;vn<Ne;vn++)ii?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,vt.__webglTexture,J,dt+vn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,vt.__webglTexture,J),_i?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,$t.__webglTexture,Ce,zt+vn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,$t.__webglTexture,Ce),J!==0?I.blitFramebuffer(je,nt,je+Ge,nt+Ee,He,ut,He+Ge,ut+Ee,I.COLOR_BUFFER_BIT,I.NEAREST):_i?I.copyTexSubImage3D(We,Ce,He,ut,zt+vn,je,nt,Ge,Ee):I.copyTexSubImage2D(We,Ce,He,ut,je,nt,Ge,Ee);he.bindFramebuffer(I.READ_FRAMEBUFFER,null),he.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else _i?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(We,Ce,He,ut,zt,Ge,Ee,Ne,Ct,Qt,Pt.data):k.isCompressedArrayTexture?I.compressedTexSubImage3D(We,Ce,He,ut,zt,Ge,Ee,Ne,Ct,Pt.data):I.texSubImage3D(We,Ce,He,ut,zt,Ge,Ee,Ne,Ct,Qt,Pt):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ce,He,ut,Ge,Ee,Ct,Qt,Pt.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ce,He,ut,Pt.width,Pt.height,Ct,Pt.data):I.texSubImage2D(I.TEXTURE_2D,Ce,He,ut,Ge,Ee,Ct,Qt,Pt);he.pixelStorei(I.UNPACK_ROW_LENGTH,rn),he.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Mt),he.pixelStorei(I.UNPACK_SKIP_PIXELS,vi),he.pixelStorei(I.UNPACK_SKIP_ROWS,en),he.pixelStorei(I.UNPACK_SKIP_IMAGES,Or),Ce===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&I.generateMipmap(We),he.unbindTexture()},this.initRenderTarget=function(E){Oe.get(E).__webglFramebuffer===void 0&&be.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?be.setTextureCube(E,0):E.isData3DTexture?be.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?be.setTexture2DArray(E,0):be.setTexture2D(E,0),he.unbindTexture()},this.resetState=function(){$=0,z=0,q=null,he.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}var I0={trailer:59};function Sd(i=256){let e=0,t=new Uint8Array(i);return{get buffer(){return t.buffer},reset(){e=0},bytesView(){return t.subarray(0,e)},bytes(){return t.slice(0,e)},writeByte(r){n(e+1),t[e]=r,e++},writeBytes(r,a=0,s=r.length){n(e+s);for(let o=0;o<s;o++)t[e++]=r[o+a]},writeBytesView(r,a=0,s=r.byteLength){n(e+s),t.set(r.subarray(a,a+s),e),e+=s}};function n(r){var a=t.length;if(a>=r)return;var s=1024*1024;r=Math.max(r,a*(a<s?2:1.125)>>>0),a!=0&&(r=Math.max(r,256));let o=t;t=new Uint8Array(r),e>0&&t.set(o.subarray(0,e),0)}}var Es=12,ic=5003,O0=[0,1,3,7,15,31,63,127,255,511,1023,2047,4095,8191,16383,32767,65535];function U0(i,e,t,n,r=Sd(512),a=new Uint8Array(256),s=new Int32Array(ic),o=new Int32Array(ic)){let d=s.length,c=Math.max(2,n);a.fill(0),o.fill(0),s.fill(-1);let h=0,l=0,u=c+1,m=u,x=!1,_=m,p=(1<<_)-1,f=1<<u-1,y=f+1,C=f+2,M=0,v=t[0],S=0;for(let R=d;R<65536;R*=2)++S;S=8-S,r.writeByte(c),w(f);let b=t.length;for(let R=1;R<b;R++)e:{let F=t[R],O=(F<<Es)+v,N=F<<S^v;if(s[N]===O){v=o[N];break e}let W=N===0?1:d-N;for(;s[N]>=0;)if(N-=W,N<0&&(N+=d),s[N]===O){v=o[N];break e}w(v),v=F,C<1<<Es?(o[N]=C++,s[N]=O):(s.fill(-1),C=f+2,x=!0,w(f))}return w(v),w(y),r.writeByte(0),r.bytesView();function w(R){for(h&=O0[l],l>0?h|=R<<l:h=R,l+=_;l>=8;)a[M++]=h&255,M>=254&&(r.writeByte(M),r.writeBytesView(a,0,M),M=0),h>>=8,l-=8;if((C>p||x)&&(x?(_=m,p=(1<<_)-1,x=!1):(++_,p=_===Es?1<<_:(1<<_)-1)),R==y){for(;l>0;)a[M++]=h&255,M>=254&&(r.writeByte(M),r.writeBytesView(a,0,M),M=0),h>>=8,l-=8;M>0&&(r.writeByte(M),r.writeBytesView(a,0,M),M=0)}}}var B0=U0;function yd(i,e,t){return i<<8&63488|e<<2&992|t>>3}function Md(i,e,t,n){return i>>4|e&240|(t&240)<<4|(n&240)<<8}function Ad(i,e,t){return i>>4<<8|e&240|t>>4}function aa(i,e,t){return i<e?e:i>t?t:i}function xa(i){return i*i}function rc(i,e,t){var n=0,r=1e100;let a=i[e],s=a.cnt;a.ac;let o=a.rc,d=a.gc,c=a.bc;for(var h=a.fw;h!=0;h=i[h].fw){let u=i[h],m=u.cnt,x=s*m/(s+m);if(!(x>=r)){var l=0;l+=x*xa(u.rc-o),!(l>=r)&&(l+=x*xa(u.gc-d),!(l>=r)&&(l+=x*xa(u.bc-c),!(l>=r)&&(r=l,n=h)))}}a.err=r,a.nn=n}function Ts(){return{ac:0,rc:0,gc:0,bc:0,cnt:0,nn:0,fw:0,bk:0,tm:0,mtm:0,err:0}}function k0(i,e){let t=e==="rgb444"?4096:65536,n=new Array(t),r=i.length;if(e==="rgba4444")for(let a=0;a<r;++a){let s=i[a],o=s>>24&255,d=s>>16&255,c=s>>8&255,h=s&255,l=Md(h,c,d,o),u=l in n?n[l]:n[l]=Ts();u.rc+=h,u.gc+=c,u.bc+=d,u.ac+=o,u.cnt++}else if(e==="rgb444")for(let a=0;a<r;++a){let s=i[a],o=s>>16&255,d=s>>8&255,c=s&255,h=Ad(c,d,o),l=h in n?n[h]:n[h]=Ts();l.rc+=c,l.gc+=d,l.bc+=o,l.cnt++}else for(let a=0;a<r;++a){let s=i[a],o=s>>16&255,d=s>>8&255,c=s&255,h=yd(c,d,o),l=h in n?n[h]:n[h]=Ts();l.rc+=c,l.gc+=d,l.bc+=o,l.cnt++}return n}function wd(i,e,t={}){let{format:n="rgb565",clearAlpha:r=!0,clearAlphaColor:a=0,clearAlphaThreshold:s=0,oneBitAlpha:o=!1}=t;if(!i||!i.buffer)throw new Error("quantize() expected RGBA Uint8Array data");if(!(i instanceof Uint8Array)&&!(i instanceof Uint8ClampedArray))throw new Error("quantize() expected RGBA Uint8Array data");let d=new Uint32Array(i.buffer),c=t.useSqrt!==!1,h=n==="rgba4444",l=k0(d,n),u=l.length,m=u-1,x=new Uint32Array(u+1);for(var _=0,p=0;p<u;++p){let D=l[p];if(D!=null){var f=1/D.cnt;h&&(D.ac*=f),D.rc*=f,D.gc*=f,D.bc*=f,l[_++]=D}}xa(e)/_<.022&&(c=!1);for(var p=0;p<_-1;++p)l[p].fw=p+1,l[p+1].bk=p,c&&(l[p].cnt=Math.sqrt(l[p].cnt));c&&(l[p].cnt=Math.sqrt(l[p].cnt));var y,C,M;for(p=0;p<_;++p){rc(l,p);var v=l[p].err;for(C=++x[0];C>1&&(M=C>>1,!(l[y=x[M]].err<=v));C=M)x[C]=y;x[C]=p}var S=_-e;for(p=0;p<S;){for(var b;;){var w=x[1];if(b=l[w],b.tm>=b.mtm&&l[b.nn].mtm<=b.tm)break;b.mtm==m?w=x[1]=x[x[0]--]:(rc(l,w),b.tm=p);var v=l[w].err;for(C=1;(M=C+C)<=x[0]&&(M<x[0]&&l[x[M]].err>l[x[M+1]].err&&M++,!(v<=l[y=x[M]].err));C=M)x[C]=y;x[C]=w}var R=l[b.nn],F=b.cnt,O=R.cnt,f=1/(F+O);h&&(b.ac=f*(F*b.ac+O*R.ac)),b.rc=f*(F*b.rc+O*R.rc),b.gc=f*(F*b.gc+O*R.gc),b.bc=f*(F*b.bc+O*R.bc),b.cnt+=R.cnt,b.mtm=++p,l[R.bk].fw=R.fw,l[R.fw].bk=R.bk,R.mtm=m}let N=[];var W=0;for(p=0;;++W){let D=aa(Math.round(l[p].rc),0,255),V=aa(Math.round(l[p].gc),0,255),$=aa(Math.round(l[p].bc),0,255),z=255;h&&(z=aa(Math.round(l[p].ac),0,255),o&&(z=z<=(typeof o=="number"?o:127)?0:255),r&&z<=s&&(D=V=$=a,z=0));let q=h?[D,V,$,z]:[D,V,$];if(z0(N,q)||N.push(q),(p=l[p].fw)==0)break}return N}function z0(i,e){for(let t=0;t<i.length;t++){let n=i[t],r=n[0]===e[0]&&n[1]===e[1]&&n[2]===e[2],a=n.length>=4&&e.length>=4?n[3]===e[3]:!0;if(r&&a)return!0}return!1}function Ed(i,e,t="rgb565"){if(!i||!i.buffer)throw new Error("quantize() expected RGBA Uint8Array data");if(!(i instanceof Uint8Array)&&!(i instanceof Uint8ClampedArray))throw new Error("quantize() expected RGBA Uint8Array data");if(e.length>256)throw new Error("applyPalette() only works with 256 colors or less");let n=new Uint32Array(i.buffer),r=n.length,a=t==="rgb444"?4096:65536,s=new Uint8Array(r),o=new Array(a);if(t==="rgba4444")for(let d=0;d<r;d++){let c=n[d],h=c>>24&255,l=c>>16&255,u=c>>8&255,m=c&255,x=Md(m,u,l,h),_=x in o?o[x]:o[x]=G0(m,u,l,h,e);s[d]=_}else{let d=t==="rgb444"?Ad:yd;for(let c=0;c<r;c++){let h=n[c],l=h>>16&255,u=h>>8&255,m=h&255,x=d(m,u,l),_=x in o?o[x]:o[x]=H0(m,u,l,e);s[c]=_}}return s}function G0(i,e,t,n,r){let a=0,s=1e100;for(let o=0;o<r.length;o++){let d=r[o],c=d[3],h=Ti(c-n);if(h>s)continue;let l=d[0];if(h+=Ti(l-i),h>s)continue;let u=d[1];if(h+=Ti(u-e),h>s)continue;let m=d[2];h+=Ti(m-t),!(h>s)&&(s=h,a=o)}return a}function H0(i,e,t,n){let r=0,a=1e100;for(let s=0;s<n.length;s++){let o=n[s],d=o[0],c=Ti(d-i);if(c>a)continue;let h=o[1];if(c+=Ti(h-e),c>a)continue;let l=o[2];c+=Ti(l-t),!(c>a)&&(a=c,r=s)}return r}function Ti(i){return i*i}function Td(i={}){let{initialCapacity:e=4096,auto:t=!0}=i,n=Sd(e),r=5003,a=new Uint8Array(256),s=new Int32Array(r),o=new Int32Array(r),d=!1;return{reset(){n.reset(),d=!1},finish(){n.writeByte(I0.trailer)},bytes(){return n.bytes()},bytesView(){return n.bytesView()},get buffer(){return n.buffer},get stream(){return n},writeHeader:c,writeFrame(h,l,u,m={}){let{transparent:x=!1,transparentIndex:_=0,delay:p=0,palette:f=null,repeat:y=0,colorDepth:C=8,dispose:M=-1}=m,v=!1;if(t?d||(v=!0,c(),d=!0):v=!!m.first,l=Math.max(0,Math.floor(l)),u=Math.max(0,Math.floor(u)),v){if(!f)throw new Error("First frame must include a { palette } option");V0(n,l,u,f,C),ac(n,f),y>=0&&j0(n,y)}let S=Math.round(p/10);W0(n,M,S,x,_);let b=!!f&&!v;q0(n,l,u,b?f:null),b&&ac(n,f),X0(n,h,l,u,C,a,s,o)}};function c(){Cd(n,"GIF89a")}}function W0(i,e,t,n,r){i.writeByte(33),i.writeByte(249),i.writeByte(4),r<0&&(r=0,n=!1);var a,s;n?(a=1,s=2):(a=0,s=0),e>=0&&(s=e&7),s<<=2,i.writeByte(0|s|0|a),pi(i,t),i.writeByte(r||0),i.writeByte(0)}function V0(i,e,t,n,r=8){let a=1,s=0,o=Xo(n.length)-1,d=a<<7|r-1<<4|s<<3|o;pi(i,e),pi(i,t),i.writeBytes([d,0,0])}function j0(i,e){i.writeByte(33),i.writeByte(255),i.writeByte(11),Cd(i,"NETSCAPE2.0"),i.writeByte(3),i.writeByte(1),pi(i,e),i.writeByte(0)}function ac(i,e){let t=1<<Xo(e.length);for(let n=0;n<t;n++){let r=[0,0,0];n<e.length&&(r=e[n]),i.writeByte(r[0]),i.writeByte(r[1]),i.writeByte(r[2])}}function q0(i,e,t,n){if(i.writeByte(44),pi(i,0),pi(i,0),pi(i,e),pi(i,t),n){let r=0,a=0,s=Xo(n.length)-1;i.writeByte(128|r|a|0|s)}else i.writeByte(0)}function X0(i,e,t,n,r=8,a,s,o){B0(t,n,e,r,i,a,s,o)}function pi(i,e){i.writeByte(e&255),i.writeByte(e>>8&255)}function Cd(i,e){for(var t=0;t<e.length;t++)i.writeByte(e.charCodeAt(t))}function Xo(i){return Math.max(Math.ceil(Math.log2(i)),1)}const Mn=200,ht=Math.PI/180;function pt(i,e,t){return i+(e-i)*t}function Ji(i,e,t){return{pelvisOffsetX:pt(i.pelvisOffsetX??0,e.pelvisOffsetX??0,t),pelvisOffsetY:pt(i.pelvisOffsetY,e.pelvisOffsetY,t),pelvisOffsetZ:pt(i.pelvisOffsetZ??0,e.pelvisOffsetZ??0,t),pelvisPitch:pt(i.pelvisPitch??0,e.pelvisPitch??0,t),pelvisRoll:pt(i.pelvisRoll??0,e.pelvisRoll??0,t),torsoPitch:pt(i.torsoPitch,e.torsoPitch,t),torsoTwist:pt(i.torsoTwist,e.torsoTwist,t),torsoRoll:pt(i.torsoRoll,e.torsoRoll,t),headPitch:pt(i.headPitch,e.headPitch,t),leftArmLift:pt(i.leftArmLift,e.leftArmLift,t),rightArmLift:pt(i.rightArmLift,e.rightArmLift,t),leftArmOut:pt(i.leftArmOut,e.leftArmOut,t),rightArmOut:pt(i.rightArmOut,e.rightArmOut,t),leftArmRot:pt(i.leftArmRot??0,e.leftArmRot??0,t),rightArmRot:pt(i.rightArmRot??0,e.rightArmRot??0,t),leftElbowFlex:pt(i.leftElbowFlex,e.leftElbowFlex,t),rightElbowFlex:pt(i.rightElbowFlex,e.rightElbowFlex,t),leftWristRot:pt(i.leftWristRot??0,e.leftWristRot??0,t),rightWristRot:pt(i.rightWristRot??0,e.rightWristRot??0,t),leftHipFlex:pt(i.leftHipFlex,e.leftHipFlex,t),rightHipFlex:pt(i.rightHipFlex,e.rightHipFlex,t),leftHipOut:pt(i.leftHipOut,e.leftHipOut,t),rightHipOut:pt(i.rightHipOut,e.rightHipOut,t),leftHipRot:pt(i.leftHipRot??0,e.leftHipRot??0,t),rightHipRot:pt(i.rightHipRot??0,e.rightHipRot??0,t),leftKneeFlex:pt(i.leftKneeFlex,e.leftKneeFlex,t),rightKneeFlex:pt(i.rightKneeFlex,e.rightKneeFlex,t),leftAnkleFlex:pt(i.leftAnkleFlex??0,e.leftAnkleFlex??0,t),rightAnkleFlex:pt(i.rightAnkleFlex??0,e.rightAnkleFlex??0,t)}}function sc(i="medium"){switch(i){case"light":return{radiusScale:.72,thickScale:.72,extraOuterPlates:0};case"heavy":return{radiusScale:1.24,thickScale:1.22,extraOuterPlates:1};case"xl":return{radiusScale:1.42,thickScale:1.35,extraOuterPlates:2};case"medium":default:return{radiusScale:1,thickScale:1,extraOuterPlates:0}}}function ci(i,e,t,n=20){const r=t/2,a=[],s=6;for(let d=0;d<=s;d++){const c=d/s*(Math.PI/2);a.push(new $e(Math.sin(c)*e,-r-Math.cos(c)*e))}a.push(new $e((e+i)*.52,0));for(let d=0;d<=s;d++){const c=d/s*(Math.PI/2);a.push(new $e(Math.cos(c)*i,r+Math.sin(c)*i))}const o=new Ba(a,n);return o.computeVertexNormals(),o}class Cn{constructor(e,t=320){lt(this,"canvas");lt(this,"outCanvas");lt(this,"outCtx");lt(this,"renderer");lt(this,"scene");lt(this,"camera");lt(this,"athlete");lt(this,"propMat");lt(this,"propBarbell");lt(this,"barbellInnerPlates",[]);lt(this,"barbellOuterPlates1",[]);lt(this,"barbellOuterPlates2",[]);lt(this,"propGobletDumbbell");lt(this,"propKettlebell");lt(this,"kbBody");lt(this,"propPlate");lt(this,"plateDisc");lt(this,"propBoxGroup");lt(this,"propBoxMesh");lt(this,"propBoxHighlight");lt(this,"benchRig");lt(this,"propPullupBar");lt(this,"propAbWheel");lt(this,"propCableTower");lt(this,"cablePulleyWheel");lt(this,"cableBoom");lt(this,"cableFootPlate");lt(this,"cableLineMesh");lt(this,"cableHandleGroup");lt(this,"jumpRopeSegments",[]);lt(this,"jumpRopeGroup");lt(this,"miniBandMesh");lt(this,"highlightStationActive",!1);lt(this,"cachedBenchAnchor",null);this.canvas=e,this.outCanvas=document.createElement("canvas"),this.outCanvas.width=Mn,this.outCanvas.height=Mn;const n=this.outCanvas.getContext("2d",{willReadFrequently:!0});if(!n)throw new Error("No se pudo inicializar el lienzo 2D para exportar GIF.");this.outCtx=n,this.renderer=new N0({canvas:this.canvas,antialias:!0,preserveDrawingBuffer:!0,alpha:!1}),this.renderer.setSize(t,t,!1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Pc,this.renderer.toneMapping=Do,this.renderer.toneMappingExposure=1.12,this.scene=new gh,this.scene.background=new gt(1054759),this.camera=new An(34,1,.1,100);const r=new Oh(14742270,1976635,1.05);this.scene.add(r);const a=new Ms(16774635,1.85);a.position.set(2.4,4.2,3.4),a.castShadow=!0,a.shadow.mapSize.set(512,512),a.shadow.camera.near=.5,a.shadow.camera.far=14,a.shadow.camera.left=-2.8,a.shadow.camera.right=2.8,a.shadow.camera.top=3.4,a.shadow.camera.bottom=-1.6,a.shadow.bias=-.001,this.scene.add(a);const s=new Ms(9684477,.85);s.position.set(-3,2.2,1.8),this.scene.add(s);const o=new Ms(16708551,.95);o.position.set(0,2.8,-3.2),this.scene.add(o);const d=new Be(new Wo(2.35,48),new Kt({color:1515571,roughness:.92,metalness:.04}));d.rotation.x=-Math.PI/2,d.receiveShadow=!0,this.scene.add(d);const c=new Be(new xr(1.48,1.52,48),new Mo({color:3359061,side:En}));c.rotation.x=-Math.PI/2,c.position.y=.002,this.scene.add(c);const h=new Kt({color:9741240,roughness:.46,metalness:.12}),l=new Kt({color:15680580,roughness:.42,metalness:.04}),u=new Kt({color:12131356,roughness:.5,metalness:.05}),m=new Kt({color:14870768,roughness:.48,metalness:.06}),x=new Kt({color:988970,roughness:.75,metalness:.05}),_=new Kt({color:13358561,roughness:.25,metalness:.85}),p=new Kt({color:4674921,roughness:.45,metalness:.65}),f=new Kt({color:1976635,roughness:.55,metalness:.25}),y=new Kt({color:988970,roughness:.62,metalness:.08}),C=new Kt({color:1976635,roughness:.5,metalness:.2}),M=new Kt({color:16347926,roughness:.42,metalness:.12}),v=new Kt({color:3718648,roughness:.3,metalness:.7}),S=new Kt({color:2282478,roughness:.35,metalness:.2}),b=new Kt({color:1096065,roughness:.45,metalness:.08}),w=new Mo({color:2282478,side:En}),R=new Kt({color:1976635,roughness:.85,metalness:.05}),F=new Kt({color:14427686,roughness:.35,metalness:.08}),O=()=>{const Ie=new St,ge=new Be(new Ft(.014,.014,.24,12),_);ge.rotation.z=Math.PI/2,Ie.add(ge);const I=[],Ze=[];for(const ke of[-1,1]){const Ve=new Be(new Ft(.055,.055,.032,16),f);Ve.rotation.z=Math.PI/2,Ve.position.x=ke*.072,Ve.castShadow=!0,Ie.add(Ve),I.push(Ve);const he=new Be(new Ft(.052,.052,.026,16),M);he.rotation.z=Math.PI/2,he.position.x=ke*.104,he.castShadow=!0,he.visible=!1,Ie.add(he),Ze.push(he)}return{group:Ie,innerPlates:I,outerPlates:Ze}},N=()=>{const ge=new St,I=new Be(new Ft(.015,.015,1.42,14),_);I.rotation.z=Math.PI/2,I.castShadow=!0,ge.add(I);for(const Ze of[-1,1]){const ke=new Be(new Ft(.026,.026,.024,14),_);ke.rotation.z=Math.PI/2,ke.position.x=Ze*.44,ge.add(ke);const Ve=new Be(new Ft(.145,.145,.038,22),f);Ve.rotation.z=Math.PI/2,Ve.position.x=Ze*.485,Ve.castShadow=!0,ge.add(Ve),this.barbellInnerPlates.push(Ve);const he=new Be(new Ft(.145,.145,.034,22),M);he.rotation.z=Math.PI/2,he.position.x=Ze*.53,he.castShadow=!0,he.visible=!1,ge.add(he),this.barbellOuterPlates1.push(he);const Je=new Be(new Ft(.142,.142,.032,22),f);Je.rotation.z=Math.PI/2,Je.position.x=Ze*.572,Je.castShadow=!0,Je.visible=!1,ge.add(Je),this.barbellOuterPlates2.push(Je)}return ge},W=()=>{const Ie=new St,ge=new Be(new Nn(.088,18,14),f);ge.scale.set(1,.92,1),ge.position.y=-.095,ge.castShadow=!0,Ie.add(ge);const I=new Be(new jo(.052,.014,10,20,Math.PI),_);return I.position.y=-.01,Ie.add(I),{group:Ie,body:ge}},D=()=>{const Ie=new St,ge=new Be(new Ft(.135,.135,.034,24),f);ge.rotation.x=Math.PI/2,ge.castShadow=!0,Ie.add(ge);const I=new Be(new Ft(.042,.042,.038,16),M);return I.rotation.x=Math.PI/2,Ie.add(I),{group:Ie,disc:ge}},V=()=>{const Ie=new St,ge=new St;Ie.add(ge);const I=new Be(new Ht(.06,.04,.98),p);I.position.set(0,.34,0),ge.add(I);for(const P of[-.42,.42]){const A=new Be(new Ht(.055,.35,.055),p);A.position.set(0,.175,P),A.castShadow=!0,ge.add(A);const K=new Be(new Ht(.38,.028,.075),f);K.position.set(0,.014,P),ge.add(K)}const Ze=new St;Ze.position.set(0,.395,0),Ie.add(Ze);const ke=new Be(new Ht(.34,.065,.38),y);ke.position.set(0,0,-.37),ke.castShadow=!0,ke.receiveShadow=!0,Ze.add(ke);const Ve=new St;Ve.position.set(0,0,-.16),Ze.add(Ve);const he=new Be(new Ft(.02,.02,.22,12),M);he.rotation.z=Math.PI/2,he.position.set(0,-.02,0),Ve.add(he);const Je=new Be(new Ht(.34,.065,.74),y);Je.position.set(0,0,.38),Je.castShadow=!0,Je.receiveShadow=!0,Ve.add(Je);const Oe=new Be(new Ht(.05,.035,.68),C);Oe.position.set(0,-.04,.36),Ve.add(Oe);const be=new Be(new xr(.66,.71,36),w);return be.rotation.x=-Math.PI/2,be.position.y=.005,be.visible=!1,Ie.add(be),{root:Ie,legsGroup:ge,topGroup:Ze,seatPad:ke,backrestPivot:Ve,highlightRing:be}},$=()=>{const Ie=new St,ge=2.18,I=.62;for(const ke of[-1,1]){const Ve=new Be(new Ft(.028,.032,ge,14),p);Ve.position.set(ke*I,ge/2,0),Ve.castShadow=!0,Ie.add(Ve);const he=new Be(new Ht(.12,.03,.65),f);he.position.set(ke*I,.015,0),Ie.add(he)}const Ze=new Be(new Ft(.02,.02,I*2+.08,16),_);return Ze.rotation.z=Math.PI/2,Ze.position.set(0,ge,0),Ze.castShadow=!0,Ie.add(Ze),Ie},z=()=>{const Ie=new St,ge=new Be(new Ft(.014,.014,.32,12),_);ge.rotation.z=Math.PI/2,Ie.add(ge);const I=new Be(new Ft(.095,.095,.042,24),f);I.rotation.z=Math.PI/2,I.castShadow=!0,Ie.add(I);const Ze=new Be(new Ft(.058,.058,.046,20),M);return Ze.rotation.z=Math.PI/2,Ie.add(Ze),Ie},q=new St,B=new St;B.position.set(0,.92,0),q.add(B);const L=new Be(ci(.145,.148,.14,24),l);L.scale.set(1.16,1,.78),L.position.y=.01,L.castShadow=!0,B.add(L);const X=new Be(new Ft(.144,.148,.042,24),u);X.scale.set(1.16,1,.78),X.position.y=.095,X.castShadow=!0,B.add(X);const Y=new St;Y.position.set(0,.1,0),B.add(Y);const G=new Be(ci(.145,.132,.16,24),h);G.scale.set(1.12,1,.72),G.position.y=.08,G.castShadow=!0,Y.add(G);const H=new St;H.position.set(0,.14,0),Y.add(H);const ie=[new $e(.001,0),new $e(.132,.01),new $e(.15,.08),new $e(.172,.175),new $e(.165,.22),new $e(.125,.252),new $e(.058,.282),new $e(.001,.285)],de=new Ba(ie,26);de.computeVertexNormals();const fe=new Be(de,h);fe.scale.set(1.2,1,.74),fe.castShadow=!0,H.add(fe);const le=new St;le.position.set(0,.275,.008),H.add(le);const Re=new Be(ci(.047,.055,.062,18),h);Re.position.y=.038,Re.castShadow=!0,le.add(Re);const Te=new St;Te.position.set(0,.078,.008),le.add(Te);const Pe=new Be(new Nn(.1,24,20),h);Pe.scale.set(.86,1.08,.96),Pe.position.y=.1,Pe.castShadow=!0,Te.add(Pe);const Ye=new Be(new Nn(.066,18,14),h);Ye.scale.set(.82,.85,.92),Ye.position.set(0,.046,.022),Ye.castShadow=!0,Te.add(Ye);const rt=Ie=>{const ge=new St;ge.position.set(Ie*.205,.215,0),H.add(ge);const I=new Be(new Nn(.058,16,14),h);I.scale.set(.95,1.08,.92),I.castShadow=!0,ge.add(I);const Ze=new Be(ci(.052,.041,.22,18),h);Ze.position.y=-.135,Ze.castShadow=!0,ge.add(Ze);const ke=new St;ke.position.set(0,-.275,0),ge.add(ke);const Ve=new Be(new Nn(.041,14,12),h);Ve.castShadow=!0,ke.add(Ve);const he=new Be(ci(.042,.029,.2,18),h);he.position.y=-.12,he.castShadow=!0,ke.add(he);const Je=new St;Je.position.set(0,-.245,0),ke.add(Je);const Oe=new Be(new Da(.026,.055,6,12),h);Oe.scale.set(.68,1,1.15),Oe.position.y=-.042,Oe.castShadow=!0,Je.add(Oe);const be=new Be(new Nn(.054,16,14),F);be.scale.set(.95,1.18,1.02),be.position.y=-.045,be.visible=!1,be.castShadow=!0,Je.add(be);const P=O();P.group.position.set(0,-.055,.015),P.group.rotation.y=Math.PI/2,P.group.visible=!1,Je.add(P.group);const A=new St;A.position.set(0,-.048,.01),A.visible=!1;const K=new Be(new Ft(.013,.016,.14,12),M);K.rotation.z=Math.PI/2,K.position.x=Ie*.04,A.add(K);const me=new St;return me.position.set(Ie*.115,0,0),A.add(me),Je.add(A),{shoulder:ge,elbow:ke,wrist:Je,hand:Oe,glove:be,dumbbell:P,ropeHandle:A,ropeTip:me}},ze=Ie=>{const ge=new St;ge.position.set(Ie*.102,-.03,0),B.add(ge);const I=new Be(ci(.088,.084,.14,20),l);I.position.y=-.08,I.castShadow=!0,ge.add(I);const Ze=new Be(ci(.074,.054,.23,20),h);Ze.position.y=-.275,Ze.castShadow=!0,ge.add(Ze);const ke=new St;ke.position.set(0,-.43,0),ge.add(ke);const Ve=new Be(new Nn(.054,16,14),h);Ve.castShadow=!0,ke.add(Ve);const he=new Be(ci(.058,.036,.31,20),h);he.position.y=-.195,he.castShadow=!0,ke.add(he);const Je=new St;Je.position.set(0,-.39,0),ke.add(Je);const Oe=new Be(new Da(.04,.105,8,12),m);Oe.rotation.x=Math.PI/2,Oe.position.set(0,-.025,.042),Oe.scale.set(1.02,1,.85),Oe.castShadow=!0,Je.add(Oe);const be=new Be(new Ht(.084,.02,.185),x);return be.position.set(0,-.048,.042),be.castShadow=!0,Je.add(be),{hip:ge,knee:ke,ankle:Je,sole:be}};this.athlete={root:q,pelvis:B,spine:Y,chest:H,neck:le,head:Te,leftArm:rt(1),rightArm:rt(-1),leftLeg:ze(1),rightLeg:ze(-1)},this.scene.add(this.athlete.root),this.propMat=new Be(new Ht(.92,.024,1.98),R),this.propMat.position.set(0,.012,0),this.propMat.receiveShadow=!0,this.scene.add(this.propMat),this.propBarbell=N(),this.scene.add(this.propBarbell),this.propGobletDumbbell=O(),this.propGobletDumbbell.group.visible=!1,this.scene.add(this.propGobletDumbbell.group);const ft=W();this.propKettlebell=ft.group,this.kbBody=ft.body,this.scene.add(this.propKettlebell);const et=D();this.propPlate=et.group,this.plateDisc=et.disc,this.scene.add(this.propPlate),this.propBoxGroup=new St,this.propBoxMesh=new Be(new Ht(.66,.38,.54),new Kt({color:3359061,roughness:.72,metalness:.1})),this.propBoxMesh.position.set(0,.19,0),this.propBoxMesh.castShadow=!0,this.propBoxMesh.receiveShadow=!0,this.propBoxGroup.add(this.propBoxMesh),this.propBoxHighlight=new Be(new xr(.46,.51,32),w),this.propBoxHighlight.rotation.x=-Math.PI/2,this.propBoxHighlight.position.y=.005,this.propBoxHighlight.visible=!1,this.propBoxGroup.add(this.propBoxHighlight),this.scene.add(this.propBoxGroup),this.benchRig=V(),this.scene.add(this.benchRig.root),this.propPullupBar=$(),this.scene.add(this.propPullupBar),this.propAbWheel=z(),this.scene.add(this.propAbWheel),this.propCableTower=new St;const Ut=new Be(new Ht(.46,.04,.52),f);Ut.position.set(0,.02,0),this.propCableTower.add(Ut);const xt=new Be(new Ht(.11,2.22,.11),p);xt.position.set(0,1.11,0),xt.castShadow=!0,this.propCableTower.add(xt);const ue=new Be(new Ht(.28,.75,.14),f);ue.position.set(0,.48,-.02),this.propCableTower.add(ue),this.cableBoom=new Be(new Ht(.09,.07,.52),p),this.cableBoom.position.set(0,2.18,-.2),this.propCableTower.add(this.cableBoom),this.cableFootPlate=new Be(new Ht(.42,.18,.05),f),this.cableFootPlate.position.set(0,.11,-.22),this.cableFootPlate.rotation.x=-.22,this.propCableTower.add(this.cableFootPlate),this.cablePulleyWheel=new Be(new Ft(.065,.065,.035,18),M),this.cablePulleyWheel.rotation.z=Math.PI/2,this.propCableTower.add(this.cablePulleyWheel),this.scene.add(this.propCableTower),this.cableLineMesh=new Be(new Ft(.008,.008,1,8),v),this.scene.add(this.cableLineMesh),this.cableHandleGroup=new St;const Ue=new Be(new Ft(.015,.015,.42,12),_);Ue.rotation.z=Math.PI/2,this.cableHandleGroup.add(Ue);const at=new Be(new Nn(.026,12,10),M);this.cableHandleGroup.add(at),this.scene.add(this.cableHandleGroup),this.jumpRopeGroup=new St,this.jumpRopeGroup.visible=!1;for(let Ie=0;Ie<22;Ie++){const ge=new Be(new Ft(.0085,.0085,1,8),S);this.jumpRopeGroup.add(ge),this.jumpRopeSegments.push(ge)}this.scene.add(this.jumpRopeGroup),this.miniBandMesh=new Be(new Ft(.055,.055,1,12),b),this.miniBandMesh.scale.set(1,1,.38),this.miniBandMesh.visible=!1,this.scene.add(this.miniBandMesh)}setHighlightStation(e){this.highlightStationActive=e}applyDumbbellSize(e,t){const n=sc(t);for(const a of e.innerPlates)a.scale.set(n.radiusScale,n.thickScale,n.radiusScale);const r=n.extraOuterPlates>=1;for(const a of e.outerPlates)if(a.visible=r,r){const s=t==="xl"?1.15:.96;a.scale.set(n.radiusScale*s,n.thickScale,n.radiusScale*s)}}applyBarbellAndFreeWeightSizes(e){const t=sc(e);for(const n of this.barbellInnerPlates)n.scale.set(t.radiusScale,t.thickScale,t.radiusScale);for(const n of this.barbellOuterPlates1)n.visible=t.extraOuterPlates>=1,n.scale.set(t.radiusScale*.96,t.thickScale,t.radiusScale*.96);for(const n of this.barbellOuterPlates2)n.visible=t.extraOuterPlates>=2,n.scale.set(t.radiusScale*.92,t.thickScale,t.radiusScale*.92);this.kbBody.scale.set(t.radiusScale,t.radiusScale*.92,t.radiusScale),this.plateDisc.scale.set(t.radiusScale,t.thickScale,t.radiusScale)}getPostureBase(e){switch(e){case"supine":return{y:.12,z:-.18,pitchRad:-1.52,rollRad:0,rootYawRad:Math.PI/2};case"prone":return{y:.11,z:0,pitchRad:1.54,rollRad:0,rootYawRad:Math.PI/2};case"plank":return{y:.56,z:-.1,pitchRad:1.38,rollRad:0,rootYawRad:Math.PI/2};case"side_plank":return{y:.36,z:0,pitchRad:0,rollRad:-78*ht,rootYawRad:0};case"quadruped":return{y:.48,z:-.16,pitchRad:1.5,rollRad:0,rootYawRad:Math.PI/2};case"kneeling":return{y:.5,z:-.22,pitchRad:0,rollRad:0,rootYawRad:Math.PI/2};case"seated_row":case"seated":return{y:.16,z:-.34,pitchRad:0,rollRad:0,rootYawRad:0};case"seated_bench":return{y:.48,z:-.1,pitchRad:0,rollRad:0,rootYawRad:0};case"hanging":return{y:1.24,z:0,pitchRad:0,rollRad:0,rootYawRad:0};case"standing":default:return{y:.92,z:0,pitchRad:0,rollRad:0,rootYawRad:0}}}static isFloorPosture(e){return e==="supine"||e==="prone"||e==="plank"||e==="side_plank"||e==="quadruped"||e==="kneeling"||e==="seated_row"||e==="seated"}static getCameraTargetY(e){return e==="hanging"?1.18:e==="seated_bench"?.78:Cn.isFloorPosture(e)?.38:.95}static getPresetOrbit(e,t){const n=Cn.isFloorPosture(t),a=t==="hanging"?3.65:n?2.75:3.25;switch(e){case"front":return{yaw:0,pitch:n?.24:.12,distance:a};case"side":return{yaw:n?.12:Math.PI/2-.05,pitch:n?.2:.1,distance:a};case"low_side":return{yaw:.72,pitch:.2,distance:n?2.85:3.1};case"overhead":return{yaw:.24,pitch:1.05,distance:3.15};case"three_quarter":default:return{yaw:.56,pitch:n?.26:.15,distance:a}}}applyCamera(e){const t=Cn.getCameraTargetY(e.posture),n=Cn.getPresetOrbit(e.camera,e.posture),r=e.orbitYaw??n.yaw,a=Math.max(-.05,Math.min(1.38,e.orbitPitch??n.pitch)),s=Math.max(1.6,Math.min(5.2,e.orbitDistance??n.distance)),o=Math.cos(a),d=s*o*Math.sin(r),c=t+s*Math.sin(a),h=s*o*Math.cos(r);this.camera.position.set(d,Math.max(.18,c),h),this.camera.lookAt(0,t,0)}setBenchElevationAndPose(e,t,n,r,a){const o=Math.max(.16,Math.min(.85,r))-.0325,d=Math.max(.32,o/.395);this.benchRig.root.position.set(e,0,t),this.benchRig.root.rotation.y=n,this.benchRig.legsGroup.scale.set(1,d,1),this.benchRig.topGroup.position.set(0,o,0),this.benchRig.backrestPivot.rotation.x=-Math.max(-20,Math.min(85,a))*ht,this.benchRig.highlightRing.visible=this.highlightStationActive}applyAutoGround(e,t,n){const r=In(e);if(e.autoGround===!1||e.posture==="hanging"||r.station==="pullup_bar"||n&&(r.benchConfig.support==="full_back"||r.benchConfig.support==="chest_prone"||r.benchConfig.support==="hips_prone"))return;const s=this.athlete;s.root.updateMatrixWorld(!0);const o=[{obj:s.leftLeg.sole,radius:.012},{obj:s.rightLeg.sole,radius:.012},{obj:s.leftLeg.knee,radius:.052},{obj:s.rightLeg.knee,radius:.052},{obj:s.leftArm.elbow,radius:.042},{obj:s.rightArm.elbow,radius:.042},{obj:s.leftArm.hand,radius:.032},{obj:s.rightArm.hand,radius:.032},{obj:s.pelvis,radius:.11}],d=new j;let c=1/0;for(const l of o){l.obj.getWorldPosition(d);const u=d.y-l.radius;u<c&&(c=u)}if(!Number.isFinite(c))return;const h=t?.024:.002;c<h?s.root.position.y+=h-c:!n&&Cn.isFloorPosture(e.posture)&&c>h+.01&&c<h+.35&&(s.root.position.y-=c-h)}updateSceneEquipmentAndProps(e,t,n){const r=In(e),a=this.athlete;a.root.updateMatrixWorld(!0);const s=r.station==="bench",o=r.station==="box",d=r.station==="mat",c=r.station==="pullup_bar"||e.posture==="hanging",h=r.load==="cable_low"||r.load==="cable_mid"||r.load==="cable_high";if(this.propMat.visible=d,d){const N=Math.abs(Math.sin(t))>.5||e.posture==="side_plank";this.propMat.rotation.y=(N?Math.PI/2:0)+r.stationOffset.yawDeg*ht,this.propMat.position.set(r.stationOffset.x,.012,r.stationOffset.z)}this.propPullupBar.visible=c,c&&(this.propPullupBar.position.set(r.stationOffset.x,Math.max(-.25,r.stationOffset.y),r.stationOffset.z),this.propPullupBar.rotation.y=r.stationOffset.yawDeg*ht);const l=new j,u=new j,m=new j,x=new j,_=new j,p=new j,f=new j,y=new j,C=new j,M=new j,v=new j,S=new j;a.leftArm.hand.getWorldPosition(l),a.rightArm.hand.getWorldPosition(u),a.leftArm.elbow.getWorldPosition(m),a.rightArm.elbow.getWorldPosition(x),a.leftLeg.knee.getWorldPosition(_),a.rightLeg.knee.getWorldPosition(p),a.leftLeg.sole.getWorldPosition(f),a.rightLeg.sole.getWorldPosition(y),a.leftLeg.ankle.getWorldPosition(C),a.rightLeg.ankle.getWorldPosition(M),a.chest.getWorldPosition(v),a.pelvis.getWorldPosition(S);const b=l.clone().add(u).multiplyScalar(.5);if(this.propBoxGroup.visible=o,o){const N=Math.max(.16,.38+r.stationOffset.y),W=N/.38;this.propBoxMesh.scale.set(1,W,1),this.propBoxMesh.position.y=N*.5;const D=r.benchConfig.support==="hands_behind"?-.34:.22,V=r.benchConfig.orientation==="longitudinal"?Math.PI/2:0;this.propBoxGroup.position.set(r.stationOffset.x,0,D+r.stationOffset.z),this.propBoxGroup.rotation.y=V+r.stationOffset.yawDeg*ht,this.propBoxHighlight.visible=this.highlightStationActive}if(this.benchRig.root.visible=s,s){const{orientation:N,inclineDeg:W,support:D}=r.benchConfig,V=Math.abs(Math.sin(t))>.5;let $=0;N==="longitudinal"?V?$=e.posture==="supine"?-Math.PI/2:Math.PI/2:$=Math.PI:$=V?0:Math.PI/2;const z=[e.posture,N,D,W,e.poseA.torsoPitch.toFixed(1),e.poseA.pelvisOffsetY.toFixed(2),e.poseA.leftArmLift.toFixed(1),e.poseA.rightArmLift.toFixed(1),e.poseA.leftElbowFlex.toFixed(1),e.poseA.rightElbowFlex.toFixed(1),e.poseA.leftHipFlex.toFixed(1),e.poseA.rightHipFlex.toFixed(1),e.poseA.leftKneeFlex.toFixed(1),e.poseA.rightKneeFlex.toFixed(1)].join("|");if(!this.cachedBenchAnchor||this.cachedBenchAnchor.key!==z){let Y=0,G=0,H=.425;switch(D){case"seat":{Y=S.x,G=S.z-(V?0:.14),H=Math.max(.24,S.y-.085),N==="longitudinal"&&!V&&(G=S.z-.34);break}case"full_back":{e.posture==="supine"?(Y=S.x+.32,G=S.z,H=Math.max(.24,S.y-.09)):(Y=S.x,G=S.z-.28,H=.42);break}case"upper_back":{Y=v.x-(e.posture==="supine"?.08:0),G=v.z,H=Math.max(.24,v.y-.08);break}case"chest_prone":{Y=S.x-.24,G=S.z,H=Math.max(.24,S.y-.08);break}case"hips_prone":{Y=S.x,G=S.z,H=Math.max(.24,S.y-.09);break}case"hand_and_knee":{const ie=Math.abs(e.poseB.leftArmLift-e.poseA.leftArmLift)+Math.abs(e.poseB.leftElbowFlex-e.poseA.leftElbowFlex),de=Math.abs(e.poseB.rightArmLift-e.poseA.rightArmLift)+Math.abs(e.poseB.rightElbowFlex-e.poseA.rightElbowFlex),fe=ie<=de,le=fe?l:u,Re=fe?_:p;Y=(le.x+Re.x)*.5,G=(le.z+Re.z)*.5,H=Math.max(.22,Math.min(le.y,Re.y)-.03);break}case"forearms":{Y=(m.x+x.x+l.x+u.x)*.25,G=(m.z+x.z+l.z+u.z)*.25;const ie=Math.min(m.y,x.y,l.y,u.y);H=Math.max(.22,ie-.036);break}case"hands":case"hands_front":{const ie=Math.abs(e.poseB.leftArmLift-e.poseA.leftArmLift)+Math.abs(e.poseB.leftElbowFlex-e.poseA.leftElbowFlex),de=Math.abs(e.poseB.rightArmLift-e.poseA.rightArmLift)+Math.abs(e.poseB.rightElbowFlex-e.poseA.rightElbowFlex);if(Math.abs(ie-de)>15){const fe=ie<de?l:u;Y=fe.x,G=fe.z,H=Math.max(.2,fe.y-.032)}else Y=b.x,G=b.z,H=Math.max(.2,Math.min(l.y,u.y)-.032);break}case"hands_behind":{Y=b.x,G=b.z-.08,H=Math.max(.22,Math.min(l.y,u.y)-.025);break}case"rear_foot":{const ie=f.y>=y.y?f:y;Y=ie.x,G=ie.z,H=Math.max(.2,ie.y-.015);break}case"both_feet":{Y=(f.x+y.x)*.5,G=(f.z+y.z)*.5,H=Math.max(.2,Math.min(f.y,y.y)-.015);break}case"step_top":{Y=0,G=.18,H=.36;break}default:{Y=0,G=-.22,H=.42;break}}this.cachedBenchAnchor={key:z,x:Y,z:G,rotY:$,topY:H}}const q=this.cachedBenchAnchor.x+r.stationOffset.x,B=this.cachedBenchAnchor.z+r.stationOffset.z,L=this.cachedBenchAnchor.topY+r.stationOffset.y,X=this.cachedBenchAnchor.rotY+r.stationOffset.yawDeg*ht;this.setBenchElevationAndPose(q,B,X,L,W)}this.applyBarbellAndFreeWeightSizes(r.weightSize),this.applyDumbbellSize(a.leftArm.dumbbell,r.weightSize),this.applyDumbbellSize(a.rightArm.dumbbell,r.weightSize),this.applyDumbbellSize(this.propGobletDumbbell,r.weightSize);const w=r.load==="gloves",R=r.load==="jump_rope",F=r.load==="dumbbells";if(a.leftArm.hand.visible=!w,a.rightArm.hand.visible=!w,a.leftArm.glove.visible=w,a.rightArm.glove.visible=w,a.leftArm.dumbbell.group.visible=F&&(r.loadPlacement==="both_hands"||r.loadPlacement==="left_hand"),a.rightArm.dumbbell.group.visible=F&&(r.loadPlacement==="both_hands"||r.loadPlacement==="right_hand"),this.propGobletDumbbell.group.visible=F&&(r.loadPlacement==="goblet"||r.loadPlacement==="hips"),this.propGobletDumbbell.group.visible&&(r.loadPlacement==="hips"?(this.propGobletDumbbell.group.position.copy(S),this.propGobletDumbbell.group.position.y+=.13,this.propGobletDumbbell.group.rotation.set(0,t,0)):(this.propGobletDumbbell.group.position.copy(b),this.propGobletDumbbell.group.rotation.set(0,0,Math.PI/2))),this.propBarbell.visible=r.load==="barbell",this.propBarbell.visible)if(r.loadPlacement==="back_rack"){const N=new j;a.neck.getWorldPosition(N);const W=new j(-Math.sin(t)*.08,-.02,-Math.cos(t)*.08);this.propBarbell.position.copy(N).add(W),this.propBarbell.rotation.set(0,t,0)}else r.loadPlacement==="hips"?(this.propBarbell.position.copy(S),this.propBarbell.position.y+=.14,e.posture!=="supine"&&(this.propBarbell.position.z+=.12),this.propBarbell.rotation.set(0,t,0)):(this.propBarbell.position.copy(b),this.propBarbell.position.y+=.01,this.propBarbell.rotation.set(0,t,0));if(this.propKettlebell.visible=r.load==="kettlebell",this.propKettlebell.visible&&(r.loadPlacement==="left_hand"?(this.propKettlebell.position.copy(l),this.propKettlebell.position.y-=.02):r.loadPlacement==="right_hand"?(this.propKettlebell.position.copy(u),this.propKettlebell.position.y-=.02):r.loadPlacement==="hips"?(this.propKettlebell.position.copy(S),this.propKettlebell.position.y+=.18):(this.propKettlebell.position.copy(b),this.propKettlebell.position.y-=r.loadPlacement==="goblet"?-.04:.02),this.propKettlebell.rotation.set(0,t,0)),this.propPlate.visible=r.load==="plate",this.propPlate.visible&&(r.loadPlacement==="hips"?(this.propPlate.position.copy(S),this.propPlate.position.y+=.13,this.propPlate.rotation.set(Math.PI/2,t,0)):r.loadPlacement==="left_hand"?(this.propPlate.position.copy(l),this.propPlate.rotation.set(0,t,0)):r.loadPlacement==="right_hand"?(this.propPlate.position.copy(u),this.propPlate.rotation.set(0,t,0)):(this.propPlate.position.copy(b),this.propPlate.rotation.set(0,t,0))),this.propAbWheel.visible=r.load==="ab_wheel",this.propAbWheel.visible&&(this.propAbWheel.position.copy(b),this.propAbWheel.position.y=Math.max(.11,b.y-.02),this.propAbWheel.rotation.y=t),this.propCableTower.visible=h,this.cableLineMesh.visible=h,this.cableHandleGroup.visible=h,h){const N=r.station==="none",W=N?r.stationOffset.x:0,D=N?r.stationOffset.z:0;this.propCableTower.rotation.y=N?r.stationOffset.yawDeg*ht:0,r.load==="cable_low"?(this.propCableTower.position.set(W,0,.88+D),this.cablePulleyWheel.position.set(0,.24,-.09),this.cableBoom.visible=!1,this.cableFootPlate.visible=e.posture==="seated_row"||e.posture==="seated"):r.load==="cable_mid"?(this.propCableTower.position.set(W,0,.96+D),this.cablePulleyWheel.position.set(0,1.12,-.09),this.cableBoom.visible=!1,this.cableFootPlate.visible=!1):(this.propCableTower.position.set(W,0,.66+D),this.cablePulleyWheel.position.set(0,2.12,-.38),this.cableBoom.visible=!0,this.cableFootPlate.visible=!1),this.propCableTower.updateMatrixWorld(!0);const V=new j;this.cablePulleyWheel.getWorldPosition(V);const $=l.distanceTo(u),z=r.loadPlacement==="left_hand"?l.clone():r.loadPlacement==="right_hand"?u.clone():$>.55?l.z<u.z?l.clone():u.clone():b.clone();this.cableHandleGroup.position.copy(z);const q=Math.max(.18,Math.min(.58,$+.06));this.cableHandleGroup.scale.set(q/.42,1,1);const B=z.clone().sub(V),L=Math.max(.05,B.length()),X=V.clone().add(z).multiplyScalar(.5);this.cableLineMesh.position.copy(X),this.cableLineMesh.scale.set(1,L,1);const Y=new Oi().setFromUnitVectors(new j(0,1,0),B.normalize());this.cableLineMesh.quaternion.copy(Y)}if(a.leftArm.ropeHandle.visible=R,a.rightArm.ropeHandle.visible=R,this.jumpRopeGroup.visible=R,R){a.root.updateMatrixWorld(!0);const N=new j,W=new j;a.leftArm.ropeTip.getWorldPosition(N),a.rightArm.ropeTip.getWorldPosition(W);const D=n*Math.PI*2,V=N.clone().add(W).multiplyScalar(.5),$=Math.min(f.y,y.y),z=Math.max(.012,$-.045),q=v.y+.62,B=(q+z)*.5,L=(q-z)*.5,X=B+Math.cos(D)*L,Y=Math.sin(D)*.54,G=new j(V.x,X,V.z+Y),H=new j(pt(N.x,G.x,.36),pt(N.y,G.y,.72),pt(N.z,G.z,.72)),ie=new j(pt(W.x,G.x,.36),pt(W.y,G.y,.72),pt(W.z,G.z,.72)),fe=new Ch([N,H,G,ie,W]).getPoints(this.jumpRopeSegments.length),le=new j(0,1,0);for(let Re=0;Re<this.jumpRopeSegments.length;Re++){const Te=fe[Re],Pe=fe[Re+1],Ye=this.jumpRopeSegments[Re],rt=Pe.clone().sub(Te),ze=Math.max(.005,rt.length()),ft=Te.clone().add(Pe).multiplyScalar(.5);Ye.position.copy(ft),Ye.scale.set(1,ze+.006,1),Ye.quaternion.setFromUnitVectors(le,rt.normalize())}}const O=r.extraProp==="miniband_knees"||r.extraProp==="miniband_ankles";if(this.miniBandMesh.visible=O,O){const N=r.extraProp==="miniband_ankles"?C:_,W=r.extraProp==="miniband_ankles"?M:p,D=W.clone().sub(N),V=Math.max(.12,D.length()+.09),$=N.clone().add(W).multiplyScalar(.5);this.miniBandMesh.position.copy($),this.miniBandMesh.scale.set(1,V,.42),this.miniBandMesh.quaternion.setFromUnitVectors(new j(0,1,0),D.normalize())}}sampleCyclePose(e,t){if(!e.poseM){const a=.5-.5*Math.cos(t*Math.PI*2);return Ji(e.poseA,e.poseB,a)}const n=(t%1+1)%1,r=a=>.5-.5*Math.cos(a*Math.PI);return n<.25?Ji(e.poseA,e.poseM,r(n/.25)):n<.5?Ji(e.poseM,e.poseB,r((n-.25)/.25)):n<.75?Ji(e.poseB,e.poseM,r((n-.5)/.25)):Ji(e.poseM,e.poseA,r((n-.75)/.25))}applySpecAtProgress(e,t){const n=this.sampleCyclePose(e,t);this.applyPose(e,n,t)}applyStaticPose(e,t){const n=t==="A"?e.poseA:t==="M"&&e.poseM?e.poseM:e.poseB,r=t==="A"?0:t==="M"?.25:.5;this.applyPose(e,n,r)}applyPose(e,t,n=0){const r=this.athlete,a=this.getPostureBase(e.posture),s=In(e);r.root.position.set(0,0,0),r.root.rotation.set(0,a.rootYawRad,0),r.pelvis.position.set(t.pelvisOffsetX??0,a.y+t.pelvisOffsetY,a.z+(t.pelvisOffsetZ??0)),r.pelvis.rotation.order="YXZ",r.pelvis.rotation.set(a.pitchRad+(t.pelvisPitch??0)*ht,0,a.rollRad+(t.pelvisRoll??0)*ht),r.spine.rotation.order="YXZ",r.spine.rotation.set(t.torsoPitch*ht*.55,t.torsoTwist*ht*.55,t.torsoRoll*ht*.55),r.chest.rotation.order="YXZ",r.chest.rotation.set(t.torsoPitch*ht*.45,t.torsoTwist*ht*.45,t.torsoRoll*ht*.45),r.neck.rotation.set(0,0,0),r.head.rotation.set(t.headPitch*ht,0,0),r.leftArm.shoulder.rotation.order="XZY",r.leftArm.shoulder.rotation.set(-t.leftArmLift*ht,(t.leftArmRot??0)*ht,t.leftArmOut*ht),r.leftArm.elbow.rotation.order="XYZ",r.leftArm.elbow.rotation.set(-t.leftElbowFlex*ht,0,0),r.leftArm.wrist.rotation.set(0,-(t.leftWristRot??0)*ht,0),r.rightArm.shoulder.rotation.order="XZY",r.rightArm.shoulder.rotation.set(-t.rightArmLift*ht,-(t.rightArmRot??0)*ht,-t.rightArmOut*ht),r.rightArm.elbow.rotation.order="XYZ",r.rightArm.elbow.rotation.set(-t.rightElbowFlex*ht,0,0),r.rightArm.wrist.rotation.set(0,(t.rightWristRot??0)*ht,0),r.leftLeg.hip.rotation.order="XZY",r.leftLeg.hip.rotation.set(-t.leftHipFlex*ht,(t.leftHipRot??0)*ht,t.leftHipOut*ht),r.leftLeg.knee.rotation.set(t.leftKneeFlex*ht,0,0),r.leftLeg.ankle.rotation.set((t.leftAnkleFlex??0)*ht,0,0),r.rightLeg.hip.rotation.order="XZY",r.rightLeg.hip.rotation.set(-t.rightHipFlex*ht,-(t.rightHipRot??0)*ht,-t.rightHipOut*ht),r.rightLeg.knee.rotation.set(t.rightKneeFlex*ht,0,0),r.rightLeg.ankle.rotation.set((t.rightAnkleFlex??0)*ht,0,0);const o=s.station==="mat",d=s.station==="bench"||s.station==="box";this.applyAutoGround(e,o,d),this.updateSceneEquipmentAndProps(e,a.rootYawRad,n),this.applyCamera(e),this.renderer.render(this.scene,this.camera)}renderPoseSnapshotCanvas(e,t,n=Mn){t==="B"&&this.applyStaticPose(e,"A"),this.applyStaticPose(e,t);const r=document.createElement("canvas");r.width=n,r.height=n;const a=r.getContext("2d",{willReadFrequently:!0});return a&&a.drawImage(this.canvas,0,0,n,n),r}async exportGifDataUri(e){const t=this.highlightStationActive;this.highlightStationActive=!1;const n=e.poseM?24:18,r=Math.max(55,Math.min(140,e.frameDelayMs||80)),a=Td();this.applyStaticPose(e,"A");for(let m=0;m<n;m++){this.applySpecAtProgress(e,m/n),this.outCtx.clearRect(0,0,Mn,Mn),this.outCtx.drawImage(this.canvas,0,0,Mn,Mn);const _=this.outCtx.getImageData(0,0,Mn,Mn).data,p=wd(_,76),f=Ed(_,p);a.writeFrame(f,Mn,Mn,{palette:p,delay:r,repeat:m===0?0:void 0})}a.finish(),this.highlightStationActive=t;const s=a.bytes(),o=32768,d=[];for(let m=0;m<s.length;m+=o)d.push(String.fromCharCode(...s.subarray(m,m+o)));const h=`data:image/gif;base64,${btoa(d.join(""))}`,l=Math.max(1,Math.round(s.length/1024)),u=new Blob([new Uint8Array(s)],{type:"image/gif"});return{mediaData:h,sizeKb:l,blob:u}}dispose(){this.renderer.dispose()}}const K0=`${Xd}://import?data=`;function Rd(i){if(!i||typeof i!="object")return!1;const e=i;if(e.format!=="wkt"||e.version!==1||!Array.isArray(e.routines)||e.routines.length===0)return!1;for(const t of e.routines)if(typeof t!="object"||!t||typeof t.name!="string"||!Array.isArray(t.exercises))return!1;return!0}function Y0(i){if(!i)return;const e=i.trim().toLowerCase();if(e)return wn.find(t=>t.label.toLowerCase()===e||t.key.toLowerCase()===e.replace(/\s+/g,"_"))}function Eo(i){const e=(i.category||"Fitness").trim()||"Fitness",t=(i.sport||e).trim()||e;return{...i,category:e,sport:t,routines:i.routines.map(n=>{const r=(n.category||e).trim()||e,a=(n.sport||t).trim()||r;return{...n,category:r,sport:a,restBetweenRoutinesSeconds:Math.max(0,n.restBetweenRoutinesSeconds??0),exercises:n.exercises.map(s=>typeof s.mediaRef=="string"&&s.mediaRef.startsWith("pose3d:")?{...s}:fu(s))}})}}function $0(i){return{...i,routines:i.routines.map(e=>({...e,exercises:e.exercises.map(t=>{var c;const n=typeof t.mediaData=="string"&&t.mediaData.startsWith("data:image/"),r=t.mediaRef||t.mediaId,a=Oa(r)||Y0(t.name),{mediaData:s,mediaId:o,...d}=t;return a?d.mediaRef=a.mediaRef:typeof r=="string"&&r.startsWith("pose3d:")?d.mediaRef=r:n&&((c=t.name)!=null&&c.trim())?d.mediaRef=`pose3d:${t.name.trim()}`:delete d.mediaRef,d})}))}}async function Z0(i){if(!i.routines.some(t=>t.exercises.some(n=>!n.mediaData&&typeof n.mediaRef=="string"&&n.mediaRef.startsWith("pose3d:")))||typeof document>"u")return i;try{const t=document.createElement("canvas");t.width=240,t.height=240;const n=new Cn(t,240),r=new Map,a=[];for(const s of i.routines){const o=[];for(const d of s.exercises)if(!d.mediaData&&typeof d.mediaRef=="string"&&d.mediaRef.startsWith("pose3d:")){const c=d.mediaRef.slice(7).trim()||d.name.trim()||"Sentadillas";let h=r.get(c);if(!h){const m=Ei(c).spec;h=(await n.exportGifDataUri(m)).mediaData,r.set(c,h)}const{mediaRef:l,...u}=d;o.push({...u,mediaData:h})}else o.push(d);a.push({...s,exercises:o})}return n.dispose(),{...i,routines:a}}catch{return i}}function Pd(i){const e=$0(i),t=JSON.stringify(e);return su(t)}function J0(i){try{const e=ou(i);if(!e)return null;const t=JSON.parse(e);return Rd(t)?Eo(t):null}catch(e){return console.error("Failed to decode workout from URL:",e),null}}function Fd(i,e=window.location.origin+window.location.pathname,t=!0){const n=Pd(i),r=new URL(e);return r.searchParams.set("wkt",n),t&&r.searchParams.set("dl","1"),r.toString()}function Dd(i){const e=Pd(i);return`${K0}${e}`}function Ha(i){const e=Math.max(1,i.roundCount||1),t=Math.max(0,i.workDurationSeconds||0)*e,n=Math.max(0,i.restBetweenRoundsSeconds||0)*(e-1),r=Math.max(0,i.restAfterExerciseSeconds||0),a=n+r;return{totalSeconds:t+a,workSeconds:t,restSeconds:a}}function Er(i){const e=Math.max(1,i.routineCycles||1),t=Math.max(0,i.prepareDurationSeconds||0),n=Math.max(0,i.restBetweenRoutinesSeconds||0)*Math.max(0,e-1);let r=0,a=0,s=0;for(const c of i.exercises){const h=Ha(c);r+=h.workSeconds,a+=h.restSeconds,s+=Math.max(1,c.roundCount||1)}const o=r*e,d=a*e+t+n;return{totalSeconds:o+d,tutSeconds:o,restSeconds:d,totalRounds:s*e,exerciseCount:i.exercises.length}}function Nt(i){const e=Math.max(0,Math.floor(i)),t=Math.floor(e/3600),n=Math.floor(e%3600/60),r=e%60,a=n.toString().padStart(2,"0"),s=r.toString().padStart(2,"0");return t>0?`${t.toString().padStart(2,"0")}:${a}:${s}`:`${a}:${s}`}function Q0(i){const e=Math.max(0,Math.floor(i)),t=Math.floor(e/3600),n=Math.floor(e%3600/60),r=e%60;return t>0&&n>0&&r>0?`${t}h ${n}m ${r}s`:t>0&&n>0?`${t}h ${n}m`:t>0&&r>0?`${t}h ${r}s`:t>0?`${t}h`:n>0&&r>0?`${n}m ${r}s`:n>0?`${n}m`:`${r}s`}const oc=6,sa=1080;function ex(i){return i?new Promise(e=>{const t=new Image;t.crossOrigin="anonymous";const n=setTimeout(()=>e(null),2e3);t.onload=()=>{clearTimeout(n),e(t)},t.onerror=()=>{clearTimeout(n),e(null)},t.src=i}):Promise.resolve(null)}function gn(i,e,t,n,r,a){i.beginPath(),i.moveTo(e+a,t),i.arcTo(e+n,t,e+n,t+r,a),i.arcTo(e+n,t+r,e,t+r,a),i.arcTo(e,t+r,e,t,a),i.arcTo(e,t,e+n,t,a),i.closePath()}function Cs(i,e,t){if(i.measureText(e).width<=t)return e;let n=e;for(;n.length>0&&i.measureText(`${n}...`).width>t;)n=n.slice(0,-1);return`${n}...`}function oa(i,e,t,n,r,a,s){i.font="bold 22px system-ui, -apple-system, sans-serif";const d=i.measureText(e).width+32;return gn(i,t,n,d,44,22),i.fillStyle=r,i.fill(),i.lineWidth=2,i.strokeStyle=a,i.stroke(),i.fillStyle=s,i.textAlign="left",i.fillText(e,t+16,n+30),t+d}function la(i,e,t,n,r,a,s){i.font="bold 19px ui-monospace, SFMono-Regular, monospace";const d=i.measureText(e).width+22;return gn(i,t,n,d,36,8),i.fillStyle=r,i.fill(),i.lineWidth=1.5,i.strokeStyle=a,i.stroke(),i.fillStyle=s,i.textAlign="left",i.fillText(e,t+11,n+25),t+d}async function Ld(i,e,t=0){const n=t>=0&&t<i.routines.length?t:0,r=i.routines[n];if(!r)return null;const a=r.exercises.slice(0,oc),s=await Promise.all(a.map(z=>ex(Ro(z)))),o=Math.max(0,r.exercises.length-oc),d=!!(r.author&&r.author.trim());let c=610;d&&(c+=42),c+=a.length*136,o>0&&(c+=84),c+=86;const h=document.createElement("canvas");h.width=sa,h.height=Math.round(c);const l=h.getContext("2d");if(!l)return null;l.fillStyle="#020617",l.fillRect(0,0,h.width,h.height);const u=32,m=u,x=u,_=sa-u*2,p=c-u*2,f=l.createLinearGradient(0,x,0,x+p);f.addColorStop(0,"#0f172a"),f.addColorStop(1,"#020617"),gn(l,m,x,_,p,48),l.fillStyle=f,l.fill(),l.lineWidth=3,l.strokeStyle="rgba(16, 185, 129, 0.35)",l.stroke();const y=u+44,C=sa-u-44;let M=u+48,v=y;v=oa(l,e.previewBadge||"✨ Rutina Compartida",v,M,"rgba(16, 185, 129, 0.15)","rgba(16, 185, 129, 0.35)","#34d399")+14;const S=r.category||i.category,b=r.sport||i.sport;S&&(v=oa(l,`🏷️ ${S}`,v,M,"#1e293b","#334155","#cbd5e1")+14),b&&(v=oa(l,`🏅 ${b}`,v,M,"#1e293b","#334155","#67e8f9")+14),r.routineCycles>1&&oa(l,`🔄 ${r.routineCycles}x ${e.cycles||e.cyclesLabel||"Ciclos"}`,v,M,"rgba(6, 182, 212, 0.2)","rgba(6, 182, 212, 0.35)","#67e8f9"),M+=86,l.font="900 54px system-ui, -apple-system, sans-serif",l.fillStyle="#ffffff",l.textAlign="left";const w=Cs(l,r.name||"Rutina",C-y);if(l.fillText(w,y,M),d){M+=42,l.font="600 26px system-ui, -apple-system, sans-serif",l.fillStyle="#94a3b8";const z=`👤 ${e.sharedBy||"Compartida por"}: ${r.author}`;l.fillText(Cs(l,z,C-y),y,M)}M+=40;const R=Er(r),F=18,O=(C-y-F*3)/4,N=130;[{label:(e.totalTime||"TIEMPO TOTAL").toUpperCase(),value:Nt(R.totalSeconds),bg:"rgba(2, 6, 23, 0.9)",border:"#1e293b",labelColor:"#94a3b8",valColor:"#ffffff"},{label:(e.tut||"TRABAJO (TUT)").toUpperCase(),value:Nt(R.tutSeconds),bg:"rgba(15, 77, 42, 0.45)",border:"rgba(16, 185, 129, 0.4)",labelColor:"#6ee7b7",valColor:"#34d399"},{label:(e.rest||"DESCANSO").toUpperCase(),value:Nt(R.restSeconds),bg:"rgba(122, 13, 30, 0.45)",border:"rgba(244, 63, 94, 0.4)",labelColor:"#fda4af",valColor:"#fb7185"},{label:(e.totalRounds||"RONDAS TOTALES").toUpperCase(),value:`${R.totalRounds} (${R.exerciseCount})`,bg:"rgba(2, 6, 23, 0.9)",border:"#1e293b",labelColor:"#94a3b8",valColor:"#22d3ee"}].forEach((z,q)=>{const B=y+(O+F)*q;gn(l,B,M,O,N,28),l.fillStyle=z.bg,l.fill(),l.lineWidth=2.5,l.strokeStyle=z.border,l.stroke(),l.font="bold 18px system-ui, -apple-system, sans-serif",l.fillStyle=z.labelColor,l.textAlign="center",l.fillText(z.label,B+O/2,M+44),l.font="900 36px ui-monospace, SFMono-Regular, monospace",l.fillStyle=z.valColor,l.fillText(z.value,B+O/2,M+96)}),M+=N+36;const D=R.totalSeconds>0?Math.round(R.tutSeconds/R.totalSeconds*100):50,V=Math.max(0,100-D);l.font="bold 23px system-ui, -apple-system, sans-serif",l.fillStyle="#94a3b8",l.textAlign="left",l.fillText(e.workVsRestRatio||"Distribución Trabajo vs Descanso",y,M),l.fillStyle="#34d399",l.textAlign="right",l.fillText(`${D}% / ${V}%`,C,M),M+=16;const $=18;if(gn(l,y,M,C-y,$,9),l.fillStyle="#f43f5e",l.fill(),D>0){const z=Math.max(18,(C-y)*(D/100));gn(l,y,M,z,$,9),l.fillStyle="#10b981",l.fill()}if(M+=$+44,l.font="800 25px system-ui, -apple-system, sans-serif",l.fillStyle="#cbd5e1",l.textAlign="left",l.fillText(`${(e.exercisesList||"LISTA DE EJERCICIOS").toUpperCase()} (${r.exercises.length})`,y,M),r.prepareDurationSeconds>0){const z=`⏱️ ${e.prepareBadge||"Preparación"}: ${Nt(r.prepareDurationSeconds)}`;l.font="bold 22px ui-monospace, SFMono-Regular, monospace";const q=l.measureText(z).width+28,B=C-q;gn(l,B,M-30,q,40,12),l.fillStyle="rgba(94, 58, 0, 0.55)",l.fill(),l.lineWidth=2,l.strokeStyle="rgba(245, 158, 11, 0.45)",l.stroke(),l.fillStyle="#fcd34d",l.textAlign="left",l.fillText(z,B+14,M-3)}if(M+=26,a.forEach((z,q)=>{gn(l,y,M,C-y,120,26),l.fillStyle="rgba(2, 6, 23, 0.82)",l.fill(),l.lineWidth=2,l.strokeStyle="#1e293b",l.stroke();const L=y+22,X=M+34;gn(l,L,X,52,52,14),l.fillStyle="rgba(16, 185, 129, 0.15)",l.fill(),l.lineWidth=2,l.strokeStyle="rgba(16, 185, 129, 0.35)",l.stroke(),l.font="900 24px system-ui, -apple-system, sans-serif",l.fillStyle="#34d399",l.textAlign="center",l.fillText(String(q+1),L+26,X+35);const Y=s[q];let G=y+94;if(Y){const le=y+88,Re=M+20,Te=80;l.save(),gn(l,le,Re,Te,Te,18),l.fillStyle="#101827",l.fill(),l.clip(),l.drawImage(Y,le,Re,Te,Te),l.restore(),gn(l,le,Re,Te,Te,18),l.lineWidth=2,l.strokeStyle="#334155",l.stroke(),G=y+186}l.font="bold 28px system-ui, -apple-system, sans-serif",l.fillStyle="#f1f5f9",l.textAlign="left";const H=C-G-195;l.fillText(Cs(l,z.name||`Ejercicio ${q+1}`,H),G,M+48);let ie=G;const de=M+64;ie=la(l,`🔄 ${z.roundCount} ${e.rounds||"Rondas"}`,ie,de,"#1e293b","#334155","#67e8f9")+10,ie=la(l,`⚡ ${Nt(z.workDurationSeconds)}`,ie,de,"rgba(15, 77, 42, 0.65)","rgba(16, 185, 129, 0.45)","#6ee7b7")+10,z.restBetweenRoundsSeconds>0&&(ie=la(l,`💨 ${Nt(z.restBetweenRoundsSeconds)}`,ie,de,"rgba(122, 13, 30, 0.65)","rgba(244, 63, 94, 0.45)","#fda4af")+10),z.restAfterExerciseSeconds>0&&la(l,`🛑 ${Nt(z.restAfterExerciseSeconds)}`,ie,de,"rgba(94, 58, 0, 0.65)","rgba(245, 158, 11, 0.45)","#fcd34d");const fe=Ha(z);l.font="bold 16px system-ui, -apple-system, sans-serif",l.fillStyle="#64748b",l.textAlign="right",l.fillText((e.subtotal||"SUBTOTAL").replace(":","").toUpperCase(),C-24,M+48),l.font="bold 26px ui-monospace, SFMono-Regular, monospace",l.fillStyle="#e2e8f0",l.fillText(Nt(fe.totalSeconds),C-24,M+84),M+=136}),o>0){gn(l,y,M,C-y,68,20),l.fillStyle="#1e293b",l.fill(),l.lineWidth=2,l.strokeStyle="#334155",l.stroke(),l.font="bold 24px system-ui, -apple-system, sans-serif",l.fillStyle="#34d399",l.textAlign="center";const z=o===1?e.cardMoreOne||"+1 ejercicio más en la rutina completa...":(e.cardMoreMany||"+{n} ejercicios más en la rutina completa...").replace("{n}",String(o));l.fillText(z,(y+C)/2,M+42),M+=84}return l.font="21px system-ui, -apple-system, sans-serif",l.fillStyle="#64748b",l.textAlign="center",l.fillText(e.cardFooter||`${Rt} • Abre el archivo .wkt adjunto en la App o en ${Kd}`,sa/2,M+26),new Promise(z=>{h.toBlob(q=>z(q),"image/png",1)})}const ba=1440,Rs=ba*60,ca=99;function tx(i){const e=[];(!i.name||!i.name.trim())&&e.push({field:"routine.name",message:"La rutina debe tener un nombre."}),(isNaN(i.routineCycles)||i.routineCycles<1||i.routineCycles>ca)&&e.push({field:"routine.routineCycles",message:`Los ciclos globales deben estar entre 1 y ${ca}.`});const t=i.restBetweenRoutinesSeconds??0;return(isNaN(t)||t<0||t>Rs)&&e.push({field:"routine.restBetweenRoutinesSeconds",message:`El descanso entre ciclos debe estar entre 0s y ${ba} minutos.`}),isNaN(i.prepareDurationSeconds)||i.prepareDurationSeconds<0?e.push({field:"routine.prepareDurationSeconds",message:"El tiempo de preparación debe ser un número válido mayor o igual a 0."}):i.prepareDurationSeconds>Rs&&e.push({field:"routine.prepareDurationSeconds",message:`El tiempo de preparación no puede exceder ${ba} minutos (24 horas).`}),!i.exercises||i.exercises.length===0?(e.push({field:"routine.exercises",message:"La rutina debe incluir al menos un ejercicio."}),{isValid:!1,errors:e}):(i.exercises.forEach((n,r)=>{const a=n.name?n.name.trim():"";a||e.push({field:"name",exerciseIndex:r,message:`El ejercicio #${r+1} debe tener un nombre.`}),(isNaN(n.roundCount)||n.roundCount<1||n.roundCount>ca)&&e.push({field:"roundCount",exerciseIndex:r,message:`El ejercicio "${a||"#"+(r+1)}" debe tener entre 1 y ${ca} rondas.`});const s=[{key:"workDurationSeconds",label:"Tiempo de trabajo",min:1},{key:"restBetweenRoundsSeconds",label:"Pausa entre rondas",min:0},{key:"restAfterExerciseSeconds",label:"Pausa final",min:0}];for(const o of s){const d=n[o.key];isNaN(d)||d<o.min?e.push({field:o.key,exerciseIndex:r,message:`El campo "${o.label}" del ejercicio "${a||"#"+(r+1)}" debe ser un número válido (mínimo ${o.min}s).`}):d>Rs&&e.push({field:o.key,exerciseIndex:r,message:`El campo "${o.label}" del ejercicio "${a||"#"+(r+1)}" no puede superar ${ba} minutos (24 horas).`})}}),{isValid:e.length===0,errors:e})}const nx=({metrics:i,t:e=Fi.es})=>g.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-3 my-4",children:[g.jsxs("div",{className:"bg-slate-800/80 border border-slate-700/60 rounded-xl p-3 flex items-center space-x-3",children:[g.jsx("div",{className:"p-2.5 rounded-lg bg-slate-700/50 text-white",children:g.jsx(nl,{size:22})}),g.jsxs("div",{children:[g.jsx("p",{className:"text-xs text-slate-400 font-medium",children:e.totalTime}),g.jsx("p",{className:"text-xl font-bold text-white",children:Nt(i.totalSeconds)})]})]}),g.jsxs("div",{className:"bg-[#0F4D2A]/40 border border-emerald-500/40 rounded-xl p-3 flex items-center space-x-3",children:[g.jsx("div",{className:"p-2.5 rounded-lg bg-emerald-500/20 text-emerald-400",children:g.jsx(Yd,{size:22})}),g.jsxs("div",{children:[g.jsx("p",{className:"text-xs text-emerald-300 font-medium",children:e.tut}),g.jsx("p",{className:"text-xl font-bold text-emerald-400",children:Nt(i.tutSeconds)})]})]}),g.jsxs("div",{className:"bg-[#7A0D1E]/40 border border-rose-500/40 rounded-xl p-3 flex items-center space-x-3",children:[g.jsx("div",{className:"p-2.5 rounded-lg bg-rose-500/20 text-rose-400",children:g.jsx(nl,{size:22})}),g.jsxs("div",{children:[g.jsx("p",{className:"text-xs text-rose-300 font-medium",children:e.rest}),g.jsx("p",{className:"text-xl font-bold text-rose-400",children:Nt(i.restSeconds)})]})]}),g.jsxs("div",{className:"bg-slate-800/80 border border-slate-700/60 rounded-xl p-3 flex items-center space-x-3",children:[g.jsx("div",{className:"p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400",children:g.jsx("span",{className:"font-bold text-base",children:"#"})}),g.jsxs("div",{children:[g.jsx("p",{className:"text-xs text-slate-400 font-medium",children:e.exercisesRoundsLabel||"Ejercicios / Rondas"}),g.jsxs("p",{className:"text-xl font-bold text-cyan-400",children:[i.exerciseCount," ",g.jsxs("span",{className:"text-xs text-slate-400",children:["(",i.totalRounds," r)"]})]})]})]})]});var Pi={},Nd={},ti={};Object.defineProperty(ti,"__esModule",{value:!0});ti.loop=ti.conditional=ti.parse=void 0;var ix=function i(e,t){var n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:n;if(Array.isArray(t))t.forEach(function(s){return i(e,s,n,r)});else if(typeof t=="function")t(e,n,r,i);else{var a=Object.keys(t)[0];Array.isArray(t[a])?(r[a]={},i(e,t[a],n,r[a])):r[a]=t[a](e,n,r,i)}return n};ti.parse=ix;var rx=function(e,t){return function(n,r,a,s){t(n,r,a)&&s(n,e,r,a)}};ti.conditional=rx;var ax=function(e,t){return function(n,r,a,s){for(var o=[],d=n.pos;t(n,r,a);){var c={};if(s(n,e,r,c),n.pos===d)break;d=n.pos,o.push(c)}return o}};ti.loop=ax;var Bt={};Object.defineProperty(Bt,"__esModule",{value:!0});Bt.readBits=Bt.readArray=Bt.readUnsigned=Bt.readString=Bt.peekBytes=Bt.readBytes=Bt.peekByte=Bt.readByte=Bt.buildStream=void 0;var sx=function(e){return{data:e,pos:0}};Bt.buildStream=sx;var Id=function(){return function(e){return e.data[e.pos++]}};Bt.readByte=Id;var ox=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return function(t){return t.data[t.pos+e]}};Bt.peekByte=ox;var Wa=function(e){return function(t){return t.data.subarray(t.pos,t.pos+=e)}};Bt.readBytes=Wa;var lx=function(e){return function(t){return t.data.subarray(t.pos,t.pos+e)}};Bt.peekBytes=lx;var cx=function(e){return function(t){return Array.from(Wa(e)(t)).map(function(n){return String.fromCharCode(n)}).join("")}};Bt.readString=cx;var dx=function(e){return function(t){var n=Wa(2)(t);return e?(n[1]<<8)+n[0]:(n[0]<<8)+n[1]}};Bt.readUnsigned=dx;var ux=function(e,t){return function(n,r,a){for(var s=typeof t=="function"?t(n,r,a):t,o=Wa(e),d=new Array(s),c=0;c<s;c++)d[c]=o(n);return d}};Bt.readArray=ux;var hx=function(e,t,n){for(var r=0,a=0;a<n;a++)r+=e[t+a]&&Math.pow(2,n-a-1);return r},fx=function(e){return function(t){for(var n=Id()(t),r=new Array(8),a=0;a<8;a++)r[7-a]=!!(n&1<<a);return Object.keys(e).reduce(function(s,o){var d=e[o];return d.length?s[o]=hx(r,d.index,d.length):s[o]=r[d.index],s},{})}};Bt.readBits=fx;(function(i){Object.defineProperty(i,"__esModule",{value:!0}),i.default=void 0;var e=ti,t=Bt,n={blocks:function(u){for(var m=0,x=[],_=u.data.length,p=0,f=(0,t.readByte)()(u);f!==m&&f;f=(0,t.readByte)()(u)){if(u.pos+f>=_){var y=_-u.pos;x.push((0,t.readBytes)(y)(u)),p+=y;break}x.push((0,t.readBytes)(f)(u)),p+=f}for(var C=new Uint8Array(p),M=0,v=0;v<x.length;v++)C.set(x[v],M),M+=x[v].length;return C}},r=(0,e.conditional)({gce:[{codes:(0,t.readBytes)(2)},{byteSize:(0,t.readByte)()},{extras:(0,t.readBits)({future:{index:0,length:3},disposal:{index:3,length:3},userInput:{index:6},transparentColorGiven:{index:7}})},{delay:(0,t.readUnsigned)(!0)},{transparentColorIndex:(0,t.readByte)()},{terminator:(0,t.readByte)()}]},function(l){var u=(0,t.peekBytes)(2)(l);return u[0]===33&&u[1]===249}),a=(0,e.conditional)({image:[{code:(0,t.readByte)()},{descriptor:[{left:(0,t.readUnsigned)(!0)},{top:(0,t.readUnsigned)(!0)},{width:(0,t.readUnsigned)(!0)},{height:(0,t.readUnsigned)(!0)},{lct:(0,t.readBits)({exists:{index:0},interlaced:{index:1},sort:{index:2},future:{index:3,length:2},size:{index:5,length:3}})}]},(0,e.conditional)({lct:(0,t.readArray)(3,function(l,u,m){return Math.pow(2,m.descriptor.lct.size+1)})},function(l,u,m){return m.descriptor.lct.exists}),{data:[{minCodeSize:(0,t.readByte)()},n]}]},function(l){return(0,t.peekByte)()(l)===44}),s=(0,e.conditional)({text:[{codes:(0,t.readBytes)(2)},{blockSize:(0,t.readByte)()},{preData:function(u,m,x){return(0,t.readBytes)(x.text.blockSize)(u)}},n]},function(l){var u=(0,t.peekBytes)(2)(l);return u[0]===33&&u[1]===1}),o=(0,e.conditional)({application:[{codes:(0,t.readBytes)(2)},{blockSize:(0,t.readByte)()},{id:function(u,m,x){return(0,t.readString)(x.blockSize)(u)}},n]},function(l){var u=(0,t.peekBytes)(2)(l);return u[0]===33&&u[1]===255}),d=(0,e.conditional)({comment:[{codes:(0,t.readBytes)(2)},n]},function(l){var u=(0,t.peekBytes)(2)(l);return u[0]===33&&u[1]===254}),c=[{header:[{signature:(0,t.readString)(3)},{version:(0,t.readString)(3)}]},{lsd:[{width:(0,t.readUnsigned)(!0)},{height:(0,t.readUnsigned)(!0)},{gct:(0,t.readBits)({exists:{index:0},resolution:{index:1,length:3},sort:{index:4},size:{index:5,length:3}})},{backgroundColorIndex:(0,t.readByte)()},{pixelAspectRatio:(0,t.readByte)()}]},(0,e.conditional)({gct:(0,t.readArray)(3,function(l,u){return Math.pow(2,u.lsd.gct.size+1)})},function(l,u){return u.lsd.gct.exists}),{frames:(0,e.loop)([r,o,d,a,s],function(l){var u=(0,t.peekByte)()(l);return u===33||u===44})}],h=c;i.default=h})(Nd);var Va={};Object.defineProperty(Va,"__esModule",{value:!0});Va.deinterlace=void 0;var px=function(e,t){for(var n=new Array(e.length),r=e.length/t,a=function(u,m){var x=e.slice(m*t,(m+1)*t);n.splice.apply(n,[u*t,t].concat(x))},s=[0,4,2,1],o=[8,8,4,2],d=0,c=0;c<4;c++)for(var h=s[c];h<r;h+=o[c])a(h,d),d++;return n};Va.deinterlace=px;var ja={};Object.defineProperty(ja,"__esModule",{value:!0});ja.lzw=void 0;var mx=function(e,t,n){var r=4096,a=-1,s=n,o,d,c,h,l,u,m,S,x,_,v,p,b,w,F,R,f=new Array(n),y=new Array(r),C=new Array(r),M=new Array(r+1);for(p=e,d=1<<p,l=d+1,o=d+2,m=a,h=p+1,c=(1<<h)-1,x=0;x<d;x++)y[x]=0,C[x]=x;var v,S,b,w,R,F;for(v=S=b=w=R=F=0,_=0;_<s;){if(w===0){if(S<h){v+=t[F]<<S,S+=8,F++;continue}if(x=v&c,v>>=h,S-=h,x>o||x==l)break;if(x==d){h=p+1,c=(1<<h)-1,o=d+2,m=a;continue}if(m==a){M[w++]=C[x],m=x,b=x;continue}for(u=x,x==o&&(M[w++]=b,x=m);x>d;)M[w++]=C[x],x=y[x];b=C[x]&255,M[w++]=b,o<r&&(y[o]=m,C[o]=b,o++,!(o&c)&&o<r&&(h++,c+=o)),m=u}w--,f[R++]=M[w],_++}for(_=R;_<s;_++)f[_]=0;return f};ja.lzw=mx;Object.defineProperty(Pi,"__esModule",{value:!0});var Ko=Pi.decompressFrames=Pi.decompressFrame=Yo=Pi.parseGIF=void 0,gx=Sx(Nd),xx=ti,bx=Bt,vx=Va,_x=ja;function Sx(i){return i&&i.__esModule?i:{default:i}}var yx=function(e){var t=new Uint8Array(e);return(0,xx.parse)((0,bx.buildStream)(t),gx.default)},Yo=Pi.parseGIF=yx,Mx=function(e){for(var t=e.pixels.length,n=new Uint8ClampedArray(t*4),r=0;r<t;r++){var a=r*4,s=e.pixels[r],o=e.colorTable[s]||[0,0,0];n[a]=o[0],n[a+1]=o[1],n[a+2]=o[2],n[a+3]=s!==e.transparentIndex?255:0}return n},Od=function(e,t,n){if(!e.image){console.warn("gif frame does not have associated image.");return}var r=e.image,a=r.descriptor.width*r.descriptor.height,s=(0,_x.lzw)(r.data.minCodeSize,r.data.blocks,a);r.descriptor.lct.interlaced&&(s=(0,vx.deinterlace)(s,r.descriptor.width));var o={pixels:s,dims:{top:e.image.descriptor.top,left:e.image.descriptor.left,width:e.image.descriptor.width,height:e.image.descriptor.height}};return r.descriptor.lct&&r.descriptor.lct.exists?o.colorTable=r.lct:o.colorTable=t,e.gce&&(o.delay=(e.gce.delay||10)*10,o.disposalType=e.gce.extras.disposal,e.gce.extras.transparentColorGiven&&(o.transparentIndex=e.gce.transparentColorIndex)),n&&(o.patch=Mx(o)),o};Pi.decompressFrame=Od;var Ax=function(e,t){return e.frames.filter(function(n){return n.image}).map(function(n){return Od(n,e.gct,t)})};Ko=Pi.decompressFrames=Ax;const Ud=240,Bd=220,To=180,lc=85,wx=240*1024,kd=280*1024,Ps=60;function zd(i){if(i.length<6)return!1;const e=String.fromCharCode(i[0],i[1],i[2],i[3],i[4],i[5]);return e==="GIF87a"||e==="GIF89a"}function Gd(i){const t=[];for(let n=0;n<i.length;n+=32768){const r=i.subarray(n,n+32768);t.push(String.fromCharCode(...r))}return btoa(t.join(""))}function $o(i,e,t){if(i<=0||e<=0)return{width:t,height:t};if(i<=t&&e<=t)return{width:i,height:e};const n=Math.min(t/i,t/e);return{width:Math.max(1,Math.round(i*n)),height:Math.max(1,Math.round(e*n))}}function Hd(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e;const r=n.getContext("2d",{willReadFrequently:!0});if(!r)return[];const a=document.createElement("canvas"),s=a.getContext("2d");if(!s)return[];const o=[];let d=0;for(let u=0;u<t.length;u++){const m=t[u].delay&&t[u].delay>0?t[u].delay:100,x=Math.max(m,20);u===0?(o.push({frameIdx:0,delayMs:x}),d=0):(d+=x,(d>=lc||u===t.length-1)&&(o.push({frameIdx:u,delayMs:d}),d=0))}let c;if(o.length>Ps){c=new Map;const u=o.length/Ps;for(let m=0;m<Ps;m++){const x=Math.floor(m*u),_=Math.min(o.length,Math.floor((m+1)*u));let p=0;for(let f=x;f<_;f++)p+=o[f].delayMs;c.set(o[x].frameIdx,Math.max(lc,p))}}else c=new Map(o.map(u=>[u.frameIdx,u.delayMs]));const h=[];let l=null;for(let u=0;u<t.length;u++){const m=t[u],{width:x,height:_,left:p,top:f}=m.dims;if(m.disposalType===3&&(l=r.getImageData(0,0,i,e)),x>0&&_>0&&m.patch&&m.patch.length===x*_*4){a.width=x,a.height=_;const C=new ImageData(new Uint8ClampedArray(m.patch),x,_);s.putImageData(C,0,0),r.drawImage(a,p,f)}const y=c.get(u);if(y!==void 0){const C=document.createElement("canvas");C.width=i,C.height=e;const M=C.getContext("2d");M&&(M.fillStyle="#0F172A",M.fillRect(0,0,i,e),M.drawImage(n,0,0),h.push({canvas:C,delayMs:y}))}m.disposalType===2?r.clearRect(p,f,x,_):m.disposalType===3&&l&&(r.putImageData(l,0,0),l=null)}return h}function br(i,e,t,n,r,a){const{width:s,height:o}=$o(e,t,n),d=document.createElement("canvas");d.width=s,d.height=o;const c=d.getContext("2d",{willReadFrequently:!0});if(!c)return null;const h=Td();let l=0;for(let u=0;u<i.length;u+=a){const m=i[u];let x=m.delayMs;if(a>1)for(let y=u+1;y<Math.min(u+a,i.length);y++)x+=i[y].delayMs;c.fillStyle="#0F172A",c.fillRect(0,0,s,o),c.drawImage(m.canvas,0,0,s,o);const _=c.getImageData(0,0,s,o).data,p=wd(_,r,{format:"rgb565"}),f=Ed(_,p,"rgb565");h.writeFrame(f,s,o,{palette:p,delay:x,repeat:l===0?0:void 0}),l++}return l===0?null:(h.finish(),h.bytes())}async function Ex(i){const e=URL.createObjectURL(i);try{const t=await new Promise((h,l)=>{const u=new Image;u.onload=()=>h(u),u.onerror=()=>l(new Error("No se pudo decodificar la imagen.")),u.src=e}),{width:n,height:r}=$o(t.naturalWidth||t.width,t.naturalHeight||t.height,Ud),a=document.createElement("canvas");a.width=n,a.height=r;const s=a.getContext("2d");if(!s)throw new Error("Canvas no disponible.");s.fillStyle="#0F172A",s.fillRect(0,0,n,r),s.drawImage(t,0,0,n,r);let o=a.toDataURL("image/webp",.8);o.startsWith("data:image/webp")||(o=a.toDataURL("image/jpeg",.82));const d=o.slice(o.indexOf("base64,")+7).length,c=Math.max(1,Math.round(d*3/4/1024));return{mediaData:o,sizeKb:c,isAnimated:!1}}finally{URL.revokeObjectURL(e)}}async function Tx(i){const e=await i.arrayBuffer(),t=new Uint8Array(e);if(zd(t)||i.type==="image/gif")try{const r=Yo(e),a=Ko(r,!0);if(a.length>1){const s=r.lsd.width||a[0].dims.width,o=r.lsd.height||a[0].dims.height,d=Hd(s,o,a);if(d.length>1){let c=br(d,s,o,Bd,64,1);if(c&&c.length>wx&&(c=br(d,s,o,To,32,1)),c&&c.length>kd&&(c=br(d,s,o,To,32,2)),c&&c.length>0){const h=`data:image/gif;base64,${Gd(c)}`,l=Math.max(1,Math.round(c.length/1024));return{mediaData:h,sizeKb:l,isAnimated:!0}}}}}catch(r){console.warn("Fallo al re-codificar GIF en navegador, usando modo estático:",r)}return Ex(i)}async function Wd(i){const t=await(await fetch(i)).arrayBuffer(),n=new Uint8Array(t);if(zd(n))try{const o=Yo(t),d=Ko(o,!0);if(d.length>0){const c=o.lsd.width||d[0].dims.width,h=o.lsd.height||d[0].dims.height,u=Hd(c,h,d).map(x=>{const _=document.createElement("canvas");_.width=c,_.height=h;const p=_.getContext("2d");return p&&(p.save(),p.translate(c,0),p.scale(-1,1),p.drawImage(x.canvas,0,0),p.restore()),{canvas:_,delayMs:x.delayMs}});let m=br(u,c,h,Math.max(Bd,Math.min(260,Math.max(c,h))),76,1);if(m&&m.length>kd&&(m=br(u,c,h,To,48,1)),m&&m.length>0){const x=`data:image/gif;base64,${Gd(m)}`,_=Math.max(1,Math.round(m.length/1024));return{mediaData:x,sizeKb:_,isAnimated:u.length>1}}}}catch(o){console.warn("Fallo al espejar GIF animado, usando modo estático:",o)}const a=new Blob([t]),s=URL.createObjectURL(a);try{const o=await new Promise((_,p)=>{const f=new Image;f.onload=()=>_(f),f.onerror=()=>p(new Error("No se pudo decodificar la imagen a espejar.")),f.src=s}),{width:d,height:c}=$o(o.naturalWidth||o.width,o.naturalHeight||o.height,Ud),h=document.createElement("canvas");h.width=d,h.height=c;const l=h.getContext("2d");if(!l)throw new Error("Canvas no disponible.");l.fillStyle="#0F172A",l.fillRect(0,0,d,c),l.save(),l.translate(d,0),l.scale(-1,1),l.drawImage(o,0,0,d,c),l.restore();let u=h.toDataURL("image/webp",.85);u.startsWith("data:image/webp")||(u=h.toDataURL("image/png"));const m=u.slice(u.indexOf("base64,")+7).length,x=Math.max(1,Math.round(m*3/4/1024));return{mediaData:u,sizeKb:x,isAnimated:!1}}finally{URL.revokeObjectURL(s)}}const Na="gemini_user_api_key",Cx="https://aistudio.google.com/apikey",Co="https://generativelanguage.googleapis.com/v1beta",Rx=["gemini-2.5-flash","gemini-2.5-flash-lite","gemini-3-flash-preview"],Px=15e3,Fx=80;class It extends Error{constructor(t,n,r,a){super(n);lt(this,"code");lt(this,"httpStatus");lt(this,"detail");this.name="GeminiGeneratorError",this.code=t,this.httpStatus=r,this.detail=a}}let Zn=null,vr=null;function cc(){try{return(localStorage.getItem(Na)||"").trim()}catch{return""}}function dc(i){const e=i.trim();Zn&&Zn.apiKey!==e&&(Zn=null,vr=null);try{e?localStorage.setItem(Na,e):localStorage.removeItem(Na)}catch{}return e}function Dx(){Zn=null,vr=null;try{localStorage.removeItem(Na)}catch{}}function Lx(i,e){var a,s;const t=((a=e==null?void 0:e.error)==null?void 0:a.message)||"",n=(((s=e==null?void 0:e.error)==null?void 0:s.status)||"").toUpperCase(),r=t.toLowerCase();return i===401||i===403||n==="PERMISSION_DENIED"||n==="UNAUTHENTICATED"||r.includes("api key not valid")||r.includes("api_key_invalid")||r.includes("invalid api key")?new It("INVALID_API_KEY","Invalid or unauthorized Gemini API Key.",i,t):i===404||n==="NOT_FOUND"||r.includes("no longer available")||r.includes("is not found for api version")||r.includes("not supported for generatecontent")||r.includes("deprecated")?new It("MODEL_UNAVAILABLE",t||`Model unavailable (HTTP ${i})`,i,t):i===429||n==="RESOURCE_EXHAUSTED"||r.includes("quota")||r.includes("rate limit")?new It("QUOTA_EXCEEDED","Gemini API quota exceeded (429).",i,t):i===503||i===500||n==="UNAVAILABLE"||n==="INTERNAL"||r.includes("high demand")||r.includes("overloaded")||r.includes("try again later")?new It("MODEL_OVERLOADED",t||`Gemini model temporarily overloaded (HTTP ${i}).`,i,t):r.includes("safety")||r.includes("blocked")||r.includes("prohibited")?new It("SAFETY_BLOCKED","Request blocked by Gemini safety filters.",i,t):new It("API_ERROR",t||`Gemini API HTTP ${i}`,i,t)}function Nx(i){var n,r,a;const e=(n=i.promptFeedback)==null?void 0:n.blockReason;if(e&&e!=="BLOCK_REASON_UNSPECIFIED")throw new It("SAFETY_BLOCKED",`Blocked by safety filter: ${e}`,void 0,e);const t=(a=(r=i.candidates)==null?void 0:r[0])==null?void 0:a.finishReason;if(t==="SAFETY"||t==="IMAGE_SAFETY"||t==="PROHIBITED_CONTENT"||t==="BLOCKLIST"||t==="SPII")throw new It("SAFETY_BLOCKED",`Generation stopped by safety filter: ${t}`,void 0,t)}async function Fs(i,e,t,n=Px){if(t!=null&&t.aborted)throw new It("CANCELLED","Generación cancelada por el usuario.");const r=new AbortController;let a=!1;const s=window.setTimeout(()=>{a=!0,r.abort()},n),o=()=>r.abort();t==null||t.addEventListener("abort",o,{once:!0});let d;try{d=await fetch(i,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e),signal:r.signal})}catch(h){throw t!=null&&t.aborted?new It("CANCELLED","Generación cancelada por el usuario."):a?new It("MODEL_OVERLOADED","Tiempo de espera agotado esperando respuesta del modelo."):new It("NETWORK_ERROR",h instanceof Error?h.message:"Network error contacting Gemini API.")}finally{window.clearTimeout(s),t==null||t.removeEventListener("abort",o)}let c=null;try{c=await d.json()}catch{c=null}if(!d.ok)throw Lx(d.status,c);if(!c)throw new It("API_ERROR","Empty response from Gemini API.",d.status);return Nx(c),c}function uc(i){const e=i.match(/gemini-(\d+)(?:\.(\d+))?/i);if(!e)return 0;const t=parseInt(e[1],10)||0,n=parseInt(e[2]||"0",10)||0;return t*100+n}async function Ix(i){if(Zn&&Zn.apiKey===i)return Zn;try{const e=await fetch(`${Co}/models?key=${encodeURIComponent(i)}`);if(!e.ok)return{apiKey:i,textModels:[]};const r=((await e.json()).models||[]).filter(a=>(a.supportedGenerationMethods||[]).includes("generateContent")).map(a=>(a.name||"").replace(/^models\//,"").trim()).filter(Boolean).filter(a=>/^gemini-/i.test(a)&&!/image|tts|audio|embedding|live|robotics|computer-use|veo|lyria/i.test(a)).sort((a,s)=>{const o=/flash/i.test(a)?1:0,d=/flash/i.test(s)?1:0;if(o!==d)return d-o;const c=uc(s)-uc(a);if(c!==0)return c;const h=/lite/i.test(a)?1:0,l=/lite/i.test(s)?1:0;return h!==l?h-l:a.length-s.length});return Zn={apiKey:i,textModels:r},Zn}catch{return{apiKey:i,textModels:[]}}}function Ox(i){return new Promise(e=>window.setTimeout(e,i))}function hc(i){const e=new Set,t=[];for(const n of i){const r=(n||"").trim();r&&!e.has(r)&&(e.add(r),t.push(r))}return t}function Ds(i,e,t=!1){if(t)return e;if(/gemini-(2\.5|3)/i.test(i)&&!/pro/i.test(i)){const n=e.generationConfig&&typeof e.generationConfig=="object"?e.generationConfig:{};return{...e,generationConfig:{...n,thinkingConfig:{thinkingBudget:0}}}}return e}function fc(i){var a,s;const e=(a=i.candidates)==null?void 0:a[0],n=(((s=e==null?void 0:e.content)==null?void 0:s.parts)||[]).filter(o=>!o.thought&&typeof o.text=="string").map(o=>o.text||"").join("").trim(),r=(e==null?void 0:e.finishReason)==="MAX_TOKENS";return{text:n,truncated:r}}async function Ux(i,e,t){var o,d,c,h;let n=hc([vr,...Rx]),r=!1,a=null;const s=[];for(let l=0;l<n.length;l++){if((o=t==null?void 0:t.signal)!=null&&o.aborted)throw new It("CANCELLED","Generación cancelada por el usuario.");const u=n[l];(d=t==null?void 0:t.onProgress)==null||d.call(t,l===0?`Consultando IA (${u})...`:`Probando modelo rápido alternativo (${u})...`);const m=`${Co}/models/${encodeURIComponent(u)}:generateContent?key=${encodeURIComponent(i)}`;try{let x;try{x=await Fs(m,Ds(u,e,!1),t==null?void 0:t.signal)}catch(f){if(f instanceof It&&f.httpStatus===400&&(f.detail||"").toLowerCase().includes("thinking"))x=await Fs(m,Ds(u,e,!0),t==null?void 0:t.signal);else throw f}const{text:_,truncated:p}=fc(x);if(_&&(!p||_.endsWith("}")))return vr=u,_;a=new It("API_ERROR",p?"La respuesta de Gemini se cortó antes de completar el JSON.":"Gemini devolvió una respuesta vacía.");continue}catch(x){if(x instanceof It&&x.code==="CANCELLED")throw x;if(a=x,x instanceof It&&(x.code==="MODEL_UNAVAILABLE"||x.code==="MODEL_OVERLOADED"||x.code==="QUOTA_EXCEEDED")){if(x.code==="MODEL_OVERLOADED"&&s.push(u),!r){r=!0;const _=await Ix(i);_.textModels.length>0&&(n=hc([...n,..._.textModels]))}continue}throw x}}if(s.length>0&&!((c=t==null?void 0:t.signal)!=null&&c.aborted)){(h=t==null?void 0:t.onProgress)==null||h.call(t,"Reintentando conexión con servidor Gemini..."),await Ox(900);const l=s[0],u=`${Co}/models/${encodeURIComponent(l)}:generateContent?key=${encodeURIComponent(i)}`,m=await Fs(u,Ds(l,e,!1),t==null?void 0:t.signal),{text:x}=fc(m);if(x)return vr=l,x}throw a||new It("API_ERROR","No compatible Gemini model is available for this API Key.")}function wt(i,e,t,n){const r=typeof i=="number"&&Number.isFinite(i)?i:Number(i);return Number.isFinite(r)?Math.max(e,Math.min(t,r)):n}function Ls(i,e){const t=i&&typeof i=="object"?i:{};return{pelvisOffsetX:wt(t.pelvisOffsetX,-.42,.42,e.pelvisOffsetX??0),pelvisOffsetY:wt(t.pelvisOffsetY,-.55,.38,e.pelvisOffsetY),pelvisOffsetZ:wt(t.pelvisOffsetZ,-.45,.45,e.pelvisOffsetZ),pelvisPitch:wt(t.pelvisPitch,-60,60,e.pelvisPitch),pelvisRoll:wt(t.pelvisRoll,-90,90,e.pelvisRoll),torsoPitch:wt(t.torsoPitch,-80,85,e.torsoPitch),torsoTwist:wt(t.torsoTwist,-70,70,e.torsoTwist),torsoRoll:wt(t.torsoRoll,-55,55,e.torsoRoll),headPitch:wt(t.headPitch,-45,45,e.headPitch),leftArmLift:wt(t.leftArmLift,-55,180,e.leftArmLift),rightArmLift:wt(t.rightArmLift,-55,180,e.rightArmLift),leftArmOut:wt(t.leftArmOut,-30,165,e.leftArmOut),rightArmOut:wt(t.rightArmOut,-30,165,e.rightArmOut),leftArmRot:wt(t.leftArmRot,-90,90,e.leftArmRot),rightArmRot:wt(t.rightArmRot,-90,90,e.rightArmRot),leftElbowFlex:wt(t.leftElbowFlex,0,145,e.leftElbowFlex),rightElbowFlex:wt(t.rightElbowFlex,0,145,e.rightElbowFlex),leftWristRot:wt(t.leftWristRot,-90,90,e.leftWristRot??0),rightWristRot:wt(t.rightWristRot,-90,90,e.rightWristRot??0),leftHipFlex:wt(t.leftHipFlex,-58,135,e.leftHipFlex),rightHipFlex:wt(t.rightHipFlex,-58,135,e.rightHipFlex),leftHipOut:wt(t.leftHipOut,-30,70,e.leftHipOut),rightHipOut:wt(t.rightHipOut,-30,70,e.rightHipOut),leftHipRot:wt(t.leftHipRot,-55,55,e.leftHipRot??0),rightHipRot:wt(t.rightHipRot,-55,55,e.rightHipRot??0),leftKneeFlex:wt(t.leftKneeFlex,0,145,e.leftKneeFlex),rightKneeFlex:wt(t.rightKneeFlex,0,145,e.rightKneeFlex),leftAnkleFlex:wt(t.leftAnkleFlex,-35,55,e.leftAnkleFlex??0),rightAnkleFlex:wt(t.rightAnkleFlex,-35,55,e.rightAnkleFlex??0)}}function Bx(i,e,t){var rt,ze,ft;const n=i.replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/i,"").trim(),r=n.indexOf("{"),a=n.lastIndexOf("}"),s=r>=0&&a>r?n.slice(r,a+1):n,o=JSON.parse(s),d=["standing","plank","side_plank","seated_row","seated_bench","kneeling","supine","prone","quadruped","hanging","seated"],c=String(o.posture||t.posture).toLowerCase(),h=d.includes(c)?c:t.posture,l=["none","mat","bench","box","pullup_bar"],u=String(o.station||t.station||"none").toLowerCase(),m=l.includes(u)?u:t.station??"none",x=["none","dumbbells","barbell","kettlebell","plate","jump_rope","cable_low","cable_mid","cable_high","ab_wheel","gloves"],_=String(o.load||t.load||"none").toLowerCase(),p=x.includes(_)?_:t.load??"none",f=["light","medium","heavy","xl"],y=String(o.weightSize||t.weightSize||"medium").toLowerCase(),C=f.includes(y)?y:t.weightSize??"medium",M=["both_hands","left_hand","right_hand","goblet","back_rack","hips"],v=String(o.loadPlacement||t.loadPlacement||"both_hands").toLowerCase(),S=M.includes(v)?v:t.loadPlacement??"both_hands",b=["none","miniband_knees","miniband_ankles"],w=String(o.extraProp||t.extraProp||"none").toLowerCase(),R=b.includes(w)?w:t.extraProp??"none",F=o.benchConfig&&typeof o.benchConfig=="object"?o.benchConfig:null,O=nr(h),N=String((F==null?void 0:F.orientation)||((rt=t.benchConfig)==null?void 0:rt.orientation)||O.orientation).toLowerCase(),W=N==="transverse"||N==="longitudinal"?N:O.orientation,D=["none","seat","full_back","upper_back","chest_prone","hips_prone","hand_and_knee","forearms","hands_front","hands_behind","rear_foot","both_feet","step_top"],V=Po(String((F==null?void 0:F.support)||o.benchSupport||((ze=t.benchConfig)==null?void 0:ze.support)||O.support).toLowerCase()),$=D.includes(V)?V:O.support,z=wt(F==null?void 0:F.inclineDeg,-15,85,((ft=t.benchConfig)==null?void 0:ft.inclineDeg)??O.inclineDeg),q=["three_quarter","front","side","low_side","overhead"],B=String(o.camera||t.camera||"three_quarter").toLowerCase(),L=q.includes(B)?B:t.camera,X=h===t.posture?t.poseA:Ke(h),Y=Ls(o.poseA,X),G=Ls(o.poseB,h===t.posture?t.poseB:Y),H=o.poseM&&typeof o.poseM=="object"?Ls(o.poseM,Y):void 0,ie=Math.abs(G.rightHipFlex-Y.rightHipFlex)+Math.abs(G.rightKneeFlex-Y.rightKneeFlex)+Math.abs(G.rightArmLift-Y.rightArmLift)+Math.abs(G.rightElbowFlex-Y.rightElbowFlex),de=Math.abs(G.leftHipFlex-Y.leftHipFlex)+Math.abs(G.leftKneeFlex-Y.leftKneeFlex)+Math.abs(G.leftArmLift-Y.leftArmLift)+Math.abs(G.leftElbowFlex-Y.leftElbowFlex);let fe,le;const Re=Ec(h);if(Math.abs(ie-de)>18&&h!=="side_plank"){const et=ie>de;Re?(fe=et?.28:2.86,le=.22):(fe=et?-1.15:1.15,le=.16)}const Pe=h!=="hanging"&&m!=="pullup_bar"&&p!=="jump_rope"&&!(m==="bench"&&($==="full_back"||$==="upper_back"||$==="chest_prone"||$==="hips_prone")),Ye=["✨ Generado con IA (Gemini Híbrido)"];return typeof o.biomechanicalNote=="string"&&o.biomechanicalNote.trim()&&Ye.push(o.biomechanicalNote.trim()),{spec:{title:e||"Ejercicio 3D",posture:h,prop:Ci(m,p),station:m,benchConfig:m==="bench"||m==="box"?{orientation:W,inclineDeg:z,support:$}:void 0,benchSupport:m==="bench"?$:"none",load:p,weightSize:C,loadPlacement:S,extraProp:R,camera:L,frameDelayMs:Fx,isometricPulse:!!o.isometricPulse,autoGround:Pe,orbitYaw:fe,orbitPitch:le,poseA:Y,poseM:H,poseB:G},notes:Ye}}function Ns(i){const e={};for(const[t,n]of Object.entries(i))typeof n=="number"&&Math.abs(n)>.001&&(e[t]=Math.round(n*100)/100);return e}async function kx(i){var o,d,c,h;const e=i.apiKey.trim();if(!e)throw new It("EMPTY_API_KEY","Gemini API Key is empty.");const t=i.description.trim();if(!t)throw new It("EMPTY_DESCRIPTION","Exercise description is empty.");(o=i.onStageChange)==null||o.call(i,"optimizing"),(d=i.onProgressDetail)==null||d.call(i,"Analizando biomecánica base...");const n=Ei(t),r={posture:n.spec.posture,station:n.spec.station??"none",benchConfig:n.spec.benchConfig??null,load:n.spec.load??"none",weightSize:n.spec.weightSize??"medium",loadPlacement:n.spec.loadPlacement??"both_hands",extraProp:n.spec.extraProp??"none",camera:n.spec.camera,poseA:Ns(n.spec.poseA),poseM:n.spec.poseM?Ns(n.spec.poseM):null,poseB:Ns(n.spec.poseB)},a=["3D workout mannequin biomechanics rigger. Refine the SEED spec to match USER EXERCISE.","Enums:","posture: standing|quadruped|plank|side_plank|kneeling|supine|prone|seated_bench|seated_row|hanging","station: none|mat|bench|box|pullup_bar","benchConfig (if bench/box): {orientation: longitudinal|transverse, inclineDeg: -15..80, support: seat|full_back|upper_back|chest_prone|hips_prone|hand_and_knee|forearms|hands_front|hands_behind|rear_foot|both_feet|step_top}","load: none|dumbbells|barbell|kettlebell|plate|jump_rope|cable_low|cable_mid|cable_high|ab_wheel|gloves","weightSize: light|medium|heavy|xl | loadPlacement: both_hands|left_hand|right_hand|goblet|back_rack|hips | extraProp: none|miniband_knees|miniband_ankles | camera: three_quarter|front|side|low_side|overhead","Joints (deg relative to posture; ONLY output non-zero/changed keys in poseA/poseB to stay concise!):","pelvisOffsetX(-0.4..0.4), pelvisOffsetY(-0.5..0.35; supine/prone on bench ~0.30), pelvisOffsetZ(-0.4..0.4), pelvisPitch, pelvisRoll, torsoPitch(+forward/curl; standing +70=horizontal), torsoTwist, torsoRoll, headPitch, leftArmLift/rightArmLift(0=down,+85=front 90,+174=overhead,-25=back), leftArmOut/rightArmOut(+90=T), leftArmRot/rightArmRot, leftElbowFlex/rightElbowFlex(0..145), leftWristRot/rightWristRot, leftHipFlex/rightHipFlex(0=straight,+88=90deg,-40=glute ext), leftHipOut/rightHipOut, leftHipRot/rightHipRot, leftKneeFlex/rightKneeFlex(0..145), leftAnkleFlex/rightAnkleFlex(+40=tiptoe).","poseM: null unless 3-phase movement. biomechanicalNote: short Spanish summary.",`SEED(conf=${n.confidence}): ${JSON.stringify(r)}`,`USER EXERCISE: ${t}`,"Return ONLY JSON: {posture,station,benchConfig,load,weightSize,loadPlacement,extraProp,camera,isometricPulse,biomechanicalNote,poseA,poseM,poseB}"].join(`
`);(c=i.onStageChange)==null||c.call(i,"drawing");const s=await Ux(e,{contents:[{parts:[{text:a}]}],generationConfig:{temperature:.15,maxOutputTokens:4096,responseMimeType:"application/json"}},{signal:i.signal,onProgress:i.onProgressDetail});(h=i.onProgressDetail)==null||h.call(i,"Aplicando postura 3D al maniquí...");try{const l=Bx(s,t,n.spec);return{spec3D:l.spec,summaryNotes:l.notes}}catch{throw new It("API_ERROR","No se pudo interpretar la respuesta JSON de Gemini. Intenta describir el ejercicio nuevamente.")}}function zx(i,e){if(i instanceof It)switch(i.code){case"EMPTY_API_KEY":return e.geminiErrEmptyKey||"Ingresa y guarda tu Gemini API Key antes de generar.";case"EMPTY_DESCRIPTION":return e.geminiErrEmptyDesc||"Escribe una descripción del ejercicio antes de generar.";case"INVALID_API_KEY":return e.geminiErrInvalidKey||"API Key inválida o sin permisos. Verifica tu clave en Google AI Studio.";case"QUOTA_EXCEEDED":return e.geminiErrQuota||"Cuota de Gemini excedida (429). Espera unos segundos o revisa tus límites en Google AI Studio.";case"MODEL_OVERLOADED":return e.geminiErrOverloaded||"Los servidores de Google Gemini tienen alta demanda temporal (503). Intenta de nuevo en unos segundos.";case"SAFETY_BLOCKED":return e.geminiErrSafety||"La solicitud fue bloqueada por el filtro de seguridad de Gemini. Reformula la postura en términos deportivos.";case"NO_IMAGE_RETURNED":return e.geminiErrNoImage||"Gemini no devolvió ninguna postura para esta descripción. Intenta detallar mejor la posición inicial y final.";case"NETWORK_ERROR":return e.geminiErrNetwork||"Error de red al conectar con la API de Google Gemini. Verifica tu conexión a internet.";default:{const t=e.geminiErrGeneric||"Error de la API de Google Gemini";return i.detail?`${t}: ${i.detail}`:`${t}: ${i.message}`}}return i instanceof Error&&i.message?i.message:e.geminiErrGeneric||"Error inesperado al generar el GIF con Gemini."}const Gx=[{id:"standing",label:"De pie"},{id:"seated_bench",label:"Sentado banco"},{id:"seated_row",label:"Sentado suelo"},{id:"supine",label:"Boca arriba"},{id:"prone",label:"Boca abajo"},{id:"plank",label:"Plancha"},{id:"side_plank",label:"Plancha lateral"},{id:"quadruped",label:"4 apoyos"},{id:"kneeling",label:"De rodillas"},{id:"hanging",label:"Colgado"}],Hx=[{id:"none",label:"Suelo libre"},{id:"mat",label:"Colchoneta"},{id:"bench",label:"Banco 3D"},{id:"box",label:"Cajón / Step"},{id:"pullup_bar",label:"Barra dominadas"}],Wx=[{id:"seat",label:"Glúteos / Sentado"},{id:"full_back",label:"Espalda completa"},{id:"upper_back",label:"Escápulas (Hip Thrust)"},{id:"chest_prone",label:"Pecho apoyado"},{id:"hips_prone",label:"Cadera / Lumbar"},{id:"hand_and_knee",label:"Mano + Rodilla"},{id:"forearms",label:"Antebrazos / Codos"},{id:"hands_front",label:"Manos al frente"},{id:"hands_behind",label:"Manos atrás (Fondos)"},{id:"rear_foot",label:"Pie trasero (Búlgara)"},{id:"both_feet",label:"Ambos pies elevados"},{id:"step_top",label:"Arriba (Step/Salto)"}],Vx=[{deg:-15,label:"-15° Decl."},{deg:0,label:"0° Plano"},{deg:30,label:"30° Incl."},{deg:45,label:"45° Incl."},{deg:80,label:"80° Resp."}],jx=[{id:"none",label:"Sin peso"},{id:"dumbbells",label:"Mancuernas"},{id:"barbell",label:"Barra"},{id:"kettlebell",label:"Kettlebell"},{id:"plate",label:"Disco"},{id:"jump_rope",label:"Soga saltar"},{id:"cable_low",label:"Polea baja"},{id:"cable_mid",label:"Polea media"},{id:"cable_high",label:"Polea alta"},{id:"ab_wheel",label:"Rueda abd."},{id:"gloves",label:"Guantes"}],qx=[{id:"light",label:"S · Liviana"},{id:"medium",label:"M · Media"},{id:"heavy",label:"L · Pesada"},{id:"xl",label:"XL · Olímpica"}],Xx=[{id:"both_hands",label:"Ambas manos"},{id:"right_hand",label:"Mano Der."},{id:"left_hand",label:"Mano Izq."},{id:"goblet",label:"Goblet (Pecho)"},{id:"back_rack",label:"Trasnuca"},{id:"hips",label:"Sobre cadera"}],Kx=[{id:"none",label:"Sin banda"},{id:"miniband_knees",label:"🟢 Banda rodillas"},{id:"miniband_ankles",label:"🟢 Banda tobillos"}],Yx=[{id:"three_quarter",label:"3/4"},{id:"front",label:"Frontal"},{id:"side",label:"Lateral"},{id:"low_side",label:"Suelo"},{id:"overhead",label:"Arriba"}],$x=[{label:"Estirados al frente",patch:{leftArmLift:80,rightArmLift:80,leftArmOut:8,rightArmOut:8,leftArmRot:20,rightArmRot:20,leftElbowFlex:10,rightElbowFlex:10}},{label:"Tirón de remo",patch:{leftArmLift:-18,rightArmLift:-18,leftArmOut:12,rightArmOut:12,leftArmRot:26,rightArmRot:26,leftElbowFlex:104,rightElbowFlex:104}},{label:"Arriba (Techo)",patch:{leftArmLift:170,rightArmLift:170,leftArmOut:18,rightArmOut:18,leftArmRot:0,rightArmRot:0,leftElbowFlex:10,rightElbowFlex:10}},{label:"Antebrazos en banco",patch:{leftArmLift:80,rightArmLift:80,leftArmOut:10,rightArmOut:10,leftArmRot:18,rightArmRot:18,leftElbowFlex:90,rightElbowFlex:90}},{label:"Goblet al pecho",patch:{leftArmLift:52,rightArmLift:52,leftArmOut:10,rightArmOut:10,leftArmRot:28,rightArmRot:28,leftElbowFlex:115,rightElbowFlex:115}},{label:"Barra trasnuca",patch:{leftArmLift:18,rightArmLift:18,leftArmOut:58,rightArmOut:58,leftArmRot:-45,rightArmRot:-45,leftElbowFlex:122,rightElbowFlex:122,leftWristRot:80,rightWristRot:80}},{label:"Guardia boxeo",patch:{leftArmLift:72,rightArmLift:65,leftArmOut:12,rightArmOut:14,leftArmRot:25,rightArmRot:25,leftElbowFlex:110,rightElbowFlex:115}},{label:"Relajados",patch:{leftArmLift:8,rightArmLift:8,leftArmOut:8,rightArmOut:8,leftArmRot:0,rightArmRot:0,leftElbowFlex:12,rightElbowFlex:12}}],Zx=[{label:"Rectas / Neutras",patch:{leftHipFlex:0,rightHipFlex:0,leftHipOut:4,rightHipOut:4,leftHipRot:0,rightHipRot:0,leftKneeFlex:4,rightKneeFlex:4,leftAnkleFlex:0,rightAnkleFlex:0}},{label:"Sentadilla 90°",patch:{pelvisOffsetY:-.32,leftHipFlex:82,rightHipFlex:82,leftHipOut:12,rightHipOut:12,leftKneeFlex:95,rightKneeFlex:95,leftAnkleFlex:-12,rightAnkleFlex:-12}},{label:"Puntillas (Gemelos)",patch:{pelvisOffsetY:.07,leftHipFlex:0,rightHipFlex:0,leftKneeFlex:4,rightKneeFlex:4,leftAnkleFlex:44,rightAnkleFlex:44}},{label:"Sentado banco 90°",patch:{leftHipFlex:88,rightHipFlex:88,leftHipOut:12,rightHipOut:12,leftKneeFlex:90,rightKneeFlex:90,leftAnkleFlex:0,rightAnkleFlex:0}},{label:"Patada glúteo Der. 90°",patch:{leftHipFlex:10,leftKneeFlex:14,rightHipFlex:-45,rightKneeFlex:90,rightAnkleFlex:-18}},{label:"Sumo abierto",patch:{leftHipFlex:12,rightHipFlex:12,leftHipOut:32,rightHipOut:32,leftHipRot:26,rightHipRot:26,leftKneeFlex:14,rightKneeFlex:14}}],bt=({label:i,value:e,min:t,max:n,step:r=1,unit:a="°",onChange:s})=>g.jsxs("div",{className:"flex items-center gap-2 text-[11px]",children:[g.jsx("span",{className:"w-32 text-slate-300 font-medium truncate",title:i,children:i}),g.jsx("input",{type:"range",min:t,max:n,step:r,value:e,onChange:o=>s(Number(o.target.value)),className:"flex-1 accent-emerald-500 cursor-pointer h-1.5"}),g.jsxs("span",{className:"w-12 text-right font-mono text-emerald-300 font-bold",children:[r<1?e.toFixed(2):Math.round(e),a]})]}),Jx=40,Vd=({initialExerciseName:i,initialSaveAsName:e,initialSpec:t,editingSourceLabel:n,standalone:r=!1,embeddedInAndroid:a=!1,t:s=Fi.es,onApplyGif:o})=>{const d=pe.useRef(null),c=pe.useRef(null),h=pe.useRef(null),l=pe.useRef(null),[u,m]=pe.useState(i.trim()||""),[x,_]=pe.useState((e??i).trim()||""),[p,f]=pe.useState(()=>t?JSON.parse(JSON.stringify(t)):i.trim()?Ei(i).spec:Rc("standing")),[y,C]=pe.useState([]),[M,v]=pe.useState([]),[S,b]=pe.useState(()=>t?["Escena 3D restaurada con todos tus ajustes previos"]:i.trim()?Ei(i).matchedNotes:["Describe el ejercicio y prueba Local o IA, o ajusta banco, pesas y poses"]),[w,R]=pe.useState(()=>cc()),[F,O]=pe.useState(()=>cc()),[N,W]=pe.useState(!1),[D,V]=pe.useState("idle"),[$,z]=pe.useState(""),[q,B]=pe.useState(0),[L,X]=pe.useState(null);pe.useEffect(()=>{const T=i.trim(),se=(e??i).trim();if(m(T),_(se),C([]),v([]),X(null),ge(null),t){const Ae=JSON.parse(JSON.stringify(t));f(Ae),b(["Escena 3D restaurada con todos tus ajustes previos"]),Pe("B"),fe("play")}else if(T){const Ae=Ei(T);f(Ae.spec),b(["⚡ Escena base cargada",...Ae.matchedNotes]),Pe("B"),fe("play")}},[i,e,t]),pe.useEffect(()=>{if(D==="idle"){B(0);return}const T=performance.now(),se=window.setInterval(()=>{B(Math.floor((performance.now()-T)/100))},100);return()=>window.clearInterval(se)},[D]);const[Y,G]=pe.useState("camera"),[H,ie]=pe.useState(!1),[de,fe]=pe.useState("play"),[le,Re]=pe.useState(.5),[Te,Pe]=pe.useState("B"),[Ye,rt]=pe.useState(!1),[ze,ft]=pe.useState(!1),[et,Ut]=pe.useState(!1),[xt,ue]=pe.useState("arms"),[Ue,at]=pe.useState(!1),[Ie,ge]=pe.useState(null),[I,Ze]=pe.useState(null),ke=pe.useRef({active:!1,mode:"camera",lastX:0,lastY:0,startSpec:null,moved:!1}),Ve=pe.useRef(p);Ve.current=p;const he=pe.useRef(de);he.current=de;const Je=pe.useRef(le);Je.current=le;const Oe=pe.useRef(Y);Oe.current=Y;const be=pe.useMemo(()=>In(p),[p]),P=be.station!=="none"||be.load==="cable_low"||be.load==="cable_mid"||be.load==="cable_high",A=be.load==="dumbbells"||be.load==="barbell"||be.load==="kettlebell"||be.load==="plate",K=Math.abs(be.stationOffset.x)>.005||Math.abs(be.stationOffset.y)>.005||Math.abs(be.stationOffset.z)>.005||Math.abs(be.stationOffset.yawDeg)>.5,me=pe.useMemo(()=>{const T=new Map;for(const se of al){const Ae=T.get(se.family)||[];Ae.push(se),T.set(se.family,Ae)}return Array.from(T.entries())},[]),ee=pe.useCallback(T=>{f(se=>{const Ae=typeof T=="function"?T(se):T;return C(De=>[...De.slice(-39),se]),v([]),Ae})},[]),ye=pe.useCallback(()=>{C(T=>{if(T.length===0)return T;const se=T[T.length-1];return v(Ae=>[Ve.current,...Ae.slice(0,Jx-1)]),f(se),T.slice(0,-1)})},[]),we=pe.useCallback(()=>{v(T=>{if(T.length===0)return T;const[se,...Ae]=T;return C(De=>[...De.slice(-39),Ve.current]),f(se),Ae})},[]);pe.useEffect(()=>{if(t){f(JSON.parse(JSON.stringify(t))),m(i.trim()||t.title||""),_((e??i).trim()||t.title||""),C([]),v([]),b(["Escena 3D restaurada con todos tus ajustes previos"]);return}const T=i.trim();if(!T)return;m(T),_((e??T).trim());const se=Ei(T);f(se.spec),C([]),v([]),b(se.matchedNotes)},[i,e,t]),pe.useEffect(()=>{!P&&Y==="move_object"&&G("camera")},[P,Y]),pe.useEffect(()=>{var T;(T=c.current)==null||T.setHighlightStation(Y==="move_object"||H)},[Y,H]),pe.useEffect(()=>{const T=d.current;if(!T)return;let se=0;const Ae=performance.now();Ze(null);try{const De=new Cn(T,340);De.setHighlightStation(Oe.current==="move_object"),c.current=De;const _t=Yt=>{const Wt=Ve.current,Wn=he.current;if(Wn==="A"||Wn==="M"||Wn==="B")De.applyStaticPose(Wt,Wn);else if(Wn==="scrub")De.applySpecAtProgress(Wt,Je.current*.5);else{const Bi=Wt.poseM?24:18,E=Math.max(900,(Wt.frameDelayMs||80)*Bi),k=(Yt-Ae)%E/E;De.applySpecAtProgress(Wt,k)}se=requestAnimationFrame(_t)};return se=requestAnimationFrame(_t),()=>{cancelAnimationFrame(se),De.dispose(),c.current=null}}catch(De){Ze(De instanceof Error?De.message:"No se pudo iniciar WebGL 3D en este navegador.")}},[]);const re=T=>{var Ae;T.stopPropagation(),T.currentTarget.setPointerCapture(T.pointerId);const se=(T.shiftKey||Y==="move_object")&&P?"move_object":"camera";se==="move_object"&&((Ae=c.current)==null||Ae.setHighlightStation(!0)),ke.current={active:!0,mode:se,lastX:T.clientX,lastY:T.clientY,startSpec:Ve.current,moved:!1}},ae=T=>{if(!ke.current.active)return;T.stopPropagation();const se=T.clientX-ke.current.lastX,Ae=T.clientY-ke.current.lastY;if(ke.current.lastX=T.clientX,ke.current.lastY=T.clientY,(Math.abs(se)>0||Math.abs(Ae)>0)&&(ke.current.moved=!0),ke.current.mode==="move_object"){f(De=>{const _t=Cn.getPresetOrbit(De.camera,De.posture),Yt=De.orbitYaw??_t.yaw,Wt=.0045,Wn=se*Wt*Math.cos(Yt)+Ae*Wt*Math.sin(Yt),Bi=-se*Wt*Math.sin(Yt)+Ae*Wt*Math.cos(Yt),E=De.stationOffset??Si;return{...De,stationOffset:{...E,x:Math.max(-.9,Math.min(.9,E.x+Wn)),z:Math.max(-.9,Math.min(.9,E.z+Bi))}}});return}f(De=>{const _t=Cn.getPresetOrbit(De.camera,De.posture),Yt=(De.orbitYaw??_t.yaw)-se*.012,Wt=Math.max(-.02,Math.min(1.35,(De.orbitPitch??_t.pitch)+Ae*.01));return{...De,orbitYaw:Yt,orbitPitch:Wt,orbitDistance:De.orbitDistance??_t.distance}})},Me=T=>{var De;if(!ke.current.active)return;const{startSpec:se,moved:Ae}=ke.current;ke.current.active=!1,(De=c.current)==null||De.setHighlightStation(Y==="move_object"||H),Ae&&se&&(C(_t=>[..._t.slice(-39),se]),v([]));try{T.currentTarget.releasePointerCapture(T.pointerId)}catch{}},U=T=>{if(T.preventDefault(),T.stopPropagation(),(T.shiftKey||Y==="move_object")&&P){const Ae=T.deltaY>0?-.025:.025;ee(De=>{const _t=De.stationOffset??Si;return{...De,stationOffset:{..._t,y:Math.max(-.35,Math.min(.55,_t.y+Ae))}}});return}const se=T.deltaY>0?.18:-.18;f(Ae=>{const De=Cn.getPresetOrbit(Ae.camera,Ae.posture),_t=Math.max(1.7,Math.min(5,(Ae.orbitDistance??De.distance)+se));return{...Ae,orbitYaw:Ae.orbitYaw??De.yaw,orbitPitch:Ae.orbitPitch??De.pitch,orbitDistance:_t}})},oe=()=>{ee(T=>{const{orbitYaw:se,orbitPitch:Ae,orbitDistance:De,..._t}=T;return _t})},ne=()=>{ee(T=>({...T,stationOffset:{...Si}}))},ve=T=>{ee(se=>({...se,stationOffset:{...se.stationOffset??Si,...T}}))},xe=T=>{const se=(T??u).trim();if(!se)return;X(null),T!==void 0?(m(T),_(T)):x.trim()||_(se);const Ae=Ei(se);ee(Ae.spec),b(["⚡ Motor Local",...Ae.matchedNotes]),!Ae.spec.poseM&&Te==="M"&&Pe("B"),fe("play"),ge(null)},_e=()=>{var Ae;const T=F.trim();if(!T){X("Ingresa tu Gemini API Key antes de guardar."),(Ae=h.current)==null||Ae.focus();return}const se=dc(T);R(se),O(se),W(!1),X(null)},Xe=async()=>{const T=u.trim(),se=(w||F).trim();if(!se){W(!0),X(s.geminiErrEmptyKey||"Configura tu Gemini API Key gratis para usar el generador con IA."),window.setTimeout(()=>{var De;return(De=h.current)==null?void 0:De.focus()},40);return}if(se!==w){const De=dc(se);R(De)}if(!T){X(s.geminiErrEmptyDesc||"Escribe primero la descripción del ejercicio arriba.");return}x.trim()||_(T.slice(0,48)),X(null),ge(null),z("Analizando biomecánica base...");const Ae=new AbortController;l.current=Ae;try{const De=await kx({description:T,apiKey:se,signal:Ae.signal,onStageChange:_t=>V(_t),onProgressDetail:_t=>z(_t)});ee(De.spec3D),b([...De.summaryNotes,"Usa ↶ Deshacer para comparar con la pose anterior"]),!De.spec3D.poseM&&Te==="M"&&Pe("B"),fe("play"),W(!1)}catch(De){Ae.signal.aborted?b(["⏹️ Generación con IA cancelada"]):X(zx(De,s))}finally{l.current===Ae&&(l.current=null),V("idle"),z("")}},st=()=>{var T;(T=l.current)==null||T.abort()},ce=Te==="A"?p.poseA:Te==="M"&&p.poseM?p.poseM:p.poseB,Se=T=>{ee(se=>Te==="A"?{...se,poseA:{...se.poseA,...T}}:Te==="M"&&se.poseM?{...se,poseM:{...se.poseM,...T}}:{...se,poseB:{...se.poseB,...T}})},it=()=>{p.poseM?(ee(T=>{const{poseM:se,...Ae}=T;return Ae}),Te==="M"&&Pe("B"),de==="M"&&fe("play")):(ee(T=>({...T,poseM:Ji(T.poseA,T.poseB,.5)})),Pe("M"),fe("M"))},Fe=T=>{const se=Ke(T),Ae=Tc(T);ee(De=>{const _t=In(De),Yt=_t.station==="bench"?"bench":Ae,Wt=Yt==="bench"?nr(T):De.benchConfig;return{...De,posture:T,station:Yt,benchConfig:Wt,benchSupport:Yt==="bench"?Wt==null?void 0:Wt.support:"none",prop:Ci(Yt,_t.load),stationOffset:{...Si},camera:Cc(T),orbitYaw:void 0,orbitPitch:void 0,orbitDistance:void 0,poseA:Ye?{...De.poseA,pelvisOffsetX:0,pelvisOffsetY:0,pelvisOffsetZ:0,pelvisPitch:0,pelvisRoll:0}:{...se},poseB:Ye?{...De.poseB,pelvisOffsetX:0,pelvisOffsetY:0,pelvisOffsetZ:0,pelvisPitch:0,pelvisRoll:0}:{...se}}})},yt=T=>{ee(se=>{const Ae=In(se),De=T==="bench"||T==="box"?se.benchConfig??nr(se.posture,se.benchSupport):se.benchConfig;return{...se,station:T,benchConfig:De,benchSupport:T==="bench"?De==null?void 0:De.support:"none",stationOffset:{...Si},prop:Ci(T,Ae.load)}})},kt=T=>{ee(se=>{const Ae=In(se),De={...Ae.benchConfig,orientation:T};return{...se,station:Ae.station==="box"?"box":"bench",benchConfig:De,benchSupport:De.support}})},Pn=T=>{ee(se=>{const De={...In(se).benchConfig,inclineDeg:T};return{...se,station:"bench",benchConfig:De,benchSupport:De.support}})},Fr=T=>{ee(se=>{const Ae=In(se),_t=["upper_back","forearms","hands_front","hands_behind","rear_foot","both_feet","hips_prone","step_top"].includes(T)?"transverse":T==="full_back"||T==="chest_prone"||T==="hand_and_knee"?"longitudinal":Ae.benchConfig.orientation,Yt={...Ae.benchConfig,support:T,orientation:_t};return{...se,station:Ae.station==="box"?"box":"bench",benchConfig:Yt,benchSupport:T,stationOffset:{...Si}}})},lr=T=>{ee(se=>{const Ae=In(se);return{...se,load:T,prop:Ci(Ae.station,T),autoGround:T==="jump_rope"?!1:se.autoGround}})},qa=()=>{ee(T=>Ua(T)),_(T=>mi(T,!0)),m(T=>mi(T)),ge("⇄ Ejercicio espejado (Izquierda ↔ Derecha)")},Dr=()=>{ee(T=>Te==="A"?{...T,poseA:Qi(T.poseA)}:Te==="M"&&T.poseM?{...T,poseM:Qi(T.poseM)}:{...T,poseB:Qi(T.poseB)})},Lr=()=>{ee(T=>({...T,poseB:{...T.poseA}})),Pe("B"),fe("B")},Hn=()=>{ee(T=>({...T,poseA:{...T.poseB},poseB:{...T.poseA}}))},Ui=()=>x.trim()||u.trim()||i.trim()||"Ejercicio 3D",Nr=async()=>{const T=c.current;if(!T)return;const se=Ui();at(!0),ge("Renderizando animación GIF 3D...");try{const Ae={...p,title:se},De=await T.exportGifDataUri(Ae);_r({label:se,category:"Mi Catálogo 3D",mediaData:De.mediaData,sourceQuery:u.trim()||se,spec3D:Ae}),ge(`✅ GIF guardado como "${se}" (${De.sizeKb} KB)`),o(De.mediaData,se,u.trim()||se,Ae)}catch(Ae){ge(Ae instanceof Error?`⚠️ ${Ae.message}`:"⚠️ Error al generar GIF")}finally{at(!1)}},Ir=async()=>{const T=c.current;if(!T)return;const se=Ui();at(!0),ge(s.creatingGifBtn||"⏳ Generando GIF...");try{const Ae={...p,title:se},De=await T.exportGifDataUri(Ae);_r({label:se,category:"Mi Catálogo 3D",mediaData:De.mediaData,sourceQuery:u.trim()||se,spec3D:Ae});const _t=await Ac(De.blob,se);ge(_t?`${s.gifSavedNotice||"💾 GIF guardado"}: "${_t}" (${De.sizeKb} KB)`:"Guardado cancelado.")}catch(Ae){ge(Ae instanceof Error?`⚠️ ${Ae.message}`:"⚠️ Error al exportar GIF")}finally{at(!1)}},bi=p.orbitYaw!==void 0||p.orbitPitch!==void 0||p.orbitDistance!==void 0,ni=D!=="idle";return g.jsxs("div",{className:"space-y-3",onMouseDown:T=>T.stopPropagation(),onClick:T=>T.stopPropagation(),children:[n&&g.jsxs("div",{className:"bg-amber-500/15 border border-amber-500/40 rounded-xl px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-200",children:[g.jsxs("span",{children:["✏️ ",g.jsx("strong",{children:"Editando GIF:"})," ",n]}),g.jsx("span",{className:"text-[11px] text-amber-300/90",children:"Ajusta banco, pesas, espejado o poses y guárdalo con el nombre que quieras"})]}),g.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-xl p-3 space-y-2",children:[g.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-[0.85fr_1.65fr] gap-3 items-start",children:[g.jsxs("div",{children:[g.jsxs("label",{className:"block text-[11px] font-extrabold uppercase tracking-wider text-amber-400 mb-1",children:["⚡ Plantillas (",al.length," ejercicios)"]}),g.jsxs("select",{value:"",onChange:T=>{T.target.value&&xe(T.target.value)},className:"w-full bg-slate-900 border border-amber-500/40 rounded-lg px-2.5 py-2 text-xs text-slate-100 font-semibold focus:outline-none focus:border-amber-400 cursor-pointer",children:[g.jsx("option",{value:"",children:"Elegir ejercicio base por familia..."}),me.map(([T,se])=>g.jsx("optgroup",{label:T,children:se.map(Ae=>g.jsx("option",{value:Ae.query,children:Ae.label},Ae.id))},T))]})]}),g.jsxs("div",{children:[g.jsxs("div",{className:"flex items-center justify-between mb-1",children:[g.jsx("label",{className:"text-[11px] font-extrabold uppercase tracking-wider text-emerald-400",children:s.describeExerciseLabel||"✨ Describe cualquier ejercicio"}),g.jsxs("button",{type:"button",onClick:()=>W(T=>!T),className:`text-[10px] font-bold px-2 py-0.5 rounded transition cursor-pointer ${w?"text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20":"text-slate-400 bg-slate-900 hover:text-cyan-300"}`,title:"Configurar API Key de Google Gemini (BYOK)",children:["🔑 ",w?"IA Lista":"API Key IA"]})]}),g.jsxs("div",{className:"flex flex-col sm:flex-row gap-2 items-stretch",children:[g.jsx("textarea",{rows:2,value:u,onChange:T=>m(T.target.value),onMouseDown:T=>T.stopPropagation(),onClick:T=>T.stopPropagation(),onKeyDown:T=>{T.key==="Enter"&&!T.shiftKey&&(T.preventDefault(),xe())},placeholder:"Ej. Sentadilla búlgara pierna derecha con mancuernas pesadas, o hip thrust transversal en banco con barra y banda en rodillas...",className:"flex-1 min-w-0 bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 resize-none leading-relaxed"}),g.jsxs("div",{className:"flex sm:flex-col gap-1.5 shrink-0 sm:w-24",children:[g.jsx("button",{type:"button",disabled:ni,onClick:()=>xe(),title:"Generador biomecánico local instantáneo (0 ms, sin API)",className:"flex-1 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 text-xs font-extrabold transition cursor-pointer flex items-center justify-center gap-1",children:"⚡ Local"}),g.jsx("button",{type:"button",disabled:ni,onClick:()=>void Xe(),title:"Generar o refinar postura usando IA Gemini sobre el maniquí 3D",className:"flex-1 px-3 py-1.5 rounded-lg bg-indigo-500 hover:bg-indigo-400 disabled:opacity-75 text-white text-xs font-extrabold transition cursor-pointer flex items-center justify-center gap-1.5",children:ni?g.jsxs(g.Fragment,{children:[g.jsx("span",{className:"inline-block w-3 h-3 rounded-full border-2 border-white/35 border-t-white animate-spin"}),g.jsxs("span",{children:["IA ",(q/10).toFixed(1),"s"]})]}):"✨ IA"})]})]})]})]}),N&&g.jsxs("div",{className:"bg-slate-900/95 border border-indigo-500/40 rounded-xl p-2.5 space-y-2",children:[g.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-[11px]",children:[g.jsx("span",{className:"font-bold text-indigo-300",children:"🔑 Gemini API Key (solo para el botón ✨ IA, guardada localmente)"}),g.jsx("a",{href:Cx,target:"_blank",rel:"noopener noreferrer",className:"font-bold text-cyan-400 hover:text-cyan-300 underline",children:"Obtener clave gratis en Google AI Studio ↗"})]}),g.jsxs("div",{className:"flex gap-1.5",children:[g.jsx("input",{ref:h,type:"password",autoComplete:"off",value:F,onChange:T=>O(T.target.value),onKeyDown:T=>{T.key==="Enter"&&(T.preventDefault(),_e())},placeholder:"Pega tu clave AIza...",className:"flex-1 bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 font-mono focus:outline-none focus:border-indigo-400"}),g.jsx("button",{type:"button",onClick:_e,className:"px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold cursor-pointer",children:"Guardar"}),w&&g.jsx("button",{type:"button",onClick:()=>{Dx(),R(""),O("")},className:"px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-500/20 text-rose-300 text-xs font-bold cursor-pointer",children:"Quitar"})]})]}),ni&&g.jsxs("div",{className:"rounded-xl bg-indigo-500/15 border border-indigo-400/50 px-3 py-2 flex flex-wrap items-center justify-between gap-2 animate-pulse",children:[g.jsxs("div",{className:"flex items-center gap-2.5 text-xs text-indigo-100 font-semibold",children:[g.jsx("span",{className:"inline-block w-4 h-4 rounded-full border-2 border-indigo-300/30 border-t-indigo-300 animate-spin shrink-0"}),g.jsxs("div",{children:[g.jsx("span",{className:"font-extrabold text-indigo-200",children:"🧠 La IA está pensando las poses 3D..."})," ",g.jsxs("span",{className:"text-indigo-300/90 text-[11px]",children:[$||"Calculando ángulos biomecánicos"," (",(q/10).toFixed(1),"s)"]})]})]}),g.jsx("button",{type:"button",onClick:st,className:"px-2.5 py-1 rounded-lg bg-slate-900/90 hover:bg-rose-500/25 border border-indigo-400/40 hover:border-rose-400/50 text-[11px] font-bold text-slate-200 hover:text-rose-200 transition cursor-pointer",children:"✕ Cancelar"})]}),L&&g.jsxs("div",{className:"rounded-lg bg-rose-500/15 border border-rose-500/40 px-3 py-1.5 text-xs text-rose-200 font-semibold",children:["⚠️ ",L]}),g.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 pt-0.5 border-t border-slate-800/70",children:[g.jsxs("span",{className:"truncate",children:["🎯 ",S.join(" · ")]}),g.jsxs("div",{className:"flex items-center gap-1.5 shrink-0",children:[g.jsx("button",{type:"button",disabled:y.length===0,onClick:ye,title:"Deshacer último cambio (útil para comparar Local vs IA)",className:"px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-35 text-[10px] font-bold text-slate-200 cursor-pointer",children:"↶ Deshacer"}),g.jsx("button",{type:"button",disabled:M.length===0,onClick:we,title:"Rehacer cambio",className:"px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-35 text-[10px] font-bold text-slate-200 cursor-pointer",children:"↷ Rehacer"})]})]})]}),g.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-[296px_1fr] gap-3.5 items-start",children:[g.jsxs("div",{className:"flex flex-col items-center gap-2 md:sticky md:top-2",children:[g.jsxs("div",{className:"grid grid-cols-2 gap-1 w-[288px] bg-slate-950 border border-slate-800 rounded-xl p-1",children:[g.jsx("button",{type:"button",onClick:()=>G("camera"),className:`py-1 px-2 rounded-lg text-[10px] font-extrabold transition cursor-pointer ${Y==="camera"?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/40":"text-slate-400 hover:text-slate-200"}`,children:"🎥 Rotar Cámara"}),g.jsx("button",{type:"button",disabled:!P,onClick:()=>G("move_object"),title:P?"Arrastra en el visor para mover el banco/cajón/polea respecto al maniquí (rueda = altura)":"Elige primero un Banco, Cajón o Polea para poder desplazarlo",className:`py-1 px-2 rounded-lg text-[10px] font-extrabold transition cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${Y==="move_object"?"bg-cyan-500 text-slate-950 shadow-sm":"text-cyan-300 hover:bg-slate-800"}`,children:"📦 Mover Objeto"})]}),g.jsxs("div",{className:`w-[288px] h-[288px] rounded-2xl overflow-hidden border ${Y==="move_object"?"border-cyan-400 ring-2 ring-cyan-500/25":"border-slate-700"} bg-[#101827] relative shadow-inner`,children:[g.jsx("canvas",{ref:d,width:340,height:340,onPointerDown:re,onPointerMove:ae,onPointerUp:Me,onPointerCancel:Me,onWheel:U,title:Y==="move_object"?"Arrastra para desplazar el objeto (X/Z) · Rueda para ajustar su altura (Y)":"Arrastra para rotar cámara · Rueda = Zoom · Shift+Arrastrar = Mover objeto",className:"w-full h-full block cursor-grab active:cursor-grabbing touch-none"}),g.jsx("span",{className:"pointer-events-none absolute top-2 left-2 px-2 py-0.5 rounded-md bg-slate-950/80 text-[9px] font-bold text-slate-300 border border-slate-800",children:Y==="move_object"?"📦 Arrastra objeto · Rueda = Altura":"🖱️ Rotar · Rueda = Zoom"}),g.jsxs("div",{className:"absolute bottom-2 right-2 flex items-center gap-1",children:[K&&g.jsx("button",{type:"button",onClick:ne,className:"px-2 py-0.5 rounded-md bg-slate-900/90 hover:bg-slate-800 text-[10px] font-bold text-amber-300 border border-amber-500/40 cursor-pointer",title:"Restablecer la posición automática del objeto",children:"↺ Objeto"}),bi&&g.jsx("button",{type:"button",onClick:oe,className:"px-2 py-0.5 rounded-md bg-slate-900/90 hover:bg-slate-800 text-[10px] font-bold text-cyan-300 border border-cyan-500/40 cursor-pointer",children:"🎯 Cámara"})]}),ni&&g.jsxs("div",{className:"pointer-events-none absolute inset-x-3 bottom-3 rounded-xl bg-slate-950/90 border border-indigo-400/50 px-3 py-2 flex items-center gap-2 text-[11px] font-bold text-indigo-200 shadow-lg",children:[g.jsx("span",{className:"inline-block w-3.5 h-3.5 rounded-full border-2 border-indigo-300/30 border-t-indigo-300 animate-spin shrink-0"}),g.jsxs("span",{className:"truncate",children:["Pensando postura 3D (",(q/10).toFixed(1),"s)..."]})]}),I&&g.jsx("div",{className:"absolute inset-0 bg-slate-950/90 p-3 flex items-center justify-center text-center text-xs text-rose-400",children:I})]}),g.jsx("button",{type:"button",onClick:qa,title:"Invierte el ejercicio completo (pierna/brazo derecho ↔ izquierdo, pesa unilateral, cámara y nombre)",className:"w-[288px] py-1.5 px-3 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-extrabold transition flex items-center justify-center gap-1.5 cursor-pointer",children:g.jsx("span",{children:"⇄ Espejar Ejercicio (Der. ↔ Izq.)"})}),g.jsx("div",{className:`grid ${p.poseM?"grid-cols-4":"grid-cols-3"} gap-1 w-[288px]`,children:(p.poseM?[["play","▶ Ciclo"],["A","Pose A"],["M","Pose M"],["B","Pose B"]]:[["play",s.animPreview||"▶ Animación"],["A",s.poseABtn||"Pose A (0%)"],["B",s.poseBBtn||"Pose B (100%)"]]).map(([T,se])=>{const Ae=T==="A"?"bg-emerald-500/20 border-emerald-400 text-emerald-300":T==="M"?"bg-amber-500/20 border-amber-400 text-amber-300":T==="B"?"bg-cyan-500/20 border-cyan-400 text-cyan-300":"bg-emerald-500/20 border-emerald-400 text-emerald-300";return g.jsx("button",{type:"button",onClick:()=>{fe(T),(T==="A"||T==="M"||T==="B")&&Pe(T)},className:`py-1 rounded-lg text-[10px] font-bold border transition cursor-pointer ${de===T?Ae:"bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200"}`,children:se},T)})}),g.jsxs("div",{className:"w-[288px] flex items-center gap-2 px-1",children:[g.jsx("span",{className:"text-[10px] font-bold text-slate-400",children:"Cuadro:"}),g.jsx("input",{type:"range",min:0,max:1,step:.02,value:de==="A"?0:de==="M"?.5:de==="B"?1:le,onChange:T=>{Re(Number(T.target.value)),fe("scrub")},className:"flex-1 accent-cyan-400 cursor-pointer h-1.5"}),g.jsxs("span",{className:"text-[10px] font-mono text-cyan-300 w-8 text-right",children:[Math.round((de==="A"?0:de==="M"?.5:de==="B"?1:le)*100),"%"]})]})]}),g.jsxs("div",{className:"space-y-2.5",children:[g.jsxs("div",{children:[g.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 mb-1",children:[g.jsx("span",{className:"text-[10px] font-bold uppercase text-slate-400",children:"1. Postura anatómica base"}),g.jsxs("div",{className:"flex items-center gap-3",children:[g.jsxs("label",{className:"flex items-center gap-1 text-[10px] text-slate-300 cursor-pointer",children:[g.jsx("input",{type:"checkbox",checked:Ye,onChange:T=>rt(T.target.checked),className:"accent-emerald-500"}),g.jsx("span",{children:"Conservar ángulos"})]}),g.jsxs("label",{className:"flex items-center gap-1 text-[10px] text-emerald-300 font-semibold cursor-pointer",children:[g.jsx("input",{type:"checkbox",checked:p.autoGround!==!1,onChange:T=>ee(se=>({...se,autoGround:T.target.checked})),className:"accent-emerald-500"}),g.jsx("span",{children:"🧲 Auto-apoyo"})]})]})]}),g.jsx("div",{className:"flex flex-wrap gap-1",children:Gx.map(T=>g.jsx("button",{type:"button",onClick:()=>Fe(T.id),className:`px-2 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${p.posture===T.id?"bg-emerald-500/20 border-emerald-400 text-emerald-300":"bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600"}`,children:T.label},T.id))})]}),g.jsxs("div",{className:"bg-slate-950/60 border border-slate-800/90 rounded-xl p-2.5 space-y-2",children:[g.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[g.jsx("span",{className:"text-[10px] font-bold uppercase text-slate-400",children:"2. Superficie / Banco / Cajón (Combinable)"}),P&&g.jsxs("button",{type:"button",onClick:()=>ie(T=>!T),className:`px-2 py-0.5 rounded-md text-[10px] font-bold border transition cursor-pointer ${H||K?"bg-cyan-500/20 border-cyan-500/40 text-cyan-300":"bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-500/40"}`,children:["📦 Posición X/Y/Z del objeto ",H?"▲":"▼"]})]}),g.jsx("div",{className:"flex flex-wrap gap-1",children:Hx.map(T=>g.jsx("button",{type:"button",onClick:()=>yt(T.id),className:`px-2 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${be.station===T.id?"bg-cyan-500/20 border-cyan-400 text-cyan-300":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-600"}`,children:T.label},T.id))}),(be.station==="bench"||be.station==="box")&&g.jsxs("div",{className:"pt-1.5 border-t border-slate-800/80 space-y-1.5",children:[g.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2 items-center",children:[g.jsxs("div",{className:"flex items-center gap-1 flex-wrap",children:[g.jsx("span",{className:"text-[10px] font-bold text-slate-400 mr-0.5",children:"Uso:"}),[["longitudinal","📏 Longitudinal"],["transverse","📐 Transversal"]].map(([T,se])=>g.jsx("button",{type:"button",onClick:()=>kt(T),className:`px-2 py-1 rounded-md text-[10px] font-bold border transition cursor-pointer ${be.benchConfig.orientation===T?"bg-amber-500/20 border-amber-400 text-amber-300":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:se},T))]}),g.jsxs("div",{className:"flex items-center gap-1.5",children:[g.jsx("label",{className:"text-[10px] font-bold text-slate-400 shrink-0",children:"Apoyo:"}),g.jsx("select",{value:be.benchConfig.support,onChange:T=>Fr(T.target.value),className:"flex-1 min-w-0 bg-slate-900 border border-cyan-500/40 rounded-lg px-2 py-1 text-[11px] text-cyan-200 font-semibold focus:outline-none focus:border-cyan-400 cursor-pointer",children:Wx.map(T=>g.jsx("option",{value:T.id,children:T.label},T.id))})]})]}),be.station==="bench"&&g.jsxs("div",{className:"flex flex-wrap items-center gap-1",children:[g.jsx("span",{className:"text-[10px] font-bold text-slate-400 mr-0.5",children:"Respaldo:"}),Vx.map(T=>g.jsx("button",{type:"button",onClick:()=>Pn(T.deg),className:`px-2 py-0.5 rounded-md text-[10px] font-bold border transition cursor-pointer ${Math.abs(be.benchConfig.inclineDeg-T.deg)<=5?"bg-emerald-500/20 border-emerald-400 text-emerald-300":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:T.label},T.deg))]})]}),H&&P&&g.jsxs("div",{className:"pt-2 border-t border-slate-800 space-y-1.5 bg-slate-900/70 rounded-lg p-2",children:[g.jsxs("div",{className:"flex items-center justify-between text-[10px]",children:[g.jsx("span",{className:"font-bold text-cyan-300",children:"📦 Desplazar objeto respecto al maniquí"}),g.jsx("button",{type:"button",onClick:ne,className:"text-amber-300 hover:underline font-bold cursor-pointer",children:"↺ Auto-centrar (0)"})]}),g.jsx(bt,{label:"Izquierda / Derecha (X)",value:be.stationOffset.x,min:-.9,max:.9,step:.02,unit:"m",onChange:T=>ve({x:T})}),g.jsx(bt,{label:"Adelante / Atrás (Z)",value:be.stationOffset.z,min:-.9,max:.9,step:.02,unit:"m",onChange:T=>ve({z:T})}),g.jsx(bt,{label:"Altura objeto (Y)",value:be.stationOffset.y,min:-.35,max:.55,step:.02,unit:"m",onChange:T=>ve({y:T})}),g.jsx(bt,{label:"Rotar objeto",value:be.stationOffset.yawDeg,min:-180,max:180,step:5,unit:"°",onChange:T=>ve({yawDeg:T})})]})]}),g.jsxs("div",{className:"bg-slate-950/60 border border-slate-800/90 rounded-xl p-2.5 space-y-2",children:[g.jsx("span",{className:"block text-[10px] font-bold uppercase text-slate-400",children:"3. Implemento / Pesas / Soga / Poleas (Combinable con Banco)"}),g.jsx("div",{className:"flex flex-wrap gap-1",children:jx.map(T=>g.jsx("button",{type:"button",onClick:()=>lr(T.id),className:`px-2 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${be.load===T.id?"bg-emerald-500/20 border-emerald-400 text-emerald-300":"bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-600"}`,children:T.label},T.id))}),A&&g.jsxs("div",{className:"flex flex-wrap items-center gap-2 pt-1 border-t border-slate-800/80",children:[g.jsxs("div",{className:"flex flex-wrap items-center gap-1",children:[g.jsx("span",{className:"text-[10px] font-bold text-slate-400",children:"Tamaño:"}),qx.map(T=>g.jsx("button",{type:"button",onClick:()=>ee(se=>({...se,weightSize:T.id})),className:`px-2 py-0.5 rounded-md text-[10px] font-bold border transition cursor-pointer ${be.weightSize===T.id?"bg-amber-500/20 border-amber-400 text-amber-300":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:T.label},T.id))]}),g.jsxs("div",{className:"flex flex-wrap items-center gap-1",children:[g.jsx("span",{className:"text-[10px] font-bold text-slate-400",children:"Colocación:"}),Xx.map(T=>g.jsx("button",{type:"button",onClick:()=>ee(se=>({...se,loadPlacement:T.id})),className:`px-2 py-0.5 rounded-md text-[10px] font-semibold border transition cursor-pointer ${be.loadPlacement===T.id?"bg-cyan-500/20 border-cyan-400 text-cyan-200":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:T.label},T.id))]})]}),g.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-800/80",children:[g.jsxs("div",{className:"flex flex-wrap items-center gap-1",children:[g.jsx("span",{className:"text-[10px] font-bold text-slate-400",children:"Accesorio piernas:"}),Kx.map(T=>g.jsx("button",{type:"button",onClick:()=>ee(se=>({...se,extraProp:T.id})),className:`px-2 py-0.5 rounded-md text-[10px] font-bold border transition cursor-pointer ${be.extraProp===T.id?"bg-emerald-500/20 border-emerald-400 text-emerald-300":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:T.label},T.id))]}),g.jsxs("div",{className:"flex flex-wrap items-center gap-1",children:[g.jsx("span",{className:"text-[10px] font-bold text-slate-400",children:"Cámara:"}),Yx.map(T=>g.jsx("button",{type:"button",onClick:()=>ee(se=>({...se,camera:T.id,orbitYaw:void 0,orbitPitch:void 0,orbitDistance:void 0})),className:`px-1.5 py-0.5 rounded-md text-[10px] font-bold border transition cursor-pointer ${p.camera===T.id&&!bi?"bg-indigo-500/20 border-indigo-400 text-indigo-300":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:T.label},T.id))]})]}),g.jsx(bt,{label:s.speedLabel||"Velocidad ciclo",value:p.frameDelayMs,min:55,max:130,step:5,unit:"ms",onChange:T=>f(se=>({...se,frameDelayMs:T}))})]})]})]}),g.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-3 space-y-2.5",children:[g.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[g.jsxs("div",{className:"flex flex-wrap items-center gap-1",children:[(p.poseM?["A","M","B"]:["A","B"]).map(T=>{const se=T==="A"?"bg-emerald-500 text-slate-950 border-emerald-400":T==="M"?"bg-amber-400 text-slate-950 border-amber-300":"bg-cyan-400 text-slate-950 border-cyan-300";return g.jsxs("button",{type:"button",onClick:()=>{Pe(T),fe(T)},className:`px-2.5 py-1 rounded-lg text-xs font-extrabold border transition cursor-pointer ${Te===T?se:"bg-slate-900 text-slate-300 border-slate-700"}`,children:["Pose ",T," ",T==="A"?"(Inicio)":T==="M"?"(Media)":"(Fin)"]},T)}),g.jsx("button",{type:"button",onClick:it,title:"Añade o quita una pose intermedia para ejercicios compuestos (ej. Thruster, Clean & Press, Burpee)",className:`px-2 py-1 rounded-lg text-[10px] font-bold border transition cursor-pointer ${p.poseM?"bg-rose-500/15 border-rose-500/40 text-rose-300":"bg-slate-900 border-slate-700 text-cyan-300 hover:border-cyan-500/50"}`,children:p.poseM?"× Quitar Pose M":"+ Pose Media (3 fases)"})]}),g.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[g.jsxs("button",{type:"button",onClick:Dr,title:`Invertir izquierda y derecha solo en Pose ${Te}`,className:"px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-cyan-300 cursor-pointer",children:["⇄ Espejar Pose ",Te]}),g.jsx("button",{type:"button",onClick:Lr,className:"px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-slate-300 cursor-pointer",children:s.copyAToB||"Copiar A → B"}),g.jsx("button",{type:"button",onClick:Hn,className:"px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10px] font-bold text-slate-300 cursor-pointer",children:"A ↔ B"})]})]}),g.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[g.jsx("div",{className:"grid grid-cols-3 gap-1 flex-1 min-w-[240px]",children:[["torso",s.torsoHeightTab||"Cadera y Torso"],["arms",s.armsTab||"Brazos y Agarre"],["legs","Piernas y Tobillos"]].map(([T,se])=>g.jsx("button",{type:"button",onClick:()=>ue(T),className:`py-1 px-2 rounded-lg text-[11px] font-bold transition cursor-pointer ${xt===T?"bg-slate-800 text-emerald-300 border border-emerald-500/40":"bg-slate-900/60 text-slate-400 hover:text-slate-200"}`,children:se},T))}),g.jsxs("span",{className:`px-2 py-0.5 rounded-full text-[10px] font-extrabold border shrink-0 ${Te==="A"?"bg-emerald-500/15 border-emerald-500/40 text-emerald-300":Te==="M"?"bg-amber-500/15 border-amber-500/40 text-amber-300":"bg-cyan-500/15 border-cyan-500/40 text-cyan-300"}`,children:["● Editando Pose ",Te," ",Te==="A"?"(Inicio)":Te==="M"?"(Media)":"(Fin)"]})]}),xt==="torso"&&g.jsxs("div",{className:"space-y-1.5",children:[g.jsx(bt,{label:"Desplazar lateral (X)",value:ce.pelvisOffsetX??0,min:-.42,max:.42,step:.02,unit:"m",onChange:T=>Se({pelvisOffsetX:T})}),g.jsx(bt,{label:"Altura cadera (Y)",value:ce.pelvisOffsetY,min:-.55,max:.4,step:.02,unit:"m",onChange:T=>Se({pelvisOffsetY:T})}),g.jsx(bt,{label:"Adelante / Atrás (Z)",value:ce.pelvisOffsetZ??0,min:-.45,max:.45,step:.02,unit:"m",onChange:T=>Se({pelvisOffsetZ:T})}),g.jsx(bt,{label:"Inclinar pelvis",value:ce.pelvisPitch??0,min:-60,max:60,onChange:T=>Se({pelvisPitch:T})}),g.jsx(bt,{label:"Giro lateral pelvis",value:ce.pelvisRoll??0,min:-90,max:90,onChange:T=>Se({pelvisRoll:T})}),g.jsx(bt,{label:"Inclinar torso",value:ce.torsoPitch,min:-75,max:85,onChange:T=>Se({torsoPitch:T})}),g.jsx(bt,{label:"Giro torso",value:ce.torsoTwist,min:-70,max:70,onChange:T=>Se({torsoTwist:T})}),g.jsx(bt,{label:"Ladeo lateral torso",value:ce.torsoRoll,min:-50,max:50,onChange:T=>Se({torsoRoll:T})}),g.jsx(bt,{label:"Cabeza",value:ce.headPitch,min:-40,max:40,onChange:T=>Se({headPitch:T})})]}),xt==="arms"&&g.jsxs("div",{className:"space-y-2",children:[g.jsxs("div",{className:"flex flex-wrap items-center gap-1 pb-1 border-b border-slate-800/80",children:[g.jsx("span",{className:"text-[10px] font-bold text-slate-400 mr-1",children:"Poses rápidas:"}),$x.map(T=>g.jsx("button",{type:"button",onClick:()=>Se(T.patch),className:"px-2 py-0.5 rounded-md bg-slate-900 hover:bg-emerald-500/20 border border-slate-700 hover:border-emerald-500/40 text-[10px] font-semibold text-slate-200 transition cursor-pointer",children:T.label},T.label))]}),g.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[g.jsxs("label",{className:"flex items-center gap-2 text-[11px] text-slate-300 cursor-pointer",children:[g.jsx("input",{type:"checkbox",checked:ze,onChange:T=>ft(T.target.checked),className:"accent-emerald-500"}),g.jsx("span",{children:s.symmetricArmsLabel||"Mover ambos brazos iguales (simétrico)"})]}),g.jsxs("div",{className:"flex items-center gap-1",children:[g.jsx("span",{className:"text-[10px] font-bold text-slate-400",children:"Agarre:"}),[[0,"Neutro"],[80,"Prono"],[-80,"Supino"]].map(([T,se])=>g.jsx("button",{type:"button",onClick:()=>Se({leftWristRot:T,rightWristRot:T}),className:"px-2 py-0.5 rounded bg-slate-900 hover:bg-cyan-500/20 border border-slate-700 text-[10px] font-semibold text-cyan-200 cursor-pointer",children:se},se))]})]}),g.jsxs("div",{className:"space-y-1.5",children:[g.jsx(bt,{label:ze?"Brazos adelante":"Brazo Izq. adelante",value:ce.leftArmLift,min:-55,max:180,onChange:T=>Se(ze?{leftArmLift:T,rightArmLift:T}:{leftArmLift:T})}),!ze&&g.jsx(bt,{label:"Brazo Der. adelante",value:ce.rightArmLift,min:-55,max:180,onChange:T=>Se({rightArmLift:T})}),g.jsx(bt,{label:ze?"Abrir brazos":"Abrir brazo Izq.",value:ce.leftArmOut,min:-30,max:165,onChange:T=>Se(ze?{leftArmOut:T,rightArmOut:T}:{leftArmOut:T})}),!ze&&g.jsx(bt,{label:"Abrir brazo Der.",value:ce.rightArmOut,min:-30,max:165,onChange:T=>Se({rightArmOut:T})}),g.jsx(bt,{label:ze?"Rotación hombros":"Rotación hombro Izq.",value:ce.leftArmRot??0,min:-90,max:90,onChange:T=>Se(ze?{leftArmRot:T,rightArmRot:T}:{leftArmRot:T})}),!ze&&g.jsx(bt,{label:"Rotación hombro Der.",value:ce.rightArmRot??0,min:-90,max:90,onChange:T=>Se({rightArmRot:T})}),g.jsx(bt,{label:ze?"Flexión codos":"Codo Izq.",value:ce.leftElbowFlex,min:0,max:145,onChange:T=>Se(ze?{leftElbowFlex:T,rightElbowFlex:T}:{leftElbowFlex:T})}),!ze&&g.jsx(bt,{label:"Codo Der.",value:ce.rightElbowFlex,min:0,max:145,onChange:T=>Se({rightElbowFlex:T})}),g.jsx(bt,{label:ze?"Giro muñecas":"Muñeca Izq.",value:ce.leftWristRot??0,min:-90,max:90,onChange:T=>Se(ze?{leftWristRot:T,rightWristRot:T}:{leftWristRot:T})}),!ze&&g.jsx(bt,{label:"Muñeca Der.",value:ce.rightWristRot??0,min:-90,max:90,onChange:T=>Se({rightWristRot:T})})]})]}),xt==="legs"&&g.jsxs("div",{className:"space-y-2",children:[g.jsxs("div",{className:"flex flex-wrap items-center gap-1 pb-1 border-b border-slate-800/80",children:[g.jsx("span",{className:"text-[10px] font-bold text-slate-400 mr-1",children:"Poses rápidas:"}),Zx.map(T=>g.jsx("button",{type:"button",onClick:()=>Se(T.patch),className:"px-2 py-0.5 rounded-md bg-slate-900 hover:bg-emerald-500/20 border border-slate-700 hover:border-emerald-500/40 text-[10px] font-semibold text-slate-200 transition cursor-pointer",children:T.label},T.label))]}),g.jsxs("label",{className:"flex items-center gap-2 text-[11px] text-slate-300 cursor-pointer",children:[g.jsx("input",{type:"checkbox",checked:et,onChange:T=>Ut(T.target.checked),className:"accent-emerald-500"}),g.jsx("span",{children:s.symmetricLegsLabel||"Mover ambas piernas iguales (simétrico)"})]}),g.jsxs("div",{className:"space-y-1.5",children:[g.jsx(bt,{label:et?"Subir piernas":"Cadera Izq.",value:ce.leftHipFlex,min:-55,max:135,onChange:T=>Se(et?{leftHipFlex:T,rightHipFlex:T}:{leftHipFlex:T})}),!et&&g.jsx(bt,{label:"Cadera Der.",value:ce.rightHipFlex,min:-55,max:135,onChange:T=>Se({rightHipFlex:T})}),g.jsx(bt,{label:et?"Abrir piernas":"Abrir Izq.",value:ce.leftHipOut,min:-30,max:70,onChange:T=>Se(et?{leftHipOut:T,rightHipOut:T}:{leftHipOut:T})}),!et&&g.jsx(bt,{label:"Abrir Der.",value:ce.rightHipOut,min:-30,max:70,onChange:T=>Se({rightHipOut:T})}),g.jsx(bt,{label:et?"Rotación cadera":"Rotación Izq.",value:ce.leftHipRot??0,min:-55,max:55,onChange:T=>Se(et?{leftHipRot:T,rightHipRot:T}:{leftHipRot:T})}),!et&&g.jsx(bt,{label:"Rotación Der.",value:ce.rightHipRot??0,min:-55,max:55,onChange:T=>Se({rightHipRot:T})}),g.jsx(bt,{label:et?"Flexión rodillas":"Rodilla Izq.",value:ce.leftKneeFlex,min:0,max:145,onChange:T=>Se(et?{leftKneeFlex:T,rightKneeFlex:T}:{leftKneeFlex:T})}),!et&&g.jsx(bt,{label:"Rodilla Der.",value:ce.rightKneeFlex,min:0,max:145,onChange:T=>Se({rightKneeFlex:T})}),g.jsx(bt,{label:et?"Tobillos (Punta/Talón)":"Tobillo Izq.",value:ce.leftAnkleFlex??0,min:-35,max:55,onChange:T=>Se(et?{leftAnkleFlex:T,rightAnkleFlex:T}:{leftAnkleFlex:T})}),!et&&g.jsx(bt,{label:"Tobillo Der.",value:ce.rightAnkleFlex??0,min:-35,max:55,onChange:T=>Se({rightAnkleFlex:T})})]})]})]}),g.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-xl p-3 space-y-2",children:[g.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-end gap-2.5",children:[g.jsxs("div",{className:"flex-1 min-w-0",children:[g.jsx("label",{className:"block text-[11px] font-extrabold uppercase tracking-wider text-cyan-400 mb-1",children:"🏷️ Guardar con el nombre:"}),g.jsx("input",{type:"text",value:x,onChange:T=>_(T.target.value),onMouseDown:T=>T.stopPropagation(),onClick:T=>T.stopPropagation(),placeholder:"Ej. Remo Banco Mano Der.",className:"w-full bg-slate-900 border border-cyan-500/40 rounded-lg px-3 py-2 text-xs sm:text-sm text-cyan-100 font-semibold placeholder-slate-500 focus:outline-none focus:border-cyan-400"})]}),g.jsxs("div",{className:"flex flex-wrap items-center gap-2 shrink-0",children:[g.jsx("button",{type:"button",disabled:Ue||!!I,onClick:Nr,className:"py-2 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-slate-950 font-black text-xs sm:text-sm transition cursor-pointer",children:Ue?s.creatingGifBtn||"⏳ Generando GIF...":a?"✅ Guardar y cargar en ejercicio":r?s.saveToGalleryBtn||"⭐ Guardar en mi galería":"🎨 Guardar y aplicar"}),!a&&g.jsx("button",{type:"button",disabled:Ue||!!I,onClick:Ir,className:"py-2 px-3.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 disabled:opacity-60 text-cyan-200 font-bold text-xs sm:text-sm border border-cyan-500/40 transition cursor-pointer",title:s.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:s.saveGifBtn||"💾 Guardar GIF"})]})]}),Ie&&g.jsx("p",{className:"text-xs text-emerald-300 font-semibold",children:Ie})]})]})};function $n(i){const e=i.trim();return e?/^(Ejercicio|Exercise|Exercício|Exercice|Übung|Esercizio)\s+\d+$/i.test(e):!0}const Qx=({exercise:i,index:e,total:t,t:n=Fi.es,onChange:r,onDuplicate:a,onDelete:s,onMoveUp:o,onMoveDown:d})=>{const c=Ha(i),[h,l]=pe.useState(!1),[u,m]=pe.useState("catalog"),[x,_]=pe.useState(""),[p,f]=pe.useState("all"),[y,C]=pe.useState(!1),[M,v]=pe.useState(!1),[S,b]=pe.useState(null),[w,R]=pe.useState(null),[F,O]=pe.useState(()=>bn()),[N,W]=pe.useState(""),[D,V]=pe.useState(""),[$,z]=pe.useState(null),[q,B]=pe.useState(null),L=pe.useRef(null),X=pe.useRef(!1),Y=Ro(i),G=Oa(i.mediaRef||i.mediaId),H=pu(i.mediaData);pe.useEffect(()=>{h&&O(bn())},[h]);const ie=ue=>{R(ue),setTimeout(()=>R(null),3500)},de=pe.useMemo(()=>{const ue=x.trim().toLowerCase();return wn.filter(Ue=>p!=="all"&&Ue.discipline!==p?!1:ue?Ue.label.toLowerCase().includes(ue)||Ue.category.toLowerCase().includes(ue)||Ue.key.toLowerCase().includes(ue)||Ma(Ue.discipline,n).toLowerCase().includes(ue)||Aa(Ue.muscleGroup,n).toLowerCase().includes(ue)||wa(Ue.equipment,n).toLowerCase().includes(ue):!0)},[x,p,n]),fe=pe.useMemo(()=>{const ue=x.trim().toLowerCase();return ue?F.filter(Ue=>Ue.label.toLowerCase().includes(ue)||Ue.category.toLowerCase().includes(ue)):F},[F,x]),le=(ue,Ue)=>{r({...i,[ue]:typeof Ue=="string"?Ue:Math.max(0,Number(Ue)||0)})},Re=ue=>{const{mediaData:Ue,mediaId:at,...Ie}=i,ge=$n(i.name)?ue.label:i.name;r({...Ie,name:ge,mediaRef:ue.mediaRef}),b(null),l(!1)},Te=ue=>{const{mediaRef:Ue,mediaId:at,...Ie}=i;r({...Ie,name:ue.label,mediaData:ue.mediaData}),b(null),l(!1)},Pe=ue=>{W(ue.label),V(`${ue.label} (Personalizado)`),z(null),B(ue.label),m("creator3d"),l(!0)},Ye=ue=>{W(ue.sourceQuery||ue.label),V(`${ue.label} (Variante)`),z(ue.spec3D??null),B(ue.label),m("creator3d"),l(!0)},rt=()=>{const ue=bn(),Ue=i.mediaData?ue.find(at=>at.mediaData===i.mediaData):void 0;if(Ue)W(Ue.sourceQuery||Ue.label),V(i.name.trim()||Ue.label),z(Ue.spec3D??null),B(Ue.label);else if(G)W(G.label),V(i.name.trim()&&i.name.trim().toLowerCase()!==G.label.toLowerCase()?i.name.trim():`${G.label} (Personalizado)`),z(null),B(G.label);else{const at=i.name.trim()&&!$n(i.name)?i.name.trim():"Sentadillas";W(at),V(Y?`${at} (Modificado)`:at),z(null),B(Y?at:null)}m("creator3d"),l(!0)},ze=async()=>{if(!(!Y||M)){v(!0);try{const ue=await Wd(Y),Ue=$n(i.name)?(G==null?void 0:G.label)||"Ejercicio":i.name.trim(),at=mi(Ue,!0),Ie=bn(),ge=i.mediaData?Ie.find(Oe=>Oe.mediaData===i.mediaData):void 0,I=ge!=null&&ge.spec3D?Ua(ge.spec3D):void 0,Ze=_r({label:at,category:"Espejado",mediaData:ue.mediaData,sourceQuery:mi((ge==null?void 0:ge.sourceQuery)||Ue),spec3D:I});O(Ze);const{mediaRef:ke,mediaId:Ve,...he}=i,Je=$n(i.name)?at:mi(i.name);r({...he,name:Je,mediaData:ue.mediaData}),ie(`⇄ GIF espejado: "${at}"`)}catch{ie("⚠️ No se pudo espejar el GIF.")}finally{v(!1)}}},ft=async(ue,Ue)=>{const at=ue||Y;if(!at)return;const Ie=Ue||($n(i.name)?G==null?void 0:G.label:i.name.trim())||"ejercicio";try{const ge=await wc(at,Ie);ge&&ie(`${n.gifSavedNotice||"💾 GIF guardado"}: ${ge}`)}catch{ie("⚠️ No se pudo guardar el archivo GIF.")}},et=()=>{const{mediaData:ue,mediaRef:Ue,mediaId:at,...Ie}=i;r(Ie),b(null),l(!1)},Ut=(ue,Ue,at)=>{const{mediaRef:Ie,mediaId:ge,...I}=i,Ze=Ue&&Ue.trim()?Ue.trim():i.name;r({...I,name:Ze,mediaData:ue}),O(bn()),b(null),l(!1),ie(`✅ GIF "${Ze}" aplicado al ejercicio`)},xt=async ue=>{var at;const Ue=(at=ue.target.files)==null?void 0:at[0];if(ue.target.value="",!!Ue){C(!0),b(null);try{const Ie=await Tx(Ue),ge=Ue.name.replace(/\.[^.]+$/,"").replace(/[_-]+/g," "),I=$n(i.name)&&ge?ge:i.name;_r({label:I||ge||"GIF Subido",category:"Subido de PC",mediaData:Ie.mediaData,sourceQuery:I||ge}),O(bn());const{mediaRef:Ze,mediaId:ke,...Ve}=i;r({...Ve,name:I,mediaData:Ie.mediaData}),l(!1)}catch(Ie){b(Ie instanceof Error?Ie.message:"No se pudo procesar la imagen o GIF seleccionado.")}finally{C(!1)}}};return g.jsxs("div",{className:"bg-slate-800/90 border border-slate-700/80 rounded-2xl p-4 shadow-sm hover:border-slate-600 transition",children:[w&&g.jsx("div",{className:"mb-3 px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center justify-between",children:g.jsx("span",{children:w})}),g.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-start justify-between gap-3.5 mb-3.5",children:[g.jsxs("div",{className:"flex items-start gap-3.5 flex-1 min-w-0",children:[g.jsxs("div",{className:"relative shrink-0",children:[g.jsx("button",{type:"button",onClick:()=>{b(null),B(null),m("catalog"),l(!0)},title:Y?n.changeGifTitle||"Cambiar o editar GIF del ejercicio":n.addGifTitle||"Elegir o crear GIF animado 3D",className:`w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-2 overflow-hidden flex flex-col items-center justify-center transition cursor-pointer shadow-md ${Y?"border-emerald-500/70 bg-slate-950 hover:border-emerald-400":"border-dashed border-slate-600 bg-slate-900/80 hover:border-emerald-500/60 text-slate-400 hover:text-emerald-400"}`,children:Y?g.jsxs(g.Fragment,{children:[g.jsx("img",{src:Y,alt:i.name||n.exerciseDefaultName||"Ejercicio",className:"w-full h-full object-contain bg-[#101827]"}),G?g.jsx("span",{className:"absolute bottom-0 left-0 right-0 bg-slate-950/85 text-[9px] font-extrabold text-emerald-400 text-center leading-tight py-0.5 truncate px-1",children:G.label}):H!==null?g.jsxs("span",{className:"absolute bottom-0 left-0 right-0 bg-slate-950/85 text-[9px] font-mono font-bold text-cyan-300 text-center leading-tight py-0.5",children:["GIF 3D · ",H,"KB"]}):null]}):g.jsxs("div",{className:"flex flex-col items-center justify-center p-2 text-center",children:[g.jsx("span",{className:"text-xl mb-1",children:"🎬"}),g.jsx("span",{className:"text-[11px] font-extrabold tracking-tight leading-tight",children:"Elegir / Crear GIF"})]})}),Y&&g.jsx("button",{type:"button",onClick:et,title:n.removeGifTitle||"Quitar GIF / imagen",className:"absolute -top-2 -right-2 w-6 h-6 rounded-full bg-rose-600 hover:bg-rose-500 text-white text-xs font-black flex items-center justify-center shadow-lg cursor-pointer",children:"×"})]}),g.jsxs("div",{className:"flex-1 min-w-0 space-y-2",children:[g.jsxs("div",{className:"flex items-center gap-2",children:[g.jsx("span",{className:"flex items-center justify-center w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-xs shrink-0",children:e+1}),g.jsx("input",{type:"text",value:i.name,onChange:ue=>le("name",ue.target.value),placeholder:n.exerciseNamePlaceholder||"Nombre del ejercicio",className:"flex-1 bg-slate-900/70 border border-slate-700 rounded-xl px-3 py-2 text-sm sm:text-base font-bold text-slate-100 focus:outline-none focus:border-emerald-500"})]}),g.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[g.jsxs("button",{type:"button",onClick:()=>{b(null),B(null),m("catalog"),l(!0)},className:"px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-700 text-slate-200 border border-slate-700 text-[11px] font-bold transition cursor-pointer",children:["📚 ",Y?"Cambiar GIF":"Catálogo GIFs"]}),g.jsxs("button",{type:"button",onClick:rt,className:"px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/40 text-[11px] font-bold transition cursor-pointer",title:"Modificar este GIF en el editor 3D y guardarlo con otro nombre",children:["✏️ ",Y?"Editar GIF 3D / Renombrar":"Crear GIF 3D"]}),Y&&g.jsx("button",{type:"button",disabled:M,onClick:()=>void ze(),className:"px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 disabled:opacity-50 text-amber-300 border border-amber-500/40 text-[11px] font-bold transition cursor-pointer",title:"Invertir horizontalmente el GIF (ej. pierna/brazo derecho ↔ izquierdo)",children:M?"⏳ Espejando...":"⇄ Espejar GIF"}),Y&&g.jsx("button",{type:"button",onClick:()=>void ft(),className:"px-2.5 py-1 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/40 text-[11px] font-bold transition cursor-pointer",title:n.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:n.saveGifBtn||"💾 Guardar GIF"})]})]})]}),g.jsxs("div",{className:"flex items-center space-x-1 self-end sm:self-start shrink-0",children:[g.jsx("button",{type:"button",onClick:o,disabled:e===0,className:"p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-700/60 disabled:opacity-30 disabled:cursor-not-allowed",title:n.moveUpTitle||"Mover arriba",children:g.jsx($d,{size:16})}),g.jsx("button",{type:"button",onClick:d,disabled:e===t-1,className:"p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-700/60 disabled:opacity-30 disabled:cursor-not-allowed",title:n.moveDownTitle||"Mover abajo",children:g.jsx(Zd,{size:16})}),g.jsx("button",{type:"button",onClick:a,className:"p-1.5 rounded-lg text-slate-400 hover:text-indigo-400 hover:bg-slate-700/60",title:n.duplicateTitle||"Duplicar",children:g.jsx(Jd,{size:16})}),g.jsx("button",{type:"button",onClick:s,className:"p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-700/60",title:n.deleteTitle||"Eliminar",children:g.jsx(Qd,{size:16})})]})]}),g.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2.5",children:[g.jsxs("div",{children:[g.jsx("label",{className:"block text-[11px] font-bold text-cyan-400 mb-1",children:n.rounds}),g.jsx("input",{type:"number",min:1,value:i.roundCount,onChange:ue=>le("roundCount",parseInt(ue.target.value)||1),className:"w-full bg-slate-900/80 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm text-cyan-300 font-mono font-bold focus:outline-none focus:border-cyan-400"})]}),g.jsxs("div",{children:[g.jsx("label",{className:"block text-[11px] font-bold text-emerald-400 mb-1",children:n.work}),g.jsx("input",{type:"number",min:1,value:i.workDurationSeconds,onChange:ue=>le("workDurationSeconds",parseInt(ue.target.value)||0),className:"w-full bg-[#0F4D2A]/40 border border-emerald-500/40 rounded-lg px-2.5 py-1.5 text-sm text-emerald-300 font-mono font-bold focus:outline-none focus:border-emerald-400"})]}),g.jsxs("div",{children:[g.jsx("label",{className:"block text-[11px] font-bold text-rose-400 mb-1",children:n.restBetween}),g.jsx("input",{type:"number",min:0,value:i.restBetweenRoundsSeconds,onChange:ue=>le("restBetweenRoundsSeconds",parseInt(ue.target.value)||0),className:"w-full bg-[#7A0D1E]/40 border border-rose-500/40 rounded-lg px-2.5 py-1.5 text-sm text-rose-300 font-mono font-bold focus:outline-none focus:border-rose-400"})]}),g.jsxs("div",{children:[g.jsx("label",{className:"block text-[11px] font-bold text-amber-400 mb-1",children:n.restAfter}),g.jsx("input",{type:"number",min:0,value:i.restAfterExerciseSeconds,onChange:ue=>le("restAfterExerciseSeconds",parseInt(ue.target.value)||0),className:"w-full bg-[#5E3A00]/40 border border-amber-500/40 rounded-lg px-2.5 py-1.5 text-sm text-amber-300 font-mono font-bold focus:outline-none focus:border-amber-400"})]})]}),g.jsxs("div",{className:"mt-2.5 pt-2 border-t border-slate-700/50 flex justify-between items-center text-xs text-slate-400",children:[g.jsx("span",{children:n.estimatedDuration||"Duración estimada del ejercicio:"}),g.jsx("span",{className:"font-semibold text-slate-300 font-mono",children:Nt(c.totalSeconds)})]}),h&&g.jsx("div",{className:"fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4",onMouseDown:ue=>{X.current=ue.target===ue.currentTarget},onClick:ue=>{const Ue=X.current&&ue.target===ue.currentTarget;X.current=!1,Ue&&!y&&u!=="creator3d"&&l(!1)},children:g.jsxs("div",{className:`bg-slate-900 border border-slate-700 rounded-2xl w-full ${u==="creator3d"?"max-w-4xl":"max-w-2xl"} max-h-[92vh] flex flex-col shadow-2xl overflow-hidden transition-all`,onMouseDown:ue=>ue.stopPropagation(),onClick:ue=>ue.stopPropagation(),children:[g.jsxs("div",{className:"flex items-center justify-between px-5 py-3.5 border-b border-slate-800",children:[g.jsxs("div",{children:[g.jsx("h3",{className:"text-base font-black text-white",children:n.mediaModalTitle||"Animación GIF del ejercicio"}),g.jsx("p",{className:"text-xs text-slate-400",children:"Elige del catálogo, edita cualquier GIF para guardarlo con otro nombre o guárdalo en tu PC"})]}),g.jsx("button",{type:"button",onClick:()=>!y&&l(!1),className:"w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold flex items-center justify-center cursor-pointer",children:"×"})]}),g.jsxs("div",{className:"grid grid-cols-2 gap-1.5 px-4 pt-3 pb-2 bg-slate-950/60 border-b border-slate-800/80",children:[g.jsxs("button",{type:"button",onClick:()=>m("catalog"),className:`py-2 px-3 rounded-xl text-xs font-extrabold border transition cursor-pointer ${u==="catalog"?"bg-emerald-500/15 border-emerald-400 text-emerald-300":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:["📚 ",n.tabCatalog||"Catálogo"," (",wn.length+F.length,") /"," ",n.tabUploadShort||"Cargar de PC"]}),g.jsx("button",{type:"button",onClick:()=>{if(!N){const ue=(G==null?void 0:G.label)||($n(i.name)?"":i.name.trim())||x.trim();W(ue),V(G?`${G.label} (Personalizado)`:ue)}m("creator3d")},className:`py-2 px-3 rounded-xl text-xs font-extrabold border transition cursor-pointer ${u==="creator3d"?"bg-emerald-500/15 border-emerald-400 text-emerald-300":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:n.gifCreatorDualTab||"✨ Editor de GIF (IA / 3D)"})]}),g.jsx("div",{className:"p-4 space-y-4 overflow-y-auto flex-1",children:u==="creator3d"?g.jsx(Vd,{initialExerciseName:N||(G==null?void 0:G.label)||($n(i.name)?"":i.name.trim())||x.trim(),initialSaveAsName:D||(G?`${G.label} (Personalizado)`:$n(i.name)?"":i.name.trim()),initialSpec:$,editingSourceLabel:q,t:n,onApplyGif:Ut}):g.jsxs(g.Fragment,{children:[g.jsxs("div",{children:[g.jsx("input",{ref:L,type:"file",accept:"image/gif,image/png,image/jpeg,image/webp",onChange:xt,className:"hidden"}),g.jsx("button",{type:"button",disabled:y,onClick:()=>{var ue;return(ue=L.current)==null?void 0:ue.click()},className:"w-full py-2.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-slate-950 font-extrabold text-sm transition flex items-center justify-center gap-2 cursor-pointer",children:y?g.jsx("span",{children:n.optimizingGifBtn||"⏳ Optimizando GIF / imagen (220×220)..."}):g.jsx("span",{children:"📂 Cargar GIF desde una carpeta de mi PC (se añade a tu catálogo)"})}),S&&g.jsxs("p",{className:"mt-2 text-xs text-rose-400 font-medium",children:["⚠️ ",S]})]}),g.jsx("input",{type:"text",value:x,onChange:ue=>_(ue.target.value),placeholder:n.searchExercisePlaceholder||"Buscar ejercicio (ej. burpees, boxeo, plancha)...",className:"w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"}),g.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[g.jsxs("button",{type:"button",onClick:()=>f("all"),className:`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${p==="all"?"bg-emerald-500 text-slate-950":"bg-slate-800/90 text-slate-300 hover:bg-slate-700 border border-slate-700/70"}`,children:[n.allDisciplinesLabel||"Todos"," (",wn.length,")"]}),yc.map(ue=>{const Ue=wn.filter(Ie=>Ie.discipline===ue).length,at=p===ue;return g.jsxs("button",{type:"button",onClick:()=>f(ue),className:`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${at?"bg-emerald-500 text-slate-950":"bg-slate-800/90 text-slate-300 hover:bg-slate-700 border border-slate-700/70"}`,children:[Ma(ue,n)," (",Ue,")"]},ue)})]}),fe.length>0&&g.jsxs("div",{className:"space-y-2",children:[g.jsxs("div",{className:"flex items-center justify-between",children:[g.jsxs("span",{className:"text-xs font-extrabold uppercase tracking-wider text-cyan-400",children:["⭐ Mi Catálogo Personal (",fe.length,")"]}),g.jsx("span",{className:"text-[11px] text-slate-400",children:"GIFs creados o editados por ti"})]}),g.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-3",children:fe.map(ue=>g.jsxs("div",{className:"rounded-xl p-2.5 border border-cyan-500/40 bg-slate-950/90 flex flex-col items-center gap-2 relative",children:[g.jsx("button",{type:"button",onClick:()=>{O(Mc(ue.id))},title:"Eliminar de Mi Catálogo",className:"absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white text-xs font-bold flex items-center justify-center cursor-pointer",children:"×"}),g.jsxs("button",{type:"button",onClick:()=>Te(ue),className:"flex flex-col items-center gap-1.5 w-full cursor-pointer",children:[g.jsx("img",{src:ue.mediaData,alt:ue.label,className:"w-24 h-24 rounded-xl object-contain bg-[#101827] border border-slate-800"}),g.jsx("span",{className:"text-xs font-bold text-cyan-200 leading-tight line-clamp-2 text-center",children:ue.label})]}),g.jsxs("div",{className:"grid grid-cols-2 gap-1 w-full",children:[g.jsx("button",{type:"button",onClick:()=>Ye(ue),className:"py-1 px-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 text-[10px] font-bold transition cursor-pointer",children:"✏️ Editar"}),g.jsx("button",{type:"button",onClick:()=>void ft(ue.mediaData,ue.label),className:"py-1 px-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-300 text-[10px] font-bold transition cursor-pointer",title:n.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:n.saveGifShortBtn||"💾 Guardar"})]})]},ue.id))})]}),g.jsxs("div",{children:[g.jsxs("div",{className:"flex items-center justify-between mb-2",children:[g.jsxs("span",{className:"text-xs font-extrabold uppercase tracking-wider text-slate-400",children:[n.integratedCatalog||"Catálogo integrado"," (",de.length,")"]}),Y&&g.jsx("button",{type:"button",onClick:et,className:"text-xs font-bold text-rose-400 hover:text-rose-300 cursor-pointer",children:n.clearCurrent||"Quitar actual"})]}),de.length===0?g.jsxs("div",{className:"bg-slate-950/80 border border-slate-800 rounded-xl p-4 text-center space-y-2.5",children:[g.jsxs("p",{className:"text-xs text-slate-400",children:[n.noPresetFound||"No hay ningún preset llamado"," ",g.jsxs("span",{className:"text-slate-200 font-semibold",children:['"',x.trim(),'"']})," ",n.inPresetsWord||"en los"," ",wn.length," ",n.presetsWord||"predefinidos."]}),g.jsxs("button",{type:"button",onClick:()=>{W(x.trim()),V(x.trim()),B(null),m("creator3d")},className:"px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black transition cursor-pointer",children:["🎨 ",n.createIn3dBtn||"Crear en el Creador 3D"," (",x.trim(),")"]})]}):g.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 gap-3",children:de.map(ue=>{const Ue=(G==null?void 0:G.key)===ue.key;return g.jsxs("div",{className:`rounded-xl p-2.5 border text-center transition flex flex-col items-center justify-between gap-2 ${Ue?"border-emerald-400 bg-emerald-500/15":"border-slate-800 bg-slate-950/80 hover:border-slate-600"}`,children:[g.jsxs("button",{type:"button",onClick:()=>Re(ue),className:"flex flex-col items-center gap-1.5 w-full cursor-pointer",children:[g.jsx("img",{src:ue.url,alt:ue.label,className:"w-24 h-24 rounded-xl object-contain bg-[#101827] border border-slate-800/80"}),g.jsx("span",{className:"text-xs font-bold text-slate-100 leading-tight line-clamp-2",children:ue.label}),g.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-1",children:[g.jsx("span",{className:"text-[9px] font-semibold px-1.5 py-0.5 rounded bg-slate-800 text-emerald-300",children:Aa(ue.muscleGroup,n)}),g.jsx("span",{className:"text-[9px] font-medium px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800",children:wa(ue.equipment,n)})]})]}),g.jsxs("div",{className:"grid grid-cols-2 gap-1 w-full pt-1 border-t border-slate-800/80",children:[g.jsx("button",{type:"button",onClick:()=>Pe(ue),className:"py-1 px-1.5 rounded-lg bg-slate-800 hover:bg-emerald-500/20 text-emerald-300 text-[10px] font-bold transition cursor-pointer",title:`Modificar "${ue.label}" en 3D y guardarlo con otro nombre`,children:"✏️ Editar 3D"}),g.jsx("button",{type:"button",onClick:()=>void ft(ue.url,ue.label),className:"py-1 px-1.5 rounded-lg bg-slate-800 hover:bg-cyan-500/20 text-cyan-300 text-[10px] font-bold transition cursor-pointer",title:n.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:n.saveGifShortBtn||"💾 Guardar"})]})]},ue.key)})})]})]})})]})})]})},eb=({initialWorkout:i,activeRoutineIndex:e=0,onSelectRoutineIndex:t,t:n=Fi.es,onWorkoutChange:r,onSaveFile:a,onOpenFile:s,onPreviewRoutine:o,onShareWhatsApp:d})=>{const[c,h]=pe.useState(i),[l,u]=pe.useState(null),[m,x]=pe.useState(null),_=eu.useRef(null);pe.useEffect(()=>{h(q=>q===i?q:i),x(null)},[i]),pe.useEffect(()=>{r==null||r(c)},[c,r]);const p=e>=0&&e<c.routines.length?e:0,f=c.routines[p],y=f.category??c.category??"Fitness",C=f.sport??c.sport??"Fitness",M=Er(f),v=q=>{u(q),setTimeout(()=>u(null),3500)},S=()=>{var B,L;const q=tx(f);if(!q.isValid){const X=q.errors[0];if(X.field==="routine.name"){const Y=n.errRoutineNameEmpty||"⚠️ Debes ingresar un nombre para la rutina antes de guardar (ej: HIIT / Tabata).";x(Y),v(Y),(B=_.current)==null||B.focus(),(L=_.current)==null||L.scrollIntoView({behavior:"smooth",block:"center"})}else v(`⚠️ ${X.message}`);return!1}return x(null),!0},b=(q,B)=>{h(L=>{const X=[...L.routines];return X[p]={...X[p],[q]:B},{...L,...p===0?{[q]:B}:{},routines:X}})},w=(q,B)=>{q==="name"&&typeof B=="string"&&B.trim()&&x(null),h(L=>{const X=[...L.routines];let Y=B;if(typeof B!="string"){const G=Number(B);q==="routineCycles"?Y=Math.min(99,Math.max(1,isNaN(G)?1:Math.floor(G))):Y=Math.min(86400,Math.max(0,isNaN(G)?0:Math.floor(G)))}return X[p]={...X[p],[q]:Y},{...L,routines:X}})},R=(q,B)=>{h(L=>{const X=[...L.routines],Y=[...X[p].exercises];return Y[q]=B,X[p]={...X[p],exercises:Y},{...L,routines:X}})},F=()=>{h(q=>{const B=[...q.routines],L=B[p].exercises,X=n.exerciseDefaultName||"Ejercicio",Y=new Set(L.map(de=>de.name.trim().toLowerCase()));let G=L.length+1,H=`${X} ${G}`;for(;Y.has(H.toLowerCase());)G++,H=`${X} ${G}`;const ie={..._c,id:"ex-"+Date.now(),name:H};return B[p]={...B[p],exercises:[...L,ie]},{...q,routines:B}})},O=q=>{h(B=>{const L=[...B.routines],Y={...L[p].exercises[q],id:"ex-"+Date.now()+"-"+Math.random().toString(36).slice(2,5)},G=[...L[p].exercises];return G.splice(q+1,0,Y),L[p]={...L[p],exercises:G},{...B,routines:L}})},N=q=>{if(f.exercises.length<=1){alert(n.minOneExerciseAlert||"La rutina debe tener al menos un ejercicio.");return}h(B=>{const L=[...B.routines],X=L[p].exercises.filter((Y,G)=>G!==q);return L[p]={...L[p],exercises:X},{...B,routines:L}})},W=(q,B)=>{const L=B==="up"?q-1:q+1;L<0||L>=f.exercises.length||h(X=>{const Y=[...X.routines],G=[...Y[p].exercises],H=G[q];return G[q]=G[L],G[L]=H,Y[p]={...Y[p],exercises:G},{...X,routines:Y}})},D=async()=>{if(!S())return;if(d){await d(c);return}const q=f.name.toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"rutina",B=JSON.stringify(c,null,2),L=new File([B],`${q}.wkt`,{type:"application/octet-stream"}),X=Fd(c,bc,!0),Y=`🔥 ¡${f.name}! • ⏱️ ${Nt(M.totalSeconds)} • 💪 ${f.exercises.length} ${n.exercisesWord||"ejercicios"}
📎 Toca la tarjeta o este enlace para abrir la rutina y descargar el archivo .wkt:
${X}`,G=await Ld(c,n);if(G){const H=new File([G],`${q}_card.png`,{type:"image/png"});if(typeof navigator.canShare=="function"&&navigator.canShare({files:[H,L]}))try{await navigator.share({title:f.name,text:Y,files:[H,L]});return}catch(ie){if((ie==null?void 0:ie.name)==="AbortError")return}}window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(Y)}`,"_blank")},V=()=>{if(!S())return;const q=Dd(c);window.location.href=q,v(n.openingApp||"Abriendo aplicación en el móvil...")},$=()=>{S()&&(o==null||o())},z=async()=>{if(!S())return;if(a){await a(c)!==!1&&v(`💾 ${n.savedAs||"Guardado"}: ${f.name.trim()}.wkt`);return}const q=new Blob([JSON.stringify(c,null,2)],{type:"application/octet-stream"}),B=URL.createObjectURL(q),L=document.createElement("a");L.href=B,L.download=`${f.name.trim().toLowerCase().replace(/\s+/g,"_")}.wkt`,L.click(),URL.revokeObjectURL(B),v("Archivo .wkt descargado.")};return g.jsxs("div",{className:"max-w-4xl mx-auto px-4 py-8",children:[l&&g.jsx("div",{className:`fixed bottom-6 right-6 z-50 font-semibold px-4 py-3 rounded-xl shadow-lg border animate-bounce ${l.startsWith("⚠️")?"bg-rose-600 text-white border-rose-400":"bg-emerald-500 text-slate-950 border-emerald-400"}`,children:l}),g.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-800",children:[g.jsxs("div",{className:"flex items-center space-x-3",children:[g.jsx(_a,{className:"w-10 h-10 shrink-0 shadow-md rounded-xl"}),g.jsxs("div",{children:[g.jsx("h1",{className:"text-2xl font-black text-slate-100 tracking-tight",children:n.appTitle}),g.jsx("p",{className:"text-xs text-slate-400",children:n.subtitle})]})]}),g.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[o&&g.jsx("button",{type:"button",onClick:$,className:"flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/30 rounded-lg text-xs font-bold transition cursor-pointer",children:g.jsx("span",{children:n.previewModeBtn||"👁️ Vista Previa"})}),s&&g.jsxs("button",{type:"button",onClick:s,className:"flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold transition cursor-pointer",title:n.openWktBtn||"Abrir archivo .wkt",children:[g.jsx(gc,{size:16}),g.jsx("span",{children:n.openFileBtn||"Abrir Archivo"})]}),g.jsxs("button",{type:"button",onClick:z,className:"flex items-center space-x-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs font-semibold transition cursor-pointer",title:n.saveAs||"Elegir dónde guardar el archivo .wkt",children:[g.jsx(xc,{size:16}),g.jsx("span",{children:n.saveLocalBtn||"Guardar Local"})]}),g.jsxs("button",{type:"button",onClick:D,className:"flex items-center space-x-1.5 px-3.5 py-1.5 bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 rounded-lg text-xs font-bold transition shadow-sm cursor-pointer",children:[g.jsx(Sa,{className:"w-4 h-4 shrink-0"}),g.jsx("span",{children:n.shareWhatsApp})]}),g.jsxs("button",{type:"button",onClick:V,className:"flex items-center space-x-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition cursor-pointer",children:[g.jsx(tu,{size:16}),g.jsx("span",{children:n.openInApp})]})]})]}),c.routines.length>1&&g.jsxs("div",{className:"bg-slate-900/90 border border-slate-700/80 rounded-2xl p-3.5 mb-4",children:[g.jsx("div",{className:"flex items-center justify-between mb-2",children:g.jsxs("span",{className:"text-[11px] font-bold uppercase tracking-wider text-slate-400",children:["📚 ",n.routinesInFile||"Rutinas en archivo"," (",c.routines.length,")"]})}),g.jsx("div",{className:"flex flex-wrap gap-2",children:c.routines.map((q,B)=>{const L=B===p;return g.jsxs("button",{type:"button",onClick:()=>t==null?void 0:t(B),className:`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${L?"bg-emerald-500/20 border-emerald-500 text-emerald-300":"bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:[B+1,". ",q.name||`Rutina ${B+1}`]},B)})})]}),g.jsxs("div",{className:"bg-slate-800/60 border border-slate-700/70 rounded-2xl p-5 mb-4",children:[g.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 mb-4",children:[g.jsxs("div",{children:[g.jsxs("label",{className:"block text-xs font-semibold text-slate-300 mb-1",children:[n.routineName," ",g.jsx("span",{className:"text-rose-400",children:"*"})]}),g.jsx("input",{ref:_,type:"text",value:f.name,onChange:q=>w("name",q.target.value),placeholder:"Por ejemplo: HIIT / Tabata",className:`w-full bg-slate-900 border rounded-xl px-3 py-2 text-slate-100 font-semibold placeholder-slate-500 focus:outline-none transition ${m?"border-rose-500 ring-2 ring-rose-500/30 focus:border-rose-400":"border-slate-700 focus:border-emerald-500"}`}),m&&g.jsx("p",{className:"mt-1.5 text-xs font-bold text-rose-400",children:m})]}),g.jsxs("div",{children:[g.jsx("label",{className:"block text-xs font-semibold text-slate-300 mb-1",children:n.author}),g.jsx("input",{type:"text",value:f.author,onChange:q=>w("author",q.target.value),placeholder:"",className:"w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"})]})]}),g.jsxs("div",{className:`grid grid-cols-2 ${f.routineCycles>1?"sm:grid-cols-5":"sm:grid-cols-4"} gap-3`,children:[g.jsxs("div",{children:[g.jsx("label",{className:"block text-[11px] font-medium text-slate-400 mb-1",children:n.category}),g.jsx("input",{type:"text",value:y,onChange:q=>b("category",q.target.value),placeholder:"Fitness...",className:"w-full bg-slate-900/90 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm text-slate-200"})]}),g.jsxs("div",{children:[g.jsx("label",{className:"block text-[11px] font-medium text-slate-400 mb-1",children:n.sport}),g.jsx("input",{type:"text",value:C,onChange:q=>b("sport",q.target.value),placeholder:"HIIT...",className:"w-full bg-slate-900/90 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm text-slate-200"})]}),g.jsxs("div",{children:[g.jsx("label",{className:"block text-[11px] font-bold text-cyan-400 mb-1",children:n.cycles}),g.jsx("input",{type:"number",min:1,max:99,value:f.routineCycles,onChange:q=>w("routineCycles",q.target.value===""?1:parseInt(q.target.value,10)),className:"w-full bg-slate-900/90 border border-cyan-500/30 rounded-lg px-2.5 py-1.5 text-sm text-cyan-300 font-mono font-bold"})]}),f.routineCycles>1&&g.jsxs("div",{children:[g.jsx("label",{className:"block text-[11px] font-bold text-rose-400 mb-1",children:n.restBetweenCycles||"Pausa entre Ciclos (seg)"}),g.jsx("input",{type:"number",min:0,max:86400,value:f.restBetweenRoutinesSeconds??0,onChange:q=>w("restBetweenRoutinesSeconds",q.target.value===""?0:parseInt(q.target.value,10)),className:"w-full bg-[#7A0D1E]/35 border border-rose-500/40 rounded-lg px-2.5 py-1.5 text-sm text-rose-300 font-mono font-bold"})]}),g.jsxs("div",{children:[g.jsx("label",{className:"block text-[11px] font-bold text-amber-400 mb-1",children:n.prepareShort||"Preparación (seg)"}),g.jsx("input",{type:"number",min:0,max:86400,value:f.prepareDurationSeconds,onChange:q=>w("prepareDurationSeconds",q.target.value===""?0:parseInt(q.target.value,10)),className:"w-full bg-[#5E3A00]/35 border border-amber-500/40 rounded-lg px-2.5 py-1.5 text-sm text-amber-300 font-mono font-bold"})]})]})]}),g.jsx(nx,{metrics:M,t:n}),g.jsxs("div",{className:"my-6",children:[g.jsxs("div",{className:"flex items-center justify-between mb-3",children:[g.jsxs("h2",{className:"text-lg font-bold text-slate-200",children:[n.exercisesHeading||"Ejercicios"," (",f.exercises.length,")"]}),g.jsxs("button",{type:"button",onClick:F,className:"flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg text-xs transition cursor-pointer",children:[g.jsx(il,{size:16}),g.jsx("span",{children:n.addExercise})]})]}),g.jsx("div",{className:"space-y-3",children:f.exercises.map((q,B)=>g.jsx(Qx,{exercise:q,index:B,total:f.exercises.length,t:n,onChange:L=>R(B,L),onDuplicate:()=>O(B),onDelete:()=>N(B),onMoveUp:()=>W(B,"up"),onMoveDown:()=>W(B,"down")},q.id||B))}),g.jsxs("button",{type:"button",onClick:F,className:"mt-4 w-full py-3 border-2 border-dashed border-slate-700 hover:border-emerald-500/60 rounded-xl flex items-center justify-center space-x-2 text-slate-400 hover:text-emerald-400 transition cursor-pointer",children:[g.jsx(il,{size:18}),g.jsx("span",{className:"text-sm font-semibold",children:n.addAnotherExercise})]})]})]})},tb=({workout:i,t:e,activeRoutineIndex:t=0,onSelectRoutineIndex:n,onOpenInApp:r,onEditInWeb:a,onDownloadWkt:s,onShareWhatsApp:o,onGoHome:d})=>{const c=t>=0&&t<i.routines.length?t:0,h=i.routines[c],l=h.category||i.category,u=h.sport||i.sport,m=Er(h),x=m.totalSeconds>0?Math.round(m.tutSeconds/m.totalSeconds*100):50,_=Math.max(0,100-x);return g.jsxs("div",{className:"max-w-2xl mx-auto px-4 py-6",children:[d&&g.jsx("div",{className:"mb-3 flex justify-between items-center",children:g.jsx("button",{type:"button",onClick:d,className:"px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer",children:g.jsx("span",{children:e.homeBtn||"🏠 Inicio"})})}),i.routines.length>1&&g.jsxs("div",{className:"mb-4 bg-slate-900/90 border border-slate-800 rounded-2xl p-3",children:[g.jsxs("span",{className:"block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2",children:["📚 ",e.routinesInFile||"Rutinas en archivo"," (",i.routines.length,")"]}),g.jsx("div",{className:"flex flex-wrap gap-2",children:i.routines.map((p,f)=>{const y=f===c;return g.jsxs("button",{type:"button",onClick:()=>n==null?void 0:n(f),className:`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${y?"bg-emerald-500/20 border-emerald-500 text-emerald-300":"bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600"}`,children:[f+1,". ",p.name||`Rutina ${f+1}`]},f)})})]}),g.jsxs("div",{className:"bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border border-emerald-500/30 rounded-3xl p-6 shadow-2xl relative overflow-hidden",children:[g.jsx("div",{className:"absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"}),g.jsxs("div",{className:"flex flex-wrap items-center gap-2 mb-3",children:[g.jsx("span",{className:"px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",children:e.previewBadge||"✨ Rutina Compartida"}),l&&g.jsxs("span",{className:"px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700",children:["🏷️ ",l]}),u&&g.jsxs("span",{className:"px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-800 text-cyan-300 border border-slate-700",children:["🏅 ",u]}),h.routineCycles>1&&g.jsxs("span",{className:"px-2.5 py-1 rounded-full text-xs font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30",children:["🔄 ",h.routineCycles,"x ",e.cycles||e.cyclesLabel]}),h.routineCycles>1&&(h.restBetweenRoutinesSeconds??0)>0&&g.jsxs("span",{className:"px-2.5 py-1 rounded-full text-xs font-bold bg-rose-500/15 text-rose-300 border border-rose-500/30",children:["💨 ",e.restBetweenCyclesBadge||"Pausa entre ciclos",": ",Nt(h.restBetweenRoutinesSeconds??0)]})]}),g.jsx("h1",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight",children:h.name}),h.author&&g.jsxs("p",{className:"text-xs sm:text-sm text-slate-400 mt-1.5 flex items-center gap-1.5",children:[g.jsxs("span",{children:["👤 ",e.sharedBy||"Compartida por",":"]}),g.jsx("strong",{className:"text-slate-200",children:h.author})]}),g.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-6",children:[g.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5 text-center",children:[g.jsx("span",{className:"block text-[10px] font-bold text-slate-400 uppercase tracking-wider",children:e.totalTime}),g.jsx("span",{className:"text-xl sm:text-2xl font-black text-white font-mono mt-1 block",children:Nt(m.totalSeconds)})]}),g.jsxs("div",{className:"bg-[#0F4D2A]/40 border border-emerald-500/40 rounded-2xl p-3.5 text-center",children:[g.jsx("span",{className:"block text-[10px] font-bold text-emerald-300 uppercase tracking-wider",children:e.tut}),g.jsx("span",{className:"text-xl sm:text-2xl font-black text-emerald-400 font-mono mt-1 block",children:Nt(m.tutSeconds)})]}),g.jsxs("div",{className:"bg-[#7A0D1E]/40 border border-rose-500/40 rounded-2xl p-3.5 text-center",children:[g.jsx("span",{className:"block text-[10px] font-bold text-rose-300 uppercase tracking-wider",children:e.rest}),g.jsx("span",{className:"text-xl sm:text-2xl font-black text-rose-400 font-mono mt-1 block",children:Nt(m.restSeconds)})]}),g.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5 text-center",children:[g.jsx("span",{className:"block text-[10px] font-bold text-slate-400 uppercase tracking-wider",children:e.totalRounds}),g.jsxs("span",{className:"text-xl sm:text-2xl font-black text-cyan-400 font-mono mt-1 block",children:[m.totalRounds," ",g.jsxs("span",{className:"text-xs font-normal text-slate-500",children:["(",m.exerciseCount,")"]})]})]})]}),g.jsxs("div",{className:"mb-6",children:[g.jsxs("div",{className:"flex justify-between text-[11px] font-semibold text-slate-400 mb-1.5",children:[g.jsx("span",{children:e.workVsRestRatio||"Distribución Trabajo vs Descanso"}),g.jsxs("span",{children:[g.jsxs("strong",{className:"text-emerald-400",children:[x,"%"]})," /"," ",g.jsxs("strong",{className:"text-rose-400",children:[_,"%"]})]})]}),g.jsxs("div",{className:"w-full h-2.5 bg-slate-950 rounded-full overflow-hidden flex border border-slate-800",children:[g.jsx("div",{style:{width:`${x}%`},className:"bg-emerald-500 h-full transition-all"}),g.jsx("div",{style:{width:`${_}%`},className:"bg-rose-500 h-full transition-all"})]})]}),g.jsxs("div",{className:"space-y-2.5 mb-6",children:[g.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2.5",children:[g.jsx("button",{type:"button",onClick:r,className:"w-full py-3.5 px-5 bg-emerald-500 hover:bg-emerald-400 active:scale-[0.99] text-slate-950 font-black rounded-2xl text-base shadow-lg shadow-emerald-500/20 transition flex items-center justify-center gap-2 cursor-pointer",children:g.jsx("span",{children:e.openInApp})}),g.jsxs("a",{href:`./${ya}`,download:ya,className:"w-full py-3.5 px-5 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.99] text-white font-black rounded-2xl text-sm sm:text-base shadow-lg shadow-indigo-500/20 transition flex items-center justify-center gap-2 cursor-pointer text-center",children:[g.jsx(_a,{className:"w-6 h-6 shrink-0"}),g.jsx("span",{children:e.downloadApkBtn||"Descargar App Android (.apk)"})]})]}),g.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-2",children:[g.jsx("button",{type:"button",onClick:a,className:"py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold rounded-xl text-xs border border-slate-700 transition cursor-pointer",children:e.editRoutineBtn||"✏️ Editar en Web"}),g.jsx("button",{type:"button",onClick:s,className:"py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold rounded-xl text-xs border border-slate-700 transition cursor-pointer",children:e.downloadWktBtn||"📥 Descargar (.wkt)"}),g.jsxs("button",{type:"button",onClick:o,className:"py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-emerald-300 font-bold rounded-xl text-xs border border-slate-700 transition cursor-pointer flex items-center justify-center gap-1.5",children:[g.jsx(Sa,{className:"w-4 h-4 text-[#25D366] shrink-0"}),g.jsx("span",{children:e.shareWhatsApp})]})]})]}),g.jsxs("div",{children:[g.jsxs("div",{className:"flex items-center justify-between mb-3",children:[g.jsxs("h2",{className:"text-sm font-extrabold text-slate-300 uppercase tracking-wider",children:[e.exercisesList," (",h.exercises.length,")"]}),h.prepareDurationSeconds>0&&g.jsxs("span",{className:"text-xs font-mono text-amber-300 bg-[#5E3A00]/50 border border-amber-500/40 px-2.5 py-0.5 rounded-lg font-bold",children:["⏱️ ",e.prepareBadge||"Preparación",": ",Nt(h.prepareDurationSeconds)]})]}),g.jsx("div",{className:"space-y-2.5",children:h.exercises.map((p,f)=>{const y=Ha(p),C=Ro(p);return g.jsxs("div",{className:"bg-slate-950/80 border border-slate-800/90 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5",children:[g.jsxs("div",{className:"flex items-center gap-3",children:[g.jsx("span",{className:"w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-black text-xs flex items-center justify-center shrink-0",children:f+1}),C&&g.jsx("img",{src:C,alt:p.name,className:"w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-contain border border-slate-700 bg-[#101827] shrink-0"}),g.jsxs("div",{children:[g.jsx("h3",{className:"font-bold text-slate-100 text-sm sm:text-base",children:p.name}),g.jsxs("div",{className:"flex flex-wrap items-center gap-2 mt-1 text-[11px] font-mono",children:[g.jsxs("span",{className:"px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-cyan-300 font-semibold",children:["🔄 ",p.roundCount," ",e.rounds]}),g.jsxs("span",{className:"px-2 py-0.5 rounded bg-[#0F4D2A]/60 border border-emerald-500/40 text-emerald-300 font-bold",children:["⚡ ",Nt(p.workDurationSeconds)]}),p.restBetweenRoundsSeconds>0&&g.jsxs("span",{className:"px-2 py-0.5 rounded bg-[#7A0D1E]/60 border border-rose-500/40 text-rose-300 font-bold",children:["💨 ",Nt(p.restBetweenRoundsSeconds)]}),p.restAfterExerciseSeconds>0&&g.jsxs("span",{className:"px-2 py-0.5 rounded bg-[#5E3A00]/60 border border-amber-500/40 text-amber-300 font-bold",children:["🛑 ",Nt(p.restAfterExerciseSeconds)]})]})]})]}),g.jsxs("div",{className:"text-right sm:border-l sm:border-slate-800 sm:pl-4 flex sm:flex-col justify-between items-center sm:items-end",children:[g.jsx("span",{className:"text-[10px] uppercase text-slate-500 font-semibold",children:e.subtotal}),g.jsx("span",{className:"text-sm font-mono font-bold text-slate-200",children:Nt(y.totalSeconds)})]})]},p.id||f)})})]})]})]})},pc={es:{langCode:"es",title:"Manual de Instrucciones",subtitle:`Guía completa paso a paso de ${Rt} (Web) y App Android`,printBtn:"Imprimir / PDF",printBtnShort:"PDF",printTitle:"Imprimir o guardar el manual completo como PDF",webTab:"Manual App Web",androidTab:"Manual App Android",sectionsWord:"secciones",searchPlaceholder:"🔍 Buscar en el manual (ej. GIF 3D, guardar en PC, WhatsApp, voz, tiempos)...",noResults:i=>`No se encontraron secciones para "${i}".`,tipLabel:"Consejo:",footerText:`${Rt} & App Android • Compatible con archivos`,footerCompat:"y GIFs 3D",understoodBtn:"Entendido",printWebHeading:`Parte 1 · Manual de la Aplicación Web (${Rt})`,printAndroidHeading:"Parte 2 · Manual de la Aplicación Android",printFooterNote:`${Rt} — ${pn}`,webSections:[{id:"web-inicio",badge:"Paso 1",icon:"🚀",title:"Pantalla de Inicio y Primeros Pasos",summary:"Crea una rutina desde cero, abre un archivo .wkt de tu PC, explora ejemplos o descarga la App Android.",steps:["Pulsa «+ Nueva Rutina» para abrir el editor con una plantilla en blanco lista para configurar.","Pulsa «Abrir archivo .wkt» para cargar una rutina que hayas guardado previamente en cualquier carpeta de tu computadora o recibido por WhatsApp.","Pulsa «Descargar App Android (.apk)» si deseas instalar la aplicación nativa en tu teléfono o tablet Android.","En la parte inferior de la portada puedes pulsar sobre cualquiera de las rutinas de ejemplo (Tabata Clásico, Rondas de Boxeo o HIIT Full Body) para ver su vista previa o editarlas."],tip:"En la esquina superior derecha siempre tienes el selector de Idioma con las banderas de cada país y el botón «📖 Manual»."},{id:"web-rutina",badge:"Paso 2",icon:"📋",title:"Configurar Datos de la Rutina y Validación de Nombre",summary:"Define el nombre obligatorio, autor, categoría, deporte, ciclos globales y tiempo de preparación.",steps:["Nombre de la Rutina (* Obligatorio): Al crear una nueva rutina el campo comienza en blanco con la sugerencia «Por ejemplo: HIIT / Tabata».","Validación antes de guardar: Si intentas guardar, previsualizar o compartir sin haber escrito el nombre de la rutina, el campo se resaltará en rojo y hará foco automáticamente para recordarte completarlo.","Autor / Entrenador, Categoría y Deporte: Te permiten clasificar tus entrenamientos (ej. Fitness, HIIT, Boxeo, Fuerza) para filtrarlos luego en la App Android.","Ciclos Globales y Pausa entre Ciclos: Define cuántas veces completas se repetirá todo el circuito de ejercicios y, si eliges más de 1 ciclo, configura el descanso entre un ciclo y el siguiente.","Preparación (seg): Cuenta regresiva inicial en color ámbar antes de comenzar el primer ejercicio (por defecto 5 segundos, o 0 si deseas empezar sin espera).","Archivos con múltiples rutinas: Si abres un archivo .wkt exportado desde Android con varias rutinas, aparecerá un selector superior para alternar entre ellas conservándolas todas al guardar.","Barra de Métricas: Muestra en vivo el Tiempo Total, el Trabajo neto (TUT), el Descanso acumulado y las Rondas Totales."]},{id:"web-ejercicios",badge:"Paso 3",icon:"💪",title:"Lista de Ejercicios, Rondas y Tiempos",summary:"Configura cada ejercicio con su miniatura GIF grande, rondas, trabajo y pausas.",steps:["Cada tarjeta muestra a la izquierda una miniatura GIF grande (96×96 / 112×112 px) donde puedes apreciar claramente la animación 3D del ejercicio.","Rondas: Cantidad de series que harás de ese ejercicio antes de pasar al siguiente.","Trabajo (seg): Duración activa de cada serie (en verde).","Pausa Rondas (seg): Descanso entre una serie y la siguiente del mismo ejercicio (en rojo).","Pausa Final (seg): Descanso al terminar todas las rondas de este ejercicio antes de pasar al siguiente ejercicio (en ámbar).","Usa los botones de arriba a la derecha de cada tarjeta para mover el ejercicio arriba (↑) o abajo (↓), duplicarlo (📋) o eliminarlo (🗑️). Puedes repetir ejercicios con el mismo nombre."]},{id:"web-catalogo-3d",badge:"Paso 4",icon:"🎨",title:"Catálogo de 40 GIFs, Editor GIF 3D y Guardar con Otro Nombre",summary:"Elige entre 40 animaciones 3D, modifica cualquier GIF del catálogo guardándolo con otro nombre o crea cualquier ejercicio desde cero.",steps:["Elegir del Catálogo (40 ejercicios): Haz clic en la miniatura del ejercicio o en «📚 Catálogo GIFs». Busca por nombre o categoría y haz clic en cualquier tarjeta para asignarla.","Editar un GIF del Catálogo y guardarlo con otro nombre: Pulsa «✏️ Editar GIF 3D / Renombrar» en el ejercicio (o «✏️ Editar 3D» debajo de cualquier tarjeta del catálogo). Se abrirá el Editor 3D con la animación cargada.","En el campo «🏷️ Guardar GIF / Ejercicio con el nombre:» escribe el nuevo nombre que quieras darle (ej. «Sentadilla con Salto» o «Flexiones Diamante»).","Personaliza la Postura base (De pie, Boca arriba, Boca abajo, Plancha, 4 apoyos, Sentado), el Equipo (Mancuernas, Barra, Kettlebell, Cajón, Guantes, Colchoneta), el Ángulo de Cámara, la Velocidad y los ángulos del Torso, Brazos y Piernas en Pose A (Inicio) y Pose B (Fin).","Crear cualquier ejercicio nuevo por texto: Escribe cualquier ejercicio en «✨ Movimiento base / Descripción» (ej. «Bicho muerto alternado», «Puente a una pierna») y pulsa «Generar pose».","Al pulsar «🎨 Guardar como ... y aplicar», el GIF se aplica al ejercicio con su nuevo nombre y queda guardado en «⭐ Mi Catálogo Personal» dentro de la pestaña Catálogo."],tip:"Activa las casillas «Mover ambos brazos iguales (simétrico)» o «Mover ambas piernas iguales» para editar ejercicios bilaterales en la mitad de tiempo."},{id:"web-guardar-gif-pc",badge:"Paso 5",icon:"💾",title:"Guardar GIFs en tu PC para Armar tu Propio Catálogo",summary:"Elige en qué carpeta de tu computadora guardar cada archivo .gif y vuelve a cargarlos cuando quieras.",steps:["En cualquier ejercicio que tenga un GIF asignado, pulsa el botón «💾 Guardar GIF en PC...» (también disponible como «💾 En PC» en cada tarjeta del catálogo o «💾 Guardar .gif en PC (elegir carpeta)...» dentro del Editor 3D).","Se abrirá la ventana nativa de tu sistema operativo («Guardar como...») para que elijas libremente la carpeta de tu PC y el nombre del archivo .gif.","Así puedes organizar en tu disco duro tus propias carpetas de GIFs por grupo muscular o tipo de entrenamiento.","Para usar un GIF guardado en tu PC en cualquier rutina, abre el selector de GIF y pulsa el botón verde «📂 Cargar GIF desde una carpeta de mi PC»."]},{id:"web-guardar-whatsapp",badge:"Paso 6",icon:"📲",title:"Guardar Rutina (.wkt), Vista Previa y Compartir por WhatsApp",summary:"Guarda tus archivos .wkt en la carpeta que elijas y compártelos por WhatsApp con tarjeta visual e iconos.",steps:["Guardar Local (.wkt): Pulsa «Guardar Local» en la barra superior del editor (o «Descargar (.wkt)» en la Vista Previa). Se abrirá el cuadro «Guardar como...» para elegir la carpeta donde guardar el archivo .wkt.","Vista Previa (👁️): Muestra la tarjeta resumen con el gráfico de porcentaje Trabajo vs. Descanso y la lista completa de ejercicios con sus miniaturas GIF grandes.","Compartir por WhatsApp desde PC: Al pulsar el botón verde «Compartir WhatsApp», se genera automáticamente la Tarjeta Visual (.png) con las miniaturas 3D y se copia a tu portapapeles.","En la ventana de WhatsApp puedes: 1) Pegar la tarjeta visual en el chat con Ctrl + V (o guardarla como .png), 2) Guardar el archivo .wkt para adjuntarlo al chat, y 3) Pulsar «Abrir WhatsApp con el mensaje» para enviar el resumen con todos sus iconos y enlace interactivo."]}],androidSections:[{id:"and-lista",badge:"App Android · 1",icon:"📱",title:"Pantalla Principal de Rutinas y Filtros",summary:"Organiza, busca, marca favoritas e inicia tus rutinas con un solo toque.",steps:["Usa la barra de búsqueda superior para encontrar cualquier rutina por nombre, categoría, deporte o autor.","Toca los filtros horizontales (Todas, Favoritas ⭐, HIIT, Tabata, Boxeo, Fuerza) para ver solo las rutinas de esa categoría.","En cada tarjeta de rutina puedes tocar «▶ Comenzar» para iniciar el cronómetro, «⭐» para fijarla en favoritas, «✏️» para editarla, «📋» para duplicarla, «📤» para compartirla o «🗑️» para eliminarla.","Toca la insignia de racha («🔥 Xd») arriba a la derecha para ver tus estadísticas e historial de entrenamientos completados."]},{id:"and-menu",badge:"App Android · 2",icon:"⚙️",title:"Menú General (⋮ Esquina Superior Derecha)",summary:"Accede a Estadísticas, Importar/Exportar .wkt, Estudio Web, Apariencia, Idioma/Voz y este Manual.",steps:["🔥 Estadísticas y Racha: Revisa tus días consecutivos de entrenamiento y el historial de sesiones finalizadas.","📥 Importar rutina (.wkt): Carga en la App cualquier archivo .wkt creado en la Web o recibido por WhatsApp.","📤 Exportar rutina (.wkt): Permite seleccionar una o varias rutinas a la vez para exportarlas o hacer copia de seguridad.",`🌐 Abrir Estudio Web: Abre ${pn} directamente en el navegador.`,"🎨 Apariencia y Colores: Elige entre los temas Clásico, Cyberpunk, Fuego y Hielo o Alto Contraste, personaliza el color de cada fase y elige entre Modo Acentos (AMOLED) o Pantalla Completa Inmersiva.","🗣️ Idioma y Asistente de Voz: Cambia entre los 7 idiomas con sus banderas y pulsa «🔊 Probar» para escuchar la voz del entrenador.","📖 Manual de Instrucciones: Abre esta guía completa paso a paso dentro de la aplicación Android en tu idioma seleccionado."]},{id:"and-editor",badge:"App Android · 3",icon:"✏️",title:"Editor de Rutinas en el Celular y Rueda de Tiempo",summary:"Ajusta tiempos con el tambor circular, atajos rápidos y catálogo de GIFs 3D.",steps:["Toca el botón flotante «+» en la pantalla principal para crear una nueva rutina o el icono «✏️» en una existente.","Selector Circular de Tiempo (TimeWheelPicker): Desliza horas, minutos y segundos, o toca los chips rápidos inferiores (0s, 10s, 15s, 30s, 45s, 1m) para configurar en un instante.","Botón «Sin descanso»: Tócalo (o desliza horizontalmente la tarjeta de descanso) para dejar la pausa en 00:00.","Miniatura GIF del Ejercicio: Toca el recuadro de imagen a la izquierda del nombre del ejercicio para elegir cualquiera de los 40 GIFs 3D del catálogo o subir un GIF/imagen de la galería de tu teléfono."]},{id:"and-timer",badge:"App Android · 4",icon:"⏱️",title:"Temporizador Activo, Voz, Música y Segundo Plano",summary:"Entrena con alertas por voz, código de colores por fase, control de música y servicio continuo.",steps:["Código de colores automático (tema Clásico): Ámbar en Preparación, Verde en Trabajo activo («¡A ENTRENAR!») y Rojo en Descanso (personalizables en Apariencia).","Animación inteligente: Durante Trabajo activo el GIF 3D se anima dentro del anillo; durante Preparación, Descansos o Pausa queda congelado en la Posición A (postura inicial) para que te prepares con claridad.","Controles en vivo: Pausa/Reanuda (⏯), Salta al siguiente intervalo (⏭), Reinicia (🔄) o activa/silencia los pitidos (🔊) y el asistente de voz (🗣️) sin detener la rutina.","Control Multimedia y TV Cast: Controla tu música (anterior, play/pausa, siguiente y volumen deslizando verticalmente) o envía la pantalla a tu Smart TV con audio continuo sin cortes.","Funcionamiento con pantalla bloqueada: Gracias al Servicio en Segundo Plano, el temporizador y las indicaciones por voz nunca se detienen aunque apagues la pantalla o cambies de aplicación."]},{id:"and-compartir",badge:"App Android · 5",icon:"🔄",title:"Compartir e Importar entre Web, WhatsApp y Celular",summary:"Envía rutinas completas con tarjeta visual + archivo .wkt adjunto.",steps:["Desde la App Android a WhatsApp: Toca el icono de compartir en cualquier rutina y elige «Compartir tarjeta y .wkt (WhatsApp)». Se enviará en un solo paso la tarjeta visual PNG con las miniaturas 3D + el archivo .wkt + el texto resumen con iconos.","Recibir un archivo .wkt en el celular: Simplemente toca el archivo .wkt en WhatsApp o en tu carpeta de Descargas (o usa «⋮ → Importar rutina (.wkt)») y se importará con todos sus tiempos y animaciones GIF."]}]},en:{langCode:"en",title:"User Manual",subtitle:`Complete step-by-step guide for ${Rt} (Web) and Android App`,printBtn:"Print / PDF",printBtnShort:"PDF",printTitle:"Print or save the complete manual as PDF",webTab:"Web App Manual",androidTab:"Android App Manual",sectionsWord:"sections",searchPlaceholder:"🔍 Search manual (e.g. 3D GIF, save to PC, WhatsApp, voice, timers)...",noResults:i=>`No sections found for "${i}".`,tipLabel:"Tip:",footerText:`${Rt} & Android App • Compatible with`,footerCompat:"files and 3D GIFs",understoodBtn:"Got it",printWebHeading:`Part 1 · Web Application Manual (${Rt})`,printAndroidHeading:"Part 2 · Android Application Manual",printFooterNote:`${Rt} — ${pn}`,webSections:[{id:"web-inicio",badge:"Step 1",icon:"🚀",title:"Home Screen and Getting Started",summary:"Create a routine from scratch, open a .wkt file from your PC, explore examples, or download the Android App.",steps:["Click «+ New Routine» to open the editor with a blank template ready to configure.","Click «Open .wkt file» to load a routine previously saved anywhere on your computer or received via WhatsApp.","Click «Download Android App (.apk)» if you want to install the native app on your Android phone or tablet.","At the bottom of the home screen, click any sample routine (Classic Tabata, Boxing Rounds, or Full Body HIIT) to preview or edit it."],tip:"In the top-right corner you always have the Language selector with country flags and the «📖 Manual» button."},{id:"web-rutina",badge:"Step 2",icon:"📋",title:"Routine Settings and Name Validation",summary:"Configure the required name, author, category, sport, global cycles, and preparation countdown.",steps:["Routine Name (* Required): When creating a new routine, the field starts blank with the hint «e.g. HIIT / Tabata».","Validation before saving: If you try to save, preview, or share without a routine name, the field highlights in red and focuses automatically.","Author / Coach, Category, and Sport: Classify your workouts (e.g. Fitness, HIIT, Boxing, Strength) so you can filter them later in the Android App.","Global Cycles & Rest Between Cycles: Define how many times the entire circuit repeats and, when using more than 1 cycle, set the rest interval between cycles.","Preparation (sec): Initial amber countdown before starting the first exercise (5 seconds by default, or 0 to start immediately).","Multi-routine files: When opening a .wkt file exported from Android containing multiple routines, a top selector lets you switch between them while preserving all routines on save.","Live Metrics Bar: Displays Total Time, net Work Time (TUT), cumulative Rest, and Total Rounds in real time."]},{id:"web-ejercicios",badge:"Step 3",icon:"💪",title:"Exercise List, Rounds, and Intervals",summary:"Configure each exercise with its large GIF thumbnail, rounds, work duration, and rest periods.",steps:["Each card shows a large GIF thumbnail (96×96 / 112×112 px) on the left so you can clearly see the 3D exercise animation.","Rounds: Number of sets to perform for that exercise before moving to the next one.","Work (sec): Active work duration for each set (green).","Round Rest (sec): Rest between consecutive sets of the same exercise (red).","Final Rest (sec): Rest after completing all rounds of this exercise before starting the next exercise (amber).","Use the top-right buttons on each card to move up (↑), move down (↓), duplicate (📋), or delete (🗑️). Repeating exercise names is supported."]},{id:"web-catalogo-3d",badge:"Step 4",icon:"🎨",title:"40-GIF Catalog, 3D GIF Editor, and Save As New Name",summary:"Pick from 40 3D animations, customize any catalog GIF under a new name, or generate any exercise from scratch.",steps:["Pick from Catalog (40 exercises): Click the exercise thumbnail or «📚 GIF Catalog». Search by name or category and click any card to assign it.","Edit a Catalog GIF and save with a new name: Click «✏️ Edit 3D GIF / Rename» on the exercise (or «✏️ Edit 3D» under any catalog card) to open the 3D Editor preloaded with that animation.","In «🏷️ Save GIF / Exercise as:», enter the new name you want to assign (e.g. «Jump Squat» or «Diamond Push-ups»).","Customize Base Posture (Standing, Supine, Prone, Plank, Quadruped, Seated), Equipment (Dumbbells, Barbell, Kettlebell, Box, Gloves, Mat), Camera Angle, Speed, and Torso/Arms/Legs angles in Pose A (Start) and Pose B (End).","Generate any new exercise from text: Type any exercise in «✨ Base movement / Description» (e.g. «Alternating dead bug», «Single-leg glute bridge») and click «Generate pose».","Click «🎨 Save as ... and apply» to apply the GIF to the exercise and save it in «⭐ My Personal Catalog» inside the Catalog tab."],tip:"Enable «Move both arms identically (symmetric)» or «Move both legs identically» to edit bilateral movements in half the time."},{id:"web-guardar-gif-pc",badge:"Step 5",icon:"💾",title:"Save GIFs to Your PC to Build Your Own Catalog",summary:"Choose any folder on your computer to save each .gif file and reload them whenever you need.",steps:["On any exercise with an assigned GIF, click «💾 Save GIF to PC...» (also available as «💾 To PC» on catalog cards or inside the 3D Editor).","Your operating system's native «Save As...» dialog opens so you can freely choose the destination folder and .gif filename.","This lets you organize your own GIF folders on disk by muscle group or workout style.","To reuse a saved GIF from your PC in any routine, open the GIF selector and click the green «📂 Load GIF from a PC folder» button."]},{id:"web-guardar-whatsapp",badge:"Step 6",icon:"📲",title:"Save Routine (.wkt), Preview, and Share on WhatsApp",summary:"Save .wkt files to any folder and share them on WhatsApp with a visual card and icons.",steps:["Save Local (.wkt): Click «Save Local» in the editor top bar (or «Download (.wkt)» in Preview). The native «Save As...» dialog lets you pick the exact folder.","Preview (👁️): Shows the summary card with the Work vs. Rest ratio chart and the full exercise list with large GIF thumbnails.","Share via WhatsApp from PC: Clicking the green «Share WhatsApp» button automatically generates the Visual Card (.png) with 3D thumbnails and copies it to your clipboard.","In the WhatsApp modal you can: 1) Paste the visual card in chat with Ctrl + V (or save it as .png), 2) Save the .wkt file to attach to the chat, and 3) Click «Open WhatsApp with message» to send the summary with all icons and interactive link."]}],androidSections:[{id:"and-lista",badge:"Android App · 1",icon:"📱",title:"Main Routines Screen and Filters",summary:"Organize, search, favorite, and start your routines with a single tap.",steps:["Use the top search bar to find any routine by name, category, sport, or author.","Tap the horizontal filters (All, Favorites ⭐, HIIT, Tabata, Boxing, Strength) to narrow your routine list.","On each routine card, tap «▶ Start» to launch the timer, «⭐» to favorite, «✏️» to edit, «📋» to duplicate, «📤» to share, or «🗑️» to delete.","Tap the streak badge («🔥 Xd») in the top-right corner to view your workout stats and completed history."]},{id:"and-menu",badge:"Android App · 2",icon:"⚙️",title:"General Menu (⋮ Top-Right Corner)",summary:"Access Statistics, Import/Export .wkt, Web Studio, Appearance, Language/Voice, and this Manual.",steps:["🔥 Stats & Streak: Review your consecutive training days and history of completed sessions.","📥 Import routine (.wkt): Load any .wkt file created in the Web Studio or received on WhatsApp.","📤 Export routine (.wkt): Select one or multiple routines at once to export or back up.",`🌐 Open Web Studio: Launches ${pn} directly in your browser.`,"🎨 Appearance & Colors: Pick from Classic, Cyberpunk, Fire & Ice, or High Contrast themes, customize each phase color, and switch between Accent (AMOLED) or Full-Screen Immersive mode.","🗣️ Language & Voice Coach: Switch between all 7 languages with country flags and tap «🔊 Test» to preview the coach's voice.","📖 User Manual: Opens this complete step-by-step guide inside the Android app in your selected language."]},{id:"and-editor",badge:"Android App · 3",icon:"✏️",title:"Mobile Routine Editor and Time Wheel",summary:"Adjust intervals with the circular wheel picker, quick chips, and 3D GIF catalog.",steps:["Tap the floating «+» button on the main screen to create a new routine or «✏️» on an existing one.","Circular Time Picker (TimeWheelPicker): Scroll hours, minutes, and seconds, or tap the quick preset chips (0s, 10s, 15s, 30s, 45s, 1m) for instant setup.","«No rest» button: Tap it (or swipe the rest card horizontally) to set rest time to 00:00.","Exercise GIF Thumbnail: Tap the image box next to the exercise name to pick any of the 40 3D catalog GIFs or upload a GIF/image from your phone gallery."]},{id:"and-timer",badge:"Android App · 4",icon:"⏱️",title:"Active Timer, Voice, Music, and Background Mode",summary:"Train with voice cues, phase color coding, music controls, and uninterrupted background execution.",steps:["Automatic phase color coding (Classic theme): Amber for Prepare, Green for Active Work, and Red for Rest (fully customizable in Appearance).","Smart animation: During active Work the 3D GIF animates inside the timer ring; during Prepare, Rest, or Pause it freezes on Pose A (starting posture) so you can get ready clearly.","Live controls: Pause/Resume (⏯), Skip to next interval (⏭), Restart (🔄), or toggle beeps (🔊) and voice cues (🗣️) without stopping the workout.","Media Controls & TV Cast: Control your music player (previous, play/pause, next, and vertical volume slider) or cast your screen to a Smart TV with smooth, glitch-free audio.","Screen-off background service: Thanks to the Foreground Service, the timer and voice cues keep running accurately even if you lock the screen or switch apps."]},{id:"and-compartir",badge:"Android App · 5",icon:"🔄",title:"Share and Import Across Web, WhatsApp, and Phone",summary:"Send complete routines with a visual PNG card + attached .wkt file.",steps:["From Android App to WhatsApp: Tap Share on any routine card and select «Share card & .wkt (WhatsApp)». In one step it sends the visual PNG card with 3D thumbnails + the .wkt file + formatted text summary.","Receive a .wkt file on your phone: Tap the .wkt file in WhatsApp or your Downloads folder (or use «⋮ → Import routine (.wkt)») to import all intervals and GIF animations automatically."]}]},pt:{langCode:"pt",title:"Manual de Instruções",subtitle:`Guia completo passo a passo do ${Rt} (Web) e App Android`,printBtn:"Imprimir / PDF",printBtnShort:"PDF",printTitle:"Imprimir ou salvar o manual completo em PDF",webTab:"Manual App Web",androidTab:"Manual App Android",sectionsWord:"seções",searchPlaceholder:"🔍 Buscar no manual (ex. GIF 3D, salvar no PC, WhatsApp, voz, tempos)...",noResults:i=>`Nenhuma seção encontrada para "${i}".`,tipLabel:"Dica:",footerText:`${Rt} & App Android • Compatível com arquivos`,footerCompat:"e GIFs 3D",understoodBtn:"Entendido",printWebHeading:`Parte 1 · Manual do Aplicativo Web (${Rt})`,printAndroidHeading:"Parte 2 · Manual do Aplicativo Android",printFooterNote:`${Rt} — ${pn}`,webSections:[{id:"web-inicio",badge:"Passo 1",icon:"🚀",title:"Tela Inicial e Primeiros Passos",summary:"Crie uma rotina do zero, abra um arquivo .wkt do seu PC, explore exemplos ou baixe o App Android.",steps:["Clique em «+ Nova Rotina» para abrir o editor com um modelo em branco pronto para configurar.","Clique em «Abrir arquivo .wkt» para carregar uma rotina salva anteriormente no seu computador ou recebida pelo WhatsApp.","Clique em «Baixar App Android (.apk)» para instalar o aplicativo nativo no seu celular ou tablet Android.","Na parte inferior da tela inicial, clique em qualquer rotina de exemplo (Tabata Clássico, Rounds de Boxe ou HIIT Full Body) para visualizar ou editar."],tip:"No canto superior direito você sempre encontra o seletor de Idioma com bandeiras e o botão «📖 Manual»."},{id:"web-rutina",badge:"Passo 2",icon:"📋",title:"Configurar Dados da Rotina e Validação de Nome",summary:"Defina o nome obrigatório, autor, categoria, esporte, ciclos globais e tempo de preparação.",steps:["Nome da Rotina (* Obrigatório): Ao criar uma nova rotina, o campo começa em branco com a sugestão «Ex: HIIT / Tabata».","Validação antes de salvar: Se tentar salvar, visualizar ou compartilhar sem informar o nome da rotina, o campo ficará destacado em vermelho automaticamente.","Autor / Treinador, Categoria e Esporte: Permitem classificar seus treinos (ex. Fitness, HIIT, Boxe, Força) para filtrá-los depois no App Android.","Ciclos Globais e Pausa entre Ciclos: Defina quantas vezes o circuito inteiro se repetirá e, com mais de 1 ciclo, ajuste o descanso entre cada ciclo.","Preparação (seg): Contagem regressiva inicial em âmbar antes do primeiro exercício (5 segundos por padrão, ou 0 para iniciar imediatamente).","Arquivos com várias rotinas: Ao abrir um arquivo .wkt exportado do Android com várias rotinas, um seletor superior permite alternar entre elas mantendo todas ao salvar.","Barra de Métricas: Exibe em tempo real o Tempo Total, Trabalho líquido (TUT), Descanso acumulado e Total de Séries."]},{id:"web-ejercicios",badge:"Passo 3",icon:"💪",title:"Lista de Exercícios, Séries e Tempos",summary:"Configure cada exercício com miniatura GIF grande, séries, trabalho e descansos.",steps:["Cada cartão exibe à esquerda uma miniatura GIF grande (96×96 / 112×112 px) para visualizar claramente a animação 3D do exercício.","Séries: Quantidade de rounds desse exercício antes de avançar para o próximo.","Trabalho (seg): Duração ativa de cada série (verde).","Pausa Séries (seg): Descanso entre séries consecutivas do mesmo exercício (vermelho).","Pausa Final (seg): Descanso ao concluir todas as séries antes do próximo exercício (âmbar).","Use os botões no canto superior direito do cartão para mover acima (↑), abaixo (↓), duplicar (📋) ou excluir (🗑️). É permitido repetir nomes de exercícios."]},{id:"web-catalogo-3d",badge:"Passo 4",icon:"🎨",title:"Catálogo de 40 GIFs, Editor GIF 3D e Salvar com Outro Nome",summary:"Escolha entre 40 animações 3D, personalize qualquer GIF do catálogo com outro nome ou crie qualquer exercício do zero.",steps:["Escolher do Catálogo (40 exercícios): Clique na miniatura do exercício ou em «📚 Catálogo GIFs». Busque por nome ou categoria e clique no cartão desejado.","Editar um GIF do Catálogo e salvar com outro nome: Clique em «✏️ Editar GIF 3D / Renomear» no exercício (ou «✏️ Editar 3D» no catálogo) para abrir o Editor 3D já carregado.","No campo «🏷️ Salvar GIF / Exercício com o nome:», digite o novo nome desejado (ex. «Agachamento com Salto» ou «Flexão Diamante»).","Personalize Postura base (Em pé, Deitado, Prancha, 4 apoios, Sentado), Equipamento (Halteres, Barra, Kettlebell, Caixa, Luvas, Colchonete), Ângulo da Câmera, Velocidade e ângulos na Pose A (Início) e Pose B (Fim).","Criar exercício por texto: Digite qualquer descrição em «✨ Movimento base / Descrição» e clique em «Gerar pose».","Clique em «🎨 Salvar como ... e aplicar» para aplicar o GIF ao exercício e salvá-lo em «⭐ Meu Catálogo Pessoal»."],tip:"Ative «Mover ambos os braços iguais (simétrico)» ou «Mover ambas as pernas iguais» para editar exercícios bilaterais na metade do tempo."},{id:"web-guardar-gif-pc",badge:"Passo 5",icon:"💾",title:"Salvar GIFs no PC para Montar seu Próprio Catálogo",summary:"Escolha em qual pasta do computador salvar cada arquivo .gif e carregue-os quando quiser.",steps:["Em qualquer exercício com GIF, clique em «💾 Salvar GIF no PC...» (também disponível nos cartões do catálogo e dentro do Editor 3D).","A janela nativa «Salvar como...» do sistema será aberta para você escolher livremente a pasta e o nome do arquivo .gif.","Assim você pode organizar suas próprias pastas de GIFs no computador por grupo muscular ou treino.","Para reutilizar um GIF salvo no PC em qualquer rotina, abra o seletor de GIF e clique no botão verde «📂 Carregar GIF de uma pasta do PC»."]},{id:"web-guardar-whatsapp",badge:"Passo 6",icon:"📲",title:"Salvar Rotina (.wkt), Pré-visualização e WhatsApp",summary:"Salve arquivos .wkt na pasta desejada e compartilhe no WhatsApp com cartão visual e ícones.",steps:["Salvar Local (.wkt): Clique em «Salvar Local» na barra superior (ou «Baixar (.wkt)» na Pré-visualização) e escolha a pasta no diálogo «Salvar como...».","Pré-visualização (👁️): Mostra o cartão resumo com o gráfico Trabalho vs. Descanso e a lista completa de exercícios com miniaturas GIF grandes.","Compartilhar pelo WhatsApp no PC: Ao clicar em «Compartilhar WhatsApp», o Cartão Visual (.png) com miniaturas 3D é gerado e copiado automaticamente para a área de transferência.","Na janela do WhatsApp você pode: 1) Colar o cartão no chat com Ctrl + V (ou salvar como .png), 2) Salvar o arquivo .wkt para anexar, e 3) Clicar em «Abrir WhatsApp com a mensagem» para enviar o resumo com ícones e link interativo."]}],androidSections:[{id:"and-lista",badge:"App Android · 1",icon:"📱",title:"Tela Principal de Rotinas e Filtros",summary:"Organize, busque, marque favoritas e inicie suas rotinas com um toque.",steps:["Use a barra de busca superior para encontrar qualquer rotina por nome, categoria, esporte ou autor.","Toque nos filtros horizontais (Todas, Favoritas ⭐, HIIT, Tabata, Boxe, Força) para filtrar a lista.","Em cada cartão toque em «▶ Iniciar» para começar o timer, «⭐» para favoritar, «✏️» para editar, «📋» para duplicar, «📤» para compartilhar ou «🗑️» para excluir.","Toque no selo de sequência («🔥 Xd») no canto superior direito para ver suas estatísticas e histórico."]},{id:"and-menu",badge:"App Android · 2",icon:"⚙️",title:"Menu Geral (⋮ Canto Superior Direito)",summary:"Acesse Estatísticas, Importar/Exportar .wkt, Estúdio Web, Aparência, Idioma/Voz e este Manual.",steps:["🔥 Estatísticas e Sequência: Veja seus dias consecutivos de treino e o histórico de sessões concluídas.","📥 Importar rotina (.wkt): Carregue no App qualquer arquivo .wkt criado na Web ou recebido no WhatsApp.","📤 Exportar rotina (.wkt): Selecione uma ou várias rotinas para exportar ou fazer backup.",`🌐 Abrir Estúdio Web: Abre ${pn} diretamente no navegador.`,"🎨 Aparência e Cores: Escolha entre Clássico, Cyberpunk, Fogo e Gelo ou Alto Contraste, personalize as cores de cada fase e alterne entre Modo Acentos (AMOLED) ou Tela Cheia Imersiva.","🗣️ Idioma e Assistente de Voz: Alterne entre os 7 idiomas com bandeiras e toque em «🔊 Testar» para ouvir a voz do treinador.","📖 Manual de Instruções: Abre este guia completo passo a passo dentro do aplicativo no idioma selecionado."]},{id:"and-editor",badge:"App Android · 3",icon:"✏️",title:"Editor de Rotinas no Celular e Roda de Tempo",summary:"Ajuste tempos com o seletor circular, atalhos rápidos e catálogo de GIFs 3D.",steps:["Toque no botão flutuante «+» para criar uma nova rotina ou no ícone «✏️» para editar uma existente.","Seletor Circular de Tempo: Deslize horas, minutos e segundos, ou toque nos chips rápidos (0s, 10s, 15s, 30s, 45s, 1m) para configurar em um instante.","Botão «Sem descanso»: Toque nele (ou deslize o cartão de descanso) para definir a pausa em 00:00.","Miniatura GIF do Exercício: Toque no quadro de imagem à esquerda do nome para escolher um dos 40 GIFs 3D ou enviar um GIF/imagem da galeria do celular."]},{id:"and-timer",badge:"App Android · 4",icon:"⏱️",title:"Temporizador Ativo, Voz, Música e Segundo Plano",summary:"Treine com avisos de voz, cores por fase, controle de música e execução contínua.",steps:["Código de cores automático (tema Clássico): Âmbar em Preparação, Verde em Trabalho ativo e Vermelho em Descanso (personalizáveis em Aparência).","Animação inteligente: Durante o Trabalho ativo o GIF 3D fica animado no anel; durante Preparação, Descansos ou Pausa ele congela na Posição A (postura inicial) para você se preparar.","Controles ao vivo: Pausar/Retomar (⏯), Pular intervalo (⏭), Reiniciar (🔄) ou ativar/silenciar bipes (🔊) e voz (🗣️) sem parar o treino.","Controle de Mídia e TV Cast: Controle sua música (anterior, play/pausa, próxima e volume vertical) ou transmita a tela para a Smart TV com áudio limpo e sem cortes.","Segundo plano com tela bloqueada: O Serviço em Segundo Plano mantém o cronômetro e as instruções por voz funcionando com precisão mesmo com a tela apagada."]},{id:"and-compartir",badge:"App Android · 5",icon:"🔄",title:"Compartilhar e Importar entre Web, WhatsApp e Celular",summary:"Envie rotinas completas com cartão visual PNG + arquivo .wkt anexo.",steps:["Do App Android para o WhatsApp: Toque em Compartilhar em qualquer rotina e escolha «Compartilhar cartão e .wkt (WhatsApp)». Envia de uma só vez a imagem PNG com miniaturas 3D + o arquivo .wkt + texto formatado.","Receber um arquivo .wkt no celular: Toque no arquivo .wkt no WhatsApp ou na pasta Downloads (ou use «⋮ → Importar rotina (.wkt)») para importar todos os tempos e animações GIF."]}]},fr:{langCode:"fr",title:"Manuel d'Utilisation",subtitle:`Guide complet étape par étape pour ${Rt} (Web) et l'App Android`,printBtn:"Imprimer / PDF",printBtnShort:"PDF",printTitle:"Imprimer ou enregistrer le manuel complet en PDF",webTab:"Manuel App Web",androidTab:"Manuel App Android",sectionsWord:"sections",searchPlaceholder:"🔍 Rechercher dans le manuel (ex. GIF 3D, enregistrer sur PC, WhatsApp, voix)...",noResults:i=>`Aucune section trouvée pour « ${i} ».`,tipLabel:"Astuce :",footerText:`${Rt} & App Android • Compatible avec les fichiers`,footerCompat:"et les GIFs 3D",understoodBtn:"Compris",printWebHeading:`Partie 1 · Manuel de l'Application Web (${Rt})`,printAndroidHeading:"Partie 2 · Manuel de l'Application Android",printFooterNote:`${Rt} — ${pn}`,webSections:[{id:"web-inicio",badge:"Étape 1",icon:"🚀",title:"Écran d'Accueil et Premiers Pas",summary:"Créez une routine de zéro, ouvrez un fichier .wkt depuis votre PC, explorez les exemples ou téléchargez l'App Android.",steps:["Cliquez sur « + Nouvelle Routine » pour ouvrir l'éditeur avec un modèle vierge prêt à être configuré.","Cliquez sur « Ouvrir un fichier .wkt » pour charger une routine enregistrée sur votre ordinateur ou reçue sur WhatsApp.","Cliquez sur « Télécharger l'App Android (.apk) » pour installer l'application native sur votre téléphone ou tablette Android.","En bas de l'accueil, cliquez sur l'une des routines d'exemple (Tabata Classique, Rounds de Boxe ou HIIT Full Body) pour la prévisualiser ou la modifier."],tip:"En haut à droite, le sélecteur de Langue avec drapeaux et le bouton « 📖 Manuel » restent toujours accessibles."},{id:"web-rutina",badge:"Étape 2",icon:"📋",title:"Paramètres de la Routine et Validation du Nom",summary:"Définissez le nom obligatoire, l'auteur, la catégorie, le sport, les cycles globaux et le temps de préparation.",steps:["Nom de la Routine (* Obligatoire) : Lors de la création, le champ est vide avec la suggestion « Ex. : HIIT / Tabata ».","Validation avant enregistrement : Si vous tentez d'enregistrer, prévisualiser ou partager sans nom, le champ s'encadre en rouge automatiquement.","Auteur / Coach, Catégorie et Sport : Classez vos séances (ex. Fitness, HIIT, Boxe, Force) pour les filtrer ensuite dans l'App Android.","Cycles Globaux et Repos entre Cycles : Définissez le nombre de répétitions du circuit complet et, au-delà de 1 cycle, le temps de repos entre les cycles.","Préparation (sec) : Compte à rebours initial en ambre avant le premier exercice (5 secondes par défaut, ou 0 pour démarrer immédiatement).","Fichiers multi-routines : Lors de l'ouverture d'un .wkt contenant plusieurs routines exportées d'Android, un sélecteur en haut permet de naviguer entre elles sans en perdre aucune.","Barre de Métriques : Affiche en direct le Temps Total, le Travail net (TUT), le Repos cumulé et le Total des Séries."]},{id:"web-ejercicios",badge:"Étape 3",icon:"💪",title:"Liste des Exercices, Séries et Durées",summary:"Configurez chaque exercice avec sa grande miniature GIF, ses séries, son travail et ses repos.",steps:["Chaque carte affiche à gauche une grande miniature GIF (96×96 / 112×112 px) montrant clairement l'animation 3D.","Séries : Nombre de répétitions de l'exercice avant de passer au suivant.","Travail (sec) : Durée active de chaque série (vert).","Repos Séries (sec) : Pause entre deux séries consécutives du même exercice (rouge).","Repos Final (sec) : Pause après toutes les séries avant l'exercice suivant (ambre).","Utilisez les boutons en haut à droite de chaque carte pour monter (↑), descendre (↓), dupliquer (📋) ou supprimer (🗑️). Les noms d'exercices répétés sont autorisés."]},{id:"web-catalogo-3d",badge:"Étape 4",icon:"🎨",title:"Catalogue de 40 GIFs, Éditeur GIF 3D et Enregistrer Sous",summary:"Choisissez parmi 40 animations 3D, modifiez n'importe quel GIF du catalogue sous un nouveau nom ou créez un exercice de zéro.",steps:["Choisir dans le Catalogue (40 exercices) : Cliquez sur la miniature ou sur « 📚 Catalogue GIFs », cherchez par nom ou catégorie et cliquez sur une carte.","Modifier un GIF du Catalogue sous un autre nom : Cliquez sur « ✏️ Éditer GIF 3D / Renommer » (ou « ✏️ Éditer 3D » dans le catalogue) pour ouvrir l'Éditeur 3D préchargé.","Dans « 🏷️ Enregistrer le GIF / Exercice sous le nom : », saisissez le nouveau nom souhaité (ex. « Squat Sauté » ou « Pompes Diamant »).","Personnalisez la Posture de base (Debout, Sur le dos, Sur le ventre, Planche, 4 appuis, Assis), l'Équipement (Haltères, Barre, Kettlebell, Box, Gants, Tapis), la Caméra, la Vitesse et les angles Pose A / Pose B.","Créer un exercice à partir d'un texte : Saisissez une description dans « ✨ Mouvement de base / Description » puis cliquez sur « Générer pose ».","Cliquez sur « 🎨 Enregistrer sous ... et appliquer » pour l'appliquer à l'exercice et l'ajouter à « ⭐ Mon Catalogue Personnel »."],tip:"Activez « Bouger les deux bras à l'identique (symétrique) » ou « Bouger les deux jambes à l'identique » pour éditer deux fois plus vite."},{id:"web-guardar-gif-pc",badge:"Étape 5",icon:"💾",title:"Enregistrer les GIFs sur votre PC pour Créer votre Catalogue",summary:"Choisissez le dossier sur votre ordinateur pour sauvegarder chaque fichier .gif et les recharger à volonté.",steps:["Sur tout exercice ayant un GIF, cliquez sur « 💾 Enregistrer le GIF sur PC... » (également disponible dans le catalogue et l'Éditeur 3D).","La fenêtre native « Enregistrer sous... » s'ouvre pour choisir librement le dossier et le nom du fichier .gif.","Organisez ainsi vos propres dossiers de GIFs par groupe musculaire ou type d'entraînement.","Pour réutiliser un GIF stocké sur votre PC, ouvrez le sélecteur de GIF et cliquez sur « 📂 Charger un GIF depuis un dossier du PC »."]},{id:"web-guardar-whatsapp",badge:"Étape 6",icon:"📲",title:"Enregistrer (.wkt), Aperçu et Partage WhatsApp",summary:"Enregistrez vos fichiers .wkt dans le dossier choisi et partagez-les sur WhatsApp avec carte visuelle et icônes.",steps:["Enregistrer localement (.wkt) : Cliquez sur « Enregistrer Local » (ou « Télécharger (.wkt) » dans l'Aperçu) et choisissez le dossier de destination.","Aperçu (👁️) : Affiche la carte récapitulative avec le ratio Travail vs. Repos et la liste complète des exercices avec grandes miniatures GIF.","Partager par WhatsApp depuis le PC : Cliquez sur « Partager WhatsApp » pour générer la Carte Visuelle (.png) avec miniatures 3D et la copier dans le presse-papiers.","Dans la fenêtre WhatsApp : 1) Collez la carte avec Ctrl + V (ou sauvegardez-la en .png), 2) Enregistrez le fichier .wkt pour le joindre, et 3) Cliquez sur « Ouvrir WhatsApp avec le message » pour envoyer le résumé complet."]}],androidSections:[{id:"and-lista",badge:"App Android · 1",icon:"📱",title:"Écran Principal des Routines et Filtres",summary:"Organisez, recherchez, mettez en favori et démarrez vos routines en un geste.",steps:["Utilisez la barre de recherche en haut pour trouver une routine par nom, catégorie, sport ou auteur.","Touchez les filtres horizontaux (Toutes, Favoris ⭐, HIIT, Tabata, Boxe, Force) pour filtrer votre liste.","Sur chaque carte, touchez « ▶ Démarrer » pour lancer le chrono, « ⭐ » pour les favoris, « ✏️ » pour modifier, « 📋 » pour dupliquer, « 📤 » pour partager ou « 🗑️ » pour supprimer.","Touchez le badge de série (« 🔥 Xj ») en haut à droite pour consulter vos statistiques et votre historique."]},{id:"and-menu",badge:"App Android · 2",icon:"⚙️",title:"Menu Général (⋮ En Haut à Droite)",summary:"Accédez aux Statistiques, Importer/Exporter .wkt, Studio Web, Apparence, Langue/Voix et ce Manuel.",steps:["🔥 Statistiques et Série : Consultez vos jours consécutifs d'entraînement et l'historique des séances terminées.","📥 Importer routine (.wkt) : Chargez dans l'App tout fichier .wkt créé sur le Web ou reçu sur WhatsApp.","📤 Exporter routine (.wkt) : Sélectionnez une ou plusieurs routines pour les exporter ou sauvegarder.",`🌐 Ouvrir le Studio Web : Ouvre ${pn} directement dans le navigateur.`,"🎨 Apparence et Couleurs : Choisissez entre Classique, Cyberpunk, Feu et Glace ou Contraste Élevé, personnalisez chaque phase et passez du Mode Accents (AMOLED) au Plein Écran Immersif.","🗣️ Langue et Coach Vocal : Choisissez parmi les 7 langues avec drapeaux et appuyez sur « 🔊 Tester » pour écouter la voix.","📖 Manuel d'Utilisation : Ouvre ce guide complet étape par étape dans la langue sélectionnée."]},{id:"and-editor",badge:"App Android · 3",icon:"✏️",title:"Éditeur Mobile et Molette de Temps",summary:"Réglez les durées avec la molette circulaire, les raccourcis rapides et le catalogue de GIFs 3D.",steps:["Appuyez sur le bouton flottant « + » pour créer une routine ou sur « ✏️ » pour en modifier une.","Sélecteur Circulaire (TimeWheelPicker) : Faites défiler heures, minutes et secondes, ou touchez les puces rapides (0s, 10s, 15s, 30s, 45s, 1m).","Bouton « Sans repos » : Touchez-le (ou balayez la carte de repos) pour mettre la pause à 00:00.","Miniature GIF de l'Exercice : Touchez le cadre d'image à gauche du nom pour choisir parmi les 40 GIFs 3D ou importer un GIF/image depuis votre galerie."]},{id:"and-timer",badge:"App Android · 4",icon:"⏱️",title:"Chronomètre Actif, Voix, Musique et Arrière-Plan",summary:"Entraînez-vous avec annonces vocales, couleurs par phase, contrôle musical et service continu.",steps:["Code couleur automatique (thème Classique) : Ambre en Préparation, Vert en Travail actif et Rouge en Repos (personnalisable dans Apparence).","Animation intelligente : Pendant le Travail actif, le GIF 3D s'anime dans l'anneau ; en Préparation, Repos ou Pause, il reste figé en Position A (posture de départ).","Contrôles en direct : Pause/Reprendre (⏯), Intervalle suivant (⏭), Redémarrer (🔄), activer/couper les bips (🔊) et la voix (🗣️) en direct.","Contrôle Média et Cast TV : Pilotez votre musique (précédent, lecture/pause, suivant et volume vertical) ou diffusez sur votre Smart TV avec un audio fluide sans coupures.","Fonctionnement écran verrouillé : Le Service en Arrière-Plan maintient le chrono et la voix actifs avec précision même écran éteint."]},{id:"and-compartir",badge:"App Android · 5",icon:"🔄",title:"Partager et Importer entre Web, WhatsApp et Mobile",summary:"Envoyez des routines complètes avec carte visuelle PNG + fichier .wkt joint.",steps:["Depuis l'App Android vers WhatsApp : Touchez Partager sur une routine et choisissez « Partager carte et .wkt (WhatsApp) » pour envoyer en une fois l'image PNG 3D + le fichier .wkt + le résumé.","Recevoir un fichier .wkt sur mobile : Touchez simplement le fichier .wkt dans WhatsApp ou Téléchargements (ou via « ⋮ → Importer routine (.wkt) ») pour tout importer automatiquement."]}]},de:{langCode:"de",title:"Benutzerhandbuch",subtitle:`Vollständige Schritt-für-Schritt-Anleitung für ${Rt} (Web) & Android-App`,printBtn:"Drucken / PDF",printBtnShort:"PDF",printTitle:"Vollständiges Handbuch drucken oder als PDF speichern",webTab:"Web-App Handbuch",androidTab:"Android-App Handbuch",sectionsWord:"Abschnitte",searchPlaceholder:"🔍 Im Handbuch suchen (z. B. 3D-GIF, auf PC speichern, WhatsApp, Stimme)...",noResults:i=>`Keine Abschnitte für „${i}“ gefunden.`,tipLabel:"Tipp:",footerText:`${Rt} & Android-App • Kompatibel mit`,footerCompat:"Dateien & 3D-GIFs",understoodBtn:"Verstanden",printWebHeading:`Teil 1 · Handbuch der Web-App (${Rt})`,printAndroidHeading:"Teil 2 · Handbuch der Android-App",printFooterNote:`${Rt} — ${pn}`,webSections:[{id:"web-inicio",badge:"Schritt 1",icon:"🚀",title:"Startseite und Erste Schritte",summary:"Erstelle eine Routine von Grund auf, öffne eine .wkt-Datei vom PC, teste Beispiele oder lade die Android-App herunter.",steps:["Klicke auf «+ Neue Routine», um den Editor mit einer leeren Vorlage zu öffnen.","Klicke auf «.wkt-Datei öffnen», um eine zuvor gespeicherte oder per WhatsApp erhaltene Routine zu laden.","Klicke auf «Android-App herunterladen (.apk)», um die native App auf deinem Android-Smartphone oder -Tablet zu installieren.","Unten auf der Startseite kannst du Beispielroutinen (Klassisches Tabata, Boxrunden, Full-Body HIIT) direkt ansehen oder bearbeiten."],tip:"Oben rechts findest du jederzeit die Sprachauswahl mit Länderflaggen sowie die Schaltfläche «📖 Anleitung»."},{id:"web-rutina",badge:"Schritt 2",icon:"📋",title:"Routinedaten und Namensprüfung",summary:"Lege den Pflichtnamen, Autor, Kategorie, Sportart, globale Zyklen und Vorbereitungszeit fest.",steps:["Routinename (* Pflichtfeld): Beim Erstellen einer neuen Routine ist das Feld leer mit dem Hinweis «z. B. HIIT / Tabata».","Prüfung vor dem Speichern: Fehlt der Routinename beim Speichern, Vorschau oder Teilen, wird das Feld rot hervorgehoben und fokussiert.","Autor / Trainer, Kategorie & Sportart: Ordne deine Workouts (z. B. Fitness, HIIT, Boxen, Kraft), um sie später in der Android-App zu filtern.","Globale Zyklen & Zykluspause: Bestimme, wie oft der gesamte Zirkel wiederholt wird, und stelle bei mehr als 1 Zyklus die Pause dazwischen ein.","Vorbereitung (Sek): Bernsteinfarbener Start-Countdown vor der ersten Übung (Standard 5 Sekunden oder 0 für Sofortstart).","Dateien mit mehreren Routinen: Öffnest du eine aus Android exportierte .wkt-Datei mit mehreren Routinen, erlaubt eine Auswahlleiste oben den Wechsel, ohne andere Routinen zu verlieren.","Live-Metrikleiste: Zeigt Gesamtzeit, reine Trainingszeit (TUT), Gesamtpause und Gesamtrunden in Echtzeit."]},{id:"web-ejercicios",badge:"Schritt 3",icon:"💪",title:"Übungsliste, Runden und Zeiten",summary:"Konfiguriere jede Übung mit großer GIF-Vorschau, Runden, Trainings- und Pausenzeiten.",steps:["Jede Karte zeigt links eine große GIF-Miniatur (96×96 / 112×112 px), in der die 3D-Animation klar erkennbar ist.","Runden: Anzahl der Sätze dieser Übung vor dem Wechsel zur nächsten.","Training (Sek): Aktive Belastungszeit pro Satz (grün).","Rundenpause (Sek): Pause zwischen zwei Sätzen derselben Übung (rot).","Endpause (Sek): Pause nach allen Runden vor Beginn der nächsten Übung (bernstein).","Über die Buttons oben rechts auf jeder Karte kannst du Übungen nach oben (↑), unten (↓) verschieben, duplizieren (📋) oder löschen (🗑️). Doppelte Übungsnamen sind erlaubt."]},{id:"web-catalogo-3d",badge:"Schritt 4",icon:"🎨",title:"40-GIF-Katalog, 3D-GIF-Editor und Unter Neuem Namen Speichern",summary:"Wähle aus 40 3D-Animationen, passe Katalog-GIFs unter neuem Namen an oder erstelle Übungen per Text.",steps:["Aus Katalog wählen (40 Übungen): Klicke auf die Miniatur oder «📚 GIF-Katalog», suche nach Name oder Kategorie und wähle eine Karte.","Katalog-GIF bearbeiten und umbenennen: Klicke auf «✏️ 3D-GIF bearbeiten / Umbenennen» (oder «✏️ 3D bearbeiten» im Katalog), um den 3D-Editor mit der Animation zu öffnen.","Gib unter «🏷️ GIF / Übung speichern als:» den neuen Namen ein (z. B. «Sprungkniebeuge» oder «Diamant-Liegestütze»).","Passe Grundhaltung (Stehend, Rückenlage, Bauchlage, Plank, Vierfüßler, Sitzend), Ausrüstung (Kurzhanteln, Langhantel, Kettlebell, Box, Handschuhe, Matte), Kamerawinkel, Geschwindigkeit sowie Pose A und Pose B an.","Neue Übung per Text erstellen: Gib eine Beschreibung unter «✨ Basisbewegung / Beschreibung» ein und klicke auf «Pose generieren».","Klicke auf «🎨 Speichern als ... und anwenden», um das GIF zuzuweisen und in «⭐ Mein persönlicher Katalog» zu sichern."],tip:"Aktiviere «Beide Arme symmetrisch bewegen» oder «Beide Beine symmetrisch bewegen», um bilaterale Übungen doppelt so schnell zu bearbeiten."},{id:"web-guardar-gif-pc",badge:"Schritt 5",icon:"💾",title:"GIFs auf dem PC Speichern für Deinen Eigenen Katalog",summary:"Wähle einen beliebigen Ordner auf deinem PC zum Speichern jeder .gif-Datei und lade sie jederzeit wieder.",steps:["Klicke bei einer Übung mit GIF auf «💾 GIF auf PC speichern...» (auch im Katalog und im 3D-Editor verfügbar).","Der native «Speichern unter...»-Dialog öffnet sich, damit du Ordner und Dateinamen frei wählen kannst.","So kannst du eigene GIF-Ordner nach Muskelgruppe oder Trainingsart auf deiner Festplatte verwalten.","Um ein gespeichertes GIF wiederzuverwenden, öffne die GIF-Auswahl und klicke auf «📂 GIF aus PC-Ordner laden»."]},{id:"web-guardar-whatsapp",badge:"Schritt 6",icon:"📲",title:"Routine (.wkt) Speichern, Vorschau und WhatsApp-Teilen",summary:"Speichere .wkt-Dateien im Wunschordner und teile sie per WhatsApp mit Bildkarte und Symbolen.",steps:["Lokal speichern (.wkt): Klicke auf «Lokal speichern» (oder «Herunterladen (.wkt)» in der Vorschau) und wähle den Zielordner.","Vorschau (👁️): Zeigt die Übersichtskarte mit dem Verhältnis Training vs. Pause sowie alle Übungen mit großen GIF-Vorschauen.","Per WhatsApp vom PC teilen: Ein Klick auf «WhatsApp teilen» erzeugt automatisch die Bildkarte (.png) mit 3D-Miniaturen und kopiert sie in die Zwischenablage.","Im WhatsApp-Fenster kannst du: 1) Die Karte mit Strg + V in den Chat einfügen (oder als .png speichern), 2) die .wkt-Datei zum Anhängen speichern und 3) «WhatsApp mit Nachricht öffnen» klicken."]}],androidSections:[{id:"and-lista",badge:"Android-App · 1",icon:"📱",title:"Hauptbildschirm der Routinen und Filter",summary:"Organisiere, suche, favorisiere und starte deine Routinen mit einem Tipp.",steps:["Nutze die Suchleiste oben, um Routinen nach Name, Kategorie, Sportart oder Autor zu finden.","Tippe auf die horizontalen Filter (Alle, Favoriten ⭐, HIIT, Tabata, Boxen, Kraft), um gezielt zu filtern.","Tippe auf jeder Karte auf «▶ Starten» für den Timer, «⭐» für Favoriten, «✏️» zum Bearbeiten, «📋» zum Duplizieren, «📤» zum Teilen oder «🗑️» zum Löschen.","Tippe oben rechts auf das Serien-Abzeichen («🔥 Xd»), um Statistiken und Trainingsverlauf anzusehen."]},{id:"and-menu",badge:"Android-App · 2",icon:"⚙️",title:"Hauptmenü (⋮ Oben Rechts)",summary:"Zugriff auf Statistiken, .wkt Import/Export, Web-Studio, Design, Sprache/Stimme und dieses Handbuch.",steps:["🔥 Statistiken & Serie: Prüfe deine aufeinanderfolgenden Trainingstage und abgeschlossene Einheiten.","📥 Routine importieren (.wkt): Lade jede im Web erstellte oder über WhatsApp empfangene .wkt-Datei.","📤 Routine exportieren (.wkt): Wähle eine oder mehrere Routinen gleichzeitig zum Export oder Backup.",`🌐 Web-Studio öffnen: Öffnet ${pn} direkt im Browser.`,"🎨 Design & Farben: Wähle zwischen Klassisch, Cyberpunk, Feuer & Eis oder Hoher Kontrast, passe Phasenfarben an und wechsle zwischen Akzent- (AMOLED) und Vollbildmodus.","🗣️ Sprache & Sprachcoach: Wechsle zwischen allen 7 Sprachen mit Flaggen und tippe auf «🔊 Testen» für eine Hörprobe.","📖 Benutzerhandbuch: Öffnet diese komplette Anleitung direkt in der App in deiner gewählten Sprache."]},{id:"and-editor",badge:"Android-App · 3",icon:"✏️",title:"Mobiler Routinen-Editor und Zeitrad",summary:"Stelle Zeiten mit dem runden Zeitrad, Schnell-Chips und dem 3D-GIF-Katalog ein.",steps:["Tippe auf «+» zum Erstellen einer neuen Routine oder auf «✏️» bei einer vorhandenen.","Kreis-Zeitauswahl (TimeWheelPicker): Scrolle Stunden, Minuten und Sekunden oder tippe auf Schnellwerte (0s, 10s, 15s, 30s, 45s, 1m).","Button «Keine Pause»: Tippe darauf (oder wische die Pausenkarte), um die Pause auf 00:00 zu setzen.","Übungs-GIF: Tippe auf das Bildfeld links neben dem Namen, um eines der 40 3D-GIFs zu wählen oder ein GIF/Bild aus deiner Galerie hochzuladen."]},{id:"and-timer",badge:"Android-App · 4",icon:"⏱️",title:"Aktiver Timer, Stimme, Musik und Hintergrundbetrieb",summary:"Trainiere mit Sprachansagen, Phasenfarben, Musiksteuerung und stabilem Hintergrunddienst.",steps:["Automatische Phasenfarben (Klassisch): Bernstein für Vorbereitung, Grün für aktives Training und Rot für Pause (anpassbar unter Design).","Intelligente Animation: Während aktivem Training läuft das 3D-GIF im Ring; bei Vorbereitung, Pause oder Stopp friert es sauber in Position A (Ausgangshaltung) ein.","Live-Steuerung: Pause/Fortsetzen (⏯), Nächstes Intervall (⏭), Neustart (🔄) sowie Signaltöne (🔊) und Sprache (🗣️) jederzeit umschalten.","Mediensteuerung & TV-Cast: Steuere deine Musik (Zurück, Play/Pause, Weiter, vertikale Lautstärke) oder übertrage den Bildschirm ruckelfrei mit klarem Ton auf deinen Smart-TV.","Betrieb bei gesperrtem Bildschirm: Dank Vordergrunddienst laufen Timer und Sprachansagen auch bei ausgeschaltetem Display präzise weiter."]},{id:"and-compartir",badge:"Android-App · 5",icon:"🔄",title:"Teilen und Importieren zwischen Web, WhatsApp & Handy",summary:"Sende komplette Routinen mit PNG-Übersichtskarte + angehängter .wkt-Datei.",steps:["Von Android zu WhatsApp: Tippe auf Teilen und wähle «Karte & .wkt teilen (WhatsApp)». In einem Schritt werden PNG-Karte mit 3D-Miniaturen + .wkt-Datei + Text gesendet.","Eine .wkt-Datei empfangen: Tippe einfach in WhatsApp oder Downloads auf die .wkt-Datei (oder nutze «⋮ → Routine importieren (.wkt)»), um alle Zeiten und GIFs automatisch zu importieren."]}]},it:{langCode:"it",title:"Manuale di Istruzioni",subtitle:`Guida completa passo dopo passo per ${Rt} (Web) e App Android`,printBtn:"Stampa / PDF",printBtnShort:"PDF",printTitle:"Stampa o salva il manuale completo in PDF",webTab:"Manuale App Web",androidTab:"Manuale App Android",sectionsWord:"sezioni",searchPlaceholder:"🔍 Cerca nel manuale (es. GIF 3D, salva su PC, WhatsApp, voce, tempi)...",noResults:i=>`Nessuna sezione trovata per "${i}".`,tipLabel:"Consiglio:",footerText:`${Rt} & App Android • Compatibile con file`,footerCompat:"e GIF 3D",understoodBtn:"Capito",printWebHeading:`Parte 1 · Manuale dell'Applicazione Web (${Rt})`,printAndroidHeading:"Parte 2 · Manuale dell'Applicazione Android",printFooterNote:`${Rt} — ${pn}`,webSections:[{id:"web-inicio",badge:"Passo 1",icon:"🚀",title:"Schermata Iniziale e Primi Passi",summary:"Crea una routine da zero, apri un file .wkt dal PC, esplora gli esempi o scarica l'App Android.",steps:["Clicca su «+ Nuova Routine» per aprire l'editor con un modello vuoto pronto da configurare.","Clicca su «Apri file .wkt» per caricare una routine salvata sul computer o ricevuta su WhatsApp.","Clicca su «Scarica App Android (.apk)» per installare l'app nativa sul tuo telefono o tablet Android.","In basso nella schermata iniziale puoi cliccare su qualsiasi routine di esempio (Tabata Classico, Round di Boxe o HIIT Full Body) per visualizzarla o modificarla."],tip:"In alto a destra trovi sempre il selettore della Lingua con le bandiere e il pulsante «📖 Manuale»."},{id:"web-rutina",badge:"Passo 2",icon:"📋",title:"Dati della Routine e Validazione del Nome",summary:"Imposta il nome obbligatorio, autore, categoria, sport, cicli globali e conto alla rovescia iniziale.",steps:["Nome della Routine (* Obbligatorio): Creando una nuova routine, il campo parte vuoto con il suggerimento «Es: HIIT / Tabata».","Validazione prima del salvataggio: Se provi a salvare, visualizzare o condividere senza nome, il campo si evidenzia in rosso automaticamente.","Autore / Coach, Categoria e Sport: Classifica i tuoi allenamenti (es. Fitness, HIIT, Boxe, Forza) per filtrarli facilmente nell'App Android.","Cicli Globali e Pausa tra Cicli: Imposta quante volte ripetere l'intero circuito e, con più di 1 ciclo, definisci il recupero tra un ciclo e il successivo.","Preparazione (sec): Conto alla rovescia iniziale ambra prima del primo esercizio (5 secondi di default, oppure 0 per iniziare subito).","File multi-routine: Aprendo un file .wkt esportato da Android con più routine, un selettore in alto consente di passare dall'una all'altra conservandole tutte al salvataggio.","Barra delle Metriche: Mostra in tempo reale Tempo Totale, Lavoro netto (TUT), Recupero totale e Round Totali."]},{id:"web-ejercicios",badge:"Passo 3",icon:"💪",title:"Elenco Esercizi, Round e Tempi",summary:"Configura ogni esercizio con miniatura GIF grande, round, lavoro e recuperi.",steps:["Ogni scheda mostra a sinistra una miniatura GIF grande (96×96 / 112×112 px) per vedere chiaramente l'animazione 3D.","Round: Numero di serie per quell'esercizio prima di passare al successivo.","Lavoro (sec): Durata attiva di ogni serie (verde).","Pausa Round (sec): Recupero tra serie consecutive dello stesso esercizio (rosso).","Pausa Finale (sec): Recupero al termine di tutti i round prima dell'esercizio successivo (ambra).","Usa i pulsanti in alto a destra su ogni scheda per spostare su (↑), giù (↓), duplicare (📋) o eliminare (🗑️). I nomi ripetuti sono consentiti."]},{id:"web-catalogo-3d",badge:"Passo 4",icon:"🎨",title:"Catalogo di 40 GIF, Editor GIF 3D e Salva con Nuovo Nome",summary:"Scegli tra 40 animazioni 3D, modifica qualsiasi GIF del catalogo salvandola con un altro nome o crea esercizi da testo.",steps:["Scegli dal Catalogo (40 esercizi): Clicca sulla miniatura o su «📚 Catalogo GIF», cerca per nome o categoria e seleziona una scheda.","Modifica una GIF del Catalogo e rinominala: Clicca su «✏️ Modifica GIF 3D / Rinomina» (o «✏️ Modifica 3D» nel catalogo) per aprire l'Editor 3D precaricato.","Nel campo «🏷️ Salva GIF / Esercizio con il nome:» digita il nuovo nome desiderato (es. «Jump Squat» o «Piegamenti Diamante»).","Personalizza Postura base (In piedi, Supino, Prono, Plank, Quadrupedia, Seduto), Attrezzatura (Manubri, Bilanciere, Kettlebell, Box, Guantoni, Tappetino), Angolo Camera, Velocità e angoli in Posa A e Posa B.","Crea qualsiasi esercizio da testo: Scrivi una descrizione in «✨ Movimento base / Descrizione» e clicca su «Genera posa».","Clicca su «🎨 Salva come ... e applica» per applicare la GIF all'esercizio e aggiungerla a «⭐ Il Mio Catalogo Personale»."],tip:"Attiva «Muovi entrambe le braccia uguali (simmetrico)» o «Muovi entrambe le gambe uguali» per dimezzare i tempi di modifica."},{id:"web-guardar-gif-pc",badge:"Passo 5",icon:"💾",title:"Salva le GIF sul PC per Creare il Tuo Catalogo",summary:"Scegli la cartella del computer dove salvare ogni file .gif e ricaricali quando vuoi.",steps:["Su qualsiasi esercizio con GIF, clicca su «💾 Salva GIF su PC...» (disponibile anche nel catalogo e dentro l'Editor 3D).","Si aprirà la finestra nativa «Salva con nome...» per scegliere liberamente cartella e nome del file .gif.","Potrai così organizzare sul disco le tue cartelle di GIF per gruppo muscolare o tipo di allenamento.","Per riutilizzare una GIF salvata sul PC, apri il selettore GIF e clicca sul pulsante verde «📂 Carica GIF da una cartella del PC»."]},{id:"web-guardar-whatsapp",badge:"Passo 6",icon:"📲",title:"Salva Routine (.wkt), Anteprima e Condivisione WhatsApp",summary:"Salva i file .wkt nella cartella desiderata e condividili su WhatsApp con scheda visiva e icone.",steps:["Salva in locale (.wkt): Clicca su «Salva Locale» nella barra in alto (o «Scarica (.wkt)» in Anteprima) e scegli la cartella di destinazione.","Anteprima (👁️): Mostra la scheda riepilogativa con il grafico Lavoro vs. Recupero e l'elenco completo degli esercizi con miniature GIF grandi.","Condividi su WhatsApp da PC: Cliccando su «Condividi WhatsApp», viene generata la Scheda Visiva (.png) con miniature 3D e copiata negli appunti.","Nella finestra WhatsApp puoi: 1) Incollare la scheda in chat con Ctrl + V (o salvarla in .png), 2) Salvare il file .wkt da allegare e 3) Cliccare su «Apri WhatsApp con il messaggio»."]}],androidSections:[{id:"and-lista",badge:"App Android · 1",icon:"📱",title:"Schermata Principale delle Routine e Filtri",summary:"Organizza, cerca, aggiungi ai preferiti e avvia le tue routine con un solo tocco.",steps:["Usa la barra di ricerca in alto per trovare una routine per nome, categoria, sport o autore.","Tocca i filtri orizzontali (Tutte, Preferiti ⭐, HIIT, Tabata, Boxe, Forza) per filtrare l'elenco.","Su ogni scheda tocca «▶ Avvia» per partire, «⭐» per i preferiti, «✏️» per modificare, «📋» per duplicare, «📤» per condividere o «🗑️» per eliminare.","Tocca il badge della serie («🔥 Xg») in alto a destra per consultare statistiche e cronologia."]},{id:"and-menu",badge:"App Android · 2",icon:"⚙️",title:"Menu Generale (⋮ In Alto a Destra)",summary:"Accedi a Statistiche, Importa/Esporta .wkt, Studio Web, Aspetto, Lingua/Voce e questo Manuale.",steps:["🔥 Statistiche e Serie: Controlla i giorni consecutivi di allenamento e lo storico delle sessioni completate.","📥 Importa routine (.wkt): Carica nell'App qualsiasi file .wkt creato sul Web o ricevuto su WhatsApp.","📤 Esporta routine (.wkt): Seleziona una o più routine contemporaneamente per esportarle o fare un backup.",`🌐 Apri Studio Web: Apre ${pn} direttamente nel browser.`,"🎨 Aspetto e Colori: Scegli tra Classico, Cyberpunk, Fuoco e Ghiaccio o Alto Contrasto, personalizza i colori di ogni fase e alterna tra Modalità Accenti (AMOLED) e Schermo Intero Immersivo.","🗣️ Lingua e Assistente Vocale: Cambia tra le 7 lingue con bandiere e tocca «🔊 Prova» per ascoltare la voce.","📖 Manuale di Istruzioni: Apre questa guida completa passo dopo passo nella lingua selezionata."]},{id:"and-editor",badge:"App Android · 3",icon:"✏️",title:"Editor Routine su Smartphone e Ruota del Tempo",summary:"Regola i tempi con il selettore circolare, i tasti rapidi e il catalogo di GIF 3D.",steps:["Tocca il pulsante flottante «+» per creare una nuova routine o «✏️» su una esistente.","Selettore Circolare del Tempo (TimeWheelPicker): Scorri ore, minuti e secondi oppure tocca i chip rapidi (0s, 10s, 15s, 30s, 45s, 1m).","Pulsante «Nessuna pausa»: Toccalo (o scorri la scheda pausa) per impostare il recupero su 00:00.","Miniatura GIF dell'Esercizio: Tocca il riquadro a sinistra del nome per scegliere una delle 40 GIF 3D o caricare una GIF/immagine dalla galleria."]},{id:"and-timer",badge:"App Android · 4",icon:"⏱️",title:"Timer Attivo, Voce, Musica e Background",summary:"Allenati con guida vocale, colori per fase, controlli musicali e funzionamento continuo.",steps:["Codice colore automatico (tema Classico): Ambra in Preparazione, Verde in Lavoro attivo e Rosso in Pausa (personalizzabili in Aspetto).","Animazione intelligente: Durante il Lavoro attivo la GIF 3D si anima nell'anello; durante Preparazione, Recupero o Pausa resta ferma in Posizione A (postura iniziale).","Controlli live: Pausa/Riprendi (⏯), Salta intervallo (⏭), Riavvia (🔄), attiva/disattiva segnali acustici (🔊) e voce (🗣️) in tempo reale.","Controlli Media e TV Cast: Gestisci la tua musica (precedente, play/pausa, successiva e volume verticale) o trasmetti lo schermo alla Smart TV con audio fluido e senza interruzioni.","Funzionamento a schermo spento: Grazie al Servizio in Background, timer e voce continuano con precisione anche bloccando il telefono."]},{id:"and-compartir",badge:"App Android · 5",icon:"🔄",title:"Condividi e Importa tra Web, WhatsApp e Smartphone",summary:"Invia routine complete con scheda visiva PNG + file .wkt allegato.",steps:["Dall'App Android a WhatsApp: Tocca Condividi su una routine e scegli «Condividi scheda e .wkt (WhatsApp)» per inviare in un solo passo immagine PNG 3D + file .wkt + riepilogo.","Ricevere un file .wkt sul telefono: Tocca il file .wkt in WhatsApp o in Download (oppure usa «⋮ → Importa routine (.wkt)») per importare tempi e animazioni GIF automaticamente."]}]}};function nb(i){const e=(i||"es").split("-")[0].toLowerCase();return pc[e]||pc.es}function on(i){return i.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ib(i,e,t){const n=i.steps.map((a,s)=>`<li><span class="step-num">${s+1}</span><span>${on(a)}</span></li>`).join(""),r=i.tip?`<div class="tip"><strong>💡 ${on(t)}</strong> ${on(i.tip)}</div>`:"";return`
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
  `}function rb(i,e){const t=e==="web",n=t?i.webSections:i.androidSections,r=t?i.webTab:i.androidTab,a=t?"💻":"📱",s=t?"#059669":"#0284c7",o=n.map(d=>ib(d,e,i.tipLabel)).join("");return`<!DOCTYPE html>
<html lang="${on(i.langCode)}">
<head>
  <meta charset="UTF-8" />
  <title>${on(r)} — ${on(Rt)}</title>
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
</html>`}const ab=({open:i,onClose:e,langKey:t})=>{const[n,r]=pe.useState("web"),[a,s]=pe.useState(""),[o,d]=pe.useState({}),c=pe.useMemo(()=>nb(t),[t]),h=n==="web"?c.webSections:c.androidSections,l=pe.useMemo(()=>{const _=a.trim().toLowerCase();return _?h.filter(p=>p.title.toLowerCase().includes(_)||p.summary.toLowerCase().includes(_)||p.steps.some(f=>f.toLowerCase().includes(_))||p.tip&&p.tip.toLowerCase().includes(_)):h},[h,a]);if(!i)return null;const u=_=>{d(p=>({...p,[_]:p[_]===!1}))},m=()=>{var M;const _=rb(c,n),p=document.createElement("iframe");p.style.position="fixed",p.style.right="0",p.style.bottom="0",p.style.width="0",p.style.height="0",p.style.border="0",p.setAttribute("aria-hidden","true"),document.body.appendChild(p);const f=()=>{p.parentNode&&p.parentNode.removeChild(p)},y=p.contentDocument||((M=p.contentWindow)==null?void 0:M.document),C=p.contentWindow;y&&C?(y.open(),y.write(_),y.close(),C.addEventListener("afterprint",f,{once:!0}),window.setTimeout(()=>{try{C.focus(),C.print()}catch{window.print()}finally{window.setTimeout(f,6e4)}},150)):(f(),window.print())},x=n==="web"?c.webTab:c.androidTab;return g.jsx("div",{className:"manual-print-overlay fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5",onClick:e,children:g.jsxs("div",{className:"manual-print-dialog bg-slate-900 border border-slate-700 rounded-3xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden",onClick:_=>_.stopPropagation(),children:[g.jsxs("div",{className:"flex items-center justify-between px-5 py-4 border-b border-slate-800 bg-slate-950/60",children:[g.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[g.jsx("span",{className:"w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shrink-0",children:g.jsx(vc,{size:20})}),g.jsxs("div",{className:"min-w-0",children:[g.jsx("h2",{className:"text-lg sm:text-xl font-black text-white tracking-tight truncate",children:c.title}),g.jsx("p",{className:"text-xs text-slate-400 truncate sm:whitespace-normal",children:c.subtitle})]})]}),g.jsxs("div",{className:"flex items-center gap-2 shrink-0 no-print",children:[g.jsxs("button",{type:"button",onClick:m,className:"flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition cursor-pointer",title:`${c.printBtn} — ${x}`,children:[g.jsx("span",{children:"🖨️"}),g.jsx("span",{className:"hidden sm:inline",children:c.printBtn}),g.jsx("span",{className:"sm:hidden",children:c.printBtnShort})]}),g.jsx("button",{type:"button",onClick:e,className:"w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold flex items-center justify-center cursor-pointer",children:"×"})]})]}),g.jsxs("div",{className:"no-print px-5 pt-3.5 pb-3 bg-slate-950/80 border-b border-slate-800 space-y-3",children:[g.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[g.jsxs("button",{type:"button",onClick:()=>r("web"),className:`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold border transition flex items-center justify-center gap-2 cursor-pointer ${n==="web"?"bg-emerald-500/15 border-emerald-400 text-emerald-300 shadow-sm":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:[g.jsxs("span",{children:["💻 ",c.webTab]}),g.jsxs("span",{className:"text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300",children:[c.webSections.length," ",c.sectionsWord]})]}),g.jsxs("button",{type:"button",onClick:()=>r("android"),className:`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-extrabold border transition flex items-center justify-center gap-2 cursor-pointer ${n==="android"?"bg-cyan-500/15 border-cyan-400 text-cyan-300 shadow-sm":"bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"}`,children:[g.jsxs("span",{children:["📱 ",c.androidTab]}),g.jsxs("span",{className:"text-[10px] px-1.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300",children:[c.androidSections.length," ",c.sectionsWord]})]})]}),g.jsx("input",{type:"text",value:a,onChange:_=>s(_.target.value),placeholder:c.searchPlaceholder,className:"w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"})]}),g.jsx("div",{className:"manual-print-body p-5 overflow-y-auto flex-1 space-y-3",children:l.length===0?g.jsx("div",{className:"text-center py-8 text-slate-400 text-sm",children:c.noResults(a)}):l.map(_=>{const p=o[_.id]!==!1;return g.jsxs("div",{className:"manual-print-card bg-slate-950/90 border border-slate-800 rounded-2xl overflow-hidden transition",children:[g.jsxs("button",{type:"button",onClick:()=>u(_.id),className:"w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-slate-900/80 transition cursor-pointer",children:[g.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[g.jsx("span",{className:"text-2xl shrink-0",children:_.icon}),g.jsxs("div",{className:"min-w-0",children:[g.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[g.jsx("span",{className:`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border ${n==="web"?"bg-emerald-500/15 text-emerald-400 border-emerald-500/30":"bg-cyan-500/15 text-cyan-300 border-cyan-500/30"}`,children:_.badge}),g.jsx("h3",{className:"text-sm sm:text-base font-black text-white",children:_.title})]}),g.jsx("p",{className:"text-xs text-slate-400 mt-0.5",children:_.summary})]})]}),g.jsx("span",{className:"no-print text-slate-400 text-xs font-bold shrink-0",children:p?"▴":"▾"})]}),p&&g.jsxs("div",{className:"px-4 pb-4 pt-1 border-t border-slate-800/80 space-y-2.5",children:[g.jsx("ol",{className:"space-y-2 text-xs sm:text-sm text-slate-200 list-decimal list-inside",children:_.steps.map((f,y)=>g.jsx("li",{className:"leading-relaxed bg-slate-900/70 border border-slate-800/90 rounded-xl px-3 py-2",children:f},y))}),_.tip&&g.jsxs("div",{className:"bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-3.5 py-2.5 text-xs text-emerald-300 font-medium",children:["💡 ",g.jsx("strong",{children:c.tipLabel})," ",_.tip]})]})]},_.id)})}),g.jsxs("div",{className:"no-print px-5 py-3 border-t border-slate-800 bg-slate-950/70 flex items-center justify-between gap-2",children:[g.jsxs("span",{className:"text-[11px] text-slate-400",children:[c.footerText," ",g.jsx("code",{className:"text-emerald-400 font-mono",children:".wkt"})," ",c.footerCompat]}),g.jsx("button",{type:"button",onClick:e,className:"px-4 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black transition cursor-pointer shrink-0",children:c.understoodBtn})]})]})})};function va(){return window.AndroidGifBridge??null}function sb(i){if(!i||!i.trim())return null;try{const e=JSON.parse(i);if(e&&typeof e=="object"&&typeof e.posture=="string"&&e.poseA&&e.poseB)return e}catch{}return null}function mc(i,e,t){var l,u,m;if(i!=="creator3d")return{seedName:"",saveName:"",spec:null,sourceLabel:null};const r=new URLSearchParams(window.location.search).get("edit")==="1",a=sb((u=(l=va())==null?void 0:l.getInitialSpecJson)==null?void 0:u.call(l));if(a){const x=t.trim()||((m=a.title)==null?void 0:m.trim())||"Ejercicio 3D";return{seedName:x,saveName:x,spec:a,sourceLabel:x}}const s=e?wn.find(x=>x.key===e):void 0,o=e?e.replace(/[_-]+/g," ").trim():"",d=(s==null?void 0:s.label)||o||t.trim(),c=t.trim()||d,h=s?s.label:r&&d?d:null;return{seedName:d,saveName:c,spec:null,sourceLabel:h}}const ob=({open:i,initialTab:e,initialPresetKey:t="",initialExerciseName:n="",t:r=Fi.es,onClose:a})=>{const[s,o]=pe.useState(e),[d,c]=pe.useState(""),[h,l]=pe.useState("all"),[u,m]=pe.useState(null),[x,_]=pe.useState(()=>bn()),p=pe.useMemo(()=>mc(e,t,n),[e,t,n]),[f,y]=pe.useState(p.seedName),[C,M]=pe.useState(p.saveName),[v,S]=pe.useState(p.spec),[b,w]=pe.useState(p.sourceLabel),[R,F]=pe.useState(null),O=pe.useMemo(()=>{const L=new URLSearchParams(window.location.search);return!!va()||L.get("embed")==="android"},[]),N=pe.useRef(!1);pe.useEffect(()=>{if(i&&(o(e),_(bn()),e==="creator3d")){const L=mc(e,t,n);y(L.seedName),M(L.saveName),S(L.spec),w(L.sourceLabel)}},[i,e,t,n]);const W=pe.useMemo(()=>{const L=d.trim().toLowerCase();return wn.filter(X=>h!=="all"&&X.discipline!==h?!1:L?X.label.toLowerCase().includes(L)||X.category.toLowerCase().includes(L)||X.key.toLowerCase().includes(L)||Ma(X.discipline,r).toLowerCase().includes(L)||Aa(X.muscleGroup,r).toLowerCase().includes(L)||wa(X.equipment,r).toLowerCase().includes(L):!0)},[d,h,r]),D=pe.useMemo(()=>{const L=d.trim().toLowerCase();return L?x.filter(X=>X.label.toLowerCase().includes(L)||X.category.toLowerCase().includes(L)):x},[x,d]);if(!i)return null;const V=L=>{m(L),setTimeout(()=>m(null),3500)},$=async(L,X)=>{try{const Y=await wc(L,X);Y&&V(`${r.gifSavedNotice||"💾 GIF guardado"}: ${Y}`)}catch(Y){console.error(Y)}},z=async(L,X,Y,G)=>{if(!R){F(Y);try{const H=await Wd(L),ie=mi(X,!0),de=_r({label:ie,category:"Espejado",mediaData:H.mediaData,sourceQuery:mi(X),spec3D:G?Ua(G):void 0});_(de),V(`⇄ Creado en tu catálogo: "${ie}"`)}catch{V("⚠️ No se pudo espejar el GIF.")}finally{F(null)}}},q=(L,X,Y)=>{y(X||L),M(`${L} (Variante)`),S(Y??null),w(L),o("creator3d")},B=()=>{const L=va();if(L!=null&&L.onClose){L.onClose();return}a()};return g.jsx("div",{className:`fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center ${O?"p-0":"p-3 sm:p-4"}`,onMouseDown:L=>{N.current=L.target===L.currentTarget},onClick:L=>{N.current&&L.target===L.currentTarget&&s!=="creator3d"&&B(),N.current=!1},children:g.jsxs("div",{className:`bg-slate-900 border border-slate-700 ${O?"w-full h-full max-h-full rounded-none border-0":`${s==="creator3d"?"max-w-4xl":"max-w-3xl"} w-full max-h-[92vh] rounded-3xl`} flex flex-col shadow-2xl overflow-hidden transition-all`,onClick:L=>L.stopPropagation(),children:[g.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-b border-slate-800",children:[g.jsxs("div",{className:"flex items-center gap-2",children:[g.jsx("button",{type:"button",onClick:()=>{_(bn()),o("gallery")},className:`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${s==="gallery"?"bg-cyan-500/20 text-cyan-300 border border-cyan-500/40":"bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-700/60"}`,children:r.gifGalleryBtn||"🖼️ Galería de GIF"}),g.jsx("button",{type:"button",onClick:()=>{y(""),M(""),S(null),w(null),o("creator3d")},className:`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${s==="creator3d"?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/40":"bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-700/60"}`,children:r.gifCreatorDualTab||r.gifEditorBtn||"✨ Estudio 3D (Local + IA)"})]}),g.jsx("button",{type:"button",onClick:B,className:"w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-bold flex items-center justify-center transition cursor-pointer","aria-label":"Cerrar",children:"✕"})]}),g.jsxs("div",{className:"flex-1 overflow-y-auto p-4 sm:p-5 space-y-4",children:[u&&g.jsx("div",{className:"px-3.5 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold",children:u}),s==="creator3d"?g.jsx(Vd,{initialExerciseName:f,initialSaveAsName:C,initialSpec:v,editingSourceLabel:b,t:r,standalone:!O,embeddedInAndroid:O,onApplyGif:(L,X,Y,G)=>{_(bn());const H=va();H!=null&&H.onGifSaved&&H.onGifSaved(L,X||C||"Ejercicio 3D",G?JSON.stringify(G):"")}}):g.jsxs(g.Fragment,{children:[g.jsx("input",{type:"text",value:d,onChange:L=>c(L.target.value),placeholder:r.searchExercisePlaceholder||"Buscar ejercicio (ej. burpees, boxeo, plancha)...",className:"w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"}),g.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[g.jsxs("button",{type:"button",onClick:()=>l("all"),className:`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${h==="all"?"bg-cyan-500 text-slate-950":"bg-slate-800/90 text-slate-300 hover:bg-slate-700 border border-slate-700/70"}`,children:[r.allDisciplinesLabel||"Todos"," (",wn.length,")"]}),yc.map(L=>{const X=wn.filter(G=>G.discipline===L).length,Y=h===L;return g.jsxs("button",{type:"button",onClick:()=>l(L),className:`px-2.5 py-1 rounded-full text-[11px] font-bold transition cursor-pointer ${Y?"bg-cyan-500 text-slate-950":"bg-slate-800/90 text-slate-300 hover:bg-slate-700 border border-slate-700/70"}`,children:[Ma(L,r)," (",X,")"]},L)})]}),D.length>0&&g.jsxs("div",{className:"space-y-2",children:[g.jsx("div",{className:"flex items-center justify-between",children:g.jsxs("span",{className:"text-xs font-extrabold uppercase tracking-wider text-cyan-400",children:["⭐ ",r.myCatalogTitle||"Mi Catálogo Personal"," (",D.length,")"]})}),g.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3",children:D.map(L=>g.jsxs("div",{className:"rounded-xl p-2.5 border border-cyan-500/40 bg-slate-950/90 flex flex-col items-center justify-between gap-2 relative",children:[g.jsx("button",{type:"button",onClick:()=>{_(Mc(L.id))},title:r.deleteFromCatalogTitle||"Eliminar de Mi Catálogo",className:"absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white text-xs font-bold flex items-center justify-center cursor-pointer",children:"×"}),g.jsx("img",{src:L.mediaData,alt:L.label,className:"w-24 h-24 rounded-xl object-contain bg-[#101827] border border-slate-800"}),g.jsx("span",{className:"text-xs font-bold text-cyan-200 leading-tight line-clamp-2 text-center",children:L.label}),g.jsxs("div",{className:"grid grid-cols-3 gap-1 w-full",children:[g.jsx("button",{type:"button",onClick:()=>q(L.label,L.sourceQuery,L.spec3D),className:"py-1 px-1 rounded-lg bg-slate-800 hover:bg-emerald-500/20 text-emerald-300 text-[10px] font-bold transition cursor-pointer",title:"Editar en el Estudio 3D",children:"✏️ 3D"}),g.jsx("button",{type:"button",disabled:R!==null,onClick:()=>void z(L.mediaData,L.label,L.id,L.spec3D),className:"py-1 px-1 rounded-lg bg-slate-800 hover:bg-amber-500/20 text-amber-300 text-[10px] font-bold transition cursor-pointer",title:"Crear versión espejada (Der. ↔ Izq.)",children:R===L.id?"⏳":"⇄"}),g.jsx("button",{type:"button",onClick:()=>void $(L.mediaData,L.label),className:"py-1 px-1 rounded-lg bg-slate-800 hover:bg-cyan-500/20 text-cyan-300 text-[10px] font-bold transition cursor-pointer",title:r.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:"💾"})]})]},L.id))})]}),g.jsxs("div",{children:[g.jsx("div",{className:"flex items-center justify-between mb-2",children:g.jsxs("span",{className:"text-xs font-extrabold uppercase tracking-wider text-slate-400",children:[r.integratedCatalog||"Catálogo integrado"," (",W.length,")"]})}),W.length===0?g.jsx("p",{className:"text-xs text-slate-500 text-center py-6",children:r.noSearchResults||"No se encontraron resultados."}):g.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3",children:W.map(L=>g.jsxs("div",{className:"rounded-xl p-2.5 border border-slate-800 hover:border-slate-700 bg-slate-950/90 flex flex-col items-center justify-between gap-2 transition",children:[g.jsx("img",{src:L.url,alt:L.label,loading:"lazy",className:"w-24 h-24 rounded-xl object-contain bg-[#101827] border border-slate-800"}),g.jsxs("div",{className:"text-center space-y-1",children:[g.jsx("span",{className:"block text-xs font-bold text-slate-100 leading-tight line-clamp-2",children:L.label}),g.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-1",children:[g.jsx("span",{className:"text-[9px] font-semibold px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300",children:Aa(L.muscleGroup,r)}),g.jsx("span",{className:"text-[9px] font-medium px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800",children:wa(L.equipment,r)})]})]}),g.jsxs("div",{className:"grid grid-cols-3 gap-1 w-full",children:[g.jsx("button",{type:"button",onClick:()=>q(L.label),className:"py-1 px-1 rounded-lg bg-slate-800 hover:bg-emerald-500/20 text-emerald-300 text-[10px] font-bold transition cursor-pointer",title:"Recrear y personalizar en el Estudio 3D",children:"✏️ 3D"}),g.jsx("button",{type:"button",disabled:R!==null,onClick:()=>void z(L.url,L.label,L.key),className:"py-1 px-1 rounded-lg bg-slate-800 hover:bg-amber-500/20 text-amber-300 text-[10px] font-bold transition cursor-pointer",title:"Crear copia espejada (Der. ↔ Izq.) en tu catálogo",children:R===L.key?"⏳":"⇄"}),g.jsx("button",{type:"button",onClick:()=>void $(L.url,L.label),className:"py-1 px-1 rounded-lg bg-slate-800 hover:bg-cyan-500/20 text-cyan-300 text-[10px] font-bold transition cursor-pointer",title:r.saveGifTitle||"Guardar archivo .gif en tu dispositivo",children:"💾"})]})]},L.key))})]})]})]})]})})},lb=()=>{const[i,e]=pe.useState(()=>rl()),[t,n]=pe.useState(0),[r,a]=pe.useState(!1),[s,o]=pe.useState(null),[d,c]=pe.useState("welcome"),[h,l]=pe.useState(()=>localStorage.getItem("timer_lang_tag")||"SYSTEM"),[u,m]=pe.useState(null),[x,_]=pe.useState(!1),[p,f]=pe.useState(()=>{const G=new URLSearchParams(window.location.search).get("tool");return G==="creator3d"||G==="gallery"?G:null}),[y,C]=pe.useState(()=>new URLSearchParams(window.location.search).get("preset")||""),[M,v]=pe.useState(()=>new URLSearchParams(window.location.search).get("exercise")||""),S=pe.useRef(null),b=pe.useRef("preview"),w=pe.useMemo(()=>nu(h),[h]),R=Fi[w]||Fi.es,F=G=>{localStorage.setItem("timer_lang_tag",G),l(G)},O=G=>{var Re;const ie=(((Re=G.routines[0])==null?void 0:Re.name)||"rutina").toLowerCase().replace(/\s+/g,"_")||"rutina",de=new Blob([JSON.stringify(G,null,2)],{type:"application/octet-stream"}),fe=URL.createObjectURL(de),le=document.createElement("a");le.href=fe,le.download=`${ie}.wkt`,le.click(),URL.revokeObjectURL(fe)},N=async G=>{var Re;const de=`${(((Re=G.routines[0])==null?void 0:Re.name)||"rutina").trim().toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"rutina"}.wkt`,fe=JSON.stringify(G,null,2),le=window;if(typeof le.showSaveFilePicker=="function")try{const Te=await le.showSaveFilePicker({suggestedName:de,types:[{description:"Rutina de entrenamiento (.wkt)",accept:{"application/json":[".wkt"],"application/octet-stream":[".wkt"]}}]}),Pe=await Te.createWritable();return await Pe.write(fe),await Pe.close(),u&&m(Ye=>Ye?{...Ye,wktSavedName:Te.name}:null),!0}catch(Te){if((Te==null?void 0:Te.name)==="AbortError")return!1}return O(G),u&&m(Te=>Te?{...Te,wktSavedName:de}:null),!0},W=()=>{u!=null&&u.cardObjectUrl&&URL.revokeObjectURL(u.cardObjectUrl),m(null)};pe.useEffect(()=>{const G=new URLSearchParams(window.location.search),H=G.get("wkt"),ie=G.get("mode"),de=G.get("dl"),fe=G.get("tool"),le=G.get("preset")||"",Re=G.get("exercise")||"";if((fe==="creator3d"||fe==="gallery")&&(C(le),v(Re),f(fe)),H){const Te=J0(H);Te&&(e(Te),n(0),a(!0),c(ie==="edit"?"editor":"preview"),Z0(Te).then(Pe=>{e(Pe),de==="1"&&setTimeout(()=>O(Pe),350)}))}},[]);const D=G=>{var H;b.current=G,o(null),(H=S.current)==null||H.click()},V=async G=>{var ie;const H=(ie=G.target.files)==null?void 0:ie[0];if(G.target.value="",!!H){if(!H.name.toLowerCase().endsWith(".wkt")){o(R.invalidWktErr||"El archivo seleccionado no tiene un formato .wkt válido.");return}try{const de=await H.text(),fe=JSON.parse(de);if(!Rd(fe)){o(R.invalidWktErr||"El archivo seleccionado no tiene un formato .wkt válido.");return}const le=Eo(fe);e(le),n(0),a(!1),o(null),c(b.current)}catch{o(R.readWktErr||"No se pudo leer el archivo .wkt seleccionado.")}}},$=()=>{window.location.href=Dd(i)},z=()=>{N(i)},q=(G,H=0)=>{const ie=H>=0&&H<G.routines.length?H:0,de=G.routines[ie],fe=Er(de),le=Q0(fe.totalSeconds),Re=de.exercises.length,Te=R.exercisesWord||"ejercicios",Pe=R.waShareLine||"📎 Toca la tarjeta o este enlace para abrir la rutina y descargar el archivo .wkt:",Ye=Fd(G,bc,!0);return`🔥 ¡${de.name}! • ⏱️ ${le} • 💪 ${Re} ${Te}
${Pe}
${Ye}`},B=async(G=i)=>{const H=t>=0&&t<G.routines.length?t:0,ie=G.routines[H],de=ie.name.toLowerCase().replace(/[^a-z0-9_-]/g,"_")||"rutina",fe=JSON.stringify(G,null,2),le=new File([fe],`${de}.wkt`,{type:"application/octet-stream"}),Re=q(G,H),Te=await Ld(G,R,H);if(/Android|iPhone|iPad|iPod/i.test(navigator.userAgent||"")&&Te&&typeof navigator.canShare=="function"){const ze=new File([Te],`${de}_card.png`,{type:"image/png"});if(navigator.canShare({files:[ze,le]}))try{await navigator.share({title:ie.name,text:Re,files:[ze,le]});return}catch(ft){if((ft==null?void 0:ft.name)==="AbortError")return}}let Ye=!1;if(Te&&navigator.clipboard&&typeof ClipboardItem<"u")try{await navigator.clipboard.write([new ClipboardItem({"image/png":Te})]),Ye=!0}catch{Ye=!1}u!=null&&u.cardObjectUrl&&URL.revokeObjectURL(u.cardObjectUrl);const rt=Te?URL.createObjectURL(Te):null;m({workout:G,safeName:de,messageText:Re,cardBlob:Te,cardObjectUrl:rt,copiedToClipboard:Ye,wktSavedName:null})},L=async()=>{if(!(!(u!=null&&u.cardBlob)||!navigator.clipboard||typeof ClipboardItem>"u"))try{await navigator.clipboard.write([new ClipboardItem({"image/png":u.cardBlob})]),m(G=>G?{...G,copiedToClipboard:!0}:null)}catch{}},X=async()=>{if(!(u!=null&&u.cardBlob))return;const G=`${u.safeName}_card.png`,H=window;if(typeof H.showSaveFilePicker=="function")try{const le=await(await H.showSaveFilePicker({suggestedName:G,types:[{description:"Imagen PNG (.png)",accept:{"image/png":[".png"]}}]})).createWritable();await le.write(u.cardBlob),await le.close();return}catch(fe){if((fe==null?void 0:fe.name)==="AbortError")return}const ie=URL.createObjectURL(u.cardBlob),de=document.createElement("a");de.href=ie,de.download=G,de.click(),URL.revokeObjectURL(ie)},Y=()=>{if(!u)return;const G=`https://api.whatsapp.com/send?text=${encodeURIComponent(u.messageText)}`;window.open(G,"_blank")};return g.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950",children:[g.jsx("input",{ref:S,type:"file",accept:".wkt",onChange:V,className:"hidden"}),g.jsxs("header",{className:"max-w-4xl mx-auto w-full px-4 pt-3 flex items-center justify-between gap-2",children:[g.jsx("div",{children:d==="editor"&&g.jsx("button",{type:"button",onClick:()=>c("welcome"),className:"px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/80 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer",children:g.jsx("span",{children:R.homeBtn||"🏠 Inicio"})})}),g.jsxs("div",{className:"flex items-center gap-2",children:[g.jsxs("button",{type:"button",onClick:()=>_(!0),className:"flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-emerald-500/50 text-slate-200 text-xs font-bold shadow-sm transition cursor-pointer",title:R.manualBtn||"Manual",children:[g.jsx(vc,{size:15,className:"text-emerald-400 shrink-0"}),g.jsx("span",{children:R.manualBtn||"Manual"})]}),g.jsx(iu,{langTag:h,resolvedLangKey:w,label:R.languageLabel||"Idioma",systemLanguageName:R.systemLanguage,systemLanguageDesc:R.systemLanguageDesc,onChangeLang:F})]})]}),g.jsx(ab,{open:x,onClose:()=>_(!1),langKey:w}),g.jsx(ob,{open:p!==null,initialTab:p||"gallery",initialPresetKey:y,initialExerciseName:M,t:R,onClose:()=>f(null)}),r&&g.jsxs("div",{className:"bg-emerald-500/10 border-b border-emerald-500/20 text-emerald-400 py-2 px-4 mt-2 flex items-center justify-center gap-3 text-xs font-medium",children:[g.jsx("span",{children:R.sharedBanner||"✨ Rutina cargada desde enlace compartido."}),g.jsx("button",{type:"button",onClick:()=>c(d==="preview"?"editor":"preview"),className:"px-2.5 py-0.5 rounded-md bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-bold transition cursor-pointer",children:d==="preview"?R.editRoutineBtn:R.previewModeBtn})]}),g.jsx("main",{className:"flex-1",children:d==="welcome"?g.jsx("div",{className:"max-w-2xl mx-auto px-4 py-8",children:g.jsxs("div",{className:"bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-center",children:[g.jsx("div",{className:"flex justify-center mb-4",children:g.jsx(_a,{className:"w-20 h-20 shadow-xl rounded-2xl"})}),g.jsx("h1",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight",children:R.appTitle}),g.jsx("p",{className:"text-sm sm:text-base text-slate-400 mt-2 max-w-md mx-auto",children:R.welcomeDesc||"Diseña, personaliza y comparte tus rutinas de entrenamiento cronometradas (.wkt)"}),g.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3 mt-7",children:[g.jsx("button",{type:"button",onClick:()=>{e(rl()),n(0),o(null),c("editor")},className:"w-full py-4 px-5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-2xl text-base shadow-lg shadow-emerald-500/20 transition cursor-pointer",children:R.newRoutineBtn||"+ Nueva Rutina"}),g.jsxs("button",{type:"button",onClick:()=>D("preview"),className:"w-full py-4 px-5 bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 font-bold rounded-2xl text-base transition flex items-center justify-center gap-2 cursor-pointer",children:[g.jsx(gc,{size:20}),g.jsx("span",{children:R.openWktBtn||"Abrir archivo .wkt"})]})]}),g.jsxs("a",{href:`./${ya}`,download:ya,className:"mt-3 w-full py-3.5 px-5 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.99] text-white font-black rounded-2xl text-sm sm:text-base shadow-lg shadow-indigo-500/20 transition flex items-center justify-center gap-2 cursor-pointer text-center",children:[g.jsx(_a,{className:"w-6 h-6 shrink-0"}),g.jsx("span",{children:R.downloadApkBtn||"Descargar App Android (.apk)"})]}),g.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3",children:[g.jsx("button",{type:"button",onClick:()=>f("gallery"),className:"w-full py-2.5 px-4 bg-slate-900/90 hover:bg-slate-800 text-cyan-300 border border-slate-700/80 hover:border-cyan-500/50 font-bold rounded-xl text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer",children:g.jsx("span",{children:R.gifGalleryBtn||"🖼️ Galería de GIF"})}),g.jsx("button",{type:"button",onClick:()=>f("creator3d"),className:"w-full py-2.5 px-4 bg-slate-900/90 hover:bg-slate-800 text-emerald-300 border border-slate-700/80 hover:border-emerald-500/50 font-bold rounded-xl text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer",children:g.jsx("span",{children:R.gifCreatorDualTab||R.gifEditorBtn||"✨ Editor de GIF (IA / 3D)"})})]}),s&&g.jsxs("p",{className:"mt-3 text-xs text-rose-400 font-semibold",children:["⚠️ ",s]}),g.jsxs("div",{className:"mt-8 pt-6 border-t border-slate-800/90 text-left",children:[g.jsx("h2",{className:"text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-3",children:R.examplesTitle||"⚡ O explora una rutina de ejemplo:"}),g.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:au.map(G=>{const H=G.workout.routines[0],ie=Er(H);return g.jsxs("button",{type:"button",onClick:()=>{e(Eo(JSON.parse(JSON.stringify(G.workout)))),n(0),c("preview")},className:"text-left bg-slate-950/90 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/50 rounded-2xl p-4 transition cursor-pointer",children:[g.jsxs("span",{className:"text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",children:[G.badgeIcon," ",G.workout.category]}),g.jsx("h3",{className:"text-base font-black text-white mt-1.5",children:H.name}),g.jsxs("p",{className:"text-xs text-slate-400 mt-1",children:["⏱️ ",Nt(ie.totalSeconds)," • 💪"," ",H.exercises.length," ",R.exercisesWord||"ejercicios"]})]},G.id)})})]})]})}):d==="preview"?g.jsx(tb,{workout:i,t:R,activeRoutineIndex:t,onSelectRoutineIndex:n,onOpenInApp:$,onEditInWeb:()=>c("editor"),onDownloadWkt:z,onShareWhatsApp:()=>void B(i),onGoHome:()=>c("welcome")}):g.jsx(eb,{initialWorkout:i,activeRoutineIndex:t,onSelectRoutineIndex:n,t:R,onWorkoutChange:e,onSaveFile:N,onOpenFile:()=>D("editor"),onPreviewRoutine:()=>c("preview"),onShareWhatsApp:B})}),u&&g.jsx("div",{className:"fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4",onClick:W,children:g.jsxs("div",{className:"bg-slate-900 border border-slate-700 rounded-3xl max-w-xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden",onClick:G=>G.stopPropagation(),children:[g.jsxs("div",{className:"flex items-center justify-between px-5 py-4 border-b border-slate-800",children:[g.jsxs("div",{className:"flex items-center gap-2.5",children:[g.jsx("span",{className:"w-8 h-8 rounded-xl bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] flex items-center justify-center",children:g.jsx(Sa,{className:"w-4 h-4"})}),g.jsxs("div",{children:[g.jsx("h3",{className:"text-base font-black text-white",children:R.shareWhatsApp}),g.jsx("p",{className:"text-xs text-slate-400",children:R.waCardSubtitle||"Tarjeta visual + archivo .wkt + mensaje con iconos"})]})]}),g.jsx("button",{type:"button",onClick:W,className:"w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold flex items-center justify-center cursor-pointer",children:"×"})]}),g.jsxs("div",{className:"p-5 space-y-4 overflow-y-auto flex-1",children:[u.cardObjectUrl&&g.jsxs("div",{className:"space-y-2",children:[g.jsxs("div",{className:"flex items-center justify-between",children:[g.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-emerald-400",children:R.waStep1||"1. Tarjeta visual de la rutina"}),u.copiedToClipboard&&g.jsx("span",{className:"text-[11px] font-bold text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 rounded-full",children:R.waCopiedBadge||"✓ Copiada al portapapeles (Ctrl + V en WhatsApp)"})]}),g.jsx("div",{className:"bg-slate-950 border border-slate-800 rounded-2xl p-2.5 flex justify-center max-h-64 overflow-y-auto",children:g.jsx("img",{src:u.cardObjectUrl,alt:"Tarjeta de rutina",className:"max-w-full h-auto rounded-xl border border-slate-800"})}),g.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[g.jsx("button",{type:"button",onClick:L,className:"py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition cursor-pointer",children:R.waCopyBtn||"📋 Copiar imagen al portapapeles"}),g.jsx("button",{type:"button",onClick:X,className:"py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition cursor-pointer",children:R.waSavePngBtn||"🖼️ Guardar tarjeta (.png)..."})]})]}),g.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5 space-y-2",children:[g.jsxs("div",{className:"flex items-center justify-between",children:[g.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-cyan-400",children:R.waStep2||"2. Archivo de rutina (.wkt) para adjuntar"}),u.wktSavedName&&g.jsxs("span",{className:"text-[11px] font-bold text-cyan-300",children:["✓ ",R.savedAs||"Guardado",": ",u.wktSavedName]})]}),g.jsxs("button",{type:"button",onClick:()=>void N(u.workout),className:"w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 font-bold text-xs border border-cyan-500/30 transition flex items-center justify-center gap-2 cursor-pointer",children:[g.jsx(xc,{size:15}),g.jsxs("span",{children:[R.waSaveWktBtn||"Elegir dónde guardar",' "',u.safeName,'.wkt"...']})]})]}),g.jsxs("div",{className:"bg-slate-950/90 border border-slate-800 rounded-2xl p-3.5 space-y-2",children:[g.jsx("span",{className:"block text-xs font-extrabold uppercase tracking-wider text-slate-400",children:R.waStep3||"3. Mensaje para WhatsApp (con iconos)"}),g.jsx("pre",{className:"text-xs text-slate-200 whitespace-pre-wrap font-sans bg-slate-900/90 border border-slate-800 rounded-xl p-3 leading-relaxed",children:u.messageText})]}),g.jsxs("button",{type:"button",onClick:Y,className:"w-full py-3.5 px-5 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 font-black text-sm shadow-lg shadow-[#25D366]/20 transition flex items-center justify-center gap-2 cursor-pointer",children:[g.jsx(Sa,{className:"w-5 h-5"}),g.jsx("span",{children:R.waOpenBtn||"Abrir WhatsApp con este mensaje"})]})]})]})}),g.jsxs("footer",{className:"border-t border-slate-900 py-4 text-center text-xs text-slate-500",children:[R.appTitle," • ",R.subtitle]})]})};document.title=Rt;ru(document.getElementById("root")).render(g.jsx(pe.StrictMode,{children:g.jsx(lb,{})}));
