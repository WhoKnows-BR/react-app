import React, { useState } from "react";
import Products from "./FaveProducts";
import {Button, Container, Stack, Box, Grid} from "@mui/material";

function Faves() {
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

  let data = Products[index];

  return (
    <Box>
        <div>
        <button onClick={handleClickPrev}>
                <h2>Prev</h2>
        </button>
        <button onClick={handleClickNext}>
                <h2>Next</h2>
        </button>
        <div className="card">
            <div className="top">
                <h2 className="name">{data.name}</h2>
                <img className="circle-img" src={data.img} alt="cupcake_img" />
            </div>
            <div className="bottom">
                <p className="info">{data.description}</p>
                <p className="info">{data.price}</p>
            </div>
        </div>
        </div>
    </Box>
  );
}