'use strict';
resize();
genTextures();
genWorld((Math.random()*1e9)|0);
checkSave();
gt=CYC*.2;
requestAnimationFrame(frame);
