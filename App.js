import React, {useState} from 'react';
import {SafeAreaView, View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, StatusBar} from 'react-native';

const P='#6757E8', BG='#F7F6FC', INK='#211D3A', MUTED='#77748C';
const people=[
 {name:'Aarav',city:'Pune',tag:'Music · Travel',initial:'A',color:'#E8E3FF'},
 {name:'Sana',city:'Nashik',tag:'Books · Art',initial:'S',color:'#FFE8EF'},
 {name:'Rohan',city:'Nagpur',tag:'Fitness · Movies',initial:'R',color:'#E2F4EF'}
];
function Btn({title,onPress,light=false}){return <TouchableOpacity onPress={onPress} style={[s.btn,light&&s.light]}><Text style={[s.btnText,light&&{color:P}]}>{title}</Text></TouchableOpacity>}
function Field({label,placeholder,secure}){return <View style={{marginBottom:13}}><Text style={s.label}>{label}</Text><TextInput placeholder={placeholder} secureTextEntry={secure} placeholderTextColor="#A09CAF" style={s.input}/></View>}
export default function App(){
 const [screen,setScreen]=useState('Welcome'),[tab,setTab]=useState('Home'),[email,setEmail]=useState('');
 const goAuth=()=>setScreen('Sign in');
 const header=(title,sub)=><View style={{marginBottom:18}}><Text style={s.h1}>{title}</Text>{!!sub&&<Text style={s.sub}>{sub}</Text>}</View>;
 const card=(children)=><View style={s.card}>{children}</View>;
 const nav=['Home','Discover','Chats','Profile'];
 return <SafeAreaView style={s.safe}><StatusBar barStyle="dark-content" backgroundColor={BG}/>
 {screen==='Welcome'||screen==='Sign in'||screen==='Create account'?<ScrollView contentContainerStyle={s.page}>
 <Text style={s.logo}>connectly<Text style={{color:'#A99EFF'}}>.</Text></Text>
 <Text style={s.tagline}>Real people. Meaningful connections.</Text>
 <View style={s.hero}><Text style={s.heroKicker}>A SPACE TO BE YOURSELF</Text><Text style={s.heroTitle}>Friendship starts with a hello. 💜</Text><Text style={s.heroText}>Meet people with shared interests, have thoughtful conversations and feel a little more connected.</Text></View>
 {header(screen==='Welcome'?'Welcome to Connectly':screen==='Sign in'?'Good to see you again':'Create your account','A respectful community for adults 18 and above.')}
 {screen!=='Welcome'&&<>{card(<><Field label="Email address" placeholder="you@example.com"/><Field label="Password" placeholder="At least 8 characters" secure/></>)}</>}
 <Btn title={screen==='Welcome'?'Get started':screen==='Sign in'?'Sign in':'Create account'} onPress={()=>screen==='Welcome'?setScreen('Create account'):setScreen('Home')}/>
 <Btn title={screen==='Sign in'?'Create account': 'I already have an account'} light onPress={()=>setScreen(screen==='Sign in'?'Create account':'Sign in')}/>
 <Text style={s.foot}>18+ only  ·  Respect  ·  Privacy  ·  Safety</Text>
 </ScrollView>:<>
 <ScrollView contentContainerStyle={s.page}>
 {tab==='Home'&&<>{header('Hello, friend 👋','A little connection can brighten your day.') }
 <View style={s.hero}><Text style={s.heroKicker}>YOUR CONNECTLY SPACE</Text><Text style={s.heroTitle}>You belong here.</Text><Text style={s.heroText}>Find your people, one conversation at a time.</Text><Btn title="Discover people" onPress={()=>setTab('Discover')}/></View>
 {card(<><Text style={s.cardTitle}>Your community, your pace</Text><Text style={s.body}>Connect through interests. Share only what feels comfortable. You are always in control.</Text></>)}
 {card(<><Text style={s.cardTitle}>A safer space</Text><Text style={s.body}>✓ 18+ community  ·  ✓ Block and report  ·  ✓ Approximate area only</Text></>)}
 </>}
 {tab==='Discover'&&<>{header('Discover','People who may share your interests.')}{people.map(p=>card(<View style={s.person}><View style={[s.avatar,{backgroundColor:p.color}]}><Text style={s.avatarText}>{p.initial}</Text></View><View style={{flex:1}}><Text style={s.cardTitle}>{p.name}</Text><Text style={s.muted}>{p.city} · Approximate area</Text><Text style={s.interest}>{p.tag}</Text></View><TouchableOpacity style={s.smallBtn}><Text style={s.smallBtnText}>Connect</Text></TouchableOpacity></View>))}<Text style={s.foot}>Sample profiles for preview only.</Text></>}
 {tab==='Chats'&&<>{header('Messages','Your conversations, all in one place.')}{card(<><Text style={s.cardTitle}>No conversations yet</Text><Text style={s.body}>When you connect with someone and they accept, your chat will appear here.</Text><Btn title="Find people" onPress={()=>setTab('Discover')}/></>)}</>}
 {tab==='Profile'&&<>{header('Your profile','Manage your space and preferences.')}{card(<><View style={s.avatar}><Text style={s.avatarText}>Y</Text></View><Text style={s.cardTitle}>Your Connectly profile</Text><Text style={s.body}>Add a short introduction and interests when you create your account.</Text></>)}{['Language · Marathi','Discovery radius · 10 km','Discovery visibility · Off','Privacy & safety','Verification · Not verified'].map(x=>card(<Text style={s.rowText}>{x}</Text>))}</>}
 </ScrollView>
 <View style={s.nav}>{nav.map(n=><TouchableOpacity key={n} onPress={()=>setTab(n)} style={s.navItem}><Text style={[s.navText,tab===n&&{color:P,fontWeight:'800'}]}>{({Home:'⌂',Discover:'⌕',Chats:'▤',Profile:'◉'})[n]}</Text><Text style={[s.navLabel,tab===n&&{color:P,fontWeight:'800'}]}>{n}</Text></TouchableOpacity>)}</View>
 </>}
 </SafeAreaView>
}
const s=StyleSheet.create({
 safe:{flex:1,backgroundColor:BG},page:{padding:21,paddingTop:25,paddingBottom:36,flexGrow:1},
 logo:{fontSize:34,fontWeight:'900',letterSpacing:-1.2,color:P},tagline:{fontSize:13,color:MUTED,marginTop:2,marginBottom:23},
 hero:{backgroundColor:'#ECE8FF',borderRadius:26,padding:23,marginBottom:24,borderWidth:1,borderColor:'#E1DBFF'},
 heroKicker:{fontSize:10,fontWeight:'900',letterSpacing:1.6,color:P,marginBottom:12},
 heroTitle:{fontSize:27,lineHeight:34,fontWeight:'900',letterSpacing:-.7,color:'#30265F'},
 heroText:{fontSize:14,lineHeight:22,color:'#5F587B',marginTop:10,marginBottom:8},
 h1:{fontSize:27,fontWeight:'900',letterSpacing:-.6,color:INK},sub:{fontSize:14,lineHeight:21,color:MUTED,marginTop:5},
 card:{backgroundColor:'#FFF',borderWidth:1,borderColor:'#EAE7F4',borderRadius:20,padding:17,marginBottom:12,shadowColor:'#30265F',shadowOpacity:.04,shadowRadius:12,elevation:1},
 cardTitle:{fontSize:16,fontWeight:'800',color:INK,marginBottom:5},body:{fontSize:14,lineHeight:22,color:'#625E73'},label:{fontSize:13,fontWeight:'700',color:'#514B68',marginBottom:7},
 input:{height:51,borderWidth:1,borderColor:'#E8E4F0',backgroundColor:'#FBFAFE',borderRadius:13,paddingHorizontal:14,fontSize:15,color:INK},
 btn:{height:51,backgroundColor:P,borderRadius:15,alignItems:'center',justifyContent:'center',marginTop:9,shadowColor:P,shadowOpacity:.16,shadowRadius:8,elevation:2},
 light:{backgroundColor:'#F0EDFF',borderWidth:1,borderColor:'#E4DEFF',shadowOpacity:0,elevation:0},
 btnText:{fontSize:15,fontWeight:'800',color:'#FFF'},foot:{fontSize:12,color:'#9994A8',textAlign:'center',marginTop:24,lineHeight:19},
 person:{flexDirection:'row',alignItems:'center',gap:12},avatar:{width:52,height:52,borderRadius:18,backgroundColor:'#E8E3FF',alignItems:'center',justifyContent:'center',marginBottom:8},avatarText:{fontSize:22,fontWeight:'900',color:P},muted:{fontSize:12,color:MUTED},interest:{fontSize:12,color:P,fontWeight:'700',marginTop:5},
 smallBtn:{backgroundColor:'#F0EDFF',paddingHorizontal:12,paddingVertical:10,borderRadius:12},smallBtnText:{color:P,fontWeight:'800',fontSize:12},
 rowText:{fontSize:14,fontWeight:'700',color:INK},nav:{height:67,backgroundColor:'#FFF',borderTopWidth:1,borderColor:'#EAE7F4',flexDirection:'row',justifyContent:'space-around',alignItems:'center',paddingBottom:4},
 navItem:{alignItems:'center',justifyContent:'center',minWidth:60},navText:{fontSize:22,color:'#9994A8'},navLabel:{fontSize:10,color:'#9994A8',marginTop:2}
});