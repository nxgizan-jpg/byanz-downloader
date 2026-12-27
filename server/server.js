require('dotenv').config();
const express=require('express');
const cors=require('cors');
const app=express();
app.use(cors());
app.use(express.json({limit:'1mb'}));
app.get('/api/health',(req,res)=>res.json({ok:true,service:'ByannZ Downloader API'}));
app.post('/api/download',async(req,res)=>{
  const {platform,format,url}=req.body||{};
  if(!['youtube','tiktok','instagram'].includes(platform))return res.status(400).json({error:'Platform tidak didukung.'});
  if(!['mp4','mp3'].includes(format))return res.status(400).json({error:'Format tidak didukung.'});
  if(typeof url!=='string'||!/^https?:\/\//i.test(url))return res.status(400).json({error:'URL tidak valid.'});
  const hostKey={youtube:'YOUTUBE_API_HOST',tiktok:'TIKTOK_API_HOST',instagram:'INSTAGRAM_API_HOST'}[platform];
  const endpointKey={youtube:'YOUTUBE_ENDPOINT',tiktok:'TIKTOK_ENDPOINT',instagram:'INSTAGRAM_ENDPOINT'}[platform];
  const endpoint=process.env[endpointKey];
  if(!process.env.RAPIDAPI_KEY)return res.status(503).json({error:'RAPIDAPI_KEY belum diatur di file .env server.'});
  if(!endpoint)return res.status(501).json({error:`Endpoint REST untuk ${platform} belum diisi. Buka dokumentasi API RapidAPI dan isi ${endpointKey} di .env; konfigurasi MCP saja bukan URL REST.`});
  try{
    // API tiap provider punya parameter dan bentuk respons berbeda.
    // Sesuaikan query/header/response di bawah dengan dokumentasi endpoint yang dipilih.
    const apiUrl=new URL(endpoint);
    apiUrl.searchParams.set('url',url);
    if(format==='mp3')apiUrl.searchParams.set('format','mp3');
    const response=await fetch(apiUrl,{headers:{'x-rapidapi-host':process.env[hostKey],'x-rapidapi-key':process.env.RAPIDAPI_KEY}});
    const body=await response.json().catch(()=>({}));
    if(!response.ok)return res.status(502).json({error:body.message||`Provider API merespons HTTP ${response.status}.`});
    const downloadUrl=body.downloadUrl||body.download_url||body.url||body.data?.downloadUrl||body.data?.download_url||body.data?.url;
    if(!downloadUrl)return res.status(502).json({error:'Respons API belum cocok dengan parser contoh. Sesuaikan pembacaan respons server.js dengan dokumentasi provider.'});
    return res.json({message:'Tautan siap diunduh.',downloadUrl});
  }catch(e){return res.status(502).json({error:'Gagal menghubungi provider API.'})}
});
app.listen(process.env.PORT||3000,()=>console.log(`ByannZ API server listening on ${process.env.PORT||3000}`));