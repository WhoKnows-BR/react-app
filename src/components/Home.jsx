import React, { useState } from "react";
import Typography from "@mui/material/Typography";
import {Button, Container, Stack, Box, Grid} from "@mui/material";
import Favourites from "./FaveProducts";
import BannerImg from "./img/techstore.png";

function Home() {

  const [index, setIndex] = useState(0);

  function handleClickNext() {
    //index = index + 1;
    if (index < 3) setIndex(index + 1);
    else setIndex(0);
  }

  function handleClickPrev() {
    //index = index + 1;
    if (index > 0) setIndex(index - 1);
    else setIndex(3);
  }

  let data = Favourites[index];

    return (
    <Container sx={{ mt: 2 }}>
      <Typography color="primary" variant="h2" component="h1">
        Home
      </Typography>
      <Grid container>
        <Grid size={5} sx={{ p: 1 }}>
          <Box>
            <Typography color="black" variant="h4" component="h2">
              Edin-Tech
            </Typography>
            <Typography color="black" variant="p" component="p" sx={{ mb: 3 }}>
            For your mobile needs!
            At Edin-Tech Store, we are dedicated to providing the latest smartphones, tablets, and we pride ourselves on friendly customer service, expert advice, and helping our community stay connected with the best mobile technology available.
            Whether you are looking for a new device or chargers, screen protectors or fashionable cases, or other tech necessities. We offer all of our products at competitive prices right in Edinburgh!
            </Typography>
            <a href="/about">
              <Button variant="contained" size="large" sx={{ p: 1 }} fullWidth>
                View Our About Us Page!
              </Button>
            </a>
          </Box>
        </Grid>
        <Grid size={7}>
          <Box
            component="img"
            sx={{
              height: '75%',
              width: '100%',
              maxHeight: { xs: '75vh', md: '75vh' },
              maxWidth: { xs: '100vw', md: '100vw' },
              }}
            alt="The house from the offer."
            src={BannerImg}
          />
        </Grid>
      </Grid>
      


    <Container >

        <Grid container sx={{ display: 'flex', alignSelf: 'center'}}>

          <Grid size={4}>
            <Typography color="black" variant="h4" component="h2">What We Offer + Our Featured Products</Typography>

            <Typography color="black" variant="p" component="p">
              We offer devices and accessories from leading brands at competitive prices and provide affordable options that work just as well as the big brands for those looking to spend less!
              <Stack>
                <ul>
                  <li>Smartphones</li>
                  <li>Tablets</li>
                  <li>Phone cases and covers</li>
                  <li>Screen protectors</li>
                  <li>Chargers and USB cables</li>
                </ul>
              </Stack>
            </Typography>
          </Grid>
          <Grid container size={8} fullWidth sx={{ display: 'flex', alignSelf: 'right', alignContent:'flex-end', justifyContent:'flex-end', mb:10}} >
            
              <Grid size={2} sx={{ display: 'flex', flexDirection: 'column', alignSelf: 'center'}}>
                  <Button onClick={handleClickPrev} variant="contained" size="large" sx={{ p: 1 }} fullWidth><Typography variant="h5">Prev</Typography></Button>
              </Grid>
              <Grid size={6}>
                  <Box sx={{ display: 'flex', flexDirection: 'column',alignItems: 'center'}}>
                      <Typography color="black" variant="h4" component="h2">{data.name}</Typography>
                     <Box sx={{height: '100%',width: '100%', aspectRatio: "1 / 1", overflow: "clip",borderRadius: 2, display:'flex', justifySelf:'center', justifyContent:'space-around', alignItems: 'center'}}>
                        <Box
                        component="img"
                        sx={{display:'flex',backgroundColor:'#fff',width: "100%", height: "100%", objectFit:"contain", justifySelf:'center', justifyContent:'space-around', alignItems: 'center'}}
                        alt="Product Image"
                        src={data.img}
                        />
                      </Box>
                  </Box>


                  <Box>
                      <Typography color="black" variant="body1" align="center">{data.description}</Typography>
                      <Typography color="black" variant="h5">{data.price}</Typography>
                  </Box>
              </Grid>
              <Grid size={2} sx={{ display: 'flex', flexDirection: 'column', alignSelf: 'center'}}>
                  <Button onClick={handleClickNext} variant="contained" size="large" sx={{ p: 1 }} fullWidth><Typography variant="h5">Next</Typography></Button>
              </Grid>
          </Grid>
        </Grid>


    </Container>



    </Container>
    );
}

export default Home;
