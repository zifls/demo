import React, {useState,useRef,useEffect} from 'react'
import io, { connect } from "socket.io-client";
//import { Geolocation } from '@capacitor/geolocation';
import axios from 'axios';
import './App.css';

// get the users current position
//const position = Geolocation.getCurrentPosition();

// grab latitude & longitude
///const latitude = position.coords.latitude;
///const longitude = position.coords.longitude;



import loading from './assets/loading.svg';
import security from './assets/security.svg';
import roz from './assets/roz.png';
import fish from './assets/fish.png';
import zifllogo from './assets/zifllogo.svg';
import activity from './assets/activity.svg';
import slide_in from './assets/slide_in.svg';
import frame_survey from './assets/frame_survey.svg';
import aquaculture from './assets/aquaculture.svg';
import record_landings from './assets/record_landings.svg';
import fishing from './assets/fishing.svg';
import feed from './assets/feed.svg';
import report from './assets/report.svg';
import poultry from './assets/poultry.svg';
import Hatchery from './assets/hatchery.svg';
import grain from './assets/grain.svg';
import health from './assets/health.svg';
import key from './assets/key.svg';
import hook from './assets/hook.svg';
import survey from './assets/survey.svg';
import statistics from './assets/statistics.svg';
import logo from './logo.svg';
import livestock from './assets/livestock.svg';
import breeding from './assets/breeding.svg';
import stocking from './assets/stocking.svg';
import milk2 from './assets/milk2.svg';
import milk from './assets/milk.svg';
import skins from './assets/skins.svg';
import forage from './assets/forage.svg';
import hot_seed from './assets/hot_seed.svg';
import pasture from './assets/pasture.svg';
import climate from './assets/climatechange.svg';
import research from './assets/research.svg';
import artificial from './assets/artificial.svg';
import livestock_s from './assets/livestock_s.svg';
import abbatoir from './assets/abbatoir.svg';
import co_partner from './assets/co_partner.svg';
import capital from './assets/capital.svg';
import staff from './assets/staff.svg';
import community from './assets/community.svg';
import transport from './assets/transport.svg';
import analytics from './assets/analytics.svg';
import useric from './assets/user.svg';
import notification from './assets/notification.svg';
import support from './assets/support.svg';
import resource from './assets/resource.svg';
import notepad from './assets/notepad.svg';
import settings from './assets/settings.svg';
import reporting from './assets/reporting.svg';
import logout from './assets/logout.svg';
import arrow from './assets/arrow.svg';
import user2 from './assets/user2.svg';
import arrowb from './assets/arrowb.svg';
import userb from './assets/userb.svg';
import help from './assets/help.svg';
import user_ from './assets/userx.svg';
import add_icon from './assets/add_icon.svg';
import search from './assets/search.svg';
import edit from './assets/edit.svg';
import menuv from './assets/menu-vertical.svg';
import remove from './assets/remove.svg';
import block from './assets/block.svg';
import backbt from './assets/back-button.svg';
import health2 from './assets/health2.svg';
import market from './assets/market.svg';
import human from './assets/human.svg';
import asset from './assets/asset.svg';
import grain2 from './assets/grain2.svg';
import project from './assets/project.svg';
import compress from './assets/compress.svg';
import barrier from './assets/barrier.svg';
import check from './assets/check.svg';
import outlet from './assets/outlet.svg';
import fruits from './assets/fruits.svg';
import fish_dev from './assets/fish_dev.svg';
import fish_food from './assets/fish_food.svg';
import vaccine from './assets/vaccine.svg';
import drug from './assets/drug.svg';
import invoice from './assets/invoice.svg';
import recycle from './assets/recycle_bin.svg';
import health3 from './assets/healthX.svg';
import grass from './assets/grass.svg';
import products from './assets/products.svg';
import idea from './assets/idea.svg';
import Infrastructure from './assets/Infrastructure.svg';
import goat1 from './assets/goat2.svg';
import sea from './assets/sea.svg';
import Notify from './assets/alert.svg';
import upload from './assets/upload.svg';
import screenpc from './assets/d_tablet.svg';
import dashboard1 from './assets/dashboard.svg';
import dashboard2 from './assets/dashboard2.svg';


import Modledata  from './modledata.js';
import Upd  from './upd.js';


import Usermangement  from './usermangement.js';
import Newuser  from './adduser.js';
import Edituser  from './edituser.js';
import Report  from './report.js';




import Livestockpopulation  from './livestockpopulation.js';
import Productstb  from './Productstb.js';
import Transport  from './transport.js';
import Staffing  from './staffing2.js';
import Stockingandrestocking  from './stockingandrestocking.js';
import Climatechange  from './climatechange.js';
import Researchconducted  from './researchconducted.js';
import Capitalprojects  from './capitalprojects.js';
import Aquaculture  from './aquaculturedata.js';
import Vaccineproduction_m  from './vaccineproduction.js';
import Extensionandadvisory  from './extensionandadvisory.js';
import Aquaticanimalhealth  from './aquaticanimalhealth.js';
import Livestockutrition  from './livestockutrition.js';
import Infrastructure2  from './infrastructure.js';
import Kapentacatch  from './kapentacatch.js';
import Retailmarketdata  from './retailmarketdata.js';
import Humannutrition  from './humannutrition.js';
import Milkproduction  from './milkproduction.js';
import Vaccineproduction  from './vaccineproduction.js';
import Animalhealth  from './animalhealth.js';
import Hatcheryinfo  from './hatcheryinfo.js';
import Capturefisheries  from './capturefisheries.js';
import FeedProductionReport  from './feedproductionreport.js';
import Uploads from './uploads.js';
import Map from './map.js';
import Ward  from './ward.js';
import Codegen from './Codegen.js';




const socket = io(//"https://",
  { headers: {  "user-agent": "Custom Ws Client" }}
   )

   
const _log = localStorage.getItem("mainD")
const _ua = localStorage.getItem("du")
const _pa = localStorage.getItem("dp")

function App() {
  
const [scr, setscr] = useState(1)
const [menu, setmenu] = useState("Vaccine production")
const [screen, setscreen] = useState(1)
const [slm, setslm] = useState("slide_menu")
const [_hi, set_hi] = useState(drug)
const [sub_scr, setsub_scr] = useState(1)
const [um, setum] = useState(0)
const [fishdisease, sefishdisease] = useState([])
const [uuu, setuuu] = useState("")
const [ppp, setppp] = useState("")
const [user, setuser] = useState("")
const [pass, setpass] = useState("")
const [tee, settee] = useState("")
const [pull, setpull_m] = useState(0)
const [pop, setpop] = useState(0)
const [popi, setpopi] = useState(0)
const [popl, setpopl] = useState("")
const [pophead, setpophead] = useState()
const [popm, setpopm] = useState("")
const [popr, setpopr] = useState("Cancel")
const [arr, setarr] = useState(arrowb)
const [usr, setusr] = useState(userb)
const [erm_scr, seterm_scr] = useState(0)
const [R_temp, setR_temp] = useState({})
const [userpop, setuserpop] = useState(1)
const [subscr, setsubscr] = useState(0)
const [_pops, set_pops] = useState(0)
const [msg, setmsg] = useState(0)
const [uniid, setuniid] = useState()
const [me, setme] = useState({})
const [m_scr, setm_scr] = useState(1)
const [up_scr, setup_scr] = useState(1)

const [userbtt, setuserbtt] = useState(0)
const [sindex, setsindex] = useState("0")
const [modst, setmodst] = useState(0)
const [tuData, settuData] = useState({})

const [staff, setstaff] = useState("0")
const [a_count, seta_count] = useState([])


const [Data, setData] = useState([])
const [livesData, setlivesData] = useState([])
const [outbreakData, setoutbreakData] = useState([])
const [resachData, setresachData] = useState([])
const [aquaDta, setaquaDta] = useState([])
const [ainsData, setainsData] = useState([])
const [lsvdata, setlsvdata] = useState([])
const [bcsDtata, setbcsDtata] = useState([])
const [userData, setuserData] = useState([])
const [Apr_data, setApr_data] = useState([])
const [profile, setprofile] = useState([])
const [tmp, settmp] = useState({})
const [up_list, setup_list] = useState([])
const [dim, setdim] = useState("1")


const [rn1, setrn1] = useState(1)
const [myzone, setmyzone] = useState("")
const [gs, setgs] = useState("")
const [usemi, setusemi] = useState("")
const [c_temp, setc_temp] = useState("")
const [my_e, setmy_e] = useState("")
const [uMap, setuMap] = useState([])


const [c_Bulls, set_Bulls] = useState("")
const [c_Milking, set_Milking] = useState("")
const [c_Steers, set_Steers] = useState("")
const [c_Heifers, set_Heifers] = useState("")
const [c_Malecalves, set_Malecalves] = useState("")
const [c_Femalecalves, set_Femalecalves] = useState("")
const [c_motality, set_motality] = useState("")
const [c_Bullsx, set_Bullsx] = useState("")
const [c_Oxen, set_Oxen] = useState("")
const [c_Cows, set_Cows] = useState("")
const [c_Steersx, set_Steersx] = useState("")
const [c_Heifersx, set_Heifersx] = useState("")
const [c_Malecalvesx, set_Malecalvesx] = useState("")
const [c_Femalecalvesx, set_Femalecalvesx] = useState("")
const [c_production, set_production] = useState("")
const [c_broilers, set_broilers] = useState("")
const [c_villchik, set_villchik] = useState("")
const [c_lay, set_lay] = useState("")
const [c_guinef, set_guinef] = useState("")
const [c_turk, set_turk] = useState("")
const [c_gees, set_gees] = useState("")
const [c_duck, set_duck] = useState("")
const [c_quauils, set_quauils] = useState("")
const [c_birdmata, set_birdmata] = useState("")
const [c_goat1, set_goat1] = useState("")
const [c_goat2, set_goat2] = useState("")
const [c_goat3, set_goat3] = useState("")
const [c_goat4, set_goat4] = useState("")
const [c_goat5, set_goat5] = useState("")
const [c_goat6, set_goat6] = useState("")
const [c_goat7, set_goat7] = useState("")
const [c_goat8, set_goat8] = useState("")
const [c_goat9, set_goat9] = useState("")
const [c_goat10, set_goat10] = useState("")
const [c_goat11, set_goat11] = useState("")
const [c_goat12, set_goat12] = useState("")
const [c_goatbreed1, set_goatbreed1] = useState("")
const [c_goatbreed2, set_goatbreed2] = useState("")
const [c_goatbreed3, set_goatbreed3] = useState("")
const [c_goatbreed4, set_goatbreed4] = useState("")
const [c_goatbreed5, set_goatbreed5] = useState("")
const [c_goatbreed6, set_goatbreed6] = useState("")
const [c_goatbreed7, set_goatbreed7] = useState("")
const [c_goatbreed8, set_goatbreed8] = useState("")
const [c_goatbreed9, set_goatbreed9] = useState("")
const [c_goatbreed10, set_goatbreed10] = useState("")
const [c_goatbreed11, set_goatbreed11] = useState("")
const [c_goatbreed12, set_goatbreed12] = useState("")
const [c_goatgender1, set_goatgender1] = useState("")
const [c_goatgender2, set_goatgender2] = useState("")
const [c_goatgender3, set_goatgender3] = useState("")
const [c_goatgender4, set_goatgender4] = useState("")
const [c_goatgender5, set_goatgender5] = useState("")
const [c_goatgender6, set_goatgender6] = useState("")
const [c_goatgender7, set_goatgender7] = useState("")
const [c_goatgender8, set_goatgender8] = useState("")
const [c_goatgender9, set_goatgender9] = useState("")
const [c_goatgender10, set_goatgender10] = useState("")
const [c_goatgender11, set_goatgender11] = useState("")
const [c_goatgender12, set_goatgender12] = useState("")
const [c_pigt1, set_pigt1] = useState("")
const [c_pigt2, set_pigt2] = useState("")
const [c_pigt3, set_pigt3] = useState("")
const [c_pigt4, set_pigt4] = useState("")
const [c_pigt5, set_pigt5] = useState("")
const [c_pigt6, set_pigt6] = useState("")
const [c_pigt7, set_pigt7] = useState("")
const [c_pigt8, set_pigt8] = useState("")
const [c_pigt9, set_pigt9] = useState("")
const [c_pigt10, set_pigt10] = useState("")
const [c_pigt11, set_pigt11] = useState("")
const [c_pigt12, set_pigt12] = useState("")
const [c_pigtgender1, set_pigtgender1] = useState("")
const [c_pigtgender2, set_pigtgender2] = useState("")
const [c_pigtgender3, set_pigtgender3] = useState("")
const [c_pigtgender4, set_pigtgender4] = useState("")
const [c_pigtgender5, set_pigtgender5] = useState("")
const [c_pigtgender6, set_pigtgender6] = useState("")
const [c_pigtgender7, set_pigtgender7] = useState("")
const [c_pigtgender8, set_pigtgender8] = useState("")
const [c_pigtgender9, set_pigtgender9] = useState("")
const [c_pigtgender10, set_pigtgender10] = useState("")
const [c_pigtgender11, set_pigtgender11] = useState("")
const [c_pigtgender12, set_pigtgender12] = useState("")
const [c_pigtbreed1, set_pigtbreed1] = useState("")
const [c_pigtbreed2, set_pigtbreed2] = useState("")
const [c_pigtbreed3, set_pigtbreed3] = useState("")
const [c_pigtbreed4, set_pigtbreed4] = useState("")
const [c_pigtbreed5, set_pigtbreed5] = useState("")
const [c_pigtbreed6, set_pigtbreed6] = useState("")
const [c_pigtbreed7, set_pigtbreed7] = useState("")
const [c_pigtbreed8, set_pigtbreed8] = useState("")
const [c_pigtbreed9, set_pigtbreed9] = useState("")
const [c_pigtbreed10, set_pigtbreed10] = useState("")
const [c_pigtbreed11, set_pigtbreed11] = useState("")
const [c_pigtbreed12, set_pigtbreed12] = useState("")
const [c_goatmota1, set_goatmota1] = useState("")
const [c_goatmota2, set_goatmota2] = useState("")
const [c_goatmota3, set_goatmota3] = useState("")
const [c_goatmota4, set_goatmota4] = useState("")
const [c_goatmota5, set_goatmota5] = useState("")
const [c_goatmota6, set_goatmota6] = useState("")
const [c_goatmota7, set_goatmota7] = useState("")
const [c_goatmota8, set_goatmota8] = useState("")
const [c_goatmota9, set_goatmota9] = useState("")
const [c_goatmota10, set_goatmota10] = useState("")
const [c_goatmota11, set_goatmota11] = useState("")
const [c_goatmota12, set_goatmota12] = useState("")
const [c_pigmota1, set_pigmota1] = useState("")
const [c_pigmota2, set_pigmota2] = useState("")
const [c_pigmota3, set_pigmota3] = useState("")
const [c_pigmota4, set_pigmota4] = useState("")
const [c_pigmota5, set_pigmota5] = useState("")
const [c_pigmota6, set_pigmota6] = useState("")
const [c_pigmota7, set_pigmota7] = useState("")
const [c_pigmota8, set_pigmota8] = useState("")
const [c_pigmota9, set_pigmota9] = useState("")
const [c_pigmota10, set_pigmota10] = useState("")
const [c_pigmota11, set_pigmota11] = useState("")
const [c_pigmota12, set_pigmota12] = useState("")



const [province, setprovince] = useState([])
const [District, setDistrict] = useState([])
const [constutency, setconstutency] = useState([])
const [ward1, setward1] = useState([])
const [ward2, setward2] = useState([])
const [ward3, setward3] = useState([])
const [ward4, setward4] = useState([])
const [ward5, setward5] = useState([])
const [ward6, setward6] = useState([])
const [ward7, setward7] = useState([])
const [ward8, setward8] = useState([])
const [ward9, setward9] = useState([])
const [ward10, setward10] = useState([])
const [ward11, setward11] = useState([])
const [ward12, setward12] = useState([])
const [ward13, setward13] = useState([])
const [ward14, setward14] = useState([])
const [ward15, setward15] = useState([])
const [ward16, setward16] = useState([])
const [ward17, setward17] = useState([])
const [ward18, setward18] = useState([])
const [ward19, setward19] = useState([])
const [ward20, setward20] = useState([])
const [ward21, setward21] = useState([])

const ward_mix = [ ...ward1,...ward2,...ward3,...ward4,...ward5,...ward6,...ward7,...ward8,...ward9,...ward10,...ward11,...ward12,...ward13,...ward14,...ward15,...ward16,...ward17,...ward18,...ward19,...ward20,...ward21 ]


const [fullname, setfullname] = useState("")
const [contact, setcontact] = useState("")
const [email, setemail] = useState("")
const [password, setpassword] = useState("")
const [userrole, setuserrole] = useState("Data collector")
const [ax11, setax11] = useState("ooo")
const [sub_hi, setsub_hi] = useState(0)


function dta_parse(i) { if(i===""){return(0)}else{return(parseInt(i))} }
function GSP(i,x,z) { if(i===x){return(dta_parse(z))}else{return(0)} }

useEffect(() => { 
  
  }, [])                           
   

  
const u_fullname = me.fullname
const u_Contact = me.Contact
const u_email = me.email
const u_role = me.role
const u_status = me.status
const u_id = me.id
const m1 = me.module1
const m2 = me.module2
const m3 = me.module3
const m4 = me.module4
const m5 = me.module5
const m6 = me.module6
const m7 = me.module7
const m8 = me.module8
const m9 = me.module9
const m10 = me.module10
const m11 = me.module11
const m12 = me.module12
const m13 = me.module13
const m14 = me.module14
const m15 = me.module15
const m16 = me.module16
const m17 = me.module17
const m18 = me.module18
const m19 = me.module19
const m20 = me.module20
const m21 = me.module21
const m22 = me.module22     


function gall() {
  git_2();git_3();git_4();git_5();git_6();git_7();git_8();git_9();git_10();git_11();git_12();git_13();git_14();git_15();git_16();git_17();
  git_18();git_19();git_20();git_21();git_22();git_23();git_24();git_25();git_26();git_27();git_28();git_29();git_30();git_31();git_32();
  git_33();git_34();git_35();git_36();git_37();git_38();git_39();git_40();git_41();git_42();git_43();git_44();git_45();git_46();git_47();
  git_48();git_49();git_50();git_51();git_52();git_53();git_54();git_55();git_56();git_57();git_58();git_59();git_60();git_61();git_62();
  git_63();git_64();git_65();git_66();git_67();git_68();git_69();git_70();git_71();git_72();git_73();git_74();git_75();git_76();git_77();
  git_78();git_79();git_80();git_81();git_82();git_83();git_84();git_85();git_86();git_87();git_88();git_89();git_90();git_91();git_92();
  git_93();git_94();git_95();git_96();git_97();git_98();git_99();git_100();git_101();git_102();git_103();git_104();git_105();git_106();
  git_107();git_108();git_109();git_110();git_111();git_112();git_113();git_114();git_115();git_116();git_117();git_118();git_119();
  git_120();git_121()
}

function g_staff() { axios.post("https://zmdb.onrender.com/user/len").then(function (res){ setstaff(res.data)}).catch(function (error) {  }); }
function git_2() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/Bulls").then(function (res){ set_Bulls (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_3() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/Milking").then(function (res){ set_Milking (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_4() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/Steers").then(function (res){ set_Steers (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_5() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/Heifers").then(function (res){ set_Heifers (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_6() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/Malecalves").then(function (res){ set_Malecalves (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_7() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/Femalecalves").then(function (res){ set_Femalecalves (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_8() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/motality").then(function (res){ set_motality (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_9() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/Bullsx").then(function (res){ set_Bullsx (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_10() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/Oxen").then(function (res){ set_Oxen (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_11() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/Cows").then(function (res){ set_Cows (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_12() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/Steersx").then(function (res){ set_Steersx (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_13() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/Heifersx").then(function (res){ set_Heifersx (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_14() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/Malecalvesx").then(function (res){ set_Malecalvesx (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_15() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/Femalecalvesx").then(function (res){ set_Femalecalvesx (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_16() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/production").then(function (res){ set_production (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_17() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/broilers").then(function (res){ set_broilers (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_18() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/villchik").then(function (res){ set_villchik (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_19() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/lay").then(function (res){ set_lay (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_20() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/guinef").then(function (res){ set_guinef (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_21() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/turk").then(function (res){ set_turk (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_22() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/gees").then(function (res){ set_gees (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_23() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/duck").then(function (res){ set_duck (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_24() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/quauils").then(function (res){ set_quauils (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_25() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/birdmata").then(function (res){ set_birdmata (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_26() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goat1").then(function (res){ set_goat1 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_27() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goat2").then(function (res){ set_goat2 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_28() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goat3").then(function (res){ set_goat3 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_29() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goat4").then(function (res){ set_goat4 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_30() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goat5").then(function (res){ set_goat5 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_31() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goat6").then(function (res){ set_goat6 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_32() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goat7").then(function (res){ set_goat7 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_33() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goat8").then(function (res){ set_goat8 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_34() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goat9").then(function (res){ set_goat9 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_35() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goat10").then(function (res){ set_goat10 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_36() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goat11").then(function (res){ set_goat11 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_37() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goat12").then(function (res){ set_goat12 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_38() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatbreed1").then(function (res){ set_goatbreed1 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_39() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatbreed2").then(function (res){ set_goatbreed2 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_40() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatbreed3").then(function (res){ set_goatbreed3 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_41() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatbreed4").then(function (res){ set_goatbreed4 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_42() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatbreed5").then(function (res){ set_goatbreed5 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_43() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatbreed6").then(function (res){ set_goatbreed6 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_44() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatbreed7").then(function (res){ set_goatbreed7 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_45() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatbreed8").then(function (res){ set_goatbreed8 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_46() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatbreed9").then(function (res){ set_goatbreed9 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_47() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatbreed10").then(function (res){ set_goatbreed10 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_48() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatbreed11").then(function (res){ set_goatbreed11 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_49() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatbreed12").then(function (res){ set_goatbreed12 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_50() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatgender1").then(function (res){ set_goatgender1 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_51() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatgender2").then(function (res){ set_goatgender2 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_52() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatgender3").then(function (res){ set_goatgender3 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_53() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatgender4").then(function (res){ set_goatgender4 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_54() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatgender5").then(function (res){ set_goatgender5 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_55() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatgender6").then(function (res){ set_goatgender6 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_56() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatgender7").then(function (res){ set_goatgender7 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_57() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatgender8").then(function (res){ set_goatgender8 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_58() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatgender9").then(function (res){ set_goatgender9 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_59() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatgender10").then(function (res){ set_goatgender10 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_60() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatgender11").then(function (res){ set_goatgender11 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_61() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatgender12").then(function (res){ set_goatgender12 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_62() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigt1").then(function (res){ set_pigt1 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_63() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigt2").then(function (res){ set_pigt2 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_64() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigt3").then(function (res){ set_pigt3 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_65() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigt4").then(function (res){ set_pigt4 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_66() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigt5").then(function (res){ set_pigt5 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_67() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigt6").then(function (res){ set_pigt6 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_68() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigt7").then(function (res){ set_pigt7 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_69() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigt8").then(function (res){ set_pigt8 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_70() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigt9").then(function (res){ set_pigt9 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_71() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigt10").then(function (res){ set_pigt10 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_72() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigt11").then(function (res){ set_pigt11 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_73() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigt12").then(function (res){ set_pigt12 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_74() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigtgender1").then(function (res){ set_pigtgender1 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_75() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigtgender2").then(function (res){ set_pigtgender2 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_76() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigtgender3").then(function (res){ set_pigtgender3 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_77() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigtgender4").then(function (res){ set_pigtgender4 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_78() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigtgender5").then(function (res){ set_pigtgender5 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_79() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigtgender6").then(function (res){ set_pigtgender6 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_80() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigtgender7").then(function (res){ set_pigtgender7 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_81() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigtgender8").then(function (res){ set_pigtgender8 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_82() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigtgender9").then(function (res){ set_pigtgender9 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_83() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigtgender10").then(function (res){ set_pigtgender10 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_84() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigtgender11").then(function (res){ set_pigtgender11 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_85() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigtgender12").then(function (res){ set_pigtgender12 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_86() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigtbreed1").then(function (res){ set_pigtbreed1 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_87() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigtbreed2").then(function (res){ set_pigtbreed2 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_88() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigtbreed3").then(function (res){ set_pigtbreed3 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_89() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigtbreed4").then(function (res){ set_pigtbreed4 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_90() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigtbreed5").then(function (res){ set_pigtbreed5 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_91() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigtbreed6").then(function (res){ set_pigtbreed6 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_92() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigtbreed7").then(function (res){ set_pigtbreed7 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_93() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigtbreed8").then(function (res){ set_pigtbreed8 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_94() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigtbreed9").then(function (res){ set_pigtbreed9 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_95() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigtbreed10").then(function (res){ set_pigtbreed10 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_96() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigtbreed11").then(function (res){ set_pigtbreed11 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_97() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigtbreed12").then(function (res){ set_pigtbreed12 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_98() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatmota1").then(function (res){ set_goatmota1 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_99() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatmota2").then(function (res){ set_goatmota2 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_100() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatmota3").then(function (res){ set_goatmota3 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_101() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatmota4").then(function (res){ set_goatmota4 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_102() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatmota5").then(function (res){ set_goatmota5 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_103() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatmota6").then(function (res){ set_goatmota6 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_104() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatmota7").then(function (res){ set_goatmota7 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_105() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatmota8").then(function (res){ set_goatmota8 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_106() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatmota9").then(function (res){ set_goatmota9 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_107() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatmota10").then(function (res){ set_goatmota10 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_108() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatmota11").then(function (res){ set_goatmota11 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_109() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/goatmota12").then(function (res){ set_goatmota12 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_110() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigmota1").then(function (res){ set_pigmota1 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_111() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigmota2").then(function (res){ set_pigmota2 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_112() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigmota3").then(function (res){ set_pigmota3 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_113() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigmota4").then(function (res){ set_pigmota4 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_114() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigmota5").then(function (res){ set_pigmota5 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_115() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigmota6").then(function (res){ set_pigmota6 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_116() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigmota7").then(function (res){ set_pigmota7 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_117() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigmota8").then(function (res){ set_pigmota8 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_118() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigmota9").then(function (res){ set_pigmota9 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_119() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigmota10").then(function (res){ set_pigmota10 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_120() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigmota11").then(function (res){ set_pigmota11 (res.data[0].totalanimals)}).catch(function (error) {  }); }
function git_121() { axios.post("https://zmdb.onrender.com/livestockpopulation/a/pigmota12").then(function (res){ set_pigmota12 (res.data[0].totalanimals)}).catch(function (error) {  }); }


function mR(i) { if(i==="true"){return("mc")}else{return("mcx")} }
function mr(i) { if(i==="true"){return("mcx")}else{return("mcg")} }

function r1(){if(m1=== "true"||m2=== "true"||m3=== "true"){return("mc") }else{return("mcg")}}
function r2(){if(m4=== "true"||m5=== "true"||m6 === "true"||m7 === "true"||m8 === "true"||m9 === "true"||m10 === "true"||m11=== "true"||m12=== "true"){return("mc") }else{return("mcg")}}
function r3(){if(m13 === "true"||m14 === "true"||m15 === "true"||m16 === "true"){return("mc") }else{return("mcg")}}
function r4(){if(m17=== "true"||m18=== "true"){return("mc") }else{return("mcg")}}
function r5(){if(m19=== "true"){return("mc") }else{return("mcg")}}
function r6(){if(m20=== "true"||m21=== "true"){return("mc") }else{return("mcg")}}
function r7(){if(m22=== "true"){return("mc") }else{return("mcg")}}

const r_fillname = useRef("")
const r_contact = useRef("")
const r_email = useRef("")
const r_password = useRef("")



  
  const _GVL = localStorage.getItem("log_s")
  const _ua = localStorage.getItem("du")
  const _pa = localStorage.getItem("dp")
  

  function setlog() {
    if(_GVL === "true"){  }else{
    //localStorage.setItem("mainD","true")
    //localStorage.setItem("du",email.toString())
    //localStorage.setItem("dp",password.toString())}
  }
}



function rindis(i,c) { if(i === c){ return( {display:"block"} ) }else{ return( {display:"none"} ) } }

socket.on("sever",  ()=> { if( scr === 3 ){ Admin() } } )
socket.on("code",  recived => {/*_Runsig(recived);setsignal(recived)*/ } )
socket.on("chatkey",  recived => { /*setonversation([...conversation,recived])*/ } )


socket.on("connect", ()=> {
  //alert(`connection successful with id ${socket.id}`)
} )

socket.on("disconnect", ()=> {
//setserverip(0)
//alert(`connection successful with id ${socket.id}`)
} )


function modprev(i) { if(i===true){return({display:"block"})}else{return({display:"none"})} }
function modommy(i) { if(i!=true){return({display:"none"})}else{return({display:"block"})} }

function _runuserbtt() { if(userbtt === 0 ){setuserbtt(1)}else{setuserbtt(0)}}

function _userMenu(i){ if(userbtt===1){return({display:"block"})}else{return({display:"none"})} }
function _userpop(i){ if(userpop===i){return({display:"block"})}else{return({display:"none"})} }
function _mscr(i){ if(sub_scr===i){return({display:"block"})}else{return({display:"none"})} }
function _runslide() { if(slm==="slide_menu"){setslm("slide_menu2")}else{setslm("slide_menu")}}
function _dmc() { if(slm==="slide_menu"){return("mc_text")}else{return("mc_text2")}}
function _sus() { if(slm==="slide_menu"){return("sub_scr")}else{return("sub_scr2")}}
function _scr(i){ if(scr===i){return({display:"block"})}else{return({display:"none"})} }
function _scrx(i){ if(scr===1){return({display:"none"})}else{return({display:"block"})} }
function _flashload(i) { if(screen === i){ return({display:"block"}) }else{ return({display:"none"})} }
function _mcr(i,x) { {if(um===i){setum(0);setsub_hi(0)}else{setum(i);setsub_hi(x)} }}
function Pro_sh(i) { if(um===i){return(sub_hi)}else{return(0)}}


function _sum(i){ if(um===i){return("mce")}else{return("mce2")} }


function keypress(e) {
  if(e.key === "Enter"){ liflet() }
}


//demo@test.com  user
//12345  pass




const [Vaccin, setVaccin] = useState([])
const [Animal, setAnimal] = useState([])
const [Aquati, setAquati] = useState([])	
const [Livest, setLivest] = useState([])	
const [Stocki, setStocki] = useState([])
const [Milkpr, setMilkpr] = useState([])
const [Livesx, setLivesx] = useState([])
const [Produc, setProduc] = useState([])	
const [Climat, setClimat] = useState([])
const [Resear, setResear] = useState([])
const [Infras, setInfras] = useState([])
const [Extens, setExtens] = useState([])
const [Aquacu, setAquacu] = useState([])
const [Hatche, setHatche] = useState([])
const [Captur, setCaptur] = useState([])
const [Kapent, setKapent] = useState([])
const [Retail, setRetail] = useState([])
const [HumanN, setHumanN] = useState([])
const [Staffi, setStaffi] = useState([])
const [Transp, setTransp] = useState([])
const [Capita, setCapita] = useState([])
const [stockf, setstockf] = useState([])

   function g_Vaccin() { axios.post("https://zmdb.onrender.com/vacineproduction/len").then(function (res){ setVaccin(res.data)}).catch(function (error) {  }); }
   function g_Animal() { axios.post("https://zmdb.onrender.com/animalhealth/len").then(function (res){ setAnimal(res.data)}).catch(function (error) {  }); }
   function g_Aquati() { axios.post("https://zmdb.onrender.com/null/len").then(function (res){ setAquati(res.data)}).catch(function (error) {  }); }
   function g_Livest() { axios.post("https://zmdb.onrender.com/livestockpopulation/len").then(function (res){ setLivest(res.data)}).catch(function (error) {  }); }
   function g_Stocki() { axios.post("https://zmdb.onrender.com/stockingandrestocking/len").then(function (res){ setStocki(res.data)}).catch(function (error) {  }); }
   function g_Milkpr() { axios.post("https://zmdb.onrender.com/milkproduction/len").then(function (res){ setMilkpr(res.data)}).catch(function (error) {  }); }
   function g_Livesx() { axios.post("https://zmdb.onrender.com/livestockutrition/len").then(function (res){ setLivesx(res.data)}).catch(function (error) {  }); }
   function g_Produc() { axios.post("https://zmdb.onrender.com/probypro/len").then(function (res){ setProduc(res.data)}).catch(function (error) {  }); }
   function g_Climat() { axios.post("https://zmdb.onrender.com/climatechange/len").then(function (res){ setClimat(res.data)}).catch(function (error) {  }); }
   function g_Resear() { axios.post("https://zmdb.onrender.com/researchconducted/len").then(function (res){ setResear(res.data)}).catch(function (error) {  }); }
   function g_Infras() { axios.post("https://zmdb.onrender.com/infrastructure/len").then(function (res){ setInfras(res.data)}).catch(function (error) {  }); }
   function g_Extens() { axios.post("https://zmdb.onrender.com/Exten/len").then(function (res){ setExtens(res.data)}).catch(function (error) {  }); }
   function g_Aquacu() { axios.post("https://zmdb.onrender.com/aquaculturedata/len").then(function (res){ setAquacu(res.data)}).catch(function (error) {  }); }
   function g_Hatche() { axios.post("https://zmdb.onrender.com/hatcheryinfo/len").then(function (res){ setHatche(res.data)}).catch(function (error) {  }); }
   function g_Captur() { axios.post("https://zmdb.onrender.com/capturefishr/len").then(function (res){ setCaptur(res.data)}).catch(function (error) {  }); }
   function g_Kapent() { axios.post("https://zmdb.onrender.com/kapentacatch/len").then(function (res){ setKapent(res.data)}).catch(function (error) {  }); }
   function g_Retail() { axios.post("https://zmdb.onrender.com/retailmarketdata/len").then(function (res){ setRetail(res.data)}).catch(function (error) {  }); }
   function g_HumanN() { axios.post("https://zmdb.onrender.com/humannutrition/len").then(function (res){ setHumanN(res.data)}).catch(function (error) {  }); }
   function g_Staffi() { axios.post("https://zmdb.onrender.com/staffing/len").then(function (res){ setStaffi(res.data)}).catch(function (error) {  }); }
   function g_Transp() { axios.post("https://zmdb.onrender.com/transport/len").then(function (res){ setTransp(res.data)}).catch(function (error) {  }); }
   function g_Capita() { axios.post("https://zmdb.onrender.com/capitalprojects/len").then(function (res){ setCapita(res.data)}).catch(function (error) {  }); }
   function g_stockf() { axios.post("https://zmdb.onrender.com/feedproductionreport/len").then(function (res){ setstockf(res.data)}).catch(function (error) {  }); }

   
   function grab_all() {
    g_Vaccin();g_Animal();g_Aquati();g_Livest();g_Stocki();g_Milkpr();g_Livesx();g_Produc();g_Climat();g_Resear();g_Infras();
    g_Extens();g_Aquacu();g_Hatche();g_Captur();g_Kapent();g_Retail();g_HumanN();g_Staffi();g_Transp();g_Capita();g_stockf()
   }
   

const us1 = useRef("")
const ps1 = useRef("")


 function liflet() { 
  if(us1.current.value ===""){_msg("Please Enter Username or E-mail")}else if(ps1.current.value ===""){_msg("Please Enter Passwoard")}else{_loging()} 
}

function _loging() { 
  setpopi(4)
   if(us1.current.value === "admin"){
    if(ps1.current.value === "admin"){ Admin();us1.current.value=""; ps1.current.value=""; setpopi(0)
    }else{ setpopi(0);_msg("incorrect username or password") }
  }else{ loin();setpopi(4) } 
 }
 
 
 function Admin() {
  set_hi(analytics);setmenu("Analytics & Reports")
  setscr(3);setpull_m(0);setsub_scr(14);getoutbrake();
  getsetlivesData();getresachData();getaquaData();getainsData();livesrvData();
  bcsData();getuser()
 }


 function grab_p(i) {
  setmyzone(i);
  axios.post("https://zmdb.onrender.com/appr/Province",{Provienceapproval:i})
  .then(function (res){ setprovince(res.data);gr_count(us1.current.value) })
  .catch(function (error) {  });
 } 
 function grab_d(i) {
  setmyzone(i);
  axios.post("https://zmdb.onrender.com/appr/District",{distapproval:i})
  .then(function (res){ setDistrict(res.data);gr_count(us1.current.value) })
  .catch(function (error) {  });
 } 
 function grab_c(i) {
  setmyzone(i);
  axios.post("https://zmdb.onrender.com/appr/Constituency",{constapproival:i})
  .then(function (res){ setconstutency(res.data);gr_count(us1.current.value) })
  .catch(function (error) {  });
 } 



 //---------------------->>>>>>>>>>>>>>>>>>>> Province <<<<<<<<<<<<<<<<<<<<<<<<---------------------------

function grab_p1(i) { axios.post("https://zmdb.onrender.com/vacineproduction/gp",{Provienceapproval:i}).then(function (res){ setward1(res.data) }).catch(function (error) {  });} 
function grab_p2(i) { axios.post("https://zmdb.onrender.com/animalhealth/gp",{Provienceapproval:i}).then(function (res){ setward2(res.data) }).catch(function (error) {  });} 
function grab_p3(i) { axios.post("https://zmdb.onrender.com/livestockpopulation/gp",{Provienceapproval:i}).then(function (res){ setward3(res.data) }).catch(function (error) {  });} 
function grab_p4(i) { axios.post("https://zmdb.onrender.com/stockingandrestocking/gp",{Provienceapproval:i}).then(function (res){ setward4(res.data) }).catch(function (error) {  });} 
function grab_p5(i) { axios.post("https://zmdb.onrender.com/milkproduction/gp",{Provienceapproval:i}).then(function (res){ setward5(res.data) }).catch(function (error) {  });} 
function grab_p6(i) { axios.post("https://zmdb.onrender.com/livestockutrition/gp",{Provienceapproval:i}).then(function (res){ setward6(res.data) }).catch(function (error) {  });} 
function grab_p7(i) { axios.post("https://zmdb.onrender.com/probypro/gp",{Provienceapproval:i}).then(function (res){ setward7(res.data) }).catch(function (error) {  });} 
function grab_p8(i) { axios.post("https://zmdb.onrender.com/climatechange/gp",{Provienceapproval:i}).then(function (res){ setward8(res.data) }).catch(function (error) {  });} 
function grab_p9(i) { axios.post("https://zmdb.onrender.com/researchconducted/gp",{Provienceapproval:i}).then(function (res){ setward9(res.data) }).catch(function (error) {  });} 
function grab_p10(i) { axios.post("https://zmdb.onrender.com/infrastructure/gp",{Provienceapproval:i}).then(function (res){ setward10(res.data) }).catch(function (error) {  });} 
function grab_p11(i) { axios.post("https://zmdb.onrender.com/extensionandadvisory/gp",{Provienceapproval:i}).then(function (res){ setward11(res.data) }).catch(function (error) {  });} 
function grab_p12(i) { axios.post("https://zmdb.onrender.com/aquaculturedata/gp",{Provienceapproval:i}).then(function (res){ setward12(res.data) }).catch(function (error) {  });} 
function grab_p13(i) { axios.post("https://zmdb.onrender.com/hatcheryinfo/gp",{Provienceapproval:i}).then(function (res){ setward13(res.data) }).catch(function (error) {  });} 
function grab_p14(i) { axios.post("https://zmdb.onrender.com/capturefishr/gp",{Provienceapproval:i}).then(function (res){ setward14(res.data) }).catch(function (error) {  });} 
function grab_p15(i) { axios.post("https://zmdb.onrender.com/kapentacatch/gp",{Provienceapproval:i}).then(function (res){ setward15(res.data) }).catch(function (error) {  });} 
function grab_p16(i) { axios.post("https://zmdb.onrender.com/retailmarketdata/gp",{Provienceapproval:i}).then(function (res){ setward16(res.data) }).catch(function (error) {  });} 
function grab_p17(i) { axios.post("https://zmdb.onrender.com/humannutrition/gp",{Provienceapproval:i}).then(function (res){ setward17(res.data) }).catch(function (error) {  });} 
function grab_p18(i) { axios.post("https://zmdb.onrender.com/staffing/gp",{Provienceapproval:i}).then(function (res){ setward18(res.data) }).catch(function (error) {  });} 
function grab_p19(i) { axios.post("https://zmdb.onrender.com/transport/gp",{Provienceapproval:i}).then(function (res){ setward19(res.data) }).catch(function (error) {  });} 
function grab_p20(i) { axios.post("https://zmdb.onrender.com/capitalprojects/gp",{Provienceapproval:i}).then(function (res){ setward20(res.data) }).catch(function (error) {  });} 
function grab_p21(i) { axios.post("https://zmdb.onrender.com/feedproductionreport/gp",{Provienceapproval:i}).then(function (res){ setward21(res.data) }).catch(function (error) {  });} 


 function gp_multiplex(i) { 
  grab_p1(i)
  grab_p2(i)
  grab_p3(i)
  grab_p4(i)
  grab_p5(i)
  grab_p6(i)
  grab_p7(i)
  grab_p8(i)
  grab_p9(i)
  grab_p10(i)
  grab_p11(i)
  grab_p12(i)
  grab_p13(i)
  grab_p14(i)
  grab_p15(i)
  grab_p16(i)
  grab_p17(i)
  grab_p18(i)
  grab_p19(i)
  grab_p20(i)
  grab_p21(i) 
  }




 //---------------------->>>>>>>>>>>>>>>>>>>> District <<<<<<<<<<<<<<<<<<<<<<<<---------------------------

function grab_d1(i) { axios.post("https://zmdb.onrender.com/vacineproduction/gd",{distapproval:i}).then(function (res){ setward1(res.data) }).catch(function (error) {  });} 
function grab_d2(i) { axios.post("https://zmdb.onrender.com/animalhealth/gd",{distapproval:i}).then(function (res){ setward2(res.data) }).catch(function (error) {  });} 
function grab_d3(i) { axios.post("https://zmdb.onrender.com/livestockpopulation/gd",{distapproval:i}).then(function (res){ setward3(res.data) }).catch(function (error) {  });} 
function grab_d4(i) { axios.post("https://zmdb.onrender.com/stockingandrestocking/gd",{distapproval:i}).then(function (res){ setward4(res.data) }).catch(function (error) {  });} 
function grab_d5(i) { axios.post("https://zmdb.onrender.com/milkproduction/gd",{distapproval:i}).then(function (res){ setward5(res.data) }).catch(function (error) {  });} 
function grab_d6(i) { axios.post("https://zmdb.onrender.com/livestockutrition/gd",{distapproval:i}).then(function (res){ setward6(res.data) }).catch(function (error) {  });} 
function grab_d7(i) { axios.post("https://zmdb.onrender.com/probypro/gd",{distapproval:i}).then(function (res){ setward7(res.data) }).catch(function (error) {  });} 
function grab_d8(i) { axios.post("https://zmdb.onrender.com/climatechange/gd",{distapproval:i}).then(function (res){ setward8(res.data) }).catch(function (error) {  });} 
function grab_d9(i) { axios.post("https://zmdb.onrender.com/researchconducted/gd",{distapproval:i}).then(function (res){ setward9(res.data) }).catch(function (error) {  });} 
function grab_d10(i) { axios.post("https://zmdb.onrender.com/infrastructure/gd",{distapproval:i}).then(function (res){ setward10(res.data) }).catch(function (error) {  });} 
function grab_d11(i) { axios.post("https://zmdb.onrender.com/extensionandadvisory/gd",{distapproval:i}).then(function (res){ setward11(res.data) }).catch(function (error) {  });} 
function grab_d12(i) { axios.post("https://zmdb.onrender.com/aquaculturedata/gd",{distapproval:i}).then(function (res){ setward12(res.data) }).catch(function (error) {  });} 
function grab_d13(i) { axios.post("https://zmdb.onrender.com/hatcheryinfo/gd",{distapproval:i}).then(function (res){ setward13(res.data) }).catch(function (error) {  });} 
function grab_d14(i) { axios.post("https://zmdb.onrender.com/capturefishr/gd",{distapproval:i}).then(function (res){ setward14(res.data) }).catch(function (error) {  });} 
function grab_d15(i) { axios.post("https://zmdb.onrender.com/kapentacatch/gd",{distapproval:i}).then(function (res){ setward15(res.data) }).catch(function (error) {  });} 
function grab_d16(i) { axios.post("https://zmdb.onrender.com/retailmarketdata/gd",{distapproval:i}).then(function (res){ setward16(res.data) }).catch(function (error) {  });} 
function grab_d17(i) { axios.post("https://zmdb.onrender.com/humannutrition/gd",{distapproval:i}).then(function (res){ setward17(res.data) }).catch(function (error) {  });} 
function grab_d18(i) { axios.post("https://zmdb.onrender.com/staffing/gd",{distapproval:i}).then(function (res){ setward18(res.data) }).catch(function (error) {  });} 
function grab_d19(i) { axios.post("https://zmdb.onrender.com/transport/gd",{distapproval:i}).then(function (res){ setward19(res.data) }).catch(function (error) {  });} 
function grab_d20(i) { axios.post("https://zmdb.onrender.com/capitalprojects/gd",{distapproval:i}).then(function (res){ setward20(res.data) }).catch(function (error) {  });} 
function grab_d21(i) { axios.post("https://zmdb.onrender.com/feedproductionreport/gd",{distapproval:i}).then(function (res){ setward21(res.data) }).catch(function (error) {  });} 


 function gd_multiplex(i) { 
  grab_d1(i)
  grab_d2(i)
  grab_d3(i)
  grab_d4(i)
  grab_d5(i)
  grab_d6(i)
  grab_d7(i)
  grab_d8(i)
  grab_d9(i)
  grab_d10(i)
  grab_d11(i)
  grab_d12(i)
  grab_d13(i)
  grab_d14(i)
  grab_d15(i)
  grab_d16(i)
  grab_d17(i)
  grab_d18(i)
  grab_d19(i)
  grab_d20(i)
  grab_d21(i) 
  }




 //---------------------->>>>>>>>>>>>>>>>>>>> Constituency <<<<<<<<<<<<<<<<<<<<<<<<---------------------------

function grab_c1(i) { axios.post("https://zmdb.onrender.com/vacineproduction/gc",{constapproival:i}).then(function (res){ setward1(res.data) }).catch(function (error) {  });} 
function grab_c2(i) { axios.post("https://zmdb.onrender.com/animalhealth/gc",{constapproival:i}).then(function (res){ setward2(res.data) }).catch(function (error) {  });} 
function grab_c3(i) { axios.post("https://zmdb.onrender.com/livestockpopulation/gc",{constapproival:i}).then(function (res){ setward3(res.data) }).catch(function (error) {  });} 
function grab_c4(i) { axios.post("https://zmdb.onrender.com/stockingandrestocking/gc",{constapproival:i}).then(function (res){ setward4(res.data) }).catch(function (error) {  });} 
function grab_c5(i) { axios.post("https://zmdb.onrender.com/milkproduction/gc",{constapproival:i}).then(function (res){ setward5(res.data) }).catch(function (error) {  });} 
function grab_c6(i) { axios.post("https://zmdb.onrender.com/livestockutrition/gc",{constapproival:i}).then(function (res){ setward6(res.data) }).catch(function (error) {  });} 
function grab_c7(i) { axios.post("https://zmdb.onrender.com/probypro/gc",{constapproival:i}).then(function (res){ setward7(res.data) }).catch(function (error) {  });} 
function grab_c8(i) { axios.post("https://zmdb.onrender.com/climatechange/gc",{constapproival:i}).then(function (res){ setward8(res.data) }).catch(function (error) {  });} 
function grab_c9(i) { axios.post("https://zmdb.onrender.com/researchconducted/gc",{constapproival:i}).then(function (res){ setward9(res.data) }).catch(function (error) {  });} 
function grab_c10(i) { axios.post("https://zmdb.onrender.com/infrastructure/gc",{constapproival:i}).then(function (res){ setward10(res.data) }).catch(function (error) {  });} 
function grab_c11(i) { axios.post("https://zmdb.onrender.com/extensionandadvisory/gc",{constapproival:i}).then(function (res){ setward11(res.data) }).catch(function (error) {  });} 
function grab_c12(i) { axios.post("https://zmdb.onrender.com/aquaculturedata/gc",{constapproival:i}).then(function (res){ setward12(res.data) }).catch(function (error) {  });} 
function grab_c13(i) { axios.post("https://zmdb.onrender.com/hatcheryinfo/gc",{constapproival:i}).then(function (res){ setward13(res.data) }).catch(function (error) {  });} 
function grab_c14(i) { axios.post("https://zmdb.onrender.com/capturefishr/gc",{constapproival:i}).then(function (res){ setward14(res.data) }).catch(function (error) {  });} 
function grab_c15(i) { axios.post("https://zmdb.onrender.com/kapentacatch/gc",{constapproival:i}).then(function (res){ setward15(res.data) }).catch(function (error) {  });} 
function grab_c16(i) { axios.post("https://zmdb.onrender.com/retailmarketdata/gc",{constapproival:i}).then(function (res){ setward16(res.data) }).catch(function (error) {  });} 
function grab_c17(i) { axios.post("https://zmdb.onrender.com/humannutrition/gc",{constapproival:i}).then(function (res){ setward17(res.data) }).catch(function (error) {  });} 
function grab_c18(i) { axios.post("https://zmdb.onrender.com/staffing/gc",{constapproival:i}).then(function (res){ setward18(res.data) }).catch(function (error) {  });} 
function grab_c19(i) { axios.post("https://zmdb.onrender.com/transport/gc",{constapproival:i}).then(function (res){ setward19(res.data) }).catch(function (error) {  });} 
function grab_c20(i) { axios.post("https://zmdb.onrender.com/capitalprojects/gc",{constapproival:i}).then(function (res){ setward20(res.data) }).catch(function (error) {  });} 
function grab_c21(i) { axios.post("https://zmdb.onrender.com/feedproductionreport/gc",{constapproival:i}).then(function (res){ setward21(res.data) }).catch(function (error) {  });} 


 function gc_multiplex(i) { 
  grab_c1(i)
  grab_c2(i)
  grab_c3(i)
  grab_c4(i)
  grab_c5(i)
  grab_c6(i)
  grab_c7(i)
  grab_c8(i)
  grab_c9(i)
  grab_c10(i)
  grab_c11(i)
  grab_c12(i)
  grab_c13(i)
  grab_c14(i)
  grab_c15(i)
  grab_c16(i)
  grab_c17(i)
  grab_c18(i)
  grab_c19(i)
  grab_c20(i)
  grab_c21(i) 
  }




 //---------------------->>>>>>>>>>>>>>>>>>>> ward <<<<<<<<<<<<<<<<<<<<<<<<---------------------------

function grab_w1(i) { axios.post("https://zmdb.onrender.com/vacineproduction/ward",{wardapproival:i}).then(function (res){ setward1(res.data) }).catch(function (error) {  });}
function grab_w2(i) { axios.post("https://zmdb.onrender.com/animalhealth/ward",{wardapproival:i}).then(function (res){ setward2(res.data) }).catch(function (error) {  });}
function grab_w3(i) { axios.post("https://zmdb.onrender.com/livestockpopulation/ward",{wardapproival:i}).then(function (res){ setward3(res.data) }).catch(function (error) {  });}
function grab_w4(i) { axios.post("https://zmdb.onrender.com/stockingandrestocking/ward",{wardapproival:i}).then(function (res){ setward4(res.data) }).catch(function (error) {  });}
function grab_w5(i) { axios.post("https://zmdb.onrender.com/milkproduction/ward",{wardapproival:i}).then(function (res){ setward5(res.data) }).catch(function (error) {  });}
function grab_w6(i) { axios.post("https://zmdb.onrender.com/livestockutrition/ward",{wardapproival:i}).then(function (res){ setward6(res.data) }).catch(function (error) {  });}
function grab_w7(i) { axios.post("https://zmdb.onrender.com/probypro/ward",{wardapproival:i}).then(function (res){ setward7(res.data) }).catch(function (error) {  });}
function grab_w8(i) { axios.post("https://zmdb.onrender.com/climatechange/ward",{wardapproival:i}).then(function (res){ setward8(res.data) }).catch(function (error) {  });}
function grab_w9(i) { axios.post("https://zmdb.onrender.com/researchconducted/ward",{wardapproival:i}).then(function (res){ setward9(res.data) }).catch(function (error) {  });}
function grab_w10(i) { axios.post("https://zmdb.onrender.com/infrastructure/ward",{wardapproival:i}).then(function (res){ setward10(res.data) }).catch(function (error) {  });}
function grab_w11(i) { axios.post("https://zmdb.onrender.com/extensionandadvisory/ward",{wardapproival:i}).then(function (res){ setward11(res.data) }).catch(function (error) {  });}
function grab_w12(i) { axios.post("https://zmdb.onrender.com/aquaculturedata/ward",{wardapproival:i}).then(function (res){ setward12(res.data) }).catch(function (error) {  });}
function grab_w13(i) { axios.post("https://zmdb.onrender.com/hatcheryinfo/ward",{wardapproival:i}).then(function (res){ setward13(res.data) }).catch(function (error) {  });}
function grab_w14(i) { axios.post("https://zmdb.onrender.com/capturefishr/ward",{wardapproival:i}).then(function (res){ setward14(res.data) }).catch(function (error) {  });}
function grab_w15(i) { axios.post("https://zmdb.onrender.com/kapentacatch/ward",{wardapproival:i}).then(function (res){ setward15(res.data) }).catch(function (error) {  });}
function grab_w16(i) { axios.post("https://zmdb.onrender.com/retailmarketdata/ward",{wardapproival:i}).then(function (res){ setward16(res.data) }).catch(function (error) {  });} 
function grab_w17(i) { axios.post("https://zmdb.onrender.com/humannutrition/ward",{wardapproival:i}).then(function (res){ setward17(res.data) }).catch(function (error) {  });}
function grab_w18(i) { axios.post("https://zmdb.onrender.com/staffing/ward",{wardapproival:i}).then(function (res){ setward18(res.data) }).catch(function (error) {  });}
function grab_w19(i) { axios.post("https://zmdb.onrender.com/transport/ward",{wardapproival:i}).then(function (res){ setward19(res.data) }).catch(function (error) {  });}
function grab_w20(i) { axios.post("https://zmdb.onrender.com/capitalprojects/ward",{wardapproival:i}).then(function (res){ setward20(res.data) }).catch(function (error) {  });}
function grab_w21(i) { axios.post("https://zmdb.onrender.com/feedproductionreport/ward",{wardapproival:i}).then(function (res){ setward21(res.data) }).catch(function (error) {  });}


 function g_multiplex(i) { 
  grab_w1(i)
  grab_w2(i)
  grab_w3(i)
  grab_w4(i)
  grab_w5(i)
  grab_w6(i)
  grab_w7(i)
  grab_w8(i)
  grab_w9(i)
  grab_w10(i)
  grab_w11(i)
  grab_w12(i)
  grab_w13(i)
  grab_w14(i)
  grab_w15(i)
  grab_w16(i)
  grab_w17(i)
  grab_w18(i)
  grab_w19(i)
  grab_w20(i)
  grab_w21(i)
  }




  
  const [Vaccinx, setVaccinx] = useState(0)
  const [Animalx, setAnimalx] = useState(0)
  const [Aquatix, setAquatix] = useState(0)	
  const [Livestx, setLivestx] = useState(0)	
  const [Stockix, setStockix] = useState(0)
  const [Milkprx, setMilkprx] = useState(0)
  const [Livesxx, setLivesxx] = useState(0)
  const [Producx, setProducx] = useState(0)	
  const [Climatx, setClimatx] = useState(0)
  const [Researx, setResearx] = useState(0)
  const [Infrasx, setInfrasx] = useState(0)
  const [Extensx, setExtensx] = useState(0)
  const [Aquacux, setAquacux] = useState(0)
  const [Hatchex, setHatchex] = useState(0)
  const [Capturx, setCapturx] = useState(0)
  const [Kapentx, setKapentx] = useState(0)
  const [Retailx, setRetailx] = useState(0)
  const [HumanNx, setHumanNx] = useState(0)
  const [Staffix, setStaffix] = useState(0)
  const [Transpx, setTranspx] = useState(0)
  const [Capitax, setCapitax] = useState(0)
  const [stockfx, setstockfx] = useState(0)
  
     function g_Vaccinx(i) { axios.post("https://zmdb.onrender.com/vacineproduction/find_w_len",i).then(function (res){ setVaccinx(res.data)}).catch(function (error) {  }); }
     function g_Animalx(i) { axios.post("https://zmdb.onrender.com/animalhealth/find_w_len",i).then(function (res){ setAnimalx(res.data)}).catch(function (error) {  }); }
     function g_Aquatix(i) { axios.post("https://zmdb.onrender.com/null/find_w_len",i).then(function (res){ setAquatix(res.data)}).catch(function (error) {  }); }
     function g_Livestx(i) { axios.post("https://zmdb.onrender.com/livestockpopulation/find_w_len",i).then(function (res){ setLivestx(res.data)}).catch(function (error) {  }); }
     function g_Stockix(i) { axios.post("https://zmdb.onrender.com/stockingandrestocking/find_w_len",i).then(function (res){ setStockix(res.data)}).catch(function (error) {  }); }
     function g_Milkprx(i) { axios.post("https://zmdb.onrender.com/milkproduction/find_w_len",i).then(function (res){ setMilkprx(res.data)}).catch(function (error) {  }); }
     function g_Livesxx(i) { axios.post("https://zmdb.onrender.com/livestockutrition/find_w_len",i).then(function (res){ setLivesxx(res.data)}).catch(function (error) {  }); }
     function g_Producx(i) { axios.post("https://zmdb.onrender.com/probypro/find_w_len",i).then(function (res){ setProducx(res.data)}).catch(function (error) {  }); }
     function g_Climatx(i) { axios.post("https://zmdb.onrender.com/climatechange/find_w_len",i).then(function (res){ setClimatx(res.data)}).catch(function (error) {  }); }
     function g_Researx(i) { axios.post("https://zmdb.onrender.com/researchconducted/find_w_len",i).then(function (res){ setResearx(res.data)}).catch(function (error) {  }); }
     function g_Infrasx(i) { axios.post("https://zmdb.onrender.com/infrastructure/find_w_len",i).then(function (res){ setInfrasx(res.data)}).catch(function (error) {  }); }
     function g_Extensx(i) { axios.post("https://zmdb.onrender.com/extensionandadvisory/find_w_len",i).then(function (res){ setExtensx(res.data)}).catch(function (error) {  }); }
     function g_Aquacux(i) { axios.post("https://zmdb.onrender.com/aquaculturedata/find_w_len",i).then(function (res){ setAquacux(res.data)}).catch(function (error) {  }); }
     function g_Hatchex(i) { axios.post("https://zmdb.onrender.com/hatcheryinfo/find_w_len",i).then(function (res){ setHatchex(res.data)}).catch(function (error) {  }); }
     function g_Capturx(i) { axios.post("https://zmdb.onrender.com/capturefishr/find_w_len",i).then(function (res){ setCapturx(res.data)}).catch(function (error) {  }); }
     function g_Kapentx(i) { axios.post("https://zmdb.onrender.com/kapentacatch/find_w_len",i).then(function (res){ setKapentx(res.data)}).catch(function (error) {  }); }
     function g_Retailx(i) { axios.post("https://zmdb.onrender.com/retailmarketdata/find_w_len",i).then(function (res){ setRetailx(res.data)}).catch(function (error) {  }); }
     function g_HumanNx(i) { axios.post("https://zmdb.onrender.com/humannutrition/find_w_len",i).then(function (res){ setHumanNx(res.data)}).catch(function (error) {  }); }
     function g_Staffix(i) { axios.post("https://zmdb.onrender.com/staffing/find_w_len",i).then(function (res){ setStaffix(res.data)}).catch(function (error) {  }); }
     function g_Transpx(i) { axios.post("https://zmdb.onrender.com/transport/find_w_len",i).then(function (res){ setTranspx(res.data)}).catch(function (error) {  }); }
     function g_Capitax(i) { axios.post("https://zmdb.onrender.com/capitalprojects/find_w_len",i).then(function (res){ setCapitax(res.data)}).catch(function (error) {  }); }
     function g_stockfx(i) { axios.post("https://zmdb.onrender.com/feedproductionreport/find_w_len",i).then(function (res){ setstockfx(res.data)}).catch(function (error) {  }); }
  
  
  const topos = Vaccinx+Animalx+Aquatix+Livestx+Stockix+Milkprx+Livesxx+Producx+Climatx+Researx+Infrasx+Extensx+Aquacux+Hatchex+Capturx+Kapentx+Retailx+HumanNx+Staffix+Transpx+Capitax+stockfx
  
  function grab_all_w(i) {
      g_Vaccinx(i);g_Animalx(i);g_Aquatix(i);g_Livestx(i);g_Stockix(i);g_Milkprx(i);g_Livesxx(i);g_Producx(i);g_Climatx(i);g_Researx(i);g_Infrasx(i);
      g_Extensx(i);g_Aquacux(i);g_Hatchex(i);g_Capturx(i);g_Kapentx(i);g_Retailx(i);g_HumanNx(i);g_Staffix(i);g_Transpx(i);g_Capitax(i);g_stockf()
     }


       
     function up_Vac(i) { axios.post("https://zmdb.onrender.com/vacineproduction/up2",i).then(function (res){  }).catch(function (error) {  }); }
     function up_Ani(i) { axios.post("https://zmdb.onrender.com/animalhealth/up2",i).then(function (res){   }).catch(function (error) {  }); }
     function up_Aqu(i) { axios.post("https://zmdb.onrender.com/aquaticanimalhealth/up2",i).then(function (res){   }).catch(function (error) {  }); }
     function up_Liv(i) { axios.post("https://zmdb.onrender.com/livestockpopulation/up2",i).then(function (res){   }).catch(function (error) {  }); }
     function up_Sto(i) { axios.post("https://zmdb.onrender.com/stockingandrestocking/up2",i).then(function (res){   }).catch(function (error) {  }); }
     function up_Mil(i) { axios.post("https://zmdb.onrender.com/milkproduction/up2",i).then(function (res){   }).catch(function (error) {  }); }
     function up_Lsv(i) { axios.post("https://zmdb.onrender.com/livestockutrition/up2",i).then(function (res){   }).catch(function (error) {  }); }
     function up_Pro(i) { axios.post("https://zmdb.onrender.com/probypro/up2",i).then(function (res){   }).catch(function (error) {  }); }
     function up_Cli(i) { axios.post("https://zmdb.onrender.com/climatechange/up2",i).then(function (res){   }).catch(function (error) {  }); }
     function up_Res(i) { axios.post("https://zmdb.onrender.com/researchconducted/up2",i).then(function (res){   }).catch(function (error) {  }); }
     function up_Inf(i) { axios.post("https://zmdb.onrender.com/infrastructure/up2",i).then(function (res){   }).catch(function (error) {  }); }
     function up_Ext(i) { axios.post("https://zmdb.onrender.com/extensionandadvisory/up2",i).then(function (res){  }).catch(function (error) {  }); }
     function up_Aqu(i) { axios.post("https://zmdb.onrender.com/aquaculturedata/up2",i).then(function (res){   }).catch(function (error) {  }); }
     function up_Hat(i) { axios.post("https://zmdb.onrender.com/hatcheryinfo/up2",i).then(function (res){   }).catch(function (error) {  }); }
     function up_Cap(i) { axios.post("https://zmdb.onrender.com/capturefishr/up2",i).then(function (res){   }).catch(function (error) {  }); }
     function up_Kap(i) { axios.post("https://zmdb.onrender.com/kapentacatch/up2",i).then(function (res){   }).catch(function (error) {  }); }
     function up_Ret(i) { axios.post("https://zmdb.onrender.com/retailmarketdata/up2",i).then(function (res){   }).catch(function (error) {  }); }
     function up_Hum(i) { axios.post("https://zmdb.onrender.com/humannutrition/up2",i).then(function (res){   }).catch(function (error) {  }); }
     function up_Sta(i) { axios.post("https://zmdb.onrender.com/staffing/up2",i).then(function (res){   }).catch(function (error) {  }); }
     function up_Tra(i) { axios.post("https://zmdb.onrender.com/transport/up2",i).then(function (res){   }).catch(function (error) {  }); }
     function up_Cap(i) { axios.post("https://zmdb.onrender.com/capitalprojects/up2",i).then(function (res){   }).catch(function (error) {  }); }
     function up_sto(i) { axios.post("https://zmdb.onrender.com/feedproductionreport/up2",i).then(function (res){   }).catch(function (error) {  }); }
  

  function up_all(i) {up_Vac(i);up_Ani(i);up_Aqu(i);up_Liv(i);up_Sto(i);up_Mil(i);up_Lsv(i);up_Pro(i);up_Cli(i);up_Res(i);
    up_Inf(i);up_Ext(i);up_Aqu(i);up_Hat(i);up_Cap(i);up_Kap(i);up_Ret(i);up_Hum(i);up_Sta(i);up_Tra(i);up_Cap(i);up_sto(i)
     }

  
const [count, setcount] = useState("0")

function rm(i,p) {
  return({
  ...i,
  ...p,
}
  )
}

//--------------------------------------------------------
function ap_p(i) {
  
const mpod = {
		func: "p1",
    Provienceapproval:myzone,
    p_Admin:my_e,
    D_Admin:i.D_Admin
}

   up_all(mpod);
  axios.post("https://zmdb.onrender.com/appr/del",{_id:i._id})
  .then(function (res){ _apl_p(i);grab_p(myzone) })
  .catch(function (error) {  });
    
//--------------------------------------------------------
   } 
function ap_d(i) {
const mpod = {
	func: "p2",
  distapproval:myzone,
  D_Admin:my_e,
  C_Admin:i.C_Admin
}

const pod = {
		Provienceapproval: i.Province,
		distapproval: "",
		constapproival: "",
		wardapproival: "",
		D_Admin: my_e
	}
    
   setpopi(4);
   up_all(mpod);
   axios.post("https://zmdb.onrender.com/appr/up",rm(i,pod))
   .then(function (res){ _apl_d(i);grab_d(myzone) })
   .catch(function (error) {  });
   } 
//--------------------------------------------------------
function ap_c(i) {
const mpod = {
	func: "p3",
  constapproival:myzone,
  C_Admin:my_e,
  W_Admin:i.W_Admin
}

const pod = {
		distapproval: i.District,
		constapproival: "",
		wardapproival: "",
		C_Admin: my_e
	}
    
   setpopi(4);
   up_all(mpod);
   axios.post("https://zmdb.onrender.com/appr/up",rm(i,pod))
   .then(function (res){ _apl_c(i);grab_c(myzone) })
   .catch(function (error) {  });
   } 
 
//--------------------------------------------------------
//--------------------------------------------------------



//--------------------------------------------------------
//--------------------------------------------------------


   function _apl_p(i) {
    const itr = {
      Provienceapproval:"Provienceapproval",
      from:i.email,
      admin:my_e,
      count:1,
      fullDate:"fullDate",
      id:Codegen()
    }

    setpopi(0)
    axios.post("https://zmdb.onrender.com/apl/find",{admin:my_e})
    .then(function (res){ if(JSON.stringify(res.data)==="[]"){ apladd(itr) }else{ 
       aplup(itr);setpopi(0) } })
    .catch(function (error) {  });
   }

//--------------------------------------------------------

   function _apl_d(i) {
    const itr = {
      distapproval:"distapproval",
      from:i.email,
      admin:my_e,
      count:1,
      fullDate:"fullDate",
      id:Codegen()
    }

    setpopi(0)
    axios.post("https://zmdb.onrender.com/apl/find",{admin:my_e})
    .then(function (res){ if(JSON.stringify(res.data)==="[]"){ apladd(itr) }else{
       aplup(itr);setpopi(0) } })
    .catch(function (error) {  });
   }

//--------------------------------------------------------

   function _apl_c(i) {
    const itr = {
      constapproival:"constapproival",
      from:i.email,
      admin:my_e,
      count:1,
      fullDate:"fullDate",
      id:Codegen()
    }

    setpopi(0)
    axios.post("https://zmdb.onrender.com/apl/find",{admin:my_e})
    .then(function (res){ if(JSON.stringify(res.data)==="[]"){ apladd(itr)}else{ 
       aplup( itr,res.data.find(i=> i.admin === us1.current.value).count );setpopi(0) } })
    .catch(function (error) {  });
   }

//--------------------------------------------------------
  function aplup(i,x) {
 
    const qr = {
      ...i,count:parseInt(x)+1,
    }
    
    axios.post("https://zmdb.onrender.com/apl/up",qr)
    .then(function (res){ setpopi(0);grab_c();grab_d();grab_p() })
    .catch(function (error) {  });
  }
  function apladd(i) {
    axios.post("https://zmdb.onrender.com/apl/add",i)
    .then(function (res){ setpopi(0)  })
    .catch(function (error) {  });
  }

//--------------------------------------------------------

function gr_count(i) {
    axios.post("https://zmdb.onrender.com/apl/find",{admin:i})
    .then(function (res){ setcount(res.data.find(i=> i.admin === us1.current.value).count ) })
    .catch(function (error) {  });
}

//-------------------------------------------------------- 



  

  function ars(i) {
    if(i>1){return("s")}else{return("")}
  }
  
  function post_time(i) {
    const diff_sec = Math.ceil(i/(1000)) 
    const diff_min = Math.ceil(i/(1000*60)) 
    const diff_hours = Math.ceil(i/(1000*60*60)) 
    const diff_days = Math.ceil(i/(1000*60*60*24))
    const diff_month = Math.ceil(i/(1000*60*60*24*30.4167))
    const diff_years = Math.ceil(i/(1000*60*60*24*365))
    
    if(diff_sec < 60 ){ return( "  "+ "Just" +"  "+ "now") }else
    if(diff_min < 60 ){ return(diff_min +"  "+ "min"+ars(diff_min) +"  "+ "ago") }else
    if(diff_hours < 24 ){ return(diff_hours +"  "+ "hour"+ars(diff_years) +"  "+ "ago") }else
    if(diff_days < 30.4167 ){ return(diff_days +"  "+ "day"+ars(diff_years) +"  "+ "ago") }else
    if(diff_month < 12 ){ return(diff_month +"  "+ "months"+ars(diff_years) +"  "+ "ago") }else{return(diff_years + "year"+ ars(diff_years) + "ago")}
 
  }

function mongo_time(i) {
    const mongomili = new Date(i.toString())
 const time_test = new Date()
    return( post_time(time_test - new Date( i )) )
  }



function run_ga(i) { if(gs === i){return({display:"block"})}else{return({display:"none"})} }
function rgas(i) { if(gs === i){return("base_item")}else{return("base_item2")} }


function loin() {
  setmy_e(us1.current.value)
  axios.post("https://zmdb.onrender.com/user/find",{email:us1.current.value})
  .then(function (res){ if(JSON.stringify(res.data)==="[]"){ 
    _msg("incorrect username or password")
}else if( res.data.find(i=> i.status !== "active") ){ _msg("This account is suspended and cannot be used") }  
else if( res.data.some(i=> i.role === "P_ADMMIN" )||res.data.some(i=> i.role === "D_ADMMIN" )||
res.data.some(i=> i.role === "C_ADMMIN" ) ||res.data.some(i=> i.role === "W_ADMMIN" ) ){
  gr_count(us1.current.value)
   setscr(4);setpull_m(0);setpopi(0);setsub_scr(33);getregion() 
   set_hi(upload);setmenu("Uploads");grab_all_w({W_Admin:us1.current.value})
   //if(res.data.some(i=> i.role === "P_ADMMIN" )){setgs("P_ADMMIN");grab_p(res.data.find(i=> i.email === us1.current.value).Province );setusemi( res.data.find(i=> i.email === us1.current.value).Province )}
   //else if (res.data.some(i=> i.role === "D_ADMMIN" )){setgs("D_ADMMIN");grab_d( res.data.find(i=> i.email === us1.current.value).District );setusemi( res.data.find(i=> i.email === us1.current.value).District )}
   //else if (res.data.some(i=> i.role === "C_ADMMIN" )){setgs("C_ADMMIN");grab_c( res.data.find(i=> i.email === us1.current.value).Cons );setusemi( res.data.find(i=> i.email === us1.current.value).Cons )}
   if( res.data.some(i=> i.role === "P_ADMMIN" )) {setgs("P_ADMMIN");setc_temp( res.data.find(i=> i.email === us1.current.value).Province );gp_multiplex(res.data.find(i=> i.email === us1.current.value).Province );setusemi(res.data.find(i=> i.email === us1.current.value).Province )}
   else if (res.data.some(i=> i.role === "D_ADMMIN" )) {setgs("D_ADMMIN");setc_temp( res.data.find(i=> i.email === us1.current.value).District );gd_multiplex(res.data.find(i=> i.email === us1.current.value).District );setusemi(res.data.find(i=> i.email === us1.current.value).District)}
   else if (res.data.some(i=> i.role === "C_ADMMIN" )) {setgs("C_ADMMIN");setc_temp( res.data.find(i=> i.email === us1.current.value).Cons );gc_multiplex(res.data.find(i=> i.email === us1.current.value).Cons );setusemi(res.data.find(i=> i.email === us1.current.value).Cons)}
   else{  setgs("W_ADMMIN");setc_temp( res.data.find(i=> i.email === us1.current.value).w );g_multiplex(res.data.find(i=> i.email === us1.current.value).w );setusemi(res.data.find(i=> i.email === us1.current.value).w) }
  
 }else
  
  if(res.data.some(i=> i.Password === ps1.current.value)){g_staff();gall();setme(res.data[0]);setmenu("Dashboard");set_hi(dashboard2); 
    setpopi(0);setscr(2);setpass("");ps1.current.value="";setpull_m(0);setsub_scr(44)}else{ 
    setpopi(0);_msg("Invalid username or passwoard ");setpass("");pass.value=""
  } 

})
  .catch(function (error) {  });
 }


 function run_module(i) {
  setpull_m(2);setsubscr(i);
}

function open_grab() {
   if(gs === "P_ADMMIN"){setgs("P_ADMMIN");gp_multiplex(usemi) }
   else if (gs === "D_ADMMIN" ){setgs("D_ADMMIN");gd_multiplex( usemi) }
   else if (gs === "C_ADMMIN" ){setgs("C_ADMMIN");gc_multiplex( usemi) }
   else{ g_multiplex(usemi) }
}

 
function run_color(i) { 
  if(i==="1"){return({backgroundColor:"rgba(41, 209, 15, 0.915)"})}
  if(i==="2"){return({backgroundColor:"rgb(246, 198, 67)"})}
  if(i==="3"){return({backgroundColor:"rgb(255, 145, 0)"})}
  if(i==="4"){return({backgroundColor:"red"})}
 }



 function umss(i) { if(sub_scr===i){return({backgroundColor:"rgb(221, 221, 221)",borderRadius:"10px"})}else{return({bborderRadius:"10px"})} }

 function c_newuser() {
  r_fillname.current.value = ""
  r_contact.current.value = ""
  r_email.current.value = ""
  r_password.current.value = ""
 }

 function sdkm() {
  setfullname("")
  setcontact("")
  setemail("")
  setpassword("")
  setuserrole("")
 }

 const newuserx = {
  fullname:fullname,
  Contact:contact,
  email:email,
  Password:password,
  role:userrole,
 }

function varData() {
  const o2 = livesData.map(bill => parseInt(bill.Pigs) ).reduce((acc, amount) => acc + parseInt(amount)) 
  if(livesData === JSON.stringify("[]")){
    return (o2) }else{ return(0) }
}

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
 
function Dv(i) {
  if(JSON.stringify(i) === "null"){return 0}else{return i}
}
//Dv(lsp)+Dv(lsp1)+Dv(lsp2)+Dv(lsp3)+Dv(lsp4)+Dv(lsp5)+Dv(lsp6)+Dv(lsp7)+Dv(lsp8)+Dv(lsp9)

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

//-----------------------------------------------------------------



const _nlsc = ainsData.reduce(function(_this, val) {
  return _this + _perc(val.Status)
}, 0);


const nlsc = ainsData.reduce(function(_this, val) {
  return _this + perc(val.Status)
}, 0);

//-----------------------------------------------------------------


const _bcsX = bcsDtata.reduce(function(_this, val) {
  return _this + _perc(val.Status)
}, 0);

const bcsX = bcsDtata.reduce(function(_this, val) {
  return _this + perc(val.Status)
}, 0);



function newuser() {
  axios.post("https://zmdb.onrender.com/user/add",newuserx)
  .then(function (res){ setuserpop(1);c_newuser();sdkm() })
  .catch(function (error) {  });
 } 
 
function getoutbrake() {
  axios.post("https://zmdb.onrender.com/outbreak/")
  .then(function (res){ setoutbreakData(res.data) })
  .catch(function (error) {  });
 } 
 
 
function getsetlivesData() {
  axios.post("https://zmdb.onrender.com/livestockpopulation/")
  .then(function (res){ setlivesData(res.data) })
  .catch(function (error) {  });
 } 
 function getresachData() {
   axios.post("https://zmdb.onrender.com/researchconducted/")
   .then(function (res){ setresachData(res.data) })
   .catch(function (error) {  });
  }
  function getaquaData() {
    axios.post("https://zmdb.onrender.com/aquaculture/")
    .then(function (res){ setaquaDta(res.data) })
    .catch(function (error) {  });
   }
   
  function getaquaData() {
    axios.post("https://zmdb.onrender.com/aquaculture/")
    .then(function (res){ setaquaDta(res.data) })
    .catch(function (error) {  });
   }

   function getainsData() {
    axios.post("https://zmdb.onrender.com/artificialinsemination/")
    .then(function (res){ setainsData(res.data) })
    .catch(function (error) {  });
   }
   
   function livesrvData() {
    axios.post("https://zmdb.onrender.com/livestockservice/")
    .then(function (res){ setlsvdata(res.data) })
    .catch(function (error) {  });
   }
 
   function bcsData() {
    axios.post("https://zmdb.onrender.com/breedingcentre/")
    .then(function (res){ setlsvdata(res.data) })
    .catch(function (error) {  });
   }
 
   function getuser() {
    axios.post("https://zmdb.onrender.com/user/")
    .then(function (res){ setuserData(res.data);setpopi(0) })
    .catch(function (error) {  });
   }


   
function deletuser(i) {
  axios.post("https://zmdb.onrender.com/user/del",{_id:i})
  .then(function (res){ _msg("User Removed");setuserData(_usrlocal())})
  .catch(function (error) {  });
 } 
 
function updateuser(i) {
  axios.post("https://zmdb.onrender.com/user/up",{_id:i})
  .then(function (res){ _msg("User Removed");setuserData(_usrlocal())})
  .catch(function (error) {  });
 } 

 
function getregion() {
 axios.post("https://zmdb.onrender.com/user/")
 .then(function (res){ setuserData(res.data);setpopi(0) })
 .catch(function (error) {  });
}

 

   function _log() {
    socket.emit("remote",{
      username:email,
      password:password,
      sys:"log"
    })
   }

 


 function skipchild(e) {
  if(e.nativeEvent) {
    e.nativeEvent.preventDefault();
    e.nativeEvent.stopPropagation();
  }else
  e.preventDefault();
  e.stopPropagation();
}

function suspend(i) {

  const susu = {

    Province:i.Province,
    District:i.District,
    Cons:i.Cons,
    w:i.w,
    fullname:i.fullname,
    Contact:i.Contact,
    email:i.email,
    Password:i.Password,
    role:i.role,
    level:i.level,
    status:"suspended",
    module1:i.module1,
    module2:i.module2,
    module3:i.module3,
    module4:i.module4,
    module5:i.module5,
    module6:i.module6,
    module7:i.module7,
    module8:i.module8,
    module9:i.module9,
    module10:i.module10,
    module11:i.module11,
    module12:i.module12,
    module13:i.module13,
    module14:i.module14,
    module15:i.module15,
    module16:i.module16,
    module17:i.module17,
    module18:i.module18,
    module19:i.module19,
    module20:i.module20,
    module21:i.module21,
    module22:i.module22,
    id:i.id,
    _id:i._id

   } 


  axios.post("https://zmdb.onrender.com/user/up",susu)
  .then(function (res){ getuser(); })
  .catch(function (error) {  });
 } 

function un_suspend(i) {

  const susu = {
    Province:i.Province,
    District:i.District,
    Cons:i.Cons,
    w:i.w,
    fullname:i.fullname,
    Contact:i.Contact,
    email:i.email,
    Password:i.Password,
    role:i.role,
    level:i.level,
    status:"active",
    module1:i.module1,
    module2:i.module2,
    module3:i.module3,
    module4:i.module4,
    module5:i.module5,
    module6:i.module6,
    module7:i.module7,
    module8:i.module8,
    module9:i.module9,
    module10:i.module10,
    module11:i.module11,
    module12:i.module12,
    module13:i.module13,
    module14:i.module14,
    module15:i.module15,
    module16:i.module16,
    module17:i.module17,
    module18:i.module18,
    module19:i.module19,
    module20:i.module20,
    module21:i.module21,
    module22:i.module22,
    id:i.id,
    _id:i._id

   } 


  axios.post("https://zmdb.onrender.com/user/up",susu)
  .then(function (res){ getuser() })
  .catch(function (error) {  });
 } 
 
function _pull_menu() {if(pull===1){return({display:'block'})}else{return({display:'none'})}}
function _pop(i) {if(pop===i){return({display:'block'})}else{return({display:'none'})}}
function runpull() { if(pull===0){setpull_m(1)}else{setpull_m(0)} }
function _popi(i) {if(popi==i){return({display:'block'})}else{return({display:'none'})}}
function _msg(i) { setmsg(i); setpopi(2) }
function _option(i) { setmsg(i); setpopi(3) }

function _findex(x) { return(userData.findIndex(i=> i._id === x )) }
function dindex(i) {if(sindex===i){return({display:'block'})}else{return({display:'none'})}}
function mod(i) {if(modst===i){return({display:'block'})}else{return({display:'none'})}}
function rundex(i) { if(sindex==="0"){setsindex(i)}else{setsindex("0")} }
function reme(i) { if(modst===i){setmodst(0)}else{setmodst(i)} }
function runupop(i) { if(userpop===0){setuserpop(1)}else{setuserpop(0)} }


function _usrlocal() { return(userData.filter(x=> x._id !=uniid) ) }
function _active() { return(userData.filter(x=> x.status !="Suspended") ) }
function mg(i) {if(i===1){return(<div id="m_g" ></div>)}else{return(<div id="m_r" ></div>)}}
function mo(i) {if(i===1){return(<div id="m_o" ></div>)}else{return(<div id="m_o" ></div>)}}


function np(i) { if( JSON.stringify(parseInt(i)) === "null" ){return(0)}else{return(parseInt(i))} }


function Modulereport(mr) {
  return(
   <tr id="hover_c" onClick={e=> setsindex("0")}>
    
     <td id="t1">{mr}</td>
     <td id="t3"> 10</td>
     <td id="t1"><div id="row_div" >
     <div id="table_icon" style={mod(1)} ><img id="img" alt="img" src={edit} /></div>
     <div id="table_icon" style={mod(2)}  ><img id="img" alt="img" src={block} /></div>
     <div id="table_icon" style={mod(3)}  ><img id="img" alt="img" src={remove} /></div>
      <div id="table_icon"  ><img id="img" alt="img" src={menuv} />
    
    <div id="set_menu_min" style={{display:"none"}} >
    <div style={{height:"5px"}} ></div>
    <div id="si_mini" ><div id="set_icon_mini" ><img id="img" alt="img" src={edit} /></div><div id="mini_set_name"  >Edit User</div></div>
    <div id="si_mini" ><div id="set_icon_mini" ><img id="img" alt="img" src={block} /></div><div id="mini_set_name"  >Suspend User</div></div>
    <div id="si_mini" ><div id="set_icon_mini" ><img id="img" alt="img" src={remove} /></div><div id="mini_set_name"  >Delete User</div></div>
    </div>
     </div></div>
     </td>
   </tr>
   )
}

function tomc(i) {
  if(i == "true"){return 1}else{return 0}
}
function mocou() {

return tomc(me.module1)+tomc(me.module2)+tomc(me.module3)+tomc(me.module4)+tomc(me.module5)+tomc(me.module6)+tomc(me.module7)+tomc(me.module8)+tomc(me.module9)+tomc(me.module9)+tomc(me.module10)+tomc(me.module11)+tomc(me.module12)+tomc(me.module13)+tomc(me.module14)+tomc(me.module15)+tomc(me.module16)+tomc(me.module17)+tomc(me.module18)+tomc(me.module19)+tomc(me.module20)+tomc(me.module21)
     
}

function tc(i) {
  if(i == "true"){return "yes"}else{return "no"}
}

function Dashboardreport(mr,i,x) {
  return(
   <tr id="hover_c" onClick={e=> setsindex("0")}>
    
     <td id="t1">{mr}</td>
     <td id="th5">{tc(x)}</td>

   </tr>
   )
}

function an_count(mr,i,x) {
  return(
   <tr id="hover_c" onClick={e=> setsindex("0")}>
    
     <td id="t1">{mr}</td>
     <td id="th5">{x}</td>

   </tr>
   )
}


function ru_sus(i) { if(i.status==="active"){return(
    <div id="si_mini" onClick={e=>  {setpopi(4);suspend(i)} } ><div id="set_icon_mini" ><img id="img" alt="img" src={block} /></div><div id="mini_set_name"  >Suspend User</div></div>)}else{return(
    <div id="si_mini" onClick={e=>  {setpopi(4);un_suspend(i)} } ><div id="set_icon_mini" ><img id="img" alt="img" src={block} /></div><div id="mini_set_name"  >Unsuspend</div></div>)} }

//style={_popi(1)}



const [Coordinate, setCoordinate] = useState("None")

function get_geo() {
  if ("geolocation" in navigator) {
  /* geolocation is available */
  
  navigator.geolocation.getCurrentPosition(
    // Success callback function
    (position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;

      setCoordinate(`Latitude: ${lat}, Longitude: ${lng}`)
      alert(`Latitude: ${lat}, Longitude: ${lng}`);
      // You can now use lat and lng for your application
    },
    // Optional error callback function
    (error) => {
      switch(error.code) {
        case error.PERMISSION_DENIED:
          alert("User denied the request for Geolocation.");
          break;
        case error.POSITION_UNAVAILABLE:
          alert("Location information is unavailable.");
          break;
        case error.TIMEOUT:
          alert("The request to get user location timed out.");
          break;
        case error.UNKNOWN_ERROR:
          alert("An unknown error occurred.");
          break;
      }
    },
    // Optional options object
    {
      enableHighAccuracy: true, // Request the most accurate location possible
      timeout: 5000,            // Maximum time (ms) allowed to get the position
      maximumAge: 0             // Force a fresh request; don't use a cached position
    }
  );
} else {
  /* geolocation IS NOT available */
  alert("Geolocation is not supported by this Divice.");
}
}


function flt(i) { if(i === dim){return {display:"block"}}else{return {display:"none"}}  }



  return (
    <div id="max_main" >

      <div id="non_main" >
        <div id="screen_cent" >
        <div id="screencover" ><img alt="img" id="img" src={screenpc}  /></div>
        <div id="d_font" >Device not supported use PC or Tablet</div>
        </div>
      </div>  

    <div id="main" >


    <div id="back_blur"  style={_pop(1)} onClick={e=> setpop(0)} >
        <div id="pop"  >
        <div id="pop-X" style={{fontSize:"14px"}} >
        <div id="icon_x2" ><img alt="img" id="img" src={logout} /><span id="pophead" >{pophead}Sign Out</span></div>
          <center><div style={{marginBottom:"20px"}} >{popm}Are you sure you want to sign out?</div></center>
          <div id="hilo" ><div id="bt0" style={{width:"35%"}}  onClick={e=> setpop(0)} >{popr}</div> 
          <div id="bt0" style={{width:"35%"}} onClick={e=> setscr(1)} >{popl}Sign Out</div></div>
        </div></div>
        </div> 




        <div id="back_blur" style={_popi(1)} onClick={e=> {/*setpopi(0)*/}} >
                <div id="pop"   >
                <div id="pop-X" style={{fontSize:"14px"}} >
                <div id="icon_x2" >
                  <div id="spin" ><img  id="img" alt="img" src={loading}/></div>  <span id="pophead"  ><div style={{marginLeft:"10px"}} >Sending ...</div></span></div>
                  <center><div style={{marginBottom:"20px"}} >Please wait</div></center>
                </div></div>
        </div>


        <div id="back_blur" style={_popi(2)} onClick={e=> {/*setpopi(0)*/}} >
                <div id="pop"   >
                <div id="pop-X" style={{fontSize:"14px"}} >
                <div id="icon_x2" >
                  <div id="" ><img  id="img" alt="img" src={Notify}/></div>  <span id="pophead"  ><div style={{marginLeft:"10px"}} >Alert</div></span></div>
                  <center><div style={{marginBottom:"15px"}} >{msg}</div></center>
                  <center><button id="uni_btt" onClick={e=> setpopi(0)} >Ok</button></center>
                </div></div>
        </div>


        <div id="back_blur" style={_popi(3)} onClick={e=> {/*setpopi(0)*/}} >
                <div id="pop"   >
                <div id="pop-X" style={{fontSize:"14px"}} >
                <div id="icon_x2" >
                  <div id="" ><img  id="img" alt="img" src={Notify}/></div>  <span id="pophead"  ><div style={{marginLeft:"10px"}} >Alert</div></span></div>
                  <center><div style={{marginBottom:"15px"}} >{msg}</div></center>
                  <div id="spart" ><button id="uni_btt" onClick={e=> {deletuser(uniid);setpopi(0)}} >Yes</button><button id="uni_btt" onClick={e=> setpopi(0)} >No</button></div>
                </div></div>
        </div>
        
        <div id="back_blur" style={_popi(4)} onClick={e=> {/*setpopi(0)*/}} >
                <div id="pop"   >
                <div id="pop-X" style={{fontSize:"14px"}} >
                <div id="icon_x2" >
                  <div id="spin" ><img  id="img" alt="img" src={loading}/></div>  <span id="pophead"  ><div style={{marginLeft:"10px"}} >Processing...</div></span></div>
                  <center><div style={{marginBottom:"20px"}} >Please wait</div></center>
                </div></div>
        </div>


      
<div id="dash_header" style={_scrx()} > <div id="manu_btt" style={{display:"none"}} ><img id="img" alt="img" src={menu} /><div id="haedername" >ERM Admin</div></div>
        <div id="main_bar_icon" onClick={e=> runpull()} ><img id="img" alt="img" src={usr} /></div>
        <div id="main_bar_arrow"  onClick={e=> runpull()} ><img id="img" alt="img" src={arr} /></div>

        
        <div id="pull_down" style={_pull_menu()} >
          <div id="pdx" >
          <div id="pdl" ><img id="img" alt="img" src={user2} /></div>
          <div id="pdr" ><div id="pdu" >{u_fullname}</div> <div id="pdd" >My profile</div> </div>
          </div>
          <div id="linex" ></div>
          <div id="pdx" >
          <div id="pdl" ><img id="img" alt="img" src={help} /></div>
          <div id="pdr" ><div id="pdu" >Help</div> <div id="pdd" >User Guide</div> </div>
          </div>
          <div id="linex" ></div>
          <div id="pdx" >
          <div id="pdl" ><img id="img" alt="img" src={logout} /></div>
          <div id="pdr" onClick={e=> setpop(1)} ><div id="pdu" >Sign Out</div> <div id="pdd" >Exit profile</div> </div>
          </div>
        </div>
         </div>


      
      <div id="scr" style={_scr(1)} >
      <div id="Overcover_centralizer" style={_flashload(1)} >
        <div id="processing" >
          <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
          </div>
          </div>
       </div>


        <div id="left_pane" >

          
          <div id="login_logo" ><img id="img" alt="img" src={roz} /></div>
        <div id="login" >
        <div style={{height:"20px"}} ></div>
        <div id="inpthader" style={{paddingLeft:"20px"}} >Wellcome </div>
          <div id="h2" style={{paddingLeft:"20px"}} >Please Sign in</div>
          <div style={{height:"20px"}} ></div>
          <div id="inpt_w_h" >
            <div id="inpthader" >Email address</div>
            <div id="input_div" > <input id="unimput_p1" ref={us1} type='text' placeholder="Enter email address" /*onChange={e=> setuser(e.currentTarget.value)}*/ onKeyUp={e=> keypress(e)} />  </div>
          </div>
          <div id="inpt_w_h" >
            <div id="inpthader" >Password</div>
            <div id="input_div" > <input id="unimput_p2" ref={ps1} type="password" placeholder="Enter Password"  /*onChange={e=> setpass(e.currentTarget.value)}*/ onKeyUp={e=> keypress(e)} />  </div>
          </div>
          <div id="r_items" > <input type="checkbox" /> <span id="span_L" >Remember me</span> <span id="span_R" >I forgot my password</span></div>
          <div style={{height:"20px"}} ></div>
          <div id="unibtt" onClick={e=> liflet()/*_loging()*/} >Sign in</div>
          <div id="unibtt" style={{display:"none"}} onClick={e=> {setpopi(0);setscr(2);setpass("");setpull_m(0)}/*_loging()*/} >Rapid</div>
        </div>
        
        </div>

        <div id="right_pane" >
          <div id="zmfl" >MINISTRY OF FISHERIES AND LIVESTOCK</div>
          <div id="fish_img" ><img id="img" alt="img" src={fish} /></div>
        </div>
      </div>
      
      
  {/*--------------------------------------------------------------------------------------------------------------------*/}
      
      <div id="scr" style={_scr(3)} >
        
      <div id="Overcover_centralizer" style={_flashload(1)} >
        <div id="processing" >
          <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
          </div>
          </div>
       </div>
          
        <div id="sub_scr" >
      <div id="meanu_header" >
        <div id="header_logo" ><img  id="img" alt="img" src={_hi}/></div><div id="menu_name" >{menu}</div>
        </div>


  {/*----------------------------------____________________________________________---------------------------------------*/}

  
  <div id="main_scr" style={_mscr(22)} >
      <div id="Overcover_centralizer2" style={_flashload(1)} >
        <div id="processing" >
          <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
          </div>
          </div>
          </div>
    
    
<div id="set10" >

<div id="set_header" >
            <select  id="form_pulldown" >
            <option value="1st">Outbreak Report</option> 
            <option value="1st">Frame data</option> 
            <option value="1st">Aquaculture</option> 
            <option value="1st">Aquaculture 2</option> 
            <option value="1st">Record Of Landings</option> 
            <option value="1st">Record Of Fishing Units</option> 
            <option value="1st">Animal Health Surveillance</option> 
            <option value="1st">Feed Production Report</option> 
            <option value="1st">Feed Production Report</option> 
            <option value="1st">Poultry Production Report</option> 
            <option value="1st">Fisheries Statistical Report</option> 
            <option value="1st">Fisheries Statistical Report</option> 
            <option value="1st">Hatchery Production Report</option> 
            <option value="1st">Key Informant Questionnaire</option> 
            <option value="1st">Livestock Population</option> 
            <option value="1st">Breeding Centre Status </option> 
            <option value="1st">Stocking and restocking </option> 
            <option value="1st">Milk Collection Centres </option> 
            <option value="1st">Milk Processing Centre </option> 
            <option value="1st">Skins & hide rooms/facilities </option> 
            <option value="1st">Forage production </option> 
            <option value="1st">Pasture demonstration plot </option> 
            <option value="1st">Forage seed production </option> 
            <option value="1st">Climate change intervention </option> 
            <option value="1st">Research conducted </option> 
            <option value="1st">Artificial insemination </option> 
            <option value="1st">Livestock Service Centres </option> 
            <option value="1st">Co-partners and NGOs </option> 
            <option value="1st">Capital projects </option> 
            <option value="1st">Staffing </option> 
            <option value="1st">Community Livestock Facilitators </option> 
            <option value="1st">Transport </option> 
            </select ><div id="set_controls" >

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
     <th id="th5"><span id="th_space" >|</span> </th>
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
     <td id="t5"><button id="btt" >View more</button></td>
   </tr>
)}
   </table>
   </div>
 
</div>

  </div>








{/*----------____________________________________________-----------------------*/}


<div id="main_scr" style={_mscr(40)} >
      <div id="Overcover_centralizer2" style={_flashload(1)} >
        <div id="processing" >
          <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
          </div>
          </div>
          </div>

          
          <Usermangement/>
</div>

{/*----------_________________________________  Map   __________________________-----------------------*/}

<div id="main_scr" style={_mscr(14)} >
<Map setsub_scr={setsub_scr} setm_scr={setm_scr} m_scr={m_scr} grab_all={grab_all} />
</div>

{/*----------_________________________________  Uploads   __________________________-----------------------*/}


<div id="main_scr" style={_mscr(50)} >
   <Report setsub_scr={setsub_scr} setm_scr={setm_scr} m_scr={m_scr} 
   Vaccin={Vaccin} Animal={Animal} Aquati={Aquati} Livest={Livest} Stocki={Stocki} Milkpr={Milkpr} Livesx={Livesx} Produc={Produc} Climat={Climat} Resear={Resear} Infras={Infras} Extens={Extens} Aquacu={Aquacu} Hatche={Hatche} Captur={Captur} Kapent={Kapent} Retail={Retail} HumanN={HumanN} Staffi={Staffi} Transp={Transp} Capita={Capita} stockf />
 </div>

  {/*----------______________________    User Management   ______________________-----------------------*/}

<div id="main_scr" style={_mscr(51)} >
<Uploads />
</div>

{/*----------________________________  Analytics & Reports   ____________________-----------------------*/}


<div id="main_scr" style={_mscr(21)} >
      <div id="Overcover_centralizer2" style={_flashload(1)} >
        <div id="processing" >
          <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
          </div>
          </div>
          </div>
    
    
          <div id="base_item" >
           <div id="sub_base" >
             <div id="sub_head" >Total users</div>
             <div id="sub_skin" >{userData.length}</div>
           </div>
           <div id="base_side_line" ><div id="sideline_mini" ></div></div>
           <div id="sub_base" >
             <div id="sub_head" >Active users</div>
             <div id="sub_skin" >{ _active().length 
              }<spam id="mini_sub_skin" ></spam></div>
           </div>
           <div id="base_side_line" ><div id="sideline_mini" ></div></div>
           <div id="sub_base" >
             <div id="sub_head" >Reports</div>
             <div id="sub_skin" >0</div>
           </div>
           <div id="base_side_line" ><div id="sideline_mini" ></div></div>
           <div id="sub_base" >
             <div id="sub_head" >Roles and Permissions</div>
             <div id="sub_skin" >{userData.length}<spam id="mini_sub_skin" ></spam></div>
           </div>
           <div id="base_side_line" ><div id="sideline_mini" ></div></div>
           <div id="sub_base" >
             <div id="sub_head" >Account Suspension</div>
             <div id="sub_skin" >{((userData.length) - ( _active().length )).toFixed(0)}<spam id="mini_sub_skin" > </spam></div>
           </div>
          </div>



    <div style={_userpop(1)} >

<div id="set10" >
<div id="set_header" ><div id="set_head" > User Management </div><div id="set_controls" >
<div id="set_icon" onClick={e=> setuserpop(2)} ><img id="img" alt="img" src={add_icon} /></div>
<div id="set_icon" style={{display:"none"}} ><img id="img" alt="img" src={search} /></div>
<div id="set_icon" onClick={e=>  {setuserpop(3);setuserbtt(0);}}  ><img id="img" alt="img" src={edit} /></div>
<div id="set_icon" ><img id="img" alt="img" src={menuv} onClick={e=> _runuserbtt()} /></div>
<div id="set_menu" style={_userMenu()} >
  <div style={{height:"5px"}} ></div>
<div id="si_mini" onClick={e=> {setuserpop(2);setuserbtt(0);}} ><div id="set_icon_mini" ><img id="img" alt="img" src={add_icon} /></div><div id="mini_set_name"  >Add User</div></div>
<div id="si_mini" onClick={e=>  {reme(1);setuserbtt(0);}} ><div id="set_icon_mini" ><img id="img" alt="img" src={edit} /></div><div id="mini_set_name"  >Edit User</div></div>
<div id="si_mini" onClick={e=>  {reme(2);setuserbtt(0);}} ><div id="set_icon_mini" ><img id="img" alt="img" src={block} /></div><div id="mini_set_name"  >Suspend User</div></div>
</div>
 </div></div>

 <div id="set_head_base_line" ></div>

        <div id="Overcover_centralizer3" style={_flashload(1)} >
          <div id="processing" >
            <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
            </div>
            </div>
            </div>

 <div id="risk_table_fix" >
   <table id="table" >
   <tr>
     <th id="th1"><span id="th_space" ></span> Position</th>
     <th id="th3"><span id="th_space" >|</span> User</th>
     <th id="th4"><span id="th_space" >|</span> E-mail </th>
     <th id="th5"><span id="th_space" >|</span> Time Stamp</th>
     <th id="th1"><span id="th_space" >|</span> </th>
   </tr>
   </table>
 </div>

    <div id="risk_table_fix3" >
   <table id="table" >
 {userData.map(i=> 
   <tr id="hover_c" onClick={e=> setsindex("0")}>
     <td id="t1">{i.role}{}</td>
     <td id="t3">{i.fullname}</td>
     <td id="t4">{i.email}</td>
     <td id="t5">{i.status}</td>
     <td id="t1"><div id="row_div" >
     <div id="table_icon" style={mod(1)} onClick={e=> {reme(1); setuserpop(3);settuData(i) }} ><img id="img" alt="img" src={edit} /></div>
     <div id="table_icon" style={mod(2)} onClick={e=> {reme(2); setuserpop(4) }} ><img id="img" alt="img" src={block} /></div>
     <div id="table_icon" style={mod(3)} onClick={e=> {reme(3); setuserpop(5) }} ><img id="img" alt="img" src={remove} /></div>
      <div id="table_icon" onClick={e=> {rundex(_findex(i._id));skipchild(e)}} ><img id="img" alt="img" src={menuv} />
     
    <div id="set_menu_min" style={dindex(_findex(i._id))} >
    <div style={{height:"5px"}} ></div>
    <div id="si_mini" onClick={e=> {reme(2); setuserpop(3);settuData(i) }} ><div id="set_icon_mini" ><img id="img" alt="img" src={edit} /></div><div id="mini_set_name"  >Edit User</div></div>
    {ru_sus(i)}
    </div>
     </div></div>
     </td>
   </tr>
)}
   </table>
   </div>

     


 
</div>
</div>

<div style={_userpop(2)} >
<div id="set10" >
<div id="set_header" ><div id="set_iconX" onClick={e=> setuserpop(1)} ><img id="img" alt="img" src={backbt} />
</div><div id="set_head" > User Management </div><div id="set_controls" >

 </div></div>

 <div id="set_head_base_line" ></div>

        <div id="Overcover_centralizer3" style={_flashload(1)} >
          <div id="processing" >
            <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
            </div>
            </div>
            </div>
            
<Newuser setpopi={setpopi} _msg={_msg} getuser={getuser} setuserpop={setuserpop} />
</div>
</div>



<div style={_userpop(3)} >
<div id="set10" >
<div id="set_header" ><div id="set_iconX" onClick={e=> setuserpop(1)} ><img id="img" alt="img" src={backbt} />
</div><div id="set_head" > User Management </div><div id="set_controls" >

 </div></div>

 <div id="set_head_base_line" ></div>

        <div id="Overcover_centralizer3" style={_flashload(1)} >
          <div id="processing" >
            <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
            </div>
            </div>
            </div>
            
<Edituser setpopi={setpopi} getuser={getuser} tuData={tuData} setuserpop={setuserpop}  />

</div>
</div>

  </div>



        </div>
          

              {/*---------------------------------------------------  ADMIN  ----------------------------------------------------*/}


        <div id={slm} >
          
    
    
        <div id="menu_slide_controller" onClick={e=> "" /*_runslide()*/ } ><img  id="img" alt="img" src={slide_in}/></div>
            <div id="zifllogo" ><img  id="img" alt="img" src={roz}/></div>
    
            <div id="mc" style={umss(20)} onClick={e=> {setsub_scr(14); set_hi(analytics); setmenu("Analytics & Reports")} } ><div><div id="m_icon" ><img  id="img" alt="img" src={analytics}/></div> <div id={_dmc()}>Analytics & Reports</div></div></div>
            <div id="mc" style={umss(21)} onClick={e=> {setsub_scr(21); set_hi(useric); setmenu("User Management"); setuserpop(1)} } ><div><div id="m_icon" ><img  id="img" alt="img" src={useric}/></div> <div id={_dmc()}>User Management</div></div></div>
            <div id="mc" style={{display:"none"}} onClick={e=> {setsub_scr(22); set_hi(reporting); setmenu("Monitoring & Reporting") } } ><div><div id="m_icon" ><img  id="img" alt="img" src={reporting}/></div> <div id={_dmc()}>Monitoring & Reporting</div></div></div>
            <div id="mc" style={umss(23)} onChange={e=> {setsub_scr(23); set_hi(notification); setmenu("Notifications & Alerts") } } ><div><div id="m_icon" ><img  id="img" alt="img" src={notification} /></div> <div id={_dmc()} style={{color:"gray"}}>Notifications & Alerts</div></div></div>
            <div id={_sum(1)} style={{display:"none"}} >
            <div id="mc" style={umss(2)} onClick={e=> {setsub_scr(2);_mcr(1); set_hi(livestock); setmenu("Livestock Population")} } ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={livestock}/></div> <div id={_dmc()}>User Management</div></div></div>
            <div id="mc" style={umss(2.11)} onClick={e=> {setsub_scr(2.11);_mcr(1); set_hi(breeding); setmenu("Breeding Centre Status")} } ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={breeding}/></div> <div id={_dmc()}>Notifications & Alerts</div></div></div>
            <div id="mc" style={umss(2.12)} onClick={e=> {setsub_scr(2.12);_mcr(1); set_hi(stocking); setmenu("Stocking and restocking")} } ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={stocking}/></div> <div id={_dmc()}>Stocking and restocking</div></div></div>
            <div id="mc" style={umss(2.13)} onClick={e=> {setsub_scr(2.13);_mcr(1); set_hi(milk2); setmenu("Milk Collection Centres")} } ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={milk2}/></div> <div id={_dmc()}>Milk Collection Centres</div></div></div>
               </div>
               <div id="mc" style={umss(24)} onChange={e=> {setsub_scr(24); set_hi(support); setmenu("Help & Support")} } ><div><div id="m_icon" ><img  id="img" alt="img" src={support}/></div> <div id={_dmc()} style={{color:"gray"}}>Help & Support </div></div></div>
               <div id="mc" style={umss(25)} onChange={e=> {setsub_scr(25); set_hi(resource); setmenu("Resource Management ")} } ><div><div id="m_icon" ><img  id="img" alt="img" src={resource}/></div> <div id={_dmc()} style={{color:"gray"}} >Resource Management </div></div></div>
               <div id="mc" style={umss(26)} onChange={e=> {setsub_scr(26); set_hi(notepad); setmenu("Aquaculture")} } ><div><div id="m_icon" ><img  id="img" alt="img" src={notepad}/></div> <div id={_dmc()} style={{color:"gray"}} >Farmers & Fisheries Reg </div></div></div>
               <div id="mc" style={umss(27)} onChange={e=> {setsub_scr(27); set_hi(settings); setmenu("Aquaculture")} } ><div><div id="m_icon" ><img  id="img" alt="img" src={settings}/></div> <div id={_dmc()}>Settings </div></div></div>
            </div>




          </div>


  {/*----------________________________    UPLOADS SCR    ____________________-----------------------*/}


      <div id="scr" style={_scr(4)} >
        
      <div id="Overcover_centralizer" style={_flashload(1)} >
        <div id="processing" >
          <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
          </div>
          </div>
       </div>
  
  
        <div id={slm} >
          
    
    
        <div id="menu_slide_controller" onClick={e=> "" /*_runslide()*/ } ><img  id="img" alt="img" src={slide_in}/></div>
            <div id="zifllogo" ><img  id="img" alt="img" src={roz}/></div>
    
            <div id="mc" style={umss(20)} onClick={e=> {open_grab();setsub_scr(4);setsub_scr(33);set_hi(upload);grab_all_w({W_Admin:my_e})
              setmenu("Uploads")} } ><div><div id="m_icon" ><img  id="img" alt="img" src={upload}/></div> <div id={_dmc()}>Pending Approvals</div></div></div>
            </div>


        <div id="sub_scr" >
      <div id="meanu_header" >
        <div id="header_logo" ><img  id="img" alt="img" src={_hi}/></div><div id="menu_name" >{menu}</div>
        </div>
        

        {/*---------------------------SCR 1------------------------------------*/}

          
<div id="main_scr" style={_mscr(33)} >
      <div id="Overcover_centralizer2" style={_flashload(1)} >
        <div id="processing" >
          <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
          </div>
          </div>
          </div>
          
          <div id={rgas("P_ADMMIN")}>
           <div id="sub_base" >
             <div id="sub_head" >Total Pending</div>
             <div id="sub_skin" >{ward_mix.length}</div>
           </div>
           <div id="base_side_line" ><div id="sideline_mini" ></div></div>
           <div id="sub_base" >
             <div id="sub_head" >Approved Uploads</div>
             <div id="sub_skin" >{topos}<spam id="mini_sub_skin" ></spam></div>
           </div>
           <div id="base_side_line" ><div id="sideline_mini" ></div></div>
           

           <div id="sub_base" >
             <div id="sub_head" >Unapproved Uploads</div>
             <div id="sub_skin" >{ward_mix.length}<spam id="mini_sub_skin" ></spam></div>
           </div>

          </div>
          
          <div id={rgas("D_ADMMIN")} >
           <div id="sub_base" >
             <div id="sub_head" >Total Pending</div>
             <div id="sub_skin" >{ward_mix.length}</div>
           </div>
           <div id="base_side_line" ><div id="sideline_mini" ></div></div>
           <div id="sub_base" >
             <div id="sub_head" >Approved Uploads</div>
             <div id="sub_skin" >{topos}<spam id="mini_sub_skin" ></spam></div>
           </div>
           <div id="base_side_line" ><div id="sideline_mini" ></div></div>
           

           <div id="sub_base" >
             <div id="sub_head" >Unapproved Uploads</div>
             <div id="sub_skin" >{ward_mix.length}<spam id="mini_sub_skin" ></spam></div>
           </div>

          </div>
          
          <div id={rgas("C_ADMMIN")} >
           <div id="sub_base" >
             <div id="sub_head" >Total Pending</div>
             <div id="sub_skin" >{constutency.length}</div>
           </div>
           <div id="base_side_line" ><div id="sideline_mini" ></div></div>
           <div id="sub_base" >
             <div id="sub_head" >Approved Uploads</div>
             <div id="sub_skin" >{count}<spam id="mini_sub_skin" ></spam></div>
           </div>
           


          </div>
          
          <div id={rgas("W_ADMMIN")}>
           <div id="sub_base" >
             <div id="sub_head" >Total Pending</div>
             <div id="sub_skin" >{ward_mix.length}</div>
           </div>
           <div id="base_side_line" ><div id="sideline_mini" ></div></div>
           <div id="sub_base" >
             <div id="sub_head" >Approved Uploads</div>
             <div id="sub_skin" >{topos}<spam id="mini_sub_skin" ></spam></div>
           </div>
           <div id="base_side_line" ><div id="sideline_mini" ></div></div>
           

           <div id="sub_base" >
             <div id="sub_head" >Unapproved Uploads</div>
             <div id="sub_skin" >{ward_mix.length}<spam id="mini_sub_skin" ></spam></div>
           </div>

          </div>




    <div >

<div id="set10" >
<div id="set_header" ><div id="set_head" > Pending Approval </div><div id="set_controls" >
<div id="set_menu" style={_userMenu()} >
  <div style={{height:"5px"}} ></div>
<div id="si_mini" onClick={e=> {setuserpop(2);setuserbtt(0);}} ><div id="set_icon_mini" ><img id="img" alt="img" src={add_icon} /></div><div id="mini_set_name"  >Add User</div></div>
<div id="si_mini" onClick={e=>  {reme(1);setuserbtt(0);}} ><div id="set_icon_mini" ><img id="img" alt="img" src={edit} /></div><div id="mini_set_name"  >Edit User</div></div>
<div id="si_mini" onClick={e=>  {reme(2);setuserbtt(0);}} ><div id="set_icon_mini" ><img id="img" alt="img" src={block} /></div><div id="mini_set_name"  >Suspend User</div></div>
</div>
 </div></div>

 <div id="set_head_base_line" ></div>

        <div id="Overcover_centralizer3" style={_flashload(1)} >
          <div id="processing" >
            <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
            </div>
            </div>
            </div>

 <div id="risk_table_fix4X"  style={run_ga("P_ADMMIN")} >
   <table id="table" >
   <tr>
     <th id="th1"><span id="th_space" ></span> Data collector Province </th>
     <th id="th3"><span id="th_space" >|</span> Date</th>
     <th id="th4"><span id="th_space" >|</span>  </th>
     <th id="th5"><span id="th_space" >|</span> User Status</th>
     <th id="th1"><span id="th_space" >|</span> </th>
   </tr>
   </table>
 </div>

 <div id="risk_table_fix4X"  style={run_ga("D_ADMMIN")} >
   <table id="table" >
   <tr>
     <th id="th1"><span id="th_space" ></span> Data collector District </th>
     <th id="th3"><span id="th_space" >|</span> Date</th>
     <th id="th4"><span id="th_space" >|</span>  </th>
     <th id="th5"><span id="th_space" >|</span> User Status</th>
     <th id="th1"><span id="th_space" >|</span> </th>
   </tr>
   </table>
 </div>

 <div id="risk_table_fix4X"  style={run_ga("C_ADMMIN")} >
   <table id="table" >
   <tr>
     <th id="th1"><span id="th_space" ></span> Data collector Constituency </th>
     <th id="th3"><span id="th_space" >|</span> Date</th>
     <th id="th4"><span id="th_space" >|</span>  </th>
     <th id="th5"><span id="th_space" >|</span> Pending Approval</th>
     <th id="th1"><span id="th_space" >|</span> </th>
   </tr>
   </table>
 </div>

 <div id="risk_table_fix4X"  style={run_ga("W_ADMMIN")} >
   <table id="table" >
   <tr>
     <th id="th1"><span id="th_space" ></span> Data collector Ward </th>
     <th id="th3"><span id="th_space" >|</span> Date</th>
     <th id="th4"><span id="th_space" >|</span>  </th>
     <th id="th5"><span id="th_space" >|</span> Time Stamp</th>
     <th id="th1"><span id="th_space" >|</span> </th>
   </tr>
   </table>
 </div>

 
    <div id="risk_table_fix3" >
{/*-------------------------------------------------  province  ------------------------------------------------------*/}
<div style={run_ga("P_ADMMIN")} >
   <table id="table" >
 {ward_mix.map(i=> 
   <tr id="hover_c" onClick={e=> {setsub_scr(34);setuMap(i)}}>
     <td id="t1">{i.Province}</td>
     <td id="t3">{i.fullDate}</td>
     <td id="t4">{}</td>
     <td id="t5">{i.createdAt}</td>
     <td id="t1">{}</td>
   </tr>
)}
   </table>
</div>


{/*-------------------------------------------------  District  ------------------------------------------------------*/}
  <div style={run_ga("D_ADMMIN")}>
   <table id="table" >
 {ward_mix.map(i=> 
   <tr id="hover_c" onClick={e=> {setsub_scr(34);setuMap(i)}}>
     <td id="t1">{i.District}</td>
     <td id="t3">{i.fullDate}</td>
     <td id="t4">{}</td>
     <td id="t5">{i.createdAt}</td>
     <td id="t1">{}</td>
   </tr>
)}
   </table>
</div>
 
{/*-------------------------------------------------  constutency  ------------------------------------------------------*/}
   
<div style={run_ga("C_ADMMIN")}>
   <table id="table" >
 {ward_mix.map(i=>
   <tr id="hover_c" onClick={e=> {setsub_scr(34);setuMap(i)}}>
     <td id="t1">{i.Cons}</td>
     <td id="t3">{}</td>
     <td id="t4">{i.fullDate}</td>
     <td id="t5">{i.createdAt}</td>
     <td id="t1">{}</td>
   </tr>
)}
   </table>

   
                        
</div>

{/*-------------------------------------------------  Ward  ------------------------------------------------------*/} 
  
<div style={run_ga("W_ADMMIN")}> 
  
  
   <table id="table"  >
 {ward_mix.map(i=> 
   <tr id="hover_c" onClick={e=> {setsub_scr(34);setuMap(i)} } >
     <td id="t1">{i.w}</td>
     <td id="t3">{i.fullDate}</td>
     <td id="t4">{}</td>
     <td id="t5">{i.createdAt}</td>
     <td id="t1">{}</td>
   </tr>
)}
   </table>
</div>

   </div>
     


 
</div>
</div>

  </div>

  
  
        {/*---------------------------SCR 1------------------------------------*/}

<div id="main_scr" style={_mscr(34)} >
      <div id="Overcover_centralizer2" style={_flashload(1)} >
        <div id="processing" >
          <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
          </div>
          </div>
          </div>
 
          <Modledata topos={topos}  open_grab={open_grab} uMap={uMap} uMapx={uMap} setuMap={setuMap} setsub_scr={setsub_scr} setpopi={setpopi} c_temp={c_temp} g_multiplex={g_multiplex} gc_multiplex={gc_multiplex} gd_multiplex={gd_multiplex} gp_multiplex={gp_multiplex} my_e={my_e}  />

  </div>

  </div>

  {/*----------____________________________________________-----------------------*/}



       </div>


      <div id="scr" style={_scr(2)} >
      <div id="Overcover_centralizer" style={_flashload(1)} >
        <div id="processing" >
          <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
          </div>
          </div>  
       </div>

      
        <div id={slm} >
          
          
      <div id="Overcover_centralizer" style={_flashload(1)} >
        <div id="processing" >
          <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
          </div>
          </div>
          </div>


          <div id="menu_slide_controller" onClick={e=> _runslide() } ><img  id="img" alt="img" src={slide_in}/></div>
        <div id="zifllogo" ><img  id="img" alt="img" src={roz}/></div>
            <div style={{height:"20px"}} ></div>

        <div id={r1()}  onClick={e=> {_mcr(4,0);setsub_scr(44);set_hi(dashboard2);setmenu("Dashboard") } } ><div><div id="m_icon" ><img  id="img" alt="img" src={dashboard2}/></div> <div id="mc_text" >{mg(1)} Dashboard </div></div></div>


        <div id={r1()}  onClick={e=> {_mcr(1,200);setCoordinate("None") } } ><div><div id="m_icon" ><img  id="img" alt="img" src={health2}/></div> <div id={_dmc()}>{mg(1)}Animal Health Services</div></div></div>
        <div id="mce" style={{height:Pro_sh(1)+"px"}} >
        <div id={mR(m1)} onClick={e=> {setsub_scr(1);_mcr(0); set_hi(drug); setmenu("Vaccine production") ;setCoordinate("None") } } ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={drug}/></div> <div id={_dmc()}>Vaccine production</div></div></div>
        <div id={mr(m1)} onClick={e=> {setsub_scr(1);_mcr(0); set_hi(drug); setmenu("Vaccine production")} } ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={drug}/></div> <div id={_dmc()}>Vaccine production</div></div></div>
        <div id="mc" style={{display:"none"}} onClick={e=> {setsub_scr(8);_mcr(0); set_hi(health3); setmenu("Animal health surveillance")} } ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={health3}/></div> <div id={_dmc()}>Animal health surveillance</div></div></div>
        <div id="mc" style={{display:"none"}} onClick={e=> {setsub_scr(24);_mcr(0); set_hi(sea); setmenu("Aquatic animal health")} } ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={sea}/></div> <div id={_dmc()}>Aquatic animal health</div></div></div>
        <div id="mcg"  ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={health3}/></div> <div id={_dmc()}>Animal health surveillance</div></div></div>
        <div id="mcg"  ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={sea}/></div> <div id={_dmc()}>Aquatic animal health</div></div></div>
        <div style={{height:"10px"}} ></div>
           </div>

        <div id={r2()} onClick={e=> {_mcr(2,450) } } ><div><div id="m_icon" ><img  id="img" alt="img" src={goat1}/></div> <div id={_dmc()}>{mg(1)}Livestock Development</div></div></div>
        <div id="mce" style={{height:Pro_sh(2)+"px"}} 
        >
        <div id={mR(m4)}onClick={e=> {setsub_scr(2);_mcr(1); set_hi(livestock); setmenu("Livestock Population"); setCoordinate("None")} } ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={livestock}/></div> <div id={_dmc()}>Livestock Population</div></div></div>
        <div id={mr(m4)}  ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={livestock}/></div> <div id={_dmc()}>Livestock Population</div></div></div>
        <div id={mR(m5)} onClick={e=> {setsub_scr(2.12);_mcr(1); set_hi(stocking); setmenu("Stocking and restocking"); setCoordinate("None")} } ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={stocking}/></div> <div id={_dmc()}>Stocking and restocking</div></div></div>
        <div id={mr(m5)}  ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={stocking}/></div> <div id={_dmc()}>Stocking and restocking</div></div></div>
        <div id={mR(m6)} onClick={e=> {setsub_scr(32);_mcr(1); set_hi(milk); setmenu("Milk production"); setCoordinate("None")} } ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={milk}/></div> <div id={_dmc()}>Milk production </div></div></div>
        <div id={mr(m6)}  ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={milk}/></div> <div id={_dmc()}>Milk production </div></div></div>
        <div id={mR(m7)} onClick={e=> {setsub_scr(25);_mcr(2); set_hi(grass); setmenu("Livestock Nutrition"); setCoordinate("None")} } ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={grass}/></div> <div id={_dmc()}>Livestock Nutrition</div></div></div>
        <div id={mr(m7)} ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={grass}/></div> <div id={_dmc()}>Livestock Nutrition</div></div></div>
        <div id={mR(m8)} onClick={e=> {setsub_scr(26);_mcr(); set_hi(products); setmenu("Products and by- products"); setCoordinate("None")} } ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={products}/></div> <div id={_dmc()}>Products and by- products</div></div></div>
        <div id={mr(m8)} ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={products}/></div> <div id={_dmc()}>Products and by- products</div></div></div>
        <div id={mR(m9)} onClick={e=> {setsub_scr(2.19);_mcr(1); set_hi(climate); setmenu("Climate change"); setCoordinate("None")} } ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={climate}/></div> <div id={_dmc()}>Climate change</div></div></div>
        <div id={mr(m9)}  ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={climate}/></div> <div id={_dmc()}>Climate change</div></div></div>
        <div id={mR(m10)} onClick={e=> {setsub_scr(2.20);_mcr(1); set_hi(research); setmenu("Research"); setCoordinate("None")} } ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={research}/></div> <div id={_dmc()}>Research</div></div></div>
        <div id={mr(m10)}  ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={research}/></div> <div id={_dmc()}>Research</div></div></div>
        <div id={mR(m11)} onClick={e=> {setsub_scr(27);_mcr(2); set_hi(Infrastructure); setmenu("Infrastructure"); setCoordinate("None")} } ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={Infrastructure}/></div> <div id={_dmc()}>Infrastructure</div></div></div>
        <div id={mr(m11)}  ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={Infrastructure}/></div> <div id={_dmc()}>Infrastructure</div></div></div>
        {/*<div id="mc" onClick={e=> {setsub_scr(10); set_hi(poultry); setmenu("Poultry Production Report")} } ><div><div id="m_icon" ><img  id="img" alt="img" src={poultry}/></div> <div id={_dmc()}>Poultry Production</div></div></div>*/}
        <div id={mR(m12)} onClick={e=> {setsub_scr(23);_mcr(2); set_hi(idea); setmenu("Extension and advisory services"); setCoordinate("None")} } ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={idea}/></div> <div id={_dmc()}>Extension and advisory services</div></div></div>
        <div id={mr(m12)} ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={idea}/></div> <div id={_dmc()}>Extension and advisory services</div></div></div>
        <div style={{height:"10px"}} ></div>
           </div>

        <div id={r3()}  onClick={e=> {_mcr(3,210) } } ><div><div id="m_icon" ><img  id="img" alt="img" src={fish_food}/></div> <div id={_dmc()}>{mg(1)}Fisheries & Aquaculture Dev</div></div></div>
        <div id="mce" style={{height:Pro_sh(3)+"px"}} >
        <div id={mR(m13)} onClick={e=> {setsub_scr(4); set_hi(aquaculture); setmenu("Aquaculture"); setCoordinate("None")} } ><div><div id="m_icon" ><img  id="img" alt="img" src={aquaculture}/></div> <div id={_dmc()}>Aquaculture</div></div></div>
        <div id={mr(m13)}  ><div><div id="m_icon" ><img  id="img" alt="img" src={aquaculture}/></div> <div id={_dmc()}>Aquaculture</div></div></div>
        <div id={mR(m14)} onClick={e=> {setsub_scr(10); set_hi(Hatchery); setmenu("Hatchery information"); setCoordinate("None")} } ><div><div id="m_icon" ><img  id="img" alt="img" src={Hatchery}/></div> <div id={_dmc()}>Hatchery information</div></div></div>
        <div id={mr(m14)}  ><div><div id="m_icon" ><img  id="img" alt="img" src={Hatchery}/></div> <div id={_dmc()}>Hatchery information</div></div></div>
        <div id={mR(m15)} onClick={e=> {setsub_scr(11); set_hi(statistics); setmenu("Capture fisheries"); setCoordinate("None")} } ><div><div id="m_icon" ><img  id="img" alt="img" src={statistics}/></div> <div id={_dmc()}>Capture fisheries</div></div></div>
        <div id={mr(m15)}  ><div><div id="m_icon" ><img  id="img" alt="img" src={statistics}/></div> <div id={_dmc()}>Capture fisheries</div></div></div>
        <div id={mR(m16)} onClick={e=> {setsub_scr(29);_mcr(0); set_hi(hook); setmenu("Kapenta catch returns"); setCoordinate("None")} } ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={hook}/></div> <div id={_dmc()}>Kapenta catch returns</div></div></div>
        <div id={mr(m16)}  ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={hook}/></div> <div id={_dmc()}>Kapenta catch returns</div></div></div>
        <div style={{height:"10px"}} ></div>
           </div>

        <div id={r4()}  onClick={e=> {_mcr(4,120) } } ><div><div id="m_icon" ><img  id="img" alt="img" src={market}/></div> <div id={_dmc()}>{mg(1)}Fisheries & Livestock Mkt Serv</div></div></div>
        <div id="mce" style={{height:Pro_sh(4)+"px"}} >
        <div id={mR(m17)} onClick={e=> {setsub_scr(30); set_hi(outlet); setmenu("Retail market data"); setCoordinate("None")} } ><div><div id="m_icon" ><img  id="img" alt="img" src={outlet}/></div> <div id={_dmc()}>Retail market data</div></div></div>
        <div id={mr(m17)}  ><div><div id="m_icon" ><img  id="img" alt="img" src={outlet}/></div> <div id={_dmc()}>Retail market data</div></div></div>
        <div id={mR(m18)} onClick={e=> {setsub_scr(31); set_hi(fruits); setmenu("Human Nutrition"); setCoordinate("None")} } ><div><div id="m_icon" ><img  id="img" alt="img" src={fruits}/></div> <div id={_dmc()}>Human Nutrition</div></div></div>
        <div id={mr(m18)}  ><div><div id="m_icon" ><img  id="img" alt="img" src={fruits}/></div> <div id={_dmc()}>Human Nutrition</div></div></div>
        <div style={{height:"10px"}} ></div>
           </div>

           <div id={r5()} onClick={e=> {_mcr(5,70); set_hi(human) } } ><div><div id="m_icon" ><img  id="img" alt="img" src={human}/></div> <div id={_dmc()}>{mg(1)}Human Resources</div></div></div>
        <div id="mce" style={{height:Pro_sh(5)+"px"}} >
        <div id={mR(m19)} onClick={e=> {setsub_scr(2.26);_mcr(1); set_hi(staff); setmenu("Staffing"); setCoordinate("None")} } ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={staff}/></div> <div id={_dmc()}>Staffing</div></div></div>
        <div id={mr(m19)}  ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={staff}/></div> <div id={_dmc()}>Staffing</div></div></div>
        <div style={{height:"10px"}} ></div>
           </div>

        <div id={r6()} onClick={e=> {_mcr(6,120) } } ><div><div id="m_icon" ><img  id="img" alt="img" src={asset}/></div> <div id={_dmc()}>{mg(1)}Assets</div></div></div>
        <div id="mce" style={{height:Pro_sh(6)+"px"}} >
        <div id={mR(m20)} onClick={e=> {setsub_scr(2.28);_mcr(1); set_hi(transport); setmenu("Transport"); setCoordinate("None")} } ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={transport}/></div> <div id={_dmc()}>Transport</div></div></div>
        <div id={mr(m20)} ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={transport}/></div> <div id={_dmc()}>Transport</div></div></div>
        <div id={mR(m21)} onClick={e=> {setsub_scr(2.25);_mcr(1); set_hi(project); setmenu("Capital projects")} } ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={project}/></div> <div id={_dmc()}>Capital projects</div></div></div>
        <div id={mr(m21)} ><div><div id="m_icon_mini" ><img  id="img" alt="img" src={project}/></div> <div id={_dmc()}>Capital projects</div></div></div>
        <div style={{height:"10px"}} ></div>
           </div>

        <div id={r7()} onClick={e=> {_mcr(7,70) } } ><div><div id="m_icon" ><img  id="img" alt="img" src={grain2}/></div> <div id={_dmc()}>{mg(1)}Feed Production Reports</div></div></div>
        <div id="mce" style={{height:Pro_sh(7)+"px"}} >
        <div id={mR(m22)} onClick={e=> {setsub_scr(9); set_hi(grain); setmenu("Feed Production Report"); setCoordinate("None") } } ><div><div id="m_icon" ><img  id="img" alt="img" src={grain}/></div> <div id={_dmc()}>stock feed production reporting</div></div></div>
        <div id={mr(m22)} ><div><div id="m_icon" ><img  id="img" alt="img" src={grain}/></div> <div id={_dmc()}>stock feed production reporting</div></div></div>
        <div style={{height:"10px"}} ></div>
           </div>

                                                

        <div id={r7()} onClick={e=> {setmenu("Uploads");setup_scr(1);setsub_scr(35);set_hi(upload); setCoordinate("None") } } ><div><div id="m_icon" ><img  id="img" alt="img" src={upload}/></div> <div id={_dmc()}>{mg(1)}View Uploads</div></div></div>
        <div id="mce" style={{height:Pro_sh(7)+"px",display:"none"}} >
        <div id={mR(m22)} onClick={e=> {setsub_scr(9); set_hi(grain); setmenu("Feed Production Report")} } ><div><div id="m_icon" ><img  id="img" alt="img" src={grain}/></div> <div id={_dmc()}>View Uploads</div></div></div>
        <div id={mr(m22)} ><div><div id="m_icon" ><img  id="img" alt="img" src={grain}/></div> <div id={_dmc()}>stock feed production reporting</div></div></div>
        <div style={{height:"10px"}} ></div>
           </div>

        </div>

        <div id={_sus()} >
      <div id="meanu_header" >
        <div id="header_logo" ><img  id="img" alt="img" src={_hi}/></div><div id="menu_name" >{menu}</div>
      </div>
      
             
{/*----------________________________  Dashboard  ____________________-----------------------*/}


<div id="main_scr" style={_mscr(44)} >
      <div id="Overcover_centralizer2" style={_flashload(1)} >
        <div id="processing" >
          <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
          </div>
          </div>
          </div>
    
    
          <div id="base_item" >
           <div id="sub_base" >
             <div id="sub_head" >Total Uploads</div>
             <div id="sub_skin" >{userData.length}</div>
           </div>
           
           <div id="base_side_line" ><div id="sideline_mini" ></div></div>
           <div id="sub_base" >
             <div id="sub_head" >Total Assigned modules</div>
             <div id="sub_skin" > { mocou()} <spam id="mini_sub_skin" ></spam></div>
           </div>
           <div id="base_side_line" ><div id="sideline_mini" ></div></div>
           <div id="sub_base" >
             <div id="sub_head" >Total number of staff</div>
             <div id="sub_skin" > { staff } <spam id="mini_sub_skin" ></spam></div>
           </div>
        
          </div>



    <div >

<div id="set10" >
  <div  id="ch_option">
            <select  id="form_pulldown" onChange={e=> setdim(e.currentTarget.value)} >
            <option value="1" > Available Modules </option> 
            <option value="2" >Dairy population</option>  
            <option value="3" >Beef population</option>  
            {/*<option value="4" >Goats population</option> */} 
            {/*<option value="5" >Pig population</option> */} 
            <option value="6" >Poultry population</option>  
            </select > 
  </div>
  
<div id="set_header" style={{display:"none"}} ><div id="set_head" > Available Modules </div><div id="set_controls" >
 </div></div>


        <div id="Overcover_centralizer3" style={_flashload(1)} >
          <div id="processing" >
            <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
            </div>
            </div>
            </div>
            

{/*---------------------------------------------------------------------------------------------*/} 

<div style={flt("1")}  >

 <div id="risk_table_fix" >
   <table id="table" >
   <tr>
     <th id="th1"><span id="th_space" ></span> Modules</th>
     <th id="th5"><span id="th_space" >|</span> Assignment</th>
   </tr>
   </table>
 </div>


        <div id="risk_table_fix3" >

       <table id="table" >
        {Dashboardreport("Vaccine production",0,me.module1)}
        {Dashboardreport("Animal health surveillance",0,me.module2)}
        {Dashboardreport("Aquatic animal health",0,me.module3)}
        {Dashboardreport("Livestock Population",0,me.module4)}
        {Dashboardreport("Stocking and restocking",0,me.module5)}
        {Dashboardreport("Milk production",0,me.module6)}
        {Dashboardreport("Livestock Nutrition",0,me.module7)}
        {Dashboardreport("Products and by- products",0,me.module8)}
        {Dashboardreport("Climate change",0,me.module9)}
        {Dashboardreport("Research",0,me.module10)}
        {Dashboardreport("Infrastructure",0,me.module11)}
        {Dashboardreport("Extension and advisory services",0,me.module12)}
        {Dashboardreport("Aquaculture",0,me.module13)}
        {Dashboardreport("Hatchery information",0,me.module14)}
        {Dashboardreport("Capture fisheries",0,me.module15)}
        {Dashboardreport("Kapenta catch returns",0,me.module16)}
        {Dashboardreport("Retail market data",0,me.module17)}
        {Dashboardreport("Human Nutrition",0,me.module18)}
        {Dashboardreport("Staffing",0,me.module19)}
        {Dashboardreport("Transport",0,me.module20)}
        {Dashboardreport("Capital projects",0,me.module21)}
        {Dashboardreport("stock feed production reporting",0,me.module22)}
       </table>
       
       </div>

</div>


            
            
{/*---------------------------------------------------------------------------------------------*/} 

<div style={flt("2")}  >

 <div id="risk_table_fix" >
   <table id="table" >
   <tr>
     <th id="th1"><span id="th_space" ></span> Dairy</th>
     <th id="th5"><span id="th_space" >|</span> Number</th>
   </tr>
   </table>
 </div>


        <div id="risk_table_fix3" >

       <table id="table" >
        {an_count("Bulls",0,c_Bulls)}
        {an_count("Milking cows",0,c_Milking)}
        {an_count("Steers",0,c_Steers)}
        {an_count("Heifers",0,c_Heifers)}
        {an_count("Male calves",0,c_Malecalves)}
        {an_count("Female calves",0,c_Femalecalves)}
        {an_count("Total Dairy",0,(parseInt(c_Bulls)+parseInt(c_Milking)+parseInt(c_Steers)+parseInt(c_Heifers)+parseInt(c_Malecalves)+parseInt(c_Femalecalves)) )} 
       </table>
       
       </div>

</div>
            
            
{/*---------------------------------------------------------------------------------------------*/} 

<div style={flt("3")}  >

 <div id="risk_table_fix" >
   <table id="table" >
   <tr>
     <th id="th1"><span id="th_space" ></span> Beef</th>
     <th id="th5"><span id="th_space" >|</span> Number</th>
   </tr>
   </table>
 </div>


        <div id="risk_table_fix3" >

       <table id="table" >
        {an_count("Bulls",0,c_Bullsx)}
        {an_count("Oxen",0,c_Oxen)}
        {an_count("Cows",0,c_Cows)}
        {an_count("Steers",0,c_Steersx)}
        {an_count("Heifers",0,c_Heifersx)}
        {an_count("Male calves",0,c_Malecalvesx)}
        {an_count("Female calves",0,c_Femalecalvesx)}
        {an_count("Total Dairy",0,parseInt(c_Bullsx)+parseInt(c_Oxen)+parseInt(c_Cows)+parseInt(c_Steersx)+parseInt(c_Heifersx)+parseInt(c_Malecalvesx)+parseInt(c_Femalecalvesx)+parseInt(c_Femalecalvesx))}
       </table>
       
       </div>

</div>

            
{/*---------------------------------------------------------------------------------------------*/} 

<div style={flt("4")}  >

 <div id="risk_table_fix" >
   <table id="table" >
   <tr>
     <th id="th1"><span id="th_space" ></span> Goats</th>
     <th id="th5"><span id="th_space" >|</span> Number</th>
   </tr>
   </table>
 </div>


        <div id="risk_table_fix3" >
{c_goatbreed1}
       <table id="table" >
        {an_count("Hybrid",0,GSP(c_goatbreed1,"Hybrid",c_goat1)+GSP(c_goatbreed2,"Hybrid",c_goat2)+GSP(c_goatbreed3,"Hybrid",c_goat3)+GSP(c_goatbreed4,"Hybrid",c_goat4)+GSP(c_goatbreed5,"Hybrid",c_goat5)+GSP(c_goatbreed6,"Hybrid",c_goat6)+GSP(c_goatbreed7,"Hybrid",c_goat7)+GSP(c_goatbreed8,"Hybrid",c_goat8)+GSP(c_goatbreed9,"Hybrid",c_goat9)+GSP(c_goatbreed10,"Hybrid",c_goat10)+GSP(c_goatbreed11,"Hybrid",c_goat11)+GSP(c_goatbreed12,"Hybrid",c_goat12))}
        {an_count("Weaner",0,GSP(c_goatbreed1,"Regular",c_goat1)+GSP(c_goatbreed2,"Regular",c_goat2)+GSP(c_goatbreed3,"Regular",c_goat3)+GSP(c_goatbreed4,"Regular",c_goat4)+GSP(c_goatbreed5,"Regular",c_goat5)+GSP(c_goatbreed6,"Regular",c_goat6)+GSP(c_goatbreed7,"Regular",c_goat7)+GSP(c_goatbreed8,"Regular",c_goat8)+GSP(c_goatbreed9,"Regular",c_goat9)+GSP(c_goatbreed10,"Regular",c_goat10)+GSP(c_goatbreed11,"Regular",c_goat11)+GSP(c_goatbreed12,"Regular",c_goat12))}
        {an_count("Regular",0,GSP(c_goatbreed1,"Regular",c_goat1)+GSP(c_goatbreed2,"Regular",c_goat2)+GSP(c_goatbreed3,"Regular",c_goat3)+GSP(c_goatbreed4,"Regular",c_goat4)+GSP(c_goatbreed5,"Regular",c_goat5)+GSP(c_goatbreed6,"Regular",c_goat6)+GSP(c_goatbreed7,"Regular",c_goat7)+GSP(c_goatbreed8,"Regular",c_goat8)+GSP(c_goatbreed9,"Regular",c_goat9)+GSP(c_goatbreed10,"Regular",c_goat10)+GSP(c_goatbreed11,"Regular",c_goat11)+GSP(c_goatbreed12,"Regular",c_goat12))}
       </table>
       
       </div>
       </div>

            
{/*---------------------------------------------------------------------------------------------*/} 

<div style={flt("5")}  >

 <div id="risk_table_fix" >
   <table id="table" >
   <tr>
     <th id="th1"><span id="th_space" ></span> Pig</th>
     <th id="th5"><span id="th_space" >|</span> Number</th>
   </tr>
   </table>
 </div>


        <div id="risk_table_fix3" >

       <table id="table" >
        {Dashboardreport("Vaccine production",0,me.module1)}
        {Dashboardreport("Animal health surveillance",0,me.module2)}
        {Dashboardreport("Aquatic animal health",0,me.module3)}
        {Dashboardreport("Livestock Population",0,me.module4)}
        {Dashboardreport("Stocking and restocking",0,me.module5)}
        {Dashboardreport("Milk production",0,me.module6)}
        {Dashboardreport("Livestock Nutrition",0,me.module7)}
        {Dashboardreport("Products and by- products",0,me.module8)}
        {Dashboardreport("Climate change",0,me.module9)}
        {Dashboardreport("Research",0,me.module10)}
        {Dashboardreport("Infrastructure",0,me.module11)}
        {Dashboardreport("Extension and advisory services",0,me.module12)}
        {Dashboardreport("Aquaculture",0,me.module13)}
        {Dashboardreport("Hatchery information",0,me.module14)}
        {Dashboardreport("Capture fisheries",0,me.module15)}
        {Dashboardreport("Kapenta catch returns",0,me.module16)}
        {Dashboardreport("Retail market data",0,me.module17)}
        {Dashboardreport("Human Nutrition",0,me.module18)}
        {Dashboardreport("Staffing",0,me.module19)}
        {Dashboardreport("Transport",0,me.module20)}
        {Dashboardreport("Capital projects",0,me.module21)}
        {Dashboardreport("stock feed production reporting",0,me.module22)}
       </table>
       
       </div>
       </div>

            
{/*---------------------------------------------------------------------------------------------*/} 

<div style={flt("6")}  >

 <div id="risk_table_fix" >
   <table id="table" >
   <tr>
     <th id="th1"><span id="th_space" ></span> Poultry</th>
     <th id="th5"><span id="th_space" >|</span> Number</th>
   </tr>
   </table>
 </div>


        <div id="risk_table_fix3" >

       <table id="table" >
        {an_count("broilers",0,c_broilers)}
        {an_count("villchik",0,c_villchik)}
        {an_count("lay",0,c_lay)}
        {an_count("guinef",0,c_guinef)}
        {an_count("turk",0,c_turk)}
        {an_count("gees",0,c_gees)}
        {an_count("duck",0,c_duck)}
        {an_count("quauils",0,c_quauils)}
        {an_count("Total Poultry Birds",0,parseInt(c_broilers)+parseInt(c_villchik)+parseInt(c_lay)+parseInt(c_turk)+parseInt(c_gees)+parseInt(c_duck)+parseInt(c_quauils))}
       </table>
       
       </div>

</div>
     


 
</div>
</div>



  </div>






{/*----------____________________________________________-----------------------*/}

      <div id="main_scr" style={_mscr(32)} >
        <Milkproduction user={Data} setpopi={setpopi} _msg={_msg} u_fullname={u_fullname} u_Contact={u_Contact} u_email={u_email}  Coordinate={Coordinate} setCoordinate={setCoordinate} get_geo={get_geo} />
      </div>
      
      <div id="main_scr" style={_mscr(31)} >
        <Humannutrition user={Data} setpopi={setpopi} _msg={_msg} u_fullname={u_fullname} u_Contact={u_Contact} u_email={u_email}  Coordinate={Coordinate} setCoordinate={setCoordinate} get_geo={get_geo} />
      </div>
      
      <div id="main_scr" style={_mscr(30)} >
        <Retailmarketdata user={Data} setpopi={setpopi} _msg={_msg} u_fullname={u_fullname} u_Contact={u_Contact} u_email={u_email}  Coordinate={Coordinate} setCoordinate={setCoordinate} get_geo={get_geo} />
      </div>
      
      <div id="main_scr" style={_mscr(29)} >
        <Kapentacatch user={Data} setpopi={setpopi} _msg={_msg} u_fullname={u_fullname} u_Contact={u_Contact} u_email={u_email}  Coordinate={Coordinate} setCoordinate={setCoordinate} get_geo={get_geo} />
      </div>
      
      <div id="main_scr" style={_mscr(28)} >
        <Productstb user={Data} setpopi={setpopi} _msg={_msg} u_fullname={u_fullname} u_Contact={u_Contact} u_email={u_email}  Coordinate={Coordinate} setCoordinate={setCoordinate} get_geo={get_geo} />
      </div>
      
      <div id="main_scr" style={_mscr(27)} >
        <Infrastructure2  setpopi={setpopi} _msg={_msg} u_fullname={u_fullname} u_Contact={u_Contact} u_email={u_email}  Coordinate={Coordinate} setCoordinate={setCoordinate} get_geo={get_geo} />
      </div>
      
      
      <div id="main_scr" style={_mscr(26)} >
        <Productstb user={Data} setpopi={setpopi} _msg={_msg} u_fullname={u_fullname} u_Contact={u_Contact} u_email={u_email}  Coordinate={Coordinate} setCoordinate={setCoordinate} get_geo={get_geo} />
      </div>
      
      <div id="main_scr" style={_mscr(25)} >
        <Livestockutrition user={Data} setpopi={setpopi} _msg={_msg} u_fullname={u_fullname} u_Contact={u_Contact} u_email={u_email}  Coordinate={Coordinate} setCoordinate={setCoordinate} get_geo={get_geo} />
      </div>
      
      <div id="main_scr" style={_mscr(24)} >
        <Aquaticanimalhealth user={Data} setpopi={setpopi} _msg={_msg} u_fullname={u_fullname} u_Contact={u_Contact} u_email={u_email}  Coordinate={Coordinate} setCoordinate={setCoordinate} get_geo={get_geo} />
      </div>
      
      <div id="main_scr" style={_mscr(23)} >
        <Extensionandadvisory user={Data} setpopi={setpopi} _msg={_msg} u_fullname={u_fullname} u_Contact={u_Contact} u_email={u_email}  Coordinate={Coordinate} setCoordinate={setCoordinate} get_geo={get_geo} />
      </div>
      
      <div id="main_scr" style={_mscr(7)} >
        <Vaccineproduction_m user={Data} setpopi={setpopi} _msg={_msg} u_fullname={u_fullname} u_Contact={u_Contact} u_email={u_email} Coordinate={Coordinate} setCoordinate={setCoordinate} get_geo={get_geo} />
      </div>

      <div id="main_scr" style={_mscr(1)} >
        <Vaccineproduction user={user} setpopi={setpopi} _msg={_msg} u_fullname={u_fullname} u_Contact={u_Contact} u_email={u_email} Coordinate={Coordinate} setCoordinate={setCoordinate} get_geo={get_geo} />
      </div>

      <div id="main_scr" style={_mscr(2)} >
        <Livestockpopulation user={Data} setpopi={setpopi} _msg={_msg} u_fullname={u_fullname} u_Contact={u_Contact} u_email={u_email}  Coordinate={Coordinate} setCoordinate={setCoordinate} get_geo={get_geo} />
      </div>

          <div id="main_scr" style={_mscr(2.12)} >
          <Stockingandrestocking user={Data} setpopi={setpopi} _msg={_msg} u_fullname={u_fullname} u_Contact={u_Contact} u_email={u_email} Coordinate={Coordinate} setCoordinate={setCoordinate} get_geo={get_geo} />
          </div>


        {/*---------------------------My Uploads 1------------------------------------*/}
<div id="main_scr" style={_mscr(35)} >
      <div id="Overcover_centralizer2" style={_flashload(1)} >
        <div id="processing" >
          <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
          </div>
          </div>
          </div>

          <Upd  open_grab={open_grab} uMap={uMap} setuMap={setuMap} setsub_scr={setsub_scr} setpopi={setpopi}
            setup_scr={setup_scr} up_scr={up_scr} c_temp={c_temp} g_multiplex={g_multiplex} my_e={my_e}  />
 </div>



{/*-------------------------    Admin     ------------------------*/}


<div id="main_scr" style={_mscr(40)} > 
          <Usermangement user={Data} setpopi={setpopi} />
          </div>
          
          
{/*-----------------------   End Admin     ------------------------*/}

          


          <div id="main_scr" style={_mscr(2.19)} >
      <div id="Overcover_centralizer2" style={_flashload(1)} >
        <div id="processing" >
          <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
          </div>
          </div>
          </div>

          <Climatechange user={Data} setpopi={setpopi} _msg={_msg} u_fullname={u_fullname} u_Contact={u_Contact} u_email={u_email} Coordinate={Coordinate} setCoordinate={setCoordinate} get_geo={get_geo} />
          </div>




          <div id="main_scr" style={_mscr(2.20)} >
      <div id="Overcover_centralizer2" style={_flashload(1)} >
        <div id="processing" >
          <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
          </div>
          </div>
          </div>

          <Researchconducted user={Data} setpopi={setpopi} _msg={_msg} u_fullname={u_fullname} u_Contact={u_Contact} u_email={u_email}  Coordinate={Coordinate} setCoordinate={setCoordinate} get_geo={get_geo} />
          </div>


          <div id="main_scr" style={_mscr(2.25)} >

            <Capitalprojects user={Data} setpopi={setpopi} _msg={_msg} u_fullname={u_fullname} u_Contact={u_Contact} u_email={u_email}  Coordinate={Coordinate} setCoordinate={setCoordinate} get_geo={get_geo} />
          </div>
          
          
          <div id="main_scr" style={_mscr(2.26)} >

          <Staffing user={Data} setpopi={setpopi} _msg={_msg} u_fullname={u_fullname} u_Contact={u_Contact} u_email={u_email}  Coordinate={Coordinate} setCoordinate={setCoordinate} get_geo={get_geo} />
          </div>


          <div id="main_scr" style={_mscr(2.28)} >
            
            <Transport user={Data} setpopi={setpopi} _msg={_msg} u_fullname={u_fullname} u_Contact={u_Contact} u_email={u_email}  Coordinate={Coordinate} setCoordinate={setCoordinate} get_geo={get_geo} />
          </div>


      <div id="main_scr" style={_mscr(4)} >

       <Aquaculture user={Data} setpopi={setpopi} _msg={_msg} u_fullname={u_fullname} u_Contact={u_Contact} u_email={u_email}  Coordinate={Coordinate} setCoordinate={setCoordinate} get_geo={get_geo} />
        </div>


      <div id="main_scr" style={_mscr(8)} >
        <Animalhealth user={Data} setpopi={setpopi} _msg={_msg} u_fullname={u_fullname} u_Contact={u_Contact} u_email={u_email} Coordinate={Coordinate} setCoordinate={setCoordinate} get_geo={get_geo} />
      </div>


      <div id="main_scr" style={_mscr(9)} >
        <FeedProductionReport user={Data} setpopi={setpopi} _msg={_msg} u_fullname={u_fullname} u_Contact={u_Contact} u_email={u_email}  Coordinate={Coordinate} setCoordinate={setCoordinate} get_geo={get_geo} />
       </div>



        {/*-------------------------------------------------------------------------------------------*/}


      <div id="main_scr" style={_mscr(10)} >
      <Hatcheryinfo user={Data} setpopi={setpopi} _msg={_msg} u_fullname={u_fullname} u_Contact={u_Contact} u_email={u_email}  Coordinate={Coordinate} setCoordinate={setCoordinate} get_geo={get_geo} />

       </div>


        {/*-------------------------------------------------------------------------------------------*/}
       


      <div id="main_scr" style={_mscr(11)} >
      <Capturefisheries user={Data} setpopi={setpopi} _msg={_msg} u_fullname={u_fullname} u_Contact={u_Contact} u_email={u_email} Coordinate={Coordinate} setCoordinate={setCoordinate} get_geo={get_geo} />
      </div>
      



      
      <div id="main_scr" style={_mscr(12)} >
      <div id="Overcover_centralizer2" style={_flashload(1)} >
        <div id="processing" >
          <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
          </div>
          </div>
       </div>
       
      <div id="form_header" >  Fisheries Statistical Surveys </div>
      <div id="dual_form" >
      <div id="form_dyn" >
        <div style={{height:"20px"}} ></div>
        <div id="inpthader" >PS1-SURVEY</div>

<div id="div_sep">
  <div id="inpthader" >Serial Number</div>
  <div id="form_input_div" > <input id="form_input" type='text' placeholder="" />  </div>
  <div id="inpthader" >Type of Boat </div>
  <div id="form_input_div" > <input id="form_input" type='text' placeholder="" />  </div>
  <div id="inpthader" >Name of Owner or Operator</div>
  <div id="form_input_div" > <input id="form_input" type='text' placeholder="" />  </div>
  <div id="inpthader" >Fishing Activity</div>
  <div style={{height:"20px"}} ></div>
  <div  id="ch_option"> <input type='checkbox' placeholder="" /> Today </div>
  <div  id="ch_option"> <input type='checkbox' placeholder="" /> Yesterday </div>
  <div  id="ch_option"> <input type='checkbox' placeholder="" /> Day before yesterday </div>
</div>



<div style={{height:"20px"}} ></div>
<div id="inpthader" >PS2-SURVEY</div>
<div style={{height:"20px"}} ></div>
<div id="inpthader" > List Of The Outgoing Boats And Incoming Landings </div>
<div id="div_sep">
<div id="inpthader" > OUTGOING BOATS </div>
<div style={{height:"20px"}} ></div>
          <div id="inpthader" >Name of Owner or Operator</div>
          <div id="form_input_div" > <input id="form_input" type='text' placeholder="" />  </div>
          <div id="inpthader" >Serial Number </div>
          <div id="form_input_div" > <input id="form_input" type='text' placeholder="" />  </div>
          <div id="inpthader" >Name of Owner or Operator</div>
          <div id="form_input_div" > <input id="form_input" type='text' placeholder="" />  </div>
        <div style={{height:"20px"}} ></div>
        <div id="line" ></div>
        <div style={{height:"20px"}} ></div>
        <div id="inpthader" > INCOMING LANDINGS</div>
        <div style={{height:"20px"}} ></div>
          <div id="inpthader" >Name of Owner or Operator</div>
          <div id="form_input_div" > <input id="form_input" type='text' placeholder="" />  </div>
          <div id="inpthader" >Sample Code Number </div>
          <div id="form_input_div" > <input id="form_input" type='text' placeholder="" />  </div>
          
        </div>


        </div>
        

        

          </div>
        

          <div id="p_save" >
        <div id="save" >Submit</div></div>
        </div>


        
      <div id="main_scr" style={_mscr(13)} >
      <div id="Overcover_centralizer2" style={_flashload(1)} >
        <div id="processing" >
          <div id="iconsize" ><div id="spin" ><img  id="img" alt="img" src={loading}/></div>
          </div>
          </div>
       </div>
       
      <div id="form_header" > Social Amenities</div>

      <div id="dual_form" >
      <div id="form_dyn" >
        
<div id="inpthader" >Service </div>
<div id="div_sep">
<div style={{height:"20px"}} ></div>
<div id="inpthader" >Community School </div>

<table>

<tr>
<th id="t1" >Service </th>
<th id="t1" >No. service </th>
</tr>


<tr>
<td><div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Community School   </div></td>
<td><div  id="ch_option">   <input id="mini_box" type='number' min="0" /> </div></td>
</tr>
<tr>
<td><div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Primary School  </div></td>
<td><div  id="ch_option">   <input id="mini_box" type='number' min="0" /> </div></td>
</tr>
<tr>
<td><div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Secondary School   </div></td>
<td><div  id="ch_option">   <input id="mini_box" type='number' min="0" /> </div></td>
</tr>
<tr>
<td><div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Post office  </div></td>
<td><div  id="ch_option">   <input id="mini_box"  type='number' min="0"/> </div></td>
</tr>
<tr>
<td><div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Bus stop   </div></td>
<td><div  id="ch_option">   <input id="mini_box" type='number' min="0" /> </div></td>
</tr>
<tr>
<td><div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Shops </div></td>
<td><div  id="ch_option">   <input id="mini_box"  type='number' min="0"/> </div></td>
</tr>
<tr>
<td><div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Market  </div></td>
<td><div  id="ch_option">   <input id="mini_box" type='number' min="0"/> </div></td>
</tr>
<tr>
<td><div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Clinic </div></td>
<td><div  id="ch_option">   <input id="mini_box" type='number' min="0" /> </div></td>
</tr>
<tr>
<td><div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> VCT Centre  </div></td>
<td><div  id="ch_option">   <input id="mini_box"  type='number' min="0"/> </div></td>
</tr>
<tr>
<td><div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Ambulance services   </div></td>
<td><div  id="ch_option">   <input id="mini_box" type='number' min="0" /> </div></td>
</tr>
<tr>
<td><div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Orphanage /FBO/NGO   </div></td>
<td><div  id="ch_option">   <input id="mini_box" type='number' min="0" /> </div></td>
</tr>
<tr>
<td><div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Electricity Access  </div></td>
<td><div  id="ch_option">   <input id="mini_box"  type='number' min="0"/> </div></td>
</tr>
<tr>
<td><div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Cellphone Comms. Tower   </div></td>
<td><div  id="ch_option">   <input id="mini_box"  type='number' min="0"/> </div></td>
</tr>
<tr>
<td><div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Collaborating VFMC  </div></td>
<td><div  id="ch_option">   <input id="mini_box"  type='number' min="0"/> </div></td>
</tr>
<tr>
<td><div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> All Weather Road  </div></td>
<td><div  id="ch_option">   <input id="mini_box" type='number' min="0" /> </div></td>
</tr>
<tr>
<td><div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Police Station  </div></td>
<td><div  id="ch_option">   <input id="mini_box"  type='number' min="0"/> </div></td>
</tr>
<tr>
<td><div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Police Post  </div></td>
<td><div  id="ch_option">   <input id="mini_box"  type='number' min="0" /> </div></td>
</tr>

</table>


<div style={{height:"20px"}} ></div>
             <div id="inpthader" >Water source for drinking</div>
             <div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Treated piped water    </div>
             <div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Piped water    </div>
             <div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Borehole  </div>
             <div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Protected well </div>
             <div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Unprotected well  </div>
             <div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> River  </div>
             <div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Others (specify) </div>
             <div id="sub_multi" ><input id="date_input" style={{textAlign:"left",paddingLeft:"10px",paddingRight:"10px"}} type='text' placeholder="" /></div>

  </div>


  <div style={{height:"20px"}} ></div>
  <div id="div_sep">
<div id="inpthader" >Sanitation Facilities </div>

<table>
  
<tr>
<th id="t1" >Toilet type </th>
<th id="t1" >Number </th>
</tr>

<tr>
<td><div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> VIP Blair  </div></td>
<td><div  id="ch_option">   <input id="mini_box" type='number' min="0" /> </div></td>
</tr>
<tr>
<td><div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Pit  </div></td>
<td><div  id="ch_option">   <input id="mini_box" type='number' min="0"/> </div></td>
</tr>
<tr>
<td><div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Flush  </div></td>
<td><div  id="ch_option">   <input id="mini_box"  type='number' min="0" /> </div></td>
</tr>
<tr>
<td><div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> None  </div></td>
<td><div  id="ch_option">   <input id="mini_box" type='number' min="0" /> </div></td>
</tr>
<tr>
<td><div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Others (specify)  </div></td>
<td><div id="sub_multi" ><input id="date_input" style={{textAlign:"left",paddingLeft:"10px",paddingRight:"10px"}} type='text' placeholder="" /></div></td>
</tr>

</table>

</div>

<div style={{height:"20px"}} ></div>
      <div id="inpthader" >Fish Data </div>
      <div id="div_sep">
      <div id="inpthader" >What are the five (5) most common fish species in this area and rank them in terms of abundance (annually and seasonally)</div>
      <div style={{height:"20px"}} ></div>
  <div id="inpthader" >Most Frequently Encountered Fish Species During Past Fishing Season</div>
  <div id="form_input_div" > <input id="form_input" type='text' placeholder="" />  </div>
  <div id="form_input_div" > <input id="form_input" type='text' placeholder="" />  </div>
  <div id="form_input_div" > <input id="form_input" type='text' placeholder="" />  </div>
  <div id="form_input_div" > <input id="form_input" type='text' placeholder="" />  </div>
  <div style={{height:"20px"}} ></div>
  

  <div id="inpthader" style={{fontWeight:"bold"}} >Abundance This Season</div>
  <div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Hot-Wet (Rainy Season)    </div>
  <div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Cold-Dry (Cold Season)    </div>
  <div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Hot-Dry (Hot Season)    </div>
  <div style={{height:"20px"}} ></div>

  
  <div id="inpthader"  >Has any cray-fish been caught by local fishers? </div>
  <div  id="ch_option"> <input name="cfi" type='radio' placeholder=""  /> Yes    </div>
  <div  id="ch_option"> <input name="cfi" type='radio' placeholder=""  /> No    </div>
  <div style={{height:"20px"}} ></div>

  
  <div id="inpthader"  >if Yes Which area has greatest occurrence? </div>
  <div id="form_input_div" > <input id="form_input" type='text' placeholder="" />  </div>
  <div style={{height:"10px"}} ></div>

  <div id="inpthader"  >In what type of gear is it mostly encountered? </div>
  <div id="form_input_div" > <input id="form_input" type='text' placeholder="" />  </div>

  <div id="inpthader"  >Has any fisher encountered fish that is foreign to the Lower Zambezi? </div>
  <div  id="ch_option"> <input name="cfi2" type='radio' placeholder=""  /> Yes    </div>
  <div  id="ch_option"> <input name="cfi2" type='radio' placeholder=""  /> No    </div>
  <div style={{height:"20px"}} ></div>
  
  <div id="inpthader"  >Name </div>
  <div id="form_input_div" > <input id="form_input" type='text' placeholder="" />  </div>
  <div id="inpthader"  >Description </div>
  <div id="form_input_div" > <input id="form_input" type='text' placeholder="" />  </div>
  <div id="inpthader"  >Which area has greatest occurrence? </div>
  <div id="form_input_div" > <input id="form_input" type='text' placeholder="" />  </div>
  <div id="inpthader"  >In what type of gear? </div>
  <div id="form_input_div" > <input id="form_input" type='text' placeholder="" />  </div>
</div>

      </div>


      <div id="form_dyn" >
<div style={{height:"20px"}} ></div>


<div id="inpthader" > Fish Trade  </div>
<div id="div_sep">
<div id="inpthader" > Who is the main buyer of fish in the village?   </div>
<div  id="ch_option"> <input name="vcs2" type='radio'  placeholder="" /> Tourists  </div>
<div  id="ch_option"> <input name="vcs2" type='radio'  placeholder="" /> Individual local fish traders  </div>
<div  id="ch_option"> <input name="vcs2" type='radio'  placeholder="" /> individual fish trader from the outside fishery  </div>
<div  id="ch_option"> <input name="vcs2" type='radio'  placeholder="" /> companies  </div>
<div  id="ch_option"> <input name="vcs2" type='radio'  placeholder="" /> others (specify)  </div>
<div id="form_input_div" > <input id="form_input" type='text' placeholder="" />  </div>
</div>
<div style={{height:"20px"}} ></div>


<div id="div_sep">
<div id="inpthader" > How many long-stay traders visit the village per month by gender?   </div>

<table  >
  
<tr>
<th id="t1" >Type of traders </th>
<th id="t1" >Number </th>
</tr>

<tr>
<td id="t1">Male fish traders</td>
<td><div  id="ch_option">   <input id="mini_box" type='number' min="0" /> </div></td>
</tr>
<tr>
<td id="t1">Female fish traders</td>
<td><div  id="ch_option">   <input id="mini_box"  type='number' min="0"/> </div></td>
</tr>

</table>


<div id="inpthader" >How long is their continuous stay in the village, on average? </div>
<div id="inpthader" >Weeks</div>
<div id="form_input_div" > <input id="form_input" type='number' min="0" placeholder="" />  </div>
<div id="inpthader" >Estimate the proportion of fish bought by cash and barter (per week) </div>


<table  >
  
<tr>
<th id="t1" >Category of fish</th>
<th id="t1" >Estimated weekly proportion bought on cash basis </th>
<th id="t1" >Estimated weekly proportion traded through barter</th>
</tr>

<tr>
<td id="t1">Fresh fish and or chilled</td>
<td><div  id="ch_option">   <input id="mini_box2" /> </div></td>
<td><div  id="ch_option">   <input id="mini_box2" /> </div></td>
</tr>
<tr>
<td id="t1">Dry and or smoked</td>
<td><div  id="ch_option">   <input id="mini_box2" /> </div></td>
<td><div  id="ch_option">   <input id="mini_box2" /> </div></td>
</tr>
<tr>
<td id="t1">Salted </td>
<td><div  id="ch_option">   <input id="mini_box2" /> </div></td>
<td><div  id="ch_option">   <input id="mini_box2" /> </div></td>
</tr>

</table>

<div style={{height:"20px"}} ></div>




<div id="inpthader" > List the common goods that are used in barter trade </div>
<div id="form_input_div" > <input id="form_input" type='text' placeholder="" />  </div>
<div style={{height:"20px"}} ></div>

<div id="inpthader" > How do they transport the fish to the market (ranked from most to least commonly used- where applicable)?  </div>
<div  id="ch_option"> <input type='checkbox' placeholder="" /> by foot </div>
<div  id="ch_option"> <input type='checkbox' placeholder="" /> bicycle </div>
<div  id="ch_option"> <input type='checkbox' placeholder="" /> boat </div>
<div  id="ch_option"> <input type='checkbox' placeholder="" /> bus </div>
<div  id="ch_option"> <input type='checkbox' placeholder="" /> hired vehicle </div>
<div  id="ch_option"> <input type='checkbox' placeholder="" /> other (specify) </div>
<div id="form_input_div" > <input id="form_input" type='text' placeholder="" />  </div>
</div>
<div style={{height:"20px"}} ></div>



<div id="inpthader" >Average price of fish per kg OR bucket OR heap</div>

<div id="div_sep">
<div id="inpthader" >Price Fresh</div>
<table  >
<tr>
<th id="t1" >Unit of measure</th>
<th id="t1" >Average Price (K) </th>
</tr>

<tr>
<td id="t1">Bafa</td>
<td><div  id="ch_option">   <input id="mini_box2" /> </div></td>
</tr>
<tr>
<td id="t1">Meda</td>
<td><div  id="ch_option">   <input id="mini_box2" /> </div></td>
</tr>
<tr>
<td id="t1">Small dish </td>
<td><div  id="ch_option">   <input id="mini_box2" /> </div></td>
</tr>

<tr>
<td id="t1">Heap (estimate weight) </td>
<td><div  id="ch_option">   <input id="mini_box2" /> </div></td>
</tr>

</table>
</div>
<div style={{height:"20px"}} ></div>


<div id="inpthader" >Average price of fish per kg OR bucket OR heap</div>

<div id="div_sep">
<div id="inpthader" >Price Dry</div>
<table  >
<tr>
<th id="t1" >Unit of measure</th>
<th id="t1" >Average Price (K) </th>
</tr>

<tr>
<td id="t1">Bafa</td>
<td><div  id="ch_option">   <input id="mini_box2" /> </div></td>
</tr>
<tr>
<td id="t1">Meda</td>
<td><div  id="ch_option">   <input id="mini_box2" /> </div></td>
</tr>
<tr>
<td id="t1">Small dish </td>
<td><div  id="ch_option">   <input id="mini_box2" /> </div></td>
</tr>

<tr>
<td id="t1">Heap (estimate weight) </td>
<td><div  id="ch_option">   <input id="mini_box2" /> </div></td>
</tr>

</table>
</div>
<div style={{height:"20px"}} ></div>



<div id="inpthader" >Where is most of the fish caught from Lower Zambezi sold (rank the most popular market destination from 1- 4)</div>

<div id="div_sep">
<div id="inpthader" >Preservation Type</div>
<table  >
<tr>
<th id="t1" >Location </th>
</tr>

<tr>
<td id="t1">Fresh</td>
<td><div  id="ch_option">  
            <select  id="form_pulldown" >
            <option value="2nd"> Destination </option> 
            <option value="1st">Local (within lower Zambezi)</option> 
            <option value="2nd">Lusaka</option> 
            <option value="3rd">Copperbelt</option> 
            <option value="4th">Kasumba Lesa</option> 
            <option value="4th">(Other -specify) </option> 
            </select > <input id="mini_box2" type="number" /> </div></td>
</tr>
<tr>
<td id="t1">Dry </td>
<td><div  id="ch_option">   
            <select  id="form_pulldown" >
            <option value="2nd"> Destination </option> 
            <option value="1st">Local (within lower Zambezi)</option> 
            <option value="2nd">Lusaka</option> 
            <option value="3rd">Copperbelt</option> 
            <option value="4th">Kasumba Lesa</option> 
            <option value="4th">(Other -specify) </option> 
            </select > <input id="mini_box2" type="number" /> </div></td>
</tr>
<tr>
<td id="t1">Salted  </td>
<td><div  id="ch_option"> 
            <select  id="form_pulldown" >
            <option value="2nd"> Destination </option> 
            <option value="1st">Local (within lower Zambezi)</option> 
            <option value="2nd">Lusaka</option> 
            <option value="3rd">Copperbelt</option> 
            <option value="4th">Kasumba Lesa</option> 
            <option value="4th">(Other -specify) </option> 
            </select > <input id="mini_box2" type="number" />  </div></td>
</tr>

<tr>
<td id="t1"> Smoked  </td>
<td><div  id="ch_option"> 
            <select  id="form_pulldown" >
            <option value="2nd"> Destination </option> 
            <option value="1st">Local (within lower Zambezi)</option> 
            <option value="2nd">Lusaka</option> 
            <option value="3rd">Copperbelt</option> 
            <option value="4th">Kasumba Lesa</option> 
            <option value="4th">(Other -specify) </option> 
            </select > <input id="mini_box2" type="number" />  </div></td>
</tr>

<tr>
<td id="t1"> Chilled (fresh)  </td>
<td><div  id="ch_option"> 
            <select  id="form_pulldown" >
            <option value="2nd"> Destination </option> 
            <option value="1st">Local (within lower Zambezi)</option> 
            <option value="2nd">Lusaka</option> 
            <option value="3rd">Copperbelt</option> 
            <option value="4th">Kasumba Lesa</option> 
            <option value="4th">(Other -specify) </option> 
            </select > <input id="mini_box2" type="number" />  </div></td>
</tr>

<tr>
<td id="t1"> Other  </td>
<td><div  id="ch_option"> 
<div id="form_input_div" > <input id="form_input" type='text' placeholder="" />  </div>  </div></td>
</tr>

</table>
</div>



<div style={{height:"20px"}} ></div>
<div id="inpthader" >What is the most preferred method of processing fish (rank in order of popularity 1-6)?</div>
<div id="div_sep">
<div id="inpthader" >Preservation Type</div>
<table  >
<tr>
<th id="t1" >Ranking </th>
</tr>

<tr>
<td id="t1">Sun-dried</td>
<td><div  id="ch_option">  
            <select  id="form_pulldown" >
            <option value="2nd">1 </option> 
            <option value="1st">2</option> 
            <option value="2nd">3</option> 
            <option value="3rd">4</option> 
            <option value="4th">4</option> 
            <option value="4th">5 </option> 
            <option value="4th">6 </option> 
            <option value="4th">Other  </option> 
            </select > <input id="mini_box2" type="number" /> </div></td>
</tr>
<tr>
<td id="t1">Smoked </td>
<td><div  id="ch_option">   
            <select  id="form_pulldown" >
            <option value="2nd">1 </option> 
            <option value="1st">2</option> 
            <option value="2nd">3</option> 
            <option value="3rd">4</option> 
            <option value="4th">4</option> 
            <option value="4th">5 </option> 
            <option value="4th">6 </option> 
            <option value="4th">Other  </option> 
            </select > <input id="mini_box2" type="number" /> </div></td>
</tr>
<tr>
<td id="t1">Fresh  </td>
<td><div  id="ch_option"> 
            <select  id="form_pulldown" >
            <option value="2nd">1 </option> 
            <option value="1st">2</option> 
            <option value="2nd">3</option> 
            <option value="3rd">4</option> 
            <option value="4th">4</option> 
            <option value="4th">5 </option> 
            <option value="4th">6 </option> 
            <option value="4th">Other  </option> 
            </select > <input id="mini_box2" type="number" />  </div></td>
</tr>

<tr>
<td id="t1"> Salted   </td>
<td><div  id="ch_option"> 
            <select  id="form_pulldown" >
            <option value="2nd">1 </option> 
            <option value="1st">2</option> 
            <option value="2nd">3</option> 
            <option value="3rd">4</option> 
            <option value="4th">4</option> 
            <option value="4th">5 </option> 
            <option value="4th">6 </option> 
            <option value="4th">Other  </option> 
            </select > <input id="mini_box2" type="number" />  </div></td>
</tr>

<tr>
<td id="t1"> Salted   </td>
<td><div  id="ch_option"> 
            <select  id="form_pulldown" >
            <option value="2nd">1 </option> 
            <option value="1st">2</option> 
            <option value="2nd">3</option> 
            <option value="3rd">4</option> 
            <option value="4th">4</option> 
            <option value="4th">5 </option> 
            <option value="4th">6 </option> 
            <option value="4th">Other  </option>                                                                                    
            </select > <input id="mini_box2" type="number" />  </div></td>
</tr>

<tr>
<td id="t1"> Other  </td>
<td><div  id="ch_option"> 
<div id="form_input_div" > <input id="form_input" type='text' placeholder="" />  </div>  </div></td>
</tr>

</table>
</div>
<div style={{height:"20px"}} ></div>


<div id="inpthader" >Fish Disease Incidences</div>
<div id="div_sep">
<div id="inpthader" >Have you encountered any inexplicable and significant deaths of fish on the Lower Zambezi?</div>
  <div  id="ch_option"> <input name="cfi4" type='radio' placeholder=""  /> Yes    </div>
  <div  id="ch_option"> <input name="cfi4" type='radio' placeholder=""  /> No    </div>
  
<div style={{height:"20px"}} ></div>

<div id="inpthader" >If yes, state the exact area</div>
<div id="form_input_div" > <input id="form_input" type='text' placeholder="" />  </div>

<div id="inpthader" >The year of encounter</div>
<div id="form_input_div" > <input id="form_input" type='text' placeholder="" />  </div>
</div>
<div style={{height:"20px"}} ></div>

<div id="div_sep">
<div id="inpthader" >Rank the fish species in order of susceptibility to observed diseases</div>
  <div  id="ch_option"> <input name="cfi4" type='radio' placeholder=""  /> Yes    </div>
  <div  id="ch_option"> <input name="cfi4" type='radio' placeholder=""  /> No    </div>
  
<div style={{height:"20px"}} ></div>

<div id="inpthader" >Where are these chemicals obtained from?</div>
<div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Local Agro-dealers  </div>
<div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Larger Towns outside Chirundu  </div>
<div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Extracts from local trees  </div>
<div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Smuggled in to the Country  </div>
<div  id="ch_option"> <input name="vcs2" type='checkbox' placeholder=""  /> Other (specify)  </div>
<div id="form_input_div" > <input id="form_input" type='text' placeholder="" />  </div>
</div>
<div style={{height:"20px"}} ></div>

      </div>


      </div>

      
      <div id="p_save" >
        <div id="save" >Submit</div></div>
      
      </div>
      

      </div>

      </div>

      </div>
</div>
  );
}

export default App;
