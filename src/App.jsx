import React from "react";
import Card1 from './components/Card1'
import Card2 from './components/Card2'
import './style.css'

import { FaFacebook, FaYoutube } from "react-icons/fa";
import ReactBootstrap from "./components/react_bootstrap/reactBootstrap";
import STATE from "./STATE";

import CONDITIONAL_RENDERING from './CONDITIONAL_RENDERING/index'
import EVENT_HANDLER_CLASS from './EVENT_HANDLER_CLASS/index'
import EVENT_BINDING from "./EVENT_BINDING/index";
import EVENT_BINDING2 from "./EVENT_BINDING/index2";

import HOOKS_USESTATE1 from './HOOKS_USESTATE/index1'
import HOOKS_USESTATE2 from './HOOKS_USESTATE/index2'
// import FORM from './components/FORM/FORM'
import FORM2 from './components/FORM/FORM2'
import Home from "./components/STATE_LIFTING/Home";
import Signup from "./components/Formik/Signup";
import Toggle from "./components/Toggle/Toggle";
import FAQS from "./components/FAQ/FAQS";

import UseEffectExample from "./components/useEffect/UseEffectExample";
// import DataFatch from "./components/useEffect/DataFatch";
import DataFatch from "./components/CustomHooks/DataFatch";

import DynamicStyle from "./components/DynamicStyle";
import Users from "./components/PropTypes/Users";
import LifeCycle from "./components/LifeCycle/LifeCycle";
import UserForm from "./components/UseRefExample/UserForm";
import UseReducer from "./components/useReducer";
import Component1 from "./components/PROP_DRILLING/Component1";
import ContextAPP from "./components/ContextAPI_App/ContextAPP";
import RouterApp from "./components/reactRouter/RouterApp";



// import List from "./components/UniqueList/List";

// import Card from './components/Card'

// import Data from './data.json'

function App(){

     // let items = [];
     // for(let i=0; i<Data.length; i++){

     //  items.push( <Card titleText={Data[i].title} descText={Data[i].desc}/>)
     // }

     //     items = Data.map((item,index)=>

     //            <Card key={index} titleText={item.title} descText={item.desc}/>
     //  );


     // const users = [
     //      {
     //           fullName: "Md Tarek Rahman",
     //           age: 21,
     //           phones:[
     //                {home : "01714794338"},
     //                {office : "0112330749"},
     //           ]
     //      },
     //        {
     //           fullName: "Md hojayfa islam johan",
     //           age: 22,
     //           phones:[
     //                {home : "01714794338"},
     //                {office : "0112330149"},
     //           ]
     //      }
     // ]
      return (
          <div> 
             {/* <h1>Nested Lists</h1>
             {
               users.map((user,index)=>(
                    <article key={index}>
                         <h3>FullName:{user.fullName}</h3>
                         <p>Age:{user.age}</p>
                         {
                              user.phones.map((phone,index)=> <div key={index}>
                               <p>Home:{phone.home}</p>
                               <p>Office :{phone.office}</p>
                              </div>)
                         }
                    </article>
               ))
             } */}
             <Card1 name="card1" desc="this is card1"/>
             <Card2 name="Card2" desc="this is Card2"/>
           <span>
                 <FaFacebook className="icon"/>
           </span>
            <span>
                <FaYoutube className="icon"/>
            </span>
            <ReactBootstrap/>
            <STATE/>
            <CONDITIONAL_RENDERING/>
            <EVENT_HANDLER_CLASS/>
            <EVENT_BINDING/>
            <EVENT_BINDING2/>
            <HOOKS_USESTATE1/>
            <HOOKS_USESTATE2/>
            <FORM2/>
            <Home/>
            <Signup/>
            <Toggle/>
            <FAQS/>
            <UseEffectExample/>
            <DataFatch/>
            <DynamicStyle/>
            <Users/>
            <LifeCycle/>
            <UserForm/>
            <UseReducer/>
            <Component1/>
            <ContextAPP/>
            <RouterApp/>

        </div>
      );
}

export default App;