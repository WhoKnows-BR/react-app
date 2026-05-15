import React from "react";
import {Box,Button,Container,Paper,TextField,Typography} from "@mui/material";
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import YouTubeIcon from '@mui/icons-material/YouTube';

export default function ContactForm() {
  return (
    
    <Container sx={{ mt: 2, }}>
      <Typography color="primary" variant="h2" component="h1">
            Contact Us
          </Typography>

      <Paper elevation={0} sx={{ p: 0, borderRadius: 3, m:0, }}>
        <Box sx={{ p: 2, pb:0, mb:-2, borderRadius: 3, borderBottomRightRadius:0, borderBottomLeftRadius:0, backgroundColor:"#6d1b7b", color:"#FFF", }}>
          <Box sx={{ mb: 2 }}>
            <Typography variant="subtitle1">
              EMAIL ADDRESSS:
            </Typography>
            <Typography variant="body1">
              EdinTech@gmail.com
            </Typography>
          </Box>

          <Box sx={{ mb: 2 }}>
            <Typography variant="subtitle1">
              PHONE NUMBER:
            </Typography>
            <Typography variant="body1">
              +01234 567890
            </Typography>
          </Box>

          <Box sx={{ mb: 2 }}>
            <Typography variant="subtitle1">
              POST ADDRESS
            </Typography>
            <Typography variant="body1">
              10 Tech Street, CompuTown, Memoryland
            </Typography>
          </Box>

          <Box sx={{ mb: 2, pb:2,}}>
            <Typography variant="subtitle1">
              SOCIAL MEDIAS:
            
              </Typography>
            <Box>
              <YouTubeIcon sx={{p:0.5}} />
              <FacebookIcon sx={{p:0.5}}/>
              <TwitterIcon sx={{p:0.5}}/>
              <InstagramIcon sx={{p:0.5}}/>
            </Box>
          </Box >
        </Box>  

        <Box sx={{ m:0, p: 2, borderRadius: 3, borderTopRightRadius:0, borderTopLeftRadius:0, backgroundColor:"#b5b5b5", mb:10}}>
          <Typography variant="body1" color="text.secondary" sx={{ }}>
            Or, fill out this form below and we’ll get back to you!
          </Typography>
          <Box component="form">
            <TextField fullWidth label="Full Name" margin="normal" sx={{ backgroundColor:"#ffffff", }}
            />

            <TextField fullWidth label="Email Address" type="email" margin="normal" sx={{ backgroundColor:"#ffffff",}}
            />

            <TextField fullWidth label="Subject" margin="normal" sx={{ backgroundColor:"#ffffff",}}
            />

            <TextField fullWidth label="Message" multiline rows={5} margin="normal" sx={{ backgroundColor:"#ffffff",}}
            />

            <Button variant="contained" size="large" sx={{ mt: 3 }} fullWidth
            >
              Send Message
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}