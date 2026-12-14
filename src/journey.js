import {group,ramp} from './stage.js'
import * as quartz from './quartz.js'
import * as chip from './style.js'
import {accelerator} from './accelerator.js'
import {diagram} from './lesson.js'

// The same question frames the two clocks. 82–183 s is historical.
export const compilePoses=[130,0]
export const sections=[[0,'Ask'],[20,'Tokens'],[59,'GPU'],[82,'Quartz'],[128,'Crystal'],[165,'Chip'],[183,'Bits'],[211,'Math'],[239,'Reply']]
const making=quartz.steps.map(([at,title,copy,,fact])=>[82+at,title,copy,'Making the chip',fact])
making[0][2]='Long before you pressed Send, the chip needed pure silicon for its switches. In quartz, silicon is bound to oxygen. How do we free it?'
making[2][2]='We turn the impure silicon into a liquid called trichlorosilane. It boils easily, so we can leave less volatile impurities behind.'
making[4][2]='Boundaries between crystals can disrupt current. As we pull up a seed, atoms line up with it to grow one continuous crystal.'
export const steps=[
 [0,'A grain of…','You ask ChatGPT, “What word could come next?” Follow your question down to a tiny switch and back to your screen.','Your question','Scroll to follow the answer'],
 [9,'You hit Send','Your browser encodes the message as numbers called bytes. It scrambles them with encryption and sends packets across the internet to computers called servers.','Down to the chip','Encryption hides the text in transit.','send'],
 [20,'Words to tokens','The service decrypts your message. A tokenizer splits the text into pieces called tokens. Focus on the phrase “A grain of”.','Down to the chip','Each piece gets a number, its ID.','tokens'],
 [32,'A row of numbers','Before you asked, the model practiced predicting text. It adjusted numbers in a table to make better guesses. Each ID picks one row.','Down to the chip','A row is called an embedding.','rows'],
 [46,'Why “grain” matters','“A glass of” suggests a different ending. Attention mixes clues from the text. Here we take half of the “grain” row and a quarter of each other row.','Down to the chip','Add each column to get [1, 2].','attention'],
 [59,'Who does the math?','A chip called a GPU does many sums at once. It reads learned numbers from nearby memory. Follow one calculation inside the chip.','Down to the chip','GPU · graphics processing unit'],
 [71,'Inside the chip','Under the wires are billions of tiny electrical switches called transistors. This one uses a thin fin of silicon. Where did it come from?','Down to the chip','One transistor, enlarged'],
 ...making,
 [165,'A chip takes shape','On the polished wafer, factories build switches and connect them with wires. Each rectangle is a chip that will be cut free.','Making the chip','Many fabrication steps compressed'],
 [172,'Wires link switches','Copper lines carry electrical signals. Short vertical links called vias join wires on different floors. Look beneath them.','Making the chip','Slide the wires aside to see a switch.'],
 [176,'One switch','A voltage on the orange gate changes how easily current can flow through the silicon fin. A thin insulator keeps the gate separate.','Making the chip','Now return to your question.'],
 [183,'A bit on a wire','Back at the server, low voltage means 0 and high means 1. These two switches work in opposite ways. Flip the input and see which one connects.','Back to the answer','This circuit is called an inverter.','bit'],
 [197,'How bits add','Two switches in a row let a signal through only if both close. That’s the rule for a carry. When both inputs are 1, write 0 and carry 1 into the twos column.','Back to the answer','10 in binary means two.','add'],
 [211,'A score for “sand”','Back to our pair [1, 2]. The GPU multiplies each number by a learned weight for “sand”, then adds the results. Other circuits can score other pieces at once.','Back to the answer','Score for “sand” ≈ 1.61','multiply'],
 [226,'What fits next?','Softmax turns scores into chances. Raise 2.718… to each score. Zero gives one share. The score for “sand” gives five. Divide by all eight shares.','Back to the answer','Chance of “sand” · 5 ÷ 8 = 62.5%','odds'],
 [239,'Pick a piece','Imagine eight equal tickets. Five say “ sand”. Draw one at random. A different draw could give a different ending.','Back to the answer','Five chances in eight','pick'],
 [252,'Back to you','The service turns the chosen ID back into text and streams it to your browser. For longer replies, the model uses each new piece to help choose the next one.','Back to the answer','Repeat until the reply ends.','return'],
 [264,'A grain of sand','The silicon in the chip helped calculate which word might fit. The “sand” on your screen is one possible answer to your question.','Your answer','Switches → sums → scores → text']
]
const links=[
 ['MDN · Transport security','https://developer.mozilla.org/en-US/docs/Web/Security/Transport_Layer_Security'],
 ['OpenAI · What are tokens?','https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them'],
 ['Vaswani et al. · Attention Is All You Need','https://arxiv.org/abs/1706.03762'],
 ['NVIDIA · Parallel computation','https://docs.nvidia.com/cuda/cuda-programming-guide/'],
 ['ASML · How chips are made','https://www.asml.com/en/technology/all-about-microchips/how-microchips-are-made'],
 ['MIT · CMOS and logic','https://computationstructures.org/lectures/cmos/cmos.html'],
 ['Hugging Face · Generating text','https://huggingface.co/docs/transformers/en/generation_strategies'],
 ['MDN · How the web works','https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works']
]
export function sources(index){
 const [t,title]=steps[index]
 if(t>=82&&t<165)return quartz.sources(index-7)
 const [note,ids]=t<20||t===252?
 ['A simplified text-only exchange. The encrypted connection ends at the service. Servers can route a request to other machines. Network paths, authentication, safety checks and buffering are omitted. Output can arrive in chunks.',[0,7,1]]:
 t<59?['Only the quoted phrase is shown. Real inputs may include instructions, chat history and other context. IDs are lookup keys. These rows are invented. For easy arithmetic the value projection leaves them unchanged and we omit positions. A real model tracks order. How does “grain” get half? The model compares what the last piece needs (its query) with a description of each piece (its key). We chose match scores of 0, ln 2 and 0. Softmax turns these into 1, 2 and 1 shares. Two out of four gives “grain” half the weight. Real match scores depend on the input and learned weights. Real models have many attention heads and layers.',[1,2]]:
 t<183?['This GPU with its illustrative floorplan and three-sided transistor are representative examples. Actual hardware varies. Manufacturing precedes the request. The wiring is enlarged and several layers slide away for inspection.',[3,4,5]]:
 t<211?['A complementary pair of transistors forms an inverter. The colored paths show ideal steady states. A half adder uses XOR for the sum and AND for the carry. Real circuits take time to settle.',[5]]:
 t<226?['Our tiny model uses one mix and a final dot product. The exact weights for “sand” are ln(5) − 0.8 and 0.4. The other three output rows are zero. We round for display. Real models repeat attention and other operations in many layers, using specialized arithmetic and memory.',[3,2]]:
 ['Softmax uses the number e (about 2.71828). Raising e to zero gives 1. Raising e to ln(5) gives 5. Each share is worth 1/8. The four-piece vocabulary and probabilities are illustrative. These are not measured ChatGPT predictions. Example scores of 0, 0, 0 and ln(5) at temperature 1 give relative weights 1, 1, 1 and 5. The draw is fixed for replay. Other decoding rules are possible.',[1,2,6]]
 return '<h2>'+title+'</h2><p>'+note+'</p><p>One example of how a language model can work. The exact systems behind ChatGPT can differ.</p>'+ids.map(i=>'<a target="_blank" rel="noopener" href="'+links[i][1]+'">'+links[i][0]+' ↗</a>').join('')
}
export function stageName(t){
 if(t>=82&&t<165)return quartz.stageName(t-82)
 if(t>=165&&t<183)return '◷  Before Send  ·  Simplified'
 if(t>=20&&t<59||t>=183&&t<252)return 'Toy example  ·  Simplified'
 if(t>=59&&t<82)return 'Example hardware  ·  Simplified'
 return 'Text-only example  ·  Simplified'
}
export function setup(scene,camera){
 const sand=group(scene),wafer=group(scene),gpu=group(scene)
 const pack=accelerator(gpu,camera)
 const factory=quartz.setup(sand,camera),device=chip.setup(wafer,camera)
 // Both studies use one perspective camera and the shared studio lights.
 function location(t){
   if(t>=59&&t<71)return ['gpu',t]
   if(t>=71&&t<82)return ['style',8+8*ramp(71,79,t)]
   if(t>=165&&t<183)return ['style',Math.min(16,t-165)]
   if(t>=82&&t<165)return ['quartz',t-82]
   if(t<9||t>=264)return ['quartz',t<9?t*.4:9*(1-ramp(264,275,t))]
   return ['diagram',0]
 }
 function pose(t,orbit){
   const [kind,time]=location(t)
   sand.visible=kind==='quartz'
   wafer.visible=kind==='style'
   gpu.visible=kind==='gpu'
   if(gpu.visible){
     scene.background=sand.background
     pack.pose(time,orbit)
   }else if(sand.visible){
     camera.near=.01;camera.far=100
     scene.background=sand.background
     factory.pose(time,orbit)
   }else if(wafer.visible){
     scene.background=wafer.background
     device.pose(time,orbit)
   }else scene.background=null
 }
 return {pose,location,labels:factory.labels,gpuLabels:pack.labels,stageName,sources,diagram,sections}
}
