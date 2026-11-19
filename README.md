# aquaflow_well
Aqua flow finder is a esp32-wroom-devkit-v1 based project , this project is about finding wherather there is a presence of water in our rural public water tank
The principle :
   Current will alway travels in a conductor medium 
Required Components :  
  Esp-32-wroom-devkit-v1 ,
  small pvc pipe ,
  few nails,
  insulation tape , 
  few thick single or multicore wire,
  few protype based jumper wire.

The Logic:
   What i have did is that typical float senors or water monitor sensor costs too much money ( IM broke @$$ rn ) so i created my own diy water monitor sensor 
   this is based on the principle of current pass in a conductive medium , 
   i have put some holes in a straight line of the PVC pipe with a same distance to one hole with another and i have shoved the nails into that holes which are kept in a constant 
   distant with each other, and leave a few mm of the head portion stciking out and i have coiled or winded some the wire to the nails and then i made the wire to connect with 
   the GPIO pins of the ESP-32 and like few is one is too with the GPIO and another to the Ground like 

   i mean , that if the water is passed into that pipe there will be an electric condution happens inside that pip ( the system is becomes to a closed circuit ) and thus that 
   indicates that there is a presence of water and in addition to that , i have also palced multiple PVC pipes with the same circuitry logic and thus these acts as an important 
   complete working DIY water level monitoring 


   How it montiors the water level ? :
      like a well or an tank is vertivcal up to the ground and thus by inserting a multipe PVC pipes with a known and measred distance inside the water well or tank  makes this much
      more calculating since the well or tank is round thus by knwoing the diameter or the radius and then the length of the body this will be turns out to be a complete 
      water level monitoring system 

  TechStack :
        Html,CSS, web page and the frontend 
        Javascript contains my API key and the tonken 
        Arduino IDE for flashing my esp32 code 
        google firebase : for the realtime database and the api keys from it 
        openleaflet : for the map to show how much level of water is present in that process
      
