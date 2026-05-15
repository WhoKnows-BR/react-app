import React from "react";
import {Button, Container,Box, Typography} from "@mui/material";

//create component Heading
function productList(props) {
  return (
<Container sx={{background:'#dddd', m:1, p:4, gap:1, display: 'flex', flexDirection:'column', justifyContent:'center',}}>
    <Typography color="black" variant="h5" component="h2" sx={{display:'flex', justifyContent:'space-around', mt:-2, p:0}}>{props.productName}</Typography>
    <Box sx={{ display:'flex', justifyContent:'space-around', justifySelf:'center', alignItems: 'center', m:0, p:0 }}>
          <Box sx={{height: '100%',width: '100%', aspectRatio: "1 / 1", overflow: "clip",borderRadius: 2, display:'flex', justifySelf:'center', justifyContent:'space-around', alignItems: 'center'}}>
            <Box
            component="img"
            sx={{display:'flex',backgroundColor:'#fff',width: "100%", height: "100%", objectFit:"contain", justifySelf:'center', justifyContent:'space-around', alignItems: 'center'}}
            alt="Product Image"
            src={props.images}
        />
    </Box>
    </Box>
                    <Box>
        <Typography color="black" variant="subtitle1" align="center" sx={{ mt: 1 }}>{props.type}</Typography>
        <Typography color="black" variant="body1" align="center" sx={{ mt: 3 }}>{props.desc}</Typography>
        <Typography color="black" variant="h5" sx={{ mb: 1 }}>{props.price}</Typography>
        <Button variant="contained" size="large" sx={{ mb: 0 }} >Add to Cart</Button>
    </Box>
</Container>
  );
}




export default productList;
