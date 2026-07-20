var canvas = document.getElementById("render");
var gl = canvas.getContext("webgl");

if(!gl){
    console.error("webgl not supported");
}
console.log("game");




//resize
function CanvasStyeling(W , H , cn) {
    const Canvas_Element_ID = cn;
    const cc = document.getElementById(Canvas_Element_ID);

    var GAME_WIDTH = W;
    var GAME_HEIGHT = H;

    cc.width = GAME_WIDTH;
    cc.height = GAME_HEIGHT;

    const BODY = document.body.style;
    BODY.backgroundColor = "black";
    BODY.margin = "0";
    BODY.display = "flex";
    BODY.justifyContent = "center";
    BODY.alignItems = "center";
    BODY.height = "100vh";
    BODY.overflow = "hidden";

    const Canvas_styled = cc.style;
    Canvas_styled.backgroundColor = "white";
    Canvas_styled.imageRendering = "pixelated";
    Canvas_styled.display = "block";

    function resizeCanvas() {
        let windowRatio = window.innerWidth / window.innerHeight;
        let gameRatio = GAME_WIDTH / GAME_HEIGHT;

        if (windowRatio > gameRatio) {
            cc.style.height = window.innerHeight + "px";
            cc.style.width = (window.innerHeight * gameRatio) + "px";
        } else {
            cc.style.width = window.innerWidth + "px";
            cc.style.height = (window.innerWidth / gameRatio) + "px";
        }
    }

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas(); 
}










//engineObject
var shaderSource = {
    VS:``,
    FS:``,
}

var fullScreenSize = {

    width:window.innerWidth,
    height:window.innerHeight,

};

function setBackgroundColor(r , g , b ,a){

    gl.clearColor(r , g , b ,a);
    gl.clear(gl.COLOR_BUFFER_BIT);
    console.log(r , g , b , a);

}
function setSizeCanvas(width , height){
    console.log("W:",width);
    console.log("H:",height);

    canvas.height = height;
    canvas.width = width;
    CanvasStyeling(width , height , "render");
}
function setViewportCwebgl(){
    gl.viewport(0 , 0 , canvas.width , canvas.height);
}

function createShader(gl , type , source){

    var shader = gl.createShader(type);
    gl.shaderSource(shader , source);
    gl.compileShader(shader);

    var success = gl.getShaderParameter(shader , gl.COMPILE_STATUS);

    if(success){

        console.log("suc");
        return shader;

    }

    console.log(gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);



}
function createProgram(gl , VS , FS){
    var program = gl.createProgram();
    gl.attachShader(program , VS);
    gl.attachShader(program , FS);
    gl.linkProgram(program);

    var success = gl.getProgramParameter(program , gl.LINK_STATUS);

    if(success){

        console.log("Pro");
        return program;

    }

    console.log(gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    

}


//gameObject
var objectP1 = {
    createPoint2d:function(r , g , b , a , x , y ){

        shaderSource.VS = `
        void main(){
          gl_Position = vec4(${x} , ${y} , 0 ,1);
          gl_PointSize = 100.0;
        }
        `;

        shaderSource.FS = `
        void main(){
        gl_FragColor = vec4(${a} , ${g} , ${b} , ${a});
        
        }
        `;

        

        var vertexShader = createShader(gl , gl.VERTEX_SHADER , shaderSource.VS);
        var fragmentShader = createShader(gl , gl.FRAGMENT_SHADER , shaderSource.FS);
        var Theprogram = createProgram(gl , vertexShader , fragmentShader);
       // console.log("points");
       // console.log(r ,g , b ,a);

        gl.useProgram(Theprogram);

        gl.drawArrays(gl.POINTS , 0 , 1);


    },
};

var objectP2 = {

    defTriangle2d:function(IF_){
        switch(IF_){
            case true:
        //START

           
        shaderSource.VS = `
        attribute vec2 a_pos;

        void main(){
        gl_Position = vec4(a_pos, 0 , 1);

        }
        `;
        shaderSource.FS = `
        void main(){
        gl_FragColor = vec4(0 , 0, 1 , 1);
        }
        `;

        var vertexPosition = [
            0 , 0 ,
            0.5 , 0,
            0 , 0.5,
        ];

        var VertexShader = createShader(gl , gl.VERTEX_SHADER , shaderSource.VS);
        var FragmentShader = createShader(gl , gl.FRAGMENT_SHADER , shaderSource.FS);

        var Uprogram = createProgram(gl , VertexShader , FragmentShader);
        var ToFloat = new Float32Array(vertexPosition);
        //var 
        var Buffer = gl.createBuffer();
                gl.bindBuffer(gl.ARRAY_BUFFER , Buffer);

        gl.bufferData(gl.ARRAY_BUFFER , ToFloat ,gl.STATIC_DRAW);
        
        var getAttribLoc = gl.getAttribLocation(Uprogram , "a_pos");

        gl.enableVertexAttribArray(getAttribLoc);
        gl.bindBuffer(gl.ARRAY_BUFFER , Buffer);

        gl.vertexAttribPointer(getAttribLoc , 2 , gl.FLOAT , false , 0 , 0);


        gl.useProgram(Uprogram);
        gl.drawArrays(gl.TRIANGLES , 0 , 3);


        

        
        
      //END
     break;
            case false:
                console.log("closed");
            break;
        }
    },
    triangle2d:function(vx1  , vy1 , vx2 , vy2 , vx3 , vy3 , r , g , b , a , count){
        shaderSource.VS = `
        attribute vec2 a_pos;

        void main(){
        gl_Position = vec4(a_pos, 0 , 1);

        }
        `;
        shaderSource.FS = `
        void main(){
        gl_FragColor = vec4(${r} , ${g} , ${b} , ${a});
        }
        `;

        var vertexPosition = [
            vx1 , vy1,
            vx2 , vy2,
            vx3 , vy3,
        ];

        var VertexShader = createShader(gl , gl.VERTEX_SHADER , shaderSource.VS);
        var FragmentShader = createShader(gl , gl.FRAGMENT_SHADER , shaderSource.FS);

        var Uprogram = createProgram(gl , VertexShader , FragmentShader);
        var ToFloat = new Float32Array(vertexPosition);
        //var 
        var Buffer = gl.createBuffer();
                gl.bindBuffer(gl.ARRAY_BUFFER , Buffer);

        gl.bufferData(gl.ARRAY_BUFFER , ToFloat ,gl.STATIC_DRAW);
        
        var getAttribLoc = gl.getAttribLocation(Uprogram , "a_pos");

        gl.enableVertexAttribArray(getAttribLoc);
        gl.bindBuffer(gl.ARRAY_BUFFER , Buffer);

        gl.vertexAttribPointer(getAttribLoc , 2 , gl.FLOAT , false , 0 , 0);


        gl.useProgram(Uprogram);
        gl.drawArrays(gl.TRIANGLES , 0 , count);


        

        
        

    },
    v4:function(vx1 , vy1 , vx2 , vy2 , vx3 , vy3 , vx4 , vy4 , vx5 , vy5 , vx6 , vy6 , r , g , b ,a , count){
          shaderSource.VS = `
        attribute vec2 a_pos;

        void main(){
        gl_Position = vec4(a_pos, 0 , 1);

        }
        `;
        shaderSource.FS = `
        void main(){
        gl_FragColor = vec4(${r} , ${g} , ${b} , ${a});
        }
        `;

        var vertexPosition = [
            vx1 , vy1,
            vx2 , vy2,
            vx3 , vy3,
            vx4 , vy4 ,
            vx5 , vy5 ,
            vx6 , vy6,
        ];

        var VertexShader = createShader(gl , gl.VERTEX_SHADER , shaderSource.VS);
        var FragmentShader = createShader(gl , gl.FRAGMENT_SHADER , shaderSource.FS);

        var Uprogram = createProgram(gl , VertexShader , FragmentShader);
        var ToFloat = new Float32Array(vertexPosition);
        //var 
        var Buffer = gl.createBuffer();
                gl.bindBuffer(gl.ARRAY_BUFFER , Buffer);

        gl.bufferData(gl.ARRAY_BUFFER , ToFloat ,gl.STATIC_DRAW);
        
        var getAttribLoc = gl.getAttribLocation(Uprogram , "a_pos");

        gl.enableVertexAttribArray(getAttribLoc);
        gl.bindBuffer(gl.ARRAY_BUFFER , Buffer);

        gl.vertexAttribPointer(getAttribLoc , 2 , gl.FLOAT , false , 0 , 0);


        gl.useProgram(Uprogram);
        gl.drawArrays(gl.TRIANGLES , 0 , count);



    },
    image:function(x , y , h ,w ){
        //???
        shaderSource.VS = `

        `;
        shaderSource.FS = `

        `;


    },


    
};
//test

function pointBird_RUN(){

var pointBird = {
    x : 0 ,
    y : 0,
    s:0.05,

};
var ifJump = {
    jump:false,
    noJump:true,
};
var gravity = 0.04;
window.addEventListener("keypress",(e)=>{
    console.log(e.key);
    if(e.key == "w"){

        ifJump.jump = true;
        //ifJump.noJump = false;

    }
})
window.addEventListener("keyup", (e)=>{
    if(e.key == "w"){

        ifJump.jump = false;
        //ifJump.noJump = false;

    }
})

function gameLoop(){
    setSizeCanvas(500 , 500);
    setViewportCwebgl();
    setBackgroundColor(0 , 0 ,1, 1);

    pointBird.y -= gravity;

    if(ifJump.jump == true ){

        pointBird.y += pointBird.s;

    }
    if(ifJump.jump == false){
        pointBird.y = pointBird.y;
    }


    objectP1.createPoint2d(0 , 0 ,1 , 1 , pointBird.x , pointBird.y);
    window.requestAnimationFrame(gameLoop);
}
window.requestAnimationFrame(gameLoop);

}



//objectsss
var OBJECTS = {
    BOX:function(h , w ,x , y, r , g , b ,a){
      
           objectP2.v4(
        w + x, y,
        w + x, y,
        x, h + y,
        w + x, y,
        x, h + y,
        w + x, h + y,
        r, g, b, a,
        6
    );

    }
};