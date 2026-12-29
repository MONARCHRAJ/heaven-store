import React,{useEffect,useState} from 'react';
import { ShieldCheck, Store, LogOut } from 'lucide-react';
import AdminPanel from './AdminPanel';

export default function AdminPage({api}){
 const [token,setToken]=useState(()=>localStorage.getItem('heaven_token')||'');
 const [email,setEmail]=useState('');
 const [password,setPassword]=useState('');
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState('');
 const [admin,setAdmin]=useState(false);
 useEffect(()=>{
  if(!token)return;
  fetch(api+'/auth/me',{headers:{Authorization:'Bearer '+token}})
   .then(async r=>{const d=await r.json();if(!r.ok)throw Error(d.message||'Session expired');if(d.user?.role!=='admin')throw Error('This account is not an admin account.');setAdmin(true);})
   .catch(e=>{setError(e.message);setAdmin(false);});
 },[api,token]);
 async function login(e){
  e.preventDefault();setBusy(true);setError('');
  try{
   const r=await fetch(api+'/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})});
   const d=await r.json();if(!r.ok)throw Error(d.message||'Sign in failed.');
   if(d.user?.role!=='admin')throw Error('This account is not an admin account. Use your HEAVEN admin credentials.');
   localStorage.setItem('heaven_token',d.token);localStorage.setItem('heaven_user',JSON.stringify(d.user));
   setToken(d.token);setAdmin(true);setPassword('');
  }catch(e){setError(e.message)}finally{setBusy(false)}
 }
 function logout(){localStorage.removeItem('heaven_token');localStorage.removeItem('heaven_user');setToken('');setAdmin(false);setPassword('');setError('');}
 if(admin&&token)return <AdminPanel api={api} token={token} fullPage onClose={()=>{}} onChanged={()=>{}}/>;
 return <div className="admin-login-page">
  <header className="admin-login-header"><a href="/" className="admin-brand">HEAVEN<span>®</span></a><a href="/" className="admin-store-link"><Store size={15}/> Back to store</a></header>
  <main className="admin-login-wrap"><section className="admin-login-card">
   <div className="admin-login-icon"><ShieldCheck size={24}/></div>
   <small>HEAVEN · PRIVATE ACCESS</small><h1>Admin sign in</h1>
   <p>Sign in with your store administrator account to manage products, stock and customer orders.</p>
   <form onSubmit={login}><label>Email address<input type="email" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label>Password<input type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required/></label>
   {error&&<p className="form-error">{error}</p>}<button className="admin-login-submit" disabled={busy}>{busy?'SIGNING IN…':'SIGN IN TO DASHBOARD'}</button></form>
   <p className="admin-login-foot">Administrator access only. Customer accounts cannot access this page.</p>
  </section></main>
 </div>;
}
