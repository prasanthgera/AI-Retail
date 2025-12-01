import React from 'react'

export default function CategoryCard({ title, image, description }){
  return (
    <div style={{width:280, border:'1px solid #e6e6e6', borderRadius:8, overflow:'hidden', boxShadow:'0 2px 6px rgba(0,0,0,0.06)', background:'#fff'}}>
      <div style={{height:160, overflow:'hidden'}}>
        <img src={image} alt={title} style={{width:'100%', height:'160px', objectFit:'cover', display:'block'}} />
      </div>
      <div style={{padding:12}}>
        <h4 style={{margin:0, marginBottom:8}}>{title}</h4>
        {description && <p style={{margin:0, color:'#555', fontSize:13}}>{description}</p>}
        <div style={{marginTop:12, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <button style={{padding:'8px 12px', borderRadius:6, border:'none', background:'#0366d6', color:'#fff', cursor:'pointer'}}>View</button>
          <button style={{padding:'8px 12px', borderRadius:6, border:'1px solid #ddd', background:'#fff', cursor:'pointer'}}>Add</button>
        </div>
      </div>
    </div>
  )
}
