var bgImg, bg, topPipe, bottomPipe, food, flappy, flappyImg, topImg, bottomImg, foodImg
var foodGroup, score, floor, startt, startImg, restartt, restartImg
var gameState , pipeGroup

function preload(){
    bgImg = loadImage("bg.jpg") ;
    flappyImg = loadImage("flappybird.png")
    topImg = loadImage("toppipe.png")
    bottomImg = loadImage("bottompipe.png")
    foodImg = loadImage("food.png")
    restartImg = loadImage("restart.png")
    startImg = loadImage("start.png")

}



function setup(){
    gameState = "start"
   createCanvas(350,600);
   bg = createSprite(175,300);
   bg.scale = 0.8;
   bg.addImage(bgImg)
   flappy = createSprite(60,270)
   flappy.addImage(flappyImg)
   flappy.scale = 0.05
   floor = createSprite(100,515,200,5)
  floor.visible = false
  //flappy.debug = true

   foodGroup = createGroup()
   score = 0

   startt = createSprite(175,300)
   startt.scale=0.4
   startt.addImage(startImg)
   startt.visible = false
   restartt = createSprite(175,300)
   restartt.addImage(restartImg)
   restartt.scale = 0.7  
   //startt.debug = true
   // restartt.debug = true
  
   restartt.visible = false
   pipeGroup = createGroup()
}



function draw(){
    background("black")
    
    drawSprites()

    fill("red")
    textSize(17)
    text("Score: ", 50,50)
    text(score, 100,50)
    
    console.log(gameState)
    if(gameState == "start"){
        startt.visible = true
        restartt.visible = false     
        startt.onMousePressed = function(){
            gameState="play"
        
        }
       
    }
    
    if(gameState == "play"){
        flappy.velocityY = flappy.velocityY + 0.7
        startt.visible= false;
       
        if(keyDown("space")){
            flappy.velocityY = -8
            
        } 
        // slowly flappy to come down
        

        makingPipes()

        if(flappy.isTouching(foodGroup)){
            score =  score+1
            foodGroup.destroyEach()
        }

        if(flappy.isTouching(floor)){
            gameState="restart"

        }
        if(flappy.isTouching(pipeGroup)){ 
             gameState="restart"
        }
        if(flappy.isTouching(pipeGroup)){
            gameState="restart"
        }
    }

    if(gameState == "restart"){
        restartt.visible = true
        flappy.velocityY = 0
        restartt.onMousePressed = function(){
            console.log("blaaaaaaa")
            window.location.reload();
        }
    }

    
    

    

    
    
   
    
    
    
    
}


function makingPipes(){
    if(frameCount % 50==0){
        topPipe = createSprite(390,random(-50,150))
        topPipe.addImage(topImg)
        topPipe.scale = 0.5
        topPipe.velocityX = -7
        topPipe.setCollider("rectangle",0,0,150,740)
        //topPipe.debug = true;
        

        bottomPipe = createSprite(390,topPipe.y+550)
        bottomPipe.addImage(bottomImg)
        bottomPipe.scale = 0.5
        bottomPipe.velocityX = -7
       // bottomPipe.debug = true;

        bottomPipe.setCollider("rectangle",0,0,150,740)

        pipeGroup.add(topPipe)
        pipeGroup.add(bottomPipe)

        if(frameCount % 350==0){
            food = createSprite(390,topPipe.y+275)
            food.addImage(foodImg)  
            food.velocityX = -7
            food.scale = 0.07
            foodGroup.add(food)
        }
    }
    
}


   




