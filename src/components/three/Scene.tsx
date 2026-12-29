import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Stars, Line } from '@react-three/drei';
import * as THREE from 'three';

export type SceneKind = 'home'|'about'|'training'|'services'|'ai'|'internships'|'projects'|'contact';

function GlassCube({position,scale=1,color='#00c8ff',speed=1}:{position:[number,number,number],scale?:number,color?:string,speed?:number}) {
 const ref=useRef<THREE.Mesh>(null);
 useFrame((state,delta)=>{if(ref.current){ref.current.rotation.x+=delta*.12*speed;ref.current.rotation.y+=delta*.18*speed;ref.current.position.y=position[1]+Math.sin(state.clock.elapsedTime*.55*speed+position[0])*0.13;}});
 return <Float speed={1.1} rotationIntensity={.12} floatIntensity={.2}><mesh ref={ref} position={position} scale={scale}><boxGeometry args={[1,1,1]}/><meshPhysicalMaterial color={color} roughness={.16} metalness={.32} transparent opacity={.22} transmission={.5} thickness={.35} clearcoat={1}/><Edges color={color}/></mesh></Float>;
}
function Edges({color}:{color:string}){return <lineSegments><edgesGeometry args={[new THREE.BoxGeometry(1.01,1.01,1.01)]}/><lineBasicMaterial color={color} transparent opacity={.9}/></lineSegments>}
function DataOrb({position,color='#7c3aed',scale=1}:{position:[number,number,number],color?:string,scale?:number}){const ref=useRef<THREE.Mesh>(null);useFrame((s)=>{if(ref.current)ref.current.rotation.y=s.clock.elapsedTime*.22});return <Float speed={1.4} floatIntensity={.3}><mesh ref={ref} position={position} scale={scale}><icosahedronGeometry args={[.65,2]}/><meshStandardMaterial color={color} wireframe emissive={color} emissiveIntensity={1.4}/></mesh></Float>}
function Screen({position,rotation=0,label='SYSTEM / ONLINE'}:{position:[number,number,number],rotation?:number,label?:string}){const ref=useRef<THREE.Group>(null);useFrame((s)=>{if(ref.current)ref.current.position.y=position[1]+Math.sin(s.clock.elapsedTime*.45+position[0])*.05});return <group ref={ref} position={position} rotation={[0,rotation,0]}><mesh><boxGeometry args={[2.2,1.35,.07]}/><meshPhysicalMaterial color="#101c3b" metalness={.55} roughness={.22} transparent opacity={.88}/></mesh><mesh position={[0,0,.045]}><planeGeometry args={[2.05,1.2]}/><meshBasicMaterial color="#09152e"/></mesh><mesh position={[-.65,.38,.06]}><planeGeometry args={[.55,.035]}/><meshBasicMaterial color="#00c8ff"/></mesh>{Array.from({length:5}).map((_,i)=><mesh key={i} position={[-.48+i*.22,-.02+Math.sin(i*2)*.13,.07]}><boxGeometry args={[.11,.25+((i*7)%4)*.11,.008]}/><meshBasicMaterial color={i%2?'#7c3aed':'#00c8ff'} transparent opacity={.8}/></mesh>)}<mesh position={[0,-.47,.065]}><planeGeometry args={[1.6,.018]}/><meshBasicMaterial color="#29456d"/></mesh></group>}
function DataNetwork(){const pts=useMemo(()=>Array.from({length:30},(_,i)=>new THREE.Vector3((Math.random()-.5)*8,(Math.random()-.5)*4,(Math.random()-.5)*3)),[]);return <group>{pts.map((p,i)=><mesh key={i} position={p}><sphereGeometry args={[.018,8,8]}/><meshBasicMaterial color={i%3?'#00c8ff':'#a78bfa'}/></mesh>)}{pts.slice(0,15).map((p,i)=><Line key={i} points={[p,pts[(i*7+11)%pts.length]]} color="#287cff" transparent opacity={.2} lineWidth={.7}/>)}</group>}
function Brain(){
 const ref=useRef<THREE.Group>(null);
 const layers=useMemo(()=>[
  [-2.35,[[-.55,-.8],[0,.15],[.55,-.35]]],
  [-1.15,[[-.85,-.95],[-.55,.15],[-.15,.95],[.35,-.45],[.72,.55]]],
  [.15,[[-.85,-.65],[-.48,.55],[0,-.05],[.52,.75],[.88,-.55]]],
  [1.35,[[-.55,-.75],[0,.15],[.55,.82]]],
  [2.35,[[0,-.05],[0,.72]]]
 ] as [number,[number,number][]][],[]);
 useFrame((state,delta)=>{
  if(ref.current){
   ref.current.rotation.y=-.12+Math.sin(state.clock.elapsedTime*.24)*.14;
   ref.current.rotation.x=.08+Math.sin(state.clock.elapsedTime*.18)*.04;
   ref.current.position.y=.18+Math.sin(state.clock.elapsedTime*.5)*.08;
   ref.current.rotation.z+=delta*.012;
  }
 });
 return <group ref={ref} position={[0,.18,0]}>
   <mesh position={[-.72,.16,-.08]} scale={[1.05,1.18,.82]} rotation={[0,0,.04]}>
    <sphereGeometry args={[1.12,32,24]}/>
    <meshPhysicalMaterial color="#4b35a9" emissive="#4d2bc2" emissiveIntensity={.55} wireframe transparent opacity={.34} roughness={.2}/>
   </mesh>
   <mesh position={[.72,.16,-.08]} scale={[1.05,1.18,.82]} rotation={[0,0,-.04]}>
    <sphereGeometry args={[1.12,32,24]}/>
    <meshPhysicalMaterial color="#1759b8" emissive="#1769ff" emissiveIntensity={.5} wireframe transparent opacity={.34} roughness={.2}/>
   </mesh>
   <mesh position={[0,-.82,-.05]} scale={[.28,.55,.22]}>
    <sphereGeometry args={[1,20,16]}/>
    <meshStandardMaterial color="#6d5cff" emissive="#4d38cc" emissiveIntensity={.8} transparent opacity={.7}/>
   </mesh>
  {layers.map(([x,nodes],layerIndex)=><group key={x}>
   {nodes.map(([y,z],nodeIndex)=>{
    const point=new THREE.Vector3(x,y,z);
    return <mesh key={`${layerIndex}-${nodeIndex}`} position={point}>
     <sphereGeometry args={[layerIndex===2?.115:.09,16,16]}/>
     <meshStandardMaterial color={layerIndex%2?'#00c8ff':'#9b6cff'} emissive={layerIndex%2?'#00aee6':'#7247ff'} emissiveIntensity={2.4} roughness={.15}/>
    </mesh>
   })}
  </group>)}
  {layers.slice(0,-1).map(([x,nodes],layerIndex)=>{
   const next=layers[layerIndex+1];
   return nodes.map(([y,z],nodeIndex)=>next[1].map(([nextY,nextZ],nextIndex)=>
    <Line key={`${layerIndex}-${nodeIndex}-${nextIndex}`} points={[new THREE.Vector3(x,y,z),new THREE.Vector3(next[0],nextY,nextZ)]} color={(nodeIndex+nextIndex)%3?'#1769ff':'#b66cff'} transparent opacity={(nodeIndex+nextIndex)%4?.42:.72} lineWidth={(nodeIndex+nextIndex)%5===0?1.2:.7}/>
   ));
  })}
  <mesh position={[0,0,-.25]} rotation={[.2,.35,0]}><torusGeometry args={[2.15,.018,8,120]}/><meshBasicMaterial color="#00c8ff" transparent opacity={.38}/></mesh>
  <mesh position={[0,0,-.45]} rotation={[1.15,.2,.25]}><torusGeometry args={[2.55,.012,8,120]}/><meshBasicMaterial color="#7c3aed" transparent opacity={.32}/></mesh>
  {[-1.8,-.9,0,.9,1.8].map((x,i)=><mesh key={x} position={[x,-1.55+i*.08,-.15]}><boxGeometry args={[.22,.22+(i%3)*.35,.22]}/><meshStandardMaterial color={i%2?'#1769ff':'#00c8ff'} emissive={i%2?'#1769ff':'#00c8ff'} emissiveIntensity={1.2} transparent opacity={.8}/></mesh>)}
 </group>
}
function Laptop(){
 const ref=useRef<THREE.Group>(null);
 useFrame((state)=>{
  if(ref.current){
   ref.current.position.y=-.35+Math.sin(state.clock.elapsedTime*.65)*.06;
   ref.current.rotation.y=-.32+Math.sin(state.clock.elapsedTime*.28)*.07;
  }
 });
 return <Float speed={1.1} rotationIntensity={.08} floatIntensity={.15}><group ref={ref} position={[0,-.35,-.8]} rotation={[-.08,-.32,0]}>
  <mesh position={[0,-.85,.05]} rotation={[.08,0,0]}><boxGeometry args={[3.5,.09,2.15]}/><meshPhysicalMaterial color="#8da7c8" metalness={.72} roughness={.18} clearcoat={1}/></mesh>
  <mesh position={[0,-.79,1.02]}><boxGeometry args={[3.15,.025,.18]}/><meshStandardMaterial color="#263b5d" metalness={.8} roughness={.2}/></mesh>
  <mesh position={[0,.55,-.42]} rotation={[-.03,0,0]}><boxGeometry args={[3.45,2.05,.09]}/><meshPhysicalMaterial color="#0d1b34" metalness={.75} roughness={.14} clearcoat={1}/></mesh>
  <mesh position={[0,.55,-.365]}><planeGeometry args={[3.22,1.82]}/><meshBasicMaterial color="#08162d"/></mesh>
  <mesh position={[0,1.57,-.31]}><boxGeometry args={[.1,.018,.018]}/><meshBasicMaterial color="#00c8ff"/></mesh>
  <mesh position={[-1.18,1.25,-.34]}><planeGeometry args={[.68,.045]}/><meshBasicMaterial color="#00c8ff"/></mesh>
  {Array.from({length:6}).map((_,i)=><mesh key={i} position={[-.96+i*.36,.72-Math.sin(i*1.7)*.28,-.315]}><boxGeometry args={[.18,.42+((i*5)%3)*.16,.012]}/><meshBasicMaterial color={i%3===0?'#7c3aed':i%2?'#1769ff':'#00c8ff'} transparent opacity={.82}/></mesh>)}
  {Array.from({length:4}).map((_,i)=><mesh key={`line-${i}`} position={[.48,.95-i*.32,-.315]}><planeGeometry args={[.95-i*.08,.035]}/><meshBasicMaterial color={i%2?'#28548b':'#00c8ff'} transparent opacity={.72}/></mesh>)}
  <mesh position={[0,.55,-.302]}><torusGeometry args={[.38,.012,8,48]}/><meshBasicMaterial color="#00c8ff" transparent opacity={.25}/></mesh>
 </group></Float>
}
function AIAnalytics(){
 const ref=useRef<THREE.Group>(null);
 useFrame((state)=>{
  if(ref.current){
   ref.current.position.y=-.08+Math.sin(state.clock.elapsedTime*.48)*.07;
   ref.current.rotation.y=.12+Math.sin(state.clock.elapsedTime*.22)*.05;
  }
 });
 return <group ref={ref} position={[2.85,-1.18,-1.15]} rotation={[0,-.18,0]}>
  <mesh><boxGeometry args={[1.75,1.05,.08]}/><meshPhysicalMaterial color="#0d1d3b" metalness={.35} roughness={.25} transparent opacity={.92}/></mesh>
  <mesh position={[0,.37,.045]}><planeGeometry args={[1.48,.018]}/><meshBasicMaterial color="#00c8ff" transparent opacity={.6}/></mesh>
  {[.22,.42,.31,.68,.48,.82,.59].map((height,i)=><mesh key={i} position={[-.61+i*.21,-.28+.06,.06]} scale={[1,height,1]}>
   <boxGeometry args={[.11,.36,.012]}/>
   <meshBasicMaterial color={i%3===0?'#7c3aed':i%2?'#1769ff':'#00c8ff'} transparent opacity={.88}/>
  </mesh>)}
  <mesh position={[-.55,-.67,.08]}><planeGeometry args={[.46,.025]}/><meshBasicMaterial color="#00c8ff" transparent opacity={.5}/></mesh>
  <mesh position={[.32,-.67,.08]}><planeGeometry args={[.75,.025]}/><meshBasicMaterial color="#7c3aed" transparent opacity={.4}/></mesh>
 </group>
}
function ContactFormModel(){
 const ref=useRef<THREE.Group>(null);
 useFrame((state)=>{
  if(ref.current){
   ref.current.position.y=.05+Math.sin(state.clock.elapsedTime*.55)*.08;
   ref.current.rotation.y=-.08+Math.sin(state.clock.elapsedTime*.25)*.06;
  }
 });
 return <group ref={ref} position={[0,-.12,-.9]} rotation={[-.02,-.08,.02]}>
  <mesh position={[0,0,0]}><boxGeometry args={[3.25,2.15,.11]}/><meshPhysicalMaterial color="#13294f" metalness={.35} roughness={.18} transparent opacity={.92} clearcoat={1}/></mesh>
  <mesh position={[0,.78,.065]}><planeGeometry args={[2.82,.18]}/><meshBasicMaterial color="#1769ff" transparent opacity={.18}/></mesh>
  <mesh position={[-1.05,.78,.075]}><planeGeometry args={[.22,.035]}/><meshBasicMaterial color="#00c8ff"/></mesh>
  {[-.35,.25].map((y,row)=><group key={y}>
   {[-.84,.75].map((x,i)=><mesh key={i} position={[x,y,.075]}><planeGeometry args={[1.48,.22]}/><meshBasicMaterial color="#9bb6db" transparent opacity={.12}/></mesh>)}
  </group>)}
  <mesh position={[0,-.15,.075]}><planeGeometry args={[2.82,.48]}/><meshBasicMaterial color="#9bb6db" transparent opacity={.1}/></mesh>
  <mesh position={[.94,-.76,.075]}><planeGeometry args={[.92,.18]}/><meshBasicMaterial color="#00c8ff" transparent opacity={.78}/></mesh>
  <mesh position={[0,-1.35,0]}><boxGeometry args={[2.85,.05,.42]}/><meshPhysicalMaterial color="#29456d" metalness={.7} roughness={.2}/></mesh>
  <mesh position={[0,1.34,0]}><torusGeometry args={[.28,.012,8,48]}/><meshBasicMaterial color="#00c8ff" transparent opacity={.65}/></mesh>
 </group>
}
function SceneObjects({kind}:{kind:SceneKind}){const home=kind==='home';return <>
 <ambientLight intensity={.55}/><pointLight position={[4,5,4]} intensity={25} color="#1769ff"/><pointLight position={[-4,-2,3]} intensity={18} color="#7c3aed"/><pointLight position={[0,3,-4]} intensity={12} color="#00c8ff"/>
 <Stars radius={70} depth={35} count={home?900:500} factor={2} saturation={.5} fade speed={.35}/>
 <DataNetwork/>
 {kind==='ai'?<><Brain/><AIAnalytics/></>:<>
 <GlassCube position={[-2.2,.7,-.8]} scale={1.15} color="#00c8ff"/><GlassCube position={[2.15,-.55,-1.2]} scale={.8} color="#9b70ff"/><GlassCube position={[.25,1.9,-2.2]} scale={.48} color="#4e8cff"/>
 <DataOrb position={[2.7,1.2,-1.6]} color="#7c3aed" scale={.8}/><DataOrb position={[-2.8,-1.2,-1]} color="#00c8ff" scale={.62}/>
 </>}
 {home&&<Laptop/>}
 {(kind==='training'||kind==='services'||kind==='internships'||kind==='projects')&&<><Screen position={[-2.4,.05,-1.5]} rotation={.2}/><Screen position={[0,.45,-2.4]} rotation={-.05}/><Screen position={[2.45,.0,-1.5]} rotation={-.2}/></>}
 {kind==='about'&&<><mesh position={[0,0,-1]}><sphereGeometry args={[1.5,32,24]}/><meshBasicMaterial color="#143f8e" wireframe transparent opacity={.35}/></mesh><DataOrb position={[0,0,0]} color="#00c8ff" scale={1.3}/></>}
 {kind==='contact'&&<><ContactFormModel/><mesh position={[0,0,-1.8]}><torusGeometry args={[2.15,.018,8,100]}/><meshBasicMaterial color="#00c8ff" transparent opacity={.5}/></mesh><mesh position={[0,0,-1.9]} rotation={[.7,.2,0]}><torusGeometry args={[2.55,.012,8,100]}/><meshBasicMaterial color="#7c3aed" transparent opacity={.45}/></mesh></>}
 <mesh rotation={[-Math.PI/2,0,0]} position={[0,-2.2,0]}><planeGeometry args={[30,30]}/><meshBasicMaterial color="#07152f" transparent opacity={.5}/></mesh>
 </>}
export default function Scene({kind='home',className=''}:{kind?:SceneKind,className?:string}){return <div className={`scene-canvas ${className}`} aria-hidden="true"><Canvas dpr={[1,1.5]} camera={{position:[0,.1,7.5],fov:42}} gl={{alpha:true,antialias:false,powerPreference:'low-power'}}><Suspense fallback={null}><SceneObjects kind={kind}/><OrbitControls enableZoom={false} enablePan={false} enableRotate={false}/></Suspense></Canvas></div>}

function MovingFormDiagram(){
 const ref=useRef<THREE.Group>(null);
 useFrame((state)=>{
  if(ref.current){
   ref.current.rotation.z=Math.sin(state.clock.elapsedTime*.24)*.08;
   ref.current.rotation.y=-.12+Math.sin(state.clock.elapsedTime*.18)*.12;
   ref.current.position.y=Math.sin(state.clock.elapsedTime*.5)*.08;
  }
 });
 const nodes=[
  [-1.15,.72,.05],[-.35,1.02,.2],[.45,.72,-.05],[1.18,.92,.12],
  [-1.45,.05,.18],[-.55,.18,-.12],[.38,.12,.1],[1.42,.05,-.18],
  [-1.1,-.72,.05],[-.25,-.48,-.12],[.55,-.68,.08],[1.22,-.48,.2]
 ] as [number,number,number][];
 return <group ref={ref}>
  {nodes.map((position,i)=><mesh key={i} position={position}>
   <sphereGeometry args={[i%4===0?.09:.065,12,12]}/>
   <meshStandardMaterial color={i%3===0?'#00c8ff':i%2?'#1769ff':'#9b6cff'} emissive={i%3===0?'#00c8ff':i%2?'#1769ff':'#7c3aed'} emissiveIntensity={2}/>
  </mesh>)}
  {nodes.map((position,i)=>nodes.slice(i+1).map((next,j)=><Line
   key={`${i}-${j}`}
   points={[new THREE.Vector3(...position),new THREE.Vector3(...next)]}
   color={(i+j)%3===0?'#00c8ff':'#6a78d8'}
   transparent
   opacity={(i+j)%4===0?.38:.13}
   lineWidth={.5}
  />))}
  <mesh position={[0,.05,-.35]}><icosahedronGeometry args={[.72,2]}/><meshBasicMaterial color="#9b6cff" wireframe transparent opacity={.18}/></mesh>
 </group>
}

export function ContactFormScene(){
 return <div className="contact-form-scene" aria-hidden="true">
  <Canvas dpr={[1,1.5]} camera={{position:[0,0,5.2],fov:38}} gl={{alpha:true,antialias:true,powerPreference:'low-power'}}>
   <ambientLight intensity={.8}/>
   <pointLight position={[3,3,4]} intensity={18} color="#00c8ff"/>
   <pointLight position={[-3,-2,3]} intensity={12} color="#7c3aed"/>
   <MovingFormDiagram/>
  </Canvas>
 </div>
}
