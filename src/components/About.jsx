import React from "react";
import Typography from "@mui/material/Typography";
import {Container, Box, Grid,} from "@mui/material";
import BannerImg from "./img/techstore.png";

function About() {
  return <Container sx={{ mt: 2 }}>
    <Typography color="primary" variant="h2" component="h1">
      About Us
    </Typography>
    
    <Typography color="black" variant="h4" component="h2" sx={{pt:3}}>Here to learn more? Great!</Typography>

    <Grid container spacing={3}>
      <Grid size={8}>
          <Box
            component="img"
            sx={{height: '75%', width: '100%', maxHeight: { xs: '75vh', md: '75vh' }, maxWidth: { xs: '100vw', md: '100vw' }, }}
            alt="The house from the offer."
            src={BannerImg}
          />
      </Grid>

      <Grid size={4}>
      <Typography color="black" variant="h4" component="h2" sx={{pt:3}}>What We're About at Edin-Tech</Typography>
      <Typography color="black" variant="body1" component="p" sx={{p:1}}>
        At Edin Tech, we are proud to be a local Edinburgh business built around trust and a passion for technology. Our mission is to serve as a reliable shop where customers can expect consistent support, great value and friendly staff.
      </Typography>

      <Typography color="black" variant="body1" component="p" sx={{p:1}}>
        We value quality and reliability. Whether you are visiting us for device support, or to buy the latest smartphone. Our team is dedicated to helping each customer find the right solution for their needs without pressure or confusion.
      </Typography>
      </Grid>
    </Grid>
  </Container>;
}

export default About;
