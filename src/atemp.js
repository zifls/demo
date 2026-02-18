import React, {useState,useRef,useEffect} from 'react'
import Codegen from './Codegen.js';
import axios from 'axios';



export default function Newuser(i) {

const [userrole, setuserrole] = useState("")
const [fullname, setfullname] = useState("")
const [email, setemail] = useState("")
const [password, setpassword] = useState("")
const [contact, setcontact] = useState("")
const [position, setposition] = useState("")


const r_fillname = useRef("")
const r_contact = useRef("")
const r_email = useRef("")
const r_password = useRef("")
const r_position = useRef("")



const newuserx = {
    fullname:fullname,
    Contact:contact,
    email:email,
    Password:password,
    role:position,
    id:Codegen()+Codegen(),
   } 


  function _keyp(i) {
    if(i.key === "Enter" ){Validate()}
  }


function Validate() {

  if(fullname===""){i._msg("Please Enter Fullname"); }else
  if(contact===""){i._msg("Please Enter contact")}else
  if(email===""){i._msg("Please Enter email")}else
  if(password===""){i._msg("Please Enter password")}else
  if(position===""){i._msg("Please Select position")}else{check_x();i.setpopi(1)}

}
   
function check_x() {
  axios.post("https://zmdb.onrender.com/user/find",newuserx)
  .then(function (res){ if(JSON.stringify(res.data )=== "[]"){send()}else{i.setpopi(0);i._msg("User already exist")} })
  .catch(function (error) {  });
 } 

function send() {
  axios.post("https://zmdb.onrender.com/user/add",newuserx)
  .then(function (res){ clearform();i.setpopi(0) }) 
  .catch(function (error) {  });
 } 
 


 function clearform() {
  setuserrole("")
  setfullname("")
  setemail("")
  setpassword("")
  setcontact("")
  setposition("")


  r_fillname.current.value = ""
  r_contact.current.value = ""
  r_email.current.value = ""
  r_password.current.value = "";
  r_position.current.value=""
 }


  return (
    <div>
    <div id="risk_table_fix4" >
      
    <div id="dual_form" >
            
            <div id="form_dyn" >
      <div id="div_sep" >
            <div id="inpthader1_b"  >Add New User</div>
            <div style={{height:"20px"}} ></div>
            <div id="line" ></div>
    
        <select  id="form_pulldownx" ref={r_position}  onChange={e=> setposition(e.currentTarget.value)} >
              <option value="" >Select Position</option>
              <option value="Aquaculturalist" >Aquaculturalist</option>
              <option value="District Fisheries and Livestock Cordinator" >District Fisheries and Livestock Cordinator</option>
              <option value="LPEO" >LPEO</option>
              <option value="SENIOR LIVESTOCK OFFICER" >SENIOR LIVESTOCK OFFICER</option>
              <option value="SENIOR LIVESTOCK OFFICER PRODUCTION" >SENIOR LIVESTOCK OFFICER PRODUCTION</option>
              <option value="SENIOR VETERINARY OFFICER" >SENIOR VETERINARY OFFICER</option>
              <option value="SENIOR VETERINARY TECHNICIAN" >SENIOR VETERINARY TECHNICIAN</option>
              <option value="LIVESTOCK OFFICER" >LIVESTOCK OFFICER</option>
              <option value="LIVESTOCK ASSISITANT" >LIVESTOCK ASSISITANT</option>
              <option value="LIVESTOCK TECHNICIAN" >LIVESTOCK TECHNICIAN</option>
              <option value="LIVESTOCK PRODUCTION AND EXTENSION OFFICER" >LIVESTOCK PRODUCTION AND EXTENSION OFFICER</option>
              <option value="LIVESTOCK RESEARCH TECHNICIAN" >LIVESTOCK RESEARCH TECHNICIAN</option>
              <option value="FISHERIES AND LIVESTOCK MARKETING AND DEVELOPMENT OFFICER" >FISHERIES AND LIVESTOCK MARKETING AND DEVELOPMENT OFFICER</option>
              <option value="DISTRICT FISHERIES & LIVESTOCK MARKETING DEVELOPMENT OFFICER" >DISTRICT FISHERIES & LIVESTOCK MARKETING DEVELOPMENT OFFICER</option>
              <option value="DISTRICT VETERINARY OFFICER" >DISTRICT VETERINARY OFFICER</option>
              <option value="PRINCIPAL LIVESTOCK RESEARCH TECHNICIAN" >PRINCIPAL LIVESTOCK RESEARCH TECHNICIAN</option>
              <option value="PRINCIPAL FISHERIES OFFICER" >PRINCIPAL FISHERIES OFFICER</option>
              <option value="PROVINCIAL LIVESTOCK&FISHERIES MRKT OFFICER" >PROVINCIAL LIVESTOCK&FISHERIES MRKT OFFICER</option>
              <option value="SENIOR TECHNICAL RESEARCH ASSISTANT" >SENIOR TECHNICAL RESEARCH ASSISTANT</option>
              <option value="MARKETING OFFICER" >MARKETING OFFICER</option>
              <option value="VETERINARY ASSISTANT" >VETERINARY ASSISTANT</option>
              <option value="TSETSE CONTROL ASSISTANT" >TSETSE CONTROL ASSISTANT</option>
              <option value="TSETSE CONTROL  BIOLOGIST" >TSETSE CONTROL  BIOLOGIST</option>
              <option value="ASSISTANT LAB TECHNICIAN" >ASSISTANT LAB TECHNICIAN</option>
              <option value="FISHERIES ASSISTANT" >FISHERIES ASSISTANT</option>
              <option value="FISHERIES TECHNICAL OFFICER" >FISHERIES TECHNICAL OFFICER</option>
              <option value="FISHERIES AND LIVESTOCK COORDINATOR" >FISHERIES AND LIVESTOCK COORDINATOR</option>
              <option value="FISHERIES RESEARCH OFFICER" >FISHERIES RESEARCH OFFICER</option>
              <option value="ASSISTANT FISHERIES TECHNICIAN" >ASSISTANT FISHERIES TECHNICIAN</option>
              <option value="ASSISTANT AQUACULTURE TECHNICIAN" >ASSISTANT AQUACULTURE TECHNICIAN</option>
              <option value="AQUACULTURE  TECHINICIAN" >AQUACULTURE  TECHINICIAN</option>
              <option value="SENIOR AQUACULTURE RESEARCH OFFICER" >SENIOR AQUACULTURE RESEARCH OFFICER</option>
              <option value="AQUACULTURE RESEARCH OFFICER" >AQUACULTURE RESEARCH OFFICER</option>
              <option value="AQUACULTURE TECHNOLOGIST" >AQUACULTURE TECHNOLOGIST</option>
              <option value="POND OPERATOR" >POND OPERATOR</option>
              <option value="COXSWAIN" >COXSWAIN</option>
              <option value="PRINCIPAL AQUACULTURIST" >PRINCIPAL AQUACULTURIST</option>
              </select >
    
    
            <div id="inpthader"  >Full Name</div>
            <div id="form_input_div" > <input ref={r_fillname} onKeyUp={e=> _keyp(e)} onChange={e=> setfullname(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
            <div id="inpthader"  >Contact</div>
            <div id="form_input_div" > <input ref={r_contact} onKeyUp={e=> _keyp(e)}  onChange={e=> setcontact(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
            <div id="inpthader"  >E-mail</div>
            <div id="form_input_div" > <input ref={r_email} onKeyUp={e=> _keyp(e)}  onChange={e=> setemail(e.currentTarget.value) } id="form_input" type='text' placeholder="" />  </div>
            <div id="inpthader"  >Password</div>
            <div id="form_input_div" > <input ref={r_password} onKeyUp={e=> _keyp(e)}  onChange={e=> setpassword(e.currentTarget.value) } id="form_input" type='password' placeholder="" />  </div>
        
      </div>
      
      <div id="p_save" >
            <div id="save" onClick={e=> Validate() } >Add</div></div>
    
      </div></div>
             
    </div>
    </div>
  )
}
