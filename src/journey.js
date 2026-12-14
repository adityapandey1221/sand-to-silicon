import {group,ramp} from './stage.js'
import * as quartz from './quartz.js'
import * as chip from './style.js'
import {diagram} from './lesson.js'

// The same question frames the two clocks. 82–181 s is historical.
export const compilePoses=[130,0]
export const sections=[[0,'Ask'],[20,'Tokens'],[59,'GPU'],[82,'Quartz'],[128,'Crystal'],[165,'Chip'],[183,'Bits'],[211,'Math'],[239,'Reply']]
const making=quartz.steps.map(([at,title,copy,,fact])=>[82+at,title,copy,'Making the chip',fact])
making[0][2]='Long before you pressed Send, the chip needed pure silicon for its switches. In quartz, silicon is bound to oxygen. How do we free it?'
making[2][2]='We turn the impure silicon into a liquid called trichlorosilane. It boils easily, so we can leave less volatile impurities behind.'
making[4][2]='Boundaries between crystals can disrupt current. As we pull up a seed, atoms line up with it to grow one continuous crystal.'
export const steps=[
 [0,'A grain of…','You ask ChatGPT, “What word could come next?” Follow your question down to a tiny switch and back to your screen.','Your question','Scroll to follow the answer'],
 [9,'You hit Send','Your browser turns the message into bytes and encrypts them. Small packets travel across the internet to computers called servers.','Down to the chip','Encryption hides the text in transit.','send'],
 [20,'Text to pieces','The service reads the message. Zoom in on “A grain of”. A tokenizer splits this text into pieces called tokens. Each gets an ID, like a row number.','Down to the chip','A token can include a space.','tokens'],
 [32,'A row of numbers','Each ID picks a row from a table learned during training. This list of numbers gives the model a starting point for each piece.','Down to the chip','The model also tracks word order.','rows'],
 [46,'Why “grain” matters','Try “a glass of” instead. You’d expect a different ending. Attention lets the model mix in clues from earlier pieces, giving some more weight.','Down to the chip','Here “grain” gets half the weight.','attention'],
 [59,'Who does the math?','The model mixes numbers by multiplying and adding, over many layers. A chip called a GPU can do many of these calculations at once.','Down to the chip','GPU · graphics processing unit','gpu'],
 [71,'Inside the chip','Under the wires are billions of tiny electrical switches called transistors. This one uses a thin fin of silicon. Where did it come from?','Down to the chip','One transistor, enlarged'],
 ...making,
 [165,'A chip takes shape','On the polished wafer, factories build switches and connect them with wires. Each rectangle is a chip that will be cut free.','Making the chip','Many fabrication steps compressed'],
 [172,'Wires link switches','Copper lines carry electrical signals. Short vertical links called vias join wires on different floors. Look beneath them.','Making the chip','Follow one wire down.'],
 [176,'One switch','A voltage on the orange gate changes how easily current can flow through the silicon fin. A thin insulator keeps the gate separate.','Making the chip','Now return to your question.'],
 [183,'A voltage is a bit','Back at the server, circuits read low voltage as 0 and high voltage as 1. Two switches can flip a bit. One connects the output to high voltage, the other to low.','Back to the answer','This circuit is called an inverter.','bit'],
 [197,'How bits add','Wire switches together and they can add. In binary, each column is worth twice the one on its right. Add two ones and carry into the twos column.','Back to the answer','10 in binary means two.','add'],
 [211,'Many sums at once','GPU circuits multiply numbers from the text by numbers learned in training, then add the products. Thousands of circuits can work in parallel.','Back to the answer','One small example of the math','multiply'],
 [226,'What fits next?','After many layers, the model gives each possible next piece a score. A rule called softmax turns scores into chances that add up to 100%.','Back to the answer','Made-up odds for four tokens','odds'],
 [239,'Pick a piece','Imagine eight equal tickets. Five say “ sand”. A random draw lands on one of those five. A different draw could give a different ending.','Back to the answer','Chosen token · ID 3','pick'],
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
 t<59?['Only the quoted phrase is shown. Real inputs may include instructions, chat history and other context. IDs are lookup keys. The rows are illustrative embeddings. The attention example uses projected values, with attention weights of ¼, ½, ¼. Real models have many attention heads and layers.',[1,2]]:
 t<183?['This GPU and three-sided transistor are representative examples. Actual hardware varies. Manufacturing precedes the request. The wiring is enlarged and several layers slide away for inspection.',[3,4,5]]:
 t<211?['A complementary pair of transistors forms an inverter. The colored paths show ideal steady states. A half adder uses XOR for the sum and AND for the carry. Real circuits take time to settle.',[5]]:
 t<226?['The worked dot product is a separate arithmetic example. GPUs typically use specialized floating-point hardware and fetch stored weights from memory. The arithmetic result is independent of the token scores.',[3,2]]:
 ['The four-piece vocabulary and probabilities are illustrative. These are not measured ChatGPT predictions. Example scores of 0, 0, 0 and ln(5) at temperature 1 give relative weights 1, 1, 1 and 5. The draw is fixed for replay. Other decoding rules are possible.',[1,2,6]]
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
 const sand=group(scene),wafer=group(scene)
 const factory=quartz.setup(sand,camera),device=chip.setup(wafer,camera)
 // Both studies use one perspective camera and the shared studio lights.
 function location(t){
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
   if(sand.visible){
     camera.near=.01;camera.far=100
     scene.background=sand.background
     factory.pose(time,orbit)
   }else if(wafer.visible){
     scene.background=wafer.background
     device.pose(time,orbit)
   }else scene.background=null
 }
 return {pose,location,labels:factory.labels,stageName,sources,diagram,sections}
}
