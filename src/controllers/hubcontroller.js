
//   import hub from "../models/hub.js";
import Hub from "../models/hub.js";

    //  ADD HUB

     export const addHub = async (req,res)=>{
         try{
               const {hubName,state,city,area,size,price, description} = req.body;

               const image = req.file ? req.file.filename : "";

               const hub = await Hub.create({
                  hubName,
                  state,
                  city,
                  area,
                  size,
                  price,
                  description,
                  image,
                  createdBy: req.user?.id || null
                  });

                  res.status(201).json({message:"HUB add succsseffuly",hub})
         }catch(err)
         {
             res.status(500).json({message:err.message})
         }
     }

       // GET ALL HUB 

        export const  getAllHub = async(req,res)=>{
            try{
                 const filter = {};

                 if(req.query.state) filter.state = req.query.state;
                 if(req.query.city) filter.city = req.query.city;

                 const hubs = await Hub.find(filter);
                 res.json(hubs);
            } catch(err)
            {
                res.state(500).json({message:err.message});
            }
        }

        //    GET SINGLE HUB

          export const getHubbyID = async (req,res)=>{
              try{
                 
               const hub = await Hub.findById(req.params.id);
               
               if(!hub)
               {
               return res.status(404).json({message:"Hub not available"});
               }
               res.json(hub);
              }catch(err)
              {
                res.status(500).json({message:err.message});
              };
          };

          // UPDATE HUB

          export const updateHub = async (req,res)=>{
            try{
                 const hub = await Hub.findByIdAndUpdate(
                     req.params.id,
                     req.body,
                     {new:true}
                 );

                 res.json({message:"HUB updated",hub})
            }catch(err)
            {
                res.status(500).json({message:err.message});
            }
          }


            //  HUB DELETED

            export const deleteHub = async (req,res)=>{
                 try
                 {
                    const hub = Hub.findOneAndDelete(req.params.id);

                    res.json({message:"HUB deleted"});
                 }
                 catch(err)
                 {
                    res.status(500).json({message:err.message});
                 }
            }

            // BUY HUB

            export const buyHub = async(req,res)=>{
                try
                {
                    const hub = await Hub.findById(req.params.id);

                    if(!hub || !hub.isAvailable)
                    {
                        return res.status(400).json({message:"HUB not available"})
                    }

                    hub.isAvailable = false;

                    await hub.save();

                    res.json({message:"HUB purchased susseccfully",hub});
                }catch(err)

                {
                     res.status(500).json({message:err.message});
                }
            };

           