import { use, useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Sidebar, { SidebarItem } from "./components/Sidebar"; 
import Header from "./components/HeaderFIX";

import { LayoutDashboard, Map, Users, ArrowDownUp, Activity, Settings } from "lucide-react";


function App() {
  const [todos,setTodos]=useState(); 
  //const [todo,setTodo]=useState(""); controlled input, on gère la valeur de l'input dans le state du composant, on peut ainsi faire des actions dessus (vider le champ après submit, etc)
  const onSubmit = (formData) =>{};
  
    return (
    <div className="flex"> {}
      
      
      <Sidebar>
        <SidebarItem icon={<LayoutDashboard size={20} />} text="Dashboard"/>
        <SidebarItem icon={<Map size={20} />} text="Map">
        </SidebarItem>
        <SidebarItem icon={<Users size={20} />} text="Drivers" />
        <SidebarItem icon={<ArrowDownUp size={20} />} text="Sales" />
        <SidebarItem icon={<Activity size={20} />} text="Activity" />
        <hr className="my-3" />
        <SidebarItem icon={<Settings size={20} />} text="Settings" />
      </Sidebar>

      
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="p-8"> 
          <h1 className="text-2xl font-bold">Dashboard avec Material UI</h1>
          <h2>{todo}</h2>
           <div className="p-4 flex flex-col gap-4">
            <form 
            /* Pour récupérer la todo action={(formData)=>{
              console.log(formData.get("todo"));
               }} */
              className="flex items-center gap-2">
              <input name="todo" 
              /*controlled 
              value = {todo} 
              onChange={(e)=> {
                setTodo(e.target.value);
              }}*/
              className="border rounded-md px-4 py-3 flex-1"
              />
              <button type="submit" className="border rounded-md px-4 py-3 bg-green-500 text-white">
                Add
              </button>
            </form>
           </div>
        </main>
      </div>

    </div>
  );
}

export default App;

/*
function App() {
  return (
    <div className="p-4 flex flex-col gap-4">
      <form className="flex items-cdnter gap-2">
          <input className="border rounded-md px-4 py-3 flex-1" />
          <button className="border rounded-md px-4 py-3 bg-zinc-800 text-white">
            Add
          </button>
      </form>
    </div>
      
  );
}
  export default App 
  

function App() {

  const [show, setShow] = useState(false);

  return (
    <div className="p-4 flex flex-col gap-4">
      <input checked={show} onChange={e => setShow(e.target.checked)} type="checkbox"></input>
      {show ? (
        <MousePosition />
      ) : null}

      <Lego color="blue"  >
        <button
        onClick={(e) => {
          console.log("Clicked Button !", e);
        }} 
        className="cursor-pointer border bg-zinc-900 text-white rounded-md px-2 py-1">Clique</button>
      
      </Lego>
      <Lego color="red" 
      onClick={(e) => {
          console.log("Clicked text !", e);
        }}  >
       <p> Text <b>bold</b></p>
      </Lego >
      <Lego color="blue" size="lg" >
        Cristiano
      </Lego> 
      <Compteur />  
    </div>
  );
} 

export default App  
/*
const COLORS = {
  blue: "bg-blue-500",
  red: "bg-red-500"
};

const SIZE = {
  sm: "w-32",
  lg: "w-44",
}
 
//Ajout de couleurs par défaut dans un objet, on peut ensuite les utiliser dans la classe de notre composant Lego.
function Lego( { color = "red", size = "sm", children, onClick }){
  const [value, setValue]= useState(95);
  
  console.log("Render", value);
  return <div 
  className={`h-16 flex items-center justify-center ${COLORS[color]} ${SIZE[size]}`}
  onClick={()=>{
    onClick?.("mon super paramètre");

    console.log("Before", value);
    setValue( value + 1);
    if (value > 100) {
      setValue(current => {
        console.log("Current", current);
        return current + 1;
      });
    }
    console.log("After", value);
  }} 
  >  
    {value} <br/>
    {children}
    </div>;
}

function Compteur(){
  const [score,setScore] = useState(95);

  return (
    <div>
      <p>Score actuel : {score} </p>
      <button onClick={() => setScore(score + 1)}>Incrementer</button>
    </div>
  )
}

function MousePosition(){
const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  useEffect(() => {
  console.log("Setup");

  document.body.addEventListener("mousemove", (e)=> {

    setMousePosition({
      x: e.clientX,
      y: e.clientY
    });
  });


  return () => {
    //Cleanup
    console.log("Cleanup");
  };

}, []);
  return (
    <div>
        X : {mousePosition.x} / Y : {mousePosition.y}
    </div>
  )
}

/* 
function MousePosition(){
const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  useEffect(() => {
  console.log("Create Event Listener",)
  window.addEventListener("mousemove", (e)=> {
    console.log("Run mousemove with",);

    setMousePosition({
      x: e.clientX,
      y: e.clientY
    })
  })
}, []);
  return (
    <div>
        X : {mousePosition.x} / Y : {mousePosition.y}
    </div>
  )
}

function Lego(props){
  return <div className={`h-16 w-32 ${COLORS[props.color]}`}></div>;
}


function Lego(props){
  let classes = "h-16 w-32";
  
  if (props.color === "blue"){
    classes += " bg-blue-500";
  }

  if (props.color === "red"){
    classes += " bg-red-500";
  }

  return <div className={classes}></div>;
}

*/
