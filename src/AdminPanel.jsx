import React, { useEffect, useState } from 'react';
import { X, Pencil, Archive, RefreshCw } from 'lucide-react';
const empty={name:'',description:'',category:'Men',price:'',compareAtPrice:'',stock:'0'};
const base=api=>api.replace(/\/api\/?$/,'');
const imageUrl=(api,value)=>!value?'':/^https?:\/\//i.test(value)?value:base(api)+value;
export default function AdminPanel({api,token,onClose,onChanged}){
 const [items,setItems]=useState([]),[form,setForm]=useState(empty),[editing,setEditing]=useState(null),[file,setFile]=useState(null),[preview,setPreview]=useState(''),[busy,setBusy]=useState(false),[error,setError]=useState(''),[message,setMessage]=useState('');
 const headers={Authorization:'Bearer '+token};
 async function load(){setBusy(true);try{const r=await fetch(api+'/products/manage/all',{headers});const d=await r.json();if(!r.ok)throw Error(d.message||'Could not load products');setItems(d.products||[]);setError('')}catch(e){setError(e.message)}finally{setBusy(false)}}
 useEffect(()=>{load()},[]);
 useEffect(()=>{if(!file){setPreview(editing?.image?imageUrl(api,editing.image):'');return}const u=URL.createObjectURL(file);setPreview(u);return()=>URL.revokeObjectURL(u)},[file,editing,api]);
 const set=(k,v)=>setForm(x=>({...x,[k]:v}));
 function reset(){setForm(empty);setEditing(null);setFile(null);setPreview('');setError('')}
 function edit(p){setEditing(p);setForm({name:p.name||'',description:p.description||'',category:p.category||'Men',price:String(p.price||''),compareAtPrice:String(p.compareAtPrice||''),stock:String(p.stock??0)});setFile(null);setError('')}
 async function save(e){e.preventDefault();setBusy(true);setError('');setMessage('');try{if(!editing&&!file)throw Error('Select a product image first.');const body=new FormData();Object.entries(form).forEach(([k,v])=>body.append(k,v));if(file)body.append('image',file);const r=await fetch(api+'/products'+(editing?'/'+editing._id:''),{method:editing?'PATCH':'POST',headers,body});const d=await r.json();if(!r.ok)throw Error(d.message||'Unable to save product');setMessage(editing?'Product updated.':'Product added to the shop.');reset();await load();onChanged()}catch(e){setError(e.message)}finally{setBusy(false)}}
 async function archive(p){if(!window.confirm('Remove '+p.name+' from the shop?'))return;setBusy(true);try{const r=await fetch(api+'/products/'+p._id,{method:'DELETE',headers});const d=await r.json();if(!r.ok)throw Error(d.message||'Unable to remove product');setMessage('Product removed from storefront.');await load();onChanged()}catch(e){setError(e.message)}finally{setBusy(false)}}
 return <div className="modal-backdrop admin-backdrop" onClick={onClose}><section className="admin-modal" onClick={e=>e.stopPropagation()}>
 <div className="admin-heading"><div><small>HEAVEN · SHOP MANAGEMENT</small><h2>Products</h2><p>Only shop admins can add and manage products.</p></div><button className="modal-close" onClick={onClose}><X/></button></div>
 <form className="admin-form" onSubmit={save}><h3>{editing?'Edit product':'Add a product'}</h3><div className="admin-fields">
 <label>Product name<input value={form.name} onChange={e=>set('name',e.target.value)} required maxLength="100"/></label>
 <label>Category<select value={form.category} onChange={e=>set('category',e.target.value)}><option>Men</option><option>Women</option></select></label>
 <label>Price (₹)<input type="number" min="1" value={form.price} onChange={e=>set('price',e.target.value)} required/></label>
 <label>Compare-at price (₹)<input type="number" min="0" value={form.compareAtPrice} onChange={e=>set('compareAtPrice',e.target.value)}/></label>
 <label>Stock quantity<input type="number" min="0" value={form.stock} onChange={e=>set('stock',e.target.value)}/></label>
 <label className="admin-wide">Description<textarea rows="3" value={form.description} onChange={e=>set('description',e.target.value)}/></label>
 <label className="admin-wide">Product image (JPG, PNG, WEBP · max 5 MB)<input type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>setFile(e.target.files?.[0]||null)} required={!editing}/></label></div>
 {preview&&<div className="admin-preview"><img src={preview} alt="Preview"/><span>{file?'New image selected':'Current product image'}</span></div>}
 {error&&<p className="form-error">{error}</p>}{message&&<p className="admin-notice">{message}</p>}
 <div className="admin-buttons"><button className="checkout" disabled={busy}>{busy?'SAVING…':editing?'SAVE CHANGES':'ADD PRODUCT'}</button>{editing&&<button type="button" className="admin-cancel" onClick={reset}>CANCEL</button>}</div></form>
 <div className="admin-list-heading"><h3>Shop catalogue ({items.length})</h3><button type="button" onClick={load} disabled={busy}><RefreshCw size={14}/> Refresh</button></div>
 <div className="admin-product-list">{items.map(p=><div className="admin-product" key={p._id}><img src={imageUrl(api,p.image)} alt={p.name}/><div className="admin-product-info"><b>{p.name}</b><span>{p.category} · ₹{Number(p.price).toLocaleString('en-IN')} · Stock {p.stock}</span><small>{p.active?'Visible in shop':'Archived'}</small></div><button type="button" onClick={()=>edit(p)} title="Edit"><Pencil size={16}/></button>{p.active&&<button type="button" onClick={()=>archive(p)} title="Remove"><Archive size={16}/></button>}</div>)}</div>
 </section></div>
}
