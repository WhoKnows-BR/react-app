import React from "react";
import Tablets from "./Tablets";
import Smartphone from "./Smartphones";
import Accessories from "./Accessories";
import {Container, Grid, Typography} from "@mui/material";



function Products() {
  return (
    <Container sx={{ mt: 2 }}>
      <Typography color="primary" variant="h2" component="h1">
        Products
      </Typography>
    <Grid container spacing={-5} sx={{ display: 'flex', justifyContent:'space-evenly'}}>
      <Grid size={3.5}>
        <h1 className="productHeader">Tablets</h1>
        <Tablets />
    </Grid>

      <Grid size={3.5}>
          <h1 className="productHeader">Smartphones</h1>
          <Smartphone />
      </Grid>
    

    <Grid size={3.5}>
      <h1 className="productHeader">Accessories</h1>
      <Accessories />
    </Grid>
  </Grid>
    </Container>
  );
}

export default Products;
