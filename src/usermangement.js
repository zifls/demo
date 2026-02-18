import React, {useState,useRef,useEffect} from 'react'
import axios from 'axios';


import loading from './assets/loading.svg';
import add_icon from './assets/add_icon.svg';
import search from './assets/search.svg';
import edit from './assets/edit.svg';
import menuv from './assets/menu-vertical.svg';
import user2 from './assets/user2.svg';

export default function Usermangement() {
    
const [pull, setpull_m] = useState(0)
const [livesData, setlivesData] = useState([])
const [resachData, setresachData] = useState([])
const [aquaDta, setaquaDta] = useState([])
const [outbreakData, setoutbreakData] = useState([])
const [R_temp, setR_temp] = useState({})
const [ainsData, setainsData] = useState([])
const [lsvdata, setlsvdata] = useState([])
const [bcsDtata, setbcsDtata] = useState([])
const [screen, setscreen] = useState(1)




const lsp = livesData.reduce(function(_this, val) {
    return _this + parseInt(val.Pigs)
  }, 0);
  const lsp1 = livesData.reduce(function(_this, val) {
    return _this + parseInt(val.Cattle)
  }, 0);
  const lsp2 = livesData.reduce(function(_this, val) {
    return _this + parseInt(val.Goats)
  }, 0);
  const lsp3 = livesData.reduce(function(_this, val) {
    return _this + parseInt(val.Sheep)
  }, 0);
  const lsp4 = livesData.reduce(function(_this, val) {
    return _this + parseInt(val.Rabbits)
  }, 0);
  const lsp5 = livesData.reduce(function(_this, val) {
    return _this + parseInt(val.VillageChickens)
  }, 0);
  const lsp6 = livesData.reduce(function(_this, val) {
    return _this + parseInt(val.Broilers)
  }, 0);
  const lsp7 = livesData.reduce(function(_this, val) {
    return _this + parseInt(val.Guineafowls)
  }, 0);
  const lsp8 = livesData.reduce(function(_this, val) {
    return _this + parseInt(val.Quails)
  }, 0);
  const lsp9 = livesData.reduce(function(_this, val) {
    return _this + parseInt(val.Ducks)
  }, 0);

  
   

  function percent(i,p) {
    const pers = (100/i) * p
    return(pers)
  }
  
  function _perc(i) {
    if(i === "Non-operational"){return(1)}else{return(0)}
  }
  const _ains = ainsData.reduce(function(_this, val) {
    return _this + _perc(val.Status)
  }, 0);
  
  
  function perc(i) {
    if(i === "Operational"){return(1)}else{return(0)}
  }
  const ains = ainsData.reduce(function(_this, val) {
    return _this + perc(val.Status)
  }, 0);
  
  function percent(i,p) {
    const pers = (100/i) * p
    return(pers)
  }
  
const nlsc = ainsData.reduce(function(_this, val) {
    return _this + perc(val.Status)
  }, 0);

  
const _nlsc = ainsData.reduce(function(_this, val) {
    return _this + _perc(val.Status)
  }, 0);
  

  const _bcsX = bcsDtata.reduce(function(_this, val) {
    return _this + _perc(val.Status)
  }, 0);

  
const bcsX = bcsDtata.reduce(function(_this, val) {
    return _this + perc(val.Status)
  }, 0);
  
  

 function run_module(i) {
    setpull_m(2);
  }

  function Dv(i) {
    if(JSON.stringify(i) === "null"){return 0}else{return i}
  }
  
function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }

  return (
    
    <div id="main_scr" >
        
    <div id="Overcover_centralizer2" style={_flashload(1)} >
      <div id="processing" >
        <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
        </div>
        </div>
        </div>
      
      <div id="base_item" >
       <div id="sub_base" >
         <div id="sub_head" >Livestock Population</div>
         <div id="sub_skin" >{Dv(lsp)+Dv(lsp1)+Dv(lsp2)+Dv(lsp3)+Dv(lsp4)+Dv(lsp5)+Dv(lsp6)+Dv(lsp7)+Dv(lsp8)+Dv(lsp9)}</div>
       </div>
       <div id="base_side_line" ><div id="sideline_mini" ></div></div>
       <div id="sub_base" >
         <div id="sub_head" >Research conducted</div>
         <div id="sub_skin" >{resachData.length}<spam id="mini_sub_skin" ></spam></div>
       </div>
       <div id="base_side_line" ><div id="sideline_mini" ></div></div>
       <div id="sub_base" >
         <div id="sub_head" >Treatment Activities</div>
         <div id="sub_skin" >{aquaDta.length}</div>
       </div>
       <div id="base_side_line" ><div id="sideline_mini" ></div></div>
       <div id="sub_base" >
         <div id="sub_head" >Treatment Progress</div>
         <div id="sub_skin" >67<spam id="mini_sub_skin" >%</spam></div>
       </div>
       <div id="base_side_line" ><div id="sideline_mini" ></div></div>
       <div id="sub_base" >
         <div id="sub_head" >Overall Progress</div>
         <div id="sub_skin" >47<spam id="mini_sub_skin" >%</spam></div>
       </div>
      </div>

      

     
      <div id="set_container" >

<div id="set1" >
<div id="set_header" ><div id="set_head" >Outbreak Report</div><div id="set_controls" >
<div id="set_icon" ><img id="img" alt="img" src={add_icon} /></div>
<div id="set_icon" ><img id="img" alt="img" src={search} /></div>
<div id="set_icon" ><img id="img" alt="img" src={edit} /></div>
<div id="set_icon" ><img id="img" alt="img" src={menuv} /></div>
</div></div>

<div id="set_head_base_line" ></div>

<div id="risk_table_fix" >
<table id="table" >
<tr>
 <th id="th1"><span id="th_space" ></span> Emergency</th>
 <th id="th3"><span id="th_space" >|</span> Comments</th>
 <th id="th4"><span id="th_space" >|</span> Control </th>
 <th id="th5"><span id="th_space" >|</span> Date of Detection</th>
</tr>
</table>
</div>
<div id="risk_table_fix2" >
<table id="table" >
{outbreakData.map(i=> 
<tr >
 <td id="t1" >{i.emergency}</td>
 <td id="t3" onClick={e=> {run_module(1.1);setR_temp(i)}}>{i.Comments}</td>
 <td id="t4">{i.control}</td>
 <td id="t5">{i.date}</td>
</tr>
)}
</table>
</div>

</div>

<div id="set2" >
<div id="set_header" ><div id="set_head" >Overall Analysis</div><div id="set_controls" >
<div id="set_icon" ><img id="img" alt="img" src={add_icon} /></div>
<div id="set_icon" ><img id="img" alt="img" src={menuv} /></div>
</div></div>
<div id="set_head_base_line" ></div>  




<div id="base_item" >
<div id="sub_base" >
         <div id="sub_head" >Artificial Insemination Centers</div>
         <div id="sub_skin" >{ainsData.length}</div>
       </div>
       <div id="base_side_line" ><div id="sideline_mini" ></div></div>
<div id="sub_base" >
         <div id="sub_head" >Operational</div>
         <div id="sub_skin2" >{Dv(parseInt(percent(ainsData.length,ains)))}<spam id="mini_sub_skin" >%</spam></div>
         <div id="sub_head2" >Non-operational</div>
         <div id="sub_skin2" >{Dv(parseInt(percent(ainsData.length,_ains)))}<spam id="mini_sub_skin" >%</spam></div>
       </div>
       </div>

       <div style={{height:"30px"}} ></div>
<div id="base_item" >
<div id="sub_base" >
        <div id="sub_head" >Livestock Service Centres (LSC)</div>
        <div id="sub_skin" >{lsvdata.length}</div>
      </div>
      <div id="base_side_line" ><div id="sideline_mini" ></div></div>
<div id="sub_base" >
        <div id="sub_head" >Operational</div>
        <div id="sub_skin2" >{Dv(parseInt(percent(ainsData.length,nlsc)))}<spam id="mini_sub_skin" >%</spam></div>
        <div id="sub_head2" >Non-operational</div>
        <div id="sub_skin2" >{Dv(parseInt(percent(ainsData.length,_nlsc)))}<spam id="mini_sub_skin" >%</spam></div>
      </div>
      </div>

      <div style={{height:"30px"}} ></div>
<div id="base_item" >
<div id="sub_base" >
        <div id="sub_head" >Breeding Centre Status</div>
        <div id="sub_skin" >{bcsDtata.length}</div>
      </div>
      <div id="base_side_line" ><div id="sideline_mini" ></div></div>
<div id="sub_base" >
        <div id="sub_head" >Operational</div>
        <div id="sub_skin2" >{Dv(parseInt(percent(ainsData.length,bcsX)))}<spam id="mini_sub_skin" >%</spam></div>
        <div id="sub_head2" >Non-operational</div>
        <div id="sub_skin2" >{Dv(parseInt(percent(ainsData.length,_bcsX)))}<spam id="mini_sub_skin" >%</spam></div>
      </div>
      </div>




<div id="overall_analysis" style={{display:"none"}} >
<div id="ova_icon" ><img id="img" alt="img" src={user2} /></div>
<div id="analysis" >
 <div><h2>Operational Risks</h2></div>
 <div>Inefficient Processes or Systems: ZRA depends on various IT systems for tax collection, monitoring, and enforcement. Operational risks include system failures, cybersecurity breaches, or outdated technologies that can impede efficient service delivery.
Revenue Collection and Fraud Risk: There are risks of tax evasion, underreporting, and corruption within the organization. Fraudulent activities by staff or businesses could undermine revenue collections.
Capacity and Skills Gaps: ZRA’s staff may face challenges in maintaining expertise due to rapid changes in tax laws, systems, and technology. A lack of adequate training or under-resourced departments can lead to inefficiencies or errors.</div>
</div>
</div>

<div  ></div>

<div id="set_header" style={{display:"none"}} ><div id="set_head" >Heatmap</div><div id="set_controls" >
<div id="set_icon" ><img id="img" alt="img" src={add_icon} /></div>
<div id="set_icon" ><img id="img" alt="img" src={menuv} /></div>
</div></div>
<div id="res_heatmap" style={{display:"none"}} >
<div id="heat_grid" >
<div id="heat_tiles" style={{backgroundColor:"rgb(255, 191, 0)"}} ></div>
<div id="heat_tiles" style={{backgroundColor:"rgb(255, 132, 0)"}} ></div>
<div id="heat_tiles" style={{backgroundColor:"red"}} ></div>
<div id="heat_tiles" style={{backgroundColor:"red"}} ></div>
<div id="heat_tiles" style={{backgroundColor:"red"}} ></div>
<div id="heat_tiles" style={{backgroundColor:"rgb(255, 191, 0)"}} ><div id="deg" >3</div></div>
<div id="heat_tiles" style={{backgroundColor:"rgb(255, 191, 0)"}} ><div id="deg" >2</div></div>
<div id="heat_tiles" style={{backgroundColor:"rgb(255, 132, 0)"}} ></div>
<div id="heat_tiles" style={{backgroundColor:"red"}} ></div>
<div id="heat_tiles" style={{backgroundColor:"red"}} ><div id="deg" >2</div></div>
<div id="heat_tiles" style={{backgroundColor:"rgb(0, 177, 0)"}} ><div id="deg" >4</div></div>
<div id="heat_tiles" style={{backgroundColor:"rgb(255, 191, 0)"}} ></div>
<div id="heat_tiles" style={{backgroundColor:"rgb(255, 191, 0)"}} ></div>
<div id="heat_tiles" style={{backgroundColor:"rgb(255, 132, 0)"}} ><div id="deg" >1</div></div>
<div id="heat_tiles" style={{backgroundColor:"red"}} ></div>
<div id="heat_tiles" style={{backgroundColor:"rgb(0, 177, 0"}} ><div id="deg" >2</div></div>
<div id="heat_tiles" style={{backgroundColor:"rgb(0, 177, 0"}} ></div>
<div id="heat_tiles" style={{backgroundColor:"rgb(255, 191, 0)"}} ><div id="deg" >2</div></div>
<div id="heat_tiles" style={{backgroundColor:"rgb(255, 191, 0)"}} >
 </div><div id="heat_tiles" style={{backgroundColor:"rgb(255, 132, 0)"}} ></div>
<div id="heat_tiles" style={{backgroundColor:"rgb(0, 177, 0)"}} ></div>
<div id="heat_tiles" style={{backgroundColor:"rgb(0, 177, 0)"}} ></div>
<div id="heat_tiles" style={{backgroundColor:"rgb(0, 177, 0)"}} ><div id="deg" >8</div></div>
<div id="heat_tiles" style={{backgroundColor:"rgb(255, 191, 0)"}} ></div>
<div id="heat_tiles" style={{backgroundColor:"rgb(255, 191, 0)"}} ><div id="deg" >2</div></div>
</div>
</div>



<div style={{display:"none",height:"50px"}} ></div>
<div id="set_header" style={{display:"none"}} ><div id="set_head" >Risk By Divition</div><div id="set_controls" >
<div id="set_icon" ><img id="img" alt="img" src={add_icon} /></div>
<div id="set_icon" ><img id="img" alt="img" src={menuv} /></div>
</div></div>
<div id="res_heatmap" style={{display:"none"}} >

<div id="div_plain" >
<div id="plain_name" >Operations</div>
<div id="plain_color1" style={{width:"140px"}} ></div>
<div id="plain_color2" style={{width:"90px"}} ></div>
<div id="plain_color3" style={{width:"40px"}} ></div>
<div id="plain_color4" style={{width:"90px"}} ></div>
</div>
<div id="div_plain" >
<div id="plain_name" >Finance</div>
<div id="plain_color1" style={{width:"90px"}} ></div>
<div id="plain_color2" style={{width:"90px"}} ></div>
<div id="plain_color3" style={{width:"90px"}} ></div>
<div id="plain_color4" style={{width:"90px"}} ></div>
</div>
<div id="div_plain" >
<div id="plain_name" >Supply Chain</div>
<div id="plain_color1" style={{width:"190px"}}></div>
<div id="plain_color2" style={{width:"70px"}}></div>
<div id="plain_color3" style={{width:"50px"}}></div>
<div id="plain_color4" style={{width:"50px"}}></div>
</div>
<div id="div_plain" >
<div id="plain_name" >HR</div>
<div id="plain_color1" style={{width:"30px"}}></div>
<div id="plain_color2" style={{width:"120px"}}></div>
<div id="plain_color3" style={{width:"60px"}}></div>
<div id="plain_color4" style={{width:"150px"}}></div>
</div>
<div id="div_plain" >
<div id="plain_name" >IT</div>
<div id="plain_color1" style={{width:"120px"}} ></div>
<div id="plain_color2" style={{width:"60px"}} ></div>
<div id="plain_color3" style={{width:"170px"}} ></div>
<div id="plain_color4" style={{width:"10px"}} ></div>
</div>
<div id="div_plain"  >
<div id="plain_name" >-</div>
<div id="plain_colorless" style={{width:"90px"}} >25%</div>
<div id="plain_colorless" style={{width:"90px"}} >50%</div>
<div id="plain_colorless" style={{width:"90px"}} >75%</div>
<div id="plain_colorless" style={{width:"90px"}} >100%</div>
</div>

</div>



<div style={{display:"none",height:"50px"}} ></div>
<div id="set_header" style={{display:"none"}} ><div id="set_head" >Risk By Category</div><div id="set_controls" >
<div id="set_icon" ><img id="img" alt="img" src={add_icon} /></div>
<div id="set_icon" ><img id="img" alt="img" src={menuv} /></div>
</div></div>
<div id="res_heatmap" style={{display:"none"}} >

<div id="div_plain" >
<div id="plain_name" >Operations</div>
<div id="plain_color1" style={{width:"140px"}} ></div>
<div id="plain_color2" style={{width:"90px"}} ></div>
<div id="plain_color3" style={{width:"40px"}} ></div>
<div id="plain_color4" style={{width:"90px"}} ></div>
</div>
<div id="div_plain" >
<div id="plain_name" >Finance</div>
<div id="plain_color1" style={{width:"90px"}} ></div>
<div id="plain_color2" style={{width:"90px"}} ></div>
<div id="plain_color3" style={{width:"90px"}} ></div>
<div id="plain_color4" style={{width:"90px"}} ></div>
</div>
<div id="div_plain" >
<div id="plain_name" >Supply Chain</div>
<div id="plain_color1" style={{width:"190px"}}></div>
<div id="plain_color2" style={{width:"70px"}}></div>
<div id="plain_color3" style={{width:"50px"}}></div>
<div id="plain_color4" style={{width:"50px"}}></div>
</div>
<div id="div_plain" >
<div id="plain_name" >HR</div>
<div id="plain_color1" style={{width:"30px"}}></div>
<div id="plain_color2" style={{width:"120px"}}></div>
<div id="plain_color3" style={{width:"60px"}}></div>
<div id="plain_color4" style={{width:"150px"}}></div>
</div>
<div id="div_plain" >
<div id="plain_name" >IT</div>
<div id="plain_color1" style={{width:"120px"}} ></div>
<div id="plain_color2" style={{width:"60px"}} ></div>
<div id="plain_color3" style={{width:"170px"}} ></div>
<div id="plain_color4" style={{width:"10px"}} ></div>
</div>
<div id="div_plain"  >
<div id="plain_name" >-</div>
<div id="plain_colorless" style={{width:"90px"}} >25%</div>
<div id="plain_colorless" style={{width:"90px"}} >50%</div>
<div id="plain_colorless" style={{width:"90px"}} >75%</div>
<div id="plain_colorless" style={{width:"90px"}} >100%</div>
</div>

</div>


<div id="set_header" style={{display:"none"}}><div id="set_head"  > Supporting Document </div><div id="set_controls" >
<div id="set_icon"  ><img id="img" alt="img" src={add_icon} /></div>
<div id="set_icon"  ><img id="img" alt="img" src={search} /></div>
<div id="set_icon"  ><img id="img" alt="img" src={edit} /></div>
<div id="set_icon"  ><img id="img" alt="img" src={menuv} /></div>
</div></div>


</div>

</div>

      

      </div>


  )
}
