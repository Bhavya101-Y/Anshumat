export default function handler(req, res){
  if(req.method !== 'POST') return res.status(405).json({message:'Method Not Allowed'});
  const {name,email,program} = req.body;
  if(!name || !email || !program) return res.status(400).json({message:'All fields required'});
  console.log('New Registration:', {name,email,program});
  res.status(200).json({message:'Registration received!'});
}
