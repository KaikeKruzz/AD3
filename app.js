'use strict';
/* ==== Metodologia AD3 (apostila de Treinamento Funcional) ====
   Aula, nesta ordem: 1) Aquecimento 5-10 min (dinâmico/mobilidade, preparar o corpo e ativar padrões)
   2) Parte principal 20-30 min 3) Desafio ou finalização 5-10 min.
   7 padrões, na ordem da apostila: agachar, dobradiça de quadril, avanço, empurrar, puxar, rotação/anti-rotação, locomoção.
   Circuito: sequência numa ordem pré-definida, 8 a 10 exercícios, 30s a 60s, 2 a 4 voltas, individual, em dupla ou trio.
   Estações: fixas, 30s ON / 10s OFF, rotação no sentido horário ou anti-horário, em ordem regressiva ou alternada.
   Parte principal = o exemplo da apostila para o tema, na ordem dela, mais o que falta para os 8 exercícios da regra.
   Desafio = um exemplo da apostila, com os exercícios, as repetições e a ordem dela.
   Só exercícios citados na apostila.
   Na AD3: aula de cerca de 40 min, numa sala fechada, sem máquinas. Material da sala (informado pela gerência):
   peso do corpo, halteres leves (2 e 3 kg), kettlebell, bola (wall ball), elástico, step, cones e colchonete.
   Fora do app por falta desse material: box squat e tríceps na caixa (caixa), flexão e remada no TRX,
   supino (banco), barra fixa, bike ou air bike e corda naval. Num exemplo, entram no lugar (FORA_DA_SALA). */

// nome, padrão, usa equipamento, alta intensidade, só por tempo (sem contar repetição), entra no aquecimento, material
const EX = [
  ['Agachamento','agachar',0,0,0,1,''], ['Agachamento taça','agachar',1,0,0,0,'kettlebell'],
  ['Agachamento com salto','agachar',0,1,0,0,''], ['Thruster','agachar',1,1,0,0,'halteres ou kettlebell'], ['Wall ball','agachar',1,1,0,0,'bola'],
  ['Swing kettlebell','dobradica',1,1,0,0,'kettlebell'], ['Levantamento terra','dobradica',1,0,0,0,'halteres ou kettlebell'],
  ['Good morning','dobradica',0,0,0,1,'peso do corpo ou elástico'], ['Elevação pélvica','dobradica',0,0,0,1,'colchonete'],
  ['Sumô deadlift high pull','dobradica',1,1,0,0,'kettlebell'],
  ['Afundo alternado','avanco',0,0,0,1,''], ['Afundo com halter','avanco',1,0,0,0,'halteres'], ['Afundo lateral','avanco',0,0,0,1,''],
  ['Afundo reverso','avanco',0,0,0,0,''], ['Step up','avanco',1,0,0,0,'step'],
  ['Flexão','empurrar',0,0,0,1,''], ['Apoio com elevação das mãos','empurrar',0,0,0,0,''], ['Desenvolvimento','empurrar',1,0,0,0,'halteres'],
  ['Remada','puxar',1,0,0,0,'halteres'], ['Puxada com elástico','puxar',1,0,0,1,'elástico'],
  ['Agachamento com remada alta','puxar',1,0,0,0,'kettlebell'],
  // Prancha é parada: fora do aquecimento, que a apostila pede dinâmico.
  ['Prancha','rotacao',0,0,1,0,'colchonete'], ['Russian twist','rotacao',0,0,0,1,'colchonete'], ['Woodchopper','rotacao',1,0,0,0,'elástico'],
  ['Pallof press','rotacao',1,0,0,0,'elástico'],
  ['Abdominal borboleta','rotacao',0,0,0,0,'colchonete'], ['Abdominal remador','rotacao',0,0,0,0,'colchonete'],
  ['Abdominal abraçar joelho alternado','rotacao',0,0,0,0,'colchonete'], ['Abdominal cris cross','rotacao',0,0,0,0,'colchonete'],
  ['Polichinelo','locomocao',0,1,0,1,''], ['Corrida estacionária','locomocao',0,0,1,1,''], ['Corrida lateral em cones','locomocao',1,1,1,1,'cones'],
  ['Step lateral','locomocao',1,0,0,0,'step'], ['Step frontal','locomocao',1,0,0,0,'step'], ['Farmer walk','locomocao',1,0,1,0,'halteres ou kettlebell'],
  ['Crawling','locomocao',0,0,1,0,''],
  ['Burpee','cardio',0,1,0,0,''], ['Burpee + step up','cardio',1,1,0,0,'step'], ['Escalador','cardio',0,1,0,0,''], ['Escalada no step','cardio',1,1,0,0,'step'],
].map(([n, p, c, i, t, aq, m]) => ({n, p, c: !!c, i: !!i, t: !!t, aq: !!aq, m}));
const PADROES = ['agachar', 'dobradica', 'avanco', 'empurrar', 'puxar', 'rotacao', 'locomocao'];   // ordem da apostila
const minus = n => n[0].toLowerCase() + n.slice(1);   // só a primeira letra: siglas (TRX) ficam
const juntar = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' e ' + minus(a[a.length - 1]) : a[0];
const POR_NOME = Object.fromEntries(EX.map(e => [e.n, e]));
// Como fazer, bem curto, embaixo do nome. Orientação geral de execução (igual ao movimento do vídeo, quando há).
const COMO = {
  'Agachamento': 'Pés na largura dos ombros. Leve o quadril para trás e para baixo, peito aberto, e suba.',
  'Agachamento taça': 'Kettlebell junto ao peito. Agache com o tronco firme e suba empurrando o chão.',
  'Agachamento com salto': 'Agache e suba saltando. Caia macio, joelhos flexionados, e já desça de novo.',
  'Thruster': 'Pesos nos ombros. Agache e, ao subir, empurre os pesos acima da cabeça, num movimento só.',
  'Wall ball': 'De frente para a parede, bola no peito. Agache e, ao subir, lance a bola alto; pegue e desça.',
  'Swing kettlebell': 'Kettlebell entre as pernas, quadril para trás. Estenda o quadril com força e balance até o peito.',
  'Levantamento terra': 'Pesos na frente das coxas, joelhos soltos. Quadril para trás, coluna reta, e suba apertando o glúteo.',
  'Good morning': 'Mãos na nuca, joelhos soltos. Incline o tronco levando o quadril para trás, coluna reta, e volte.',
  'Elevação pélvica': 'Deitado de costas, joelhos dobrados. Suba o quadril apertando o glúteo e desça devagar.',
  'Sumô deadlift high pull': 'Pés bem afastados, kettlebell no chão. Suba e puxe o peso até o queixo, cotovelos altos.',
  'Afundo alternado': 'Passo à frente e desça até os dois joelhos ficarem perto de 90°. Volte e troque a perna.',
  'Afundo com halter': 'Um halter em cada mão. Passo à frente, desça com o tronco reto e volte. Alterne as pernas.',
  'Afundo lateral': 'Passo largo para o lado, dobre essa perna e leve o quadril para trás; a outra fica esticada. Alterne.',
  'Afundo reverso': 'Passo para trás e desça até o joelho de trás quase tocar o chão. Volte e troque a perna.',
  'Step up': 'Pé inteiro em cima do step, suba até ficar em pé nele e desça devagar.',
  'Flexão': 'Mãos um pouco além dos ombros, corpo reto. Desça o peito perto do chão e empurre. Pode apoiar os joelhos.',
  'Apoio com elevação das mãos': 'Desça na flexão até o peito tocar o chão, tire as mãos do chão, apoie de novo e empurre.',
  'Desenvolvimento': 'Em pé, halteres na altura dos ombros. Empurre acima da cabeça até esticar os braços e desça devagar.',
  'Remada': 'Tronco inclinado à frente, coluna reta. Puxe os halteres até a cintura, cotovelos junto ao corpo.',
  'Puxada com elástico': 'Elástico acima da cabeça, braços esticados. Abra os braços e puxe os cotovelos para baixo, até o peito.',
  'Agachamento com remada alta': 'Kettlebell nas mãos. Agache e, ao subir, puxe o peso até o peito com os cotovelos altos.',
  'Prancha': 'Antebraços no chão, cotovelos sob os ombros, corpo reto. Segure com abdômen e glúteo firmes.',
  'Russian twist': 'Sentado, tronco inclinado para trás. Gire o tronco de um lado para o outro, levando as mãos ao chão.',
  'Woodchopper': 'Pise numa ponta do elástico. Puxe em diagonal, de baixo até acima do ombro oposto, girando o tronco.',
  'Pallof press': 'De lado para onde o elástico está preso, mãos no peito. Empurre à frente sem deixar o tronco girar.',
  'Abdominal borboleta': 'Deitado, solas dos pés juntas e joelhos abertos. Suba o tronco levando as mãos aos pés e desça.',
  'Abdominal remador': 'Sentado, tronco um pouco para trás e pernas esticadas no ar. Traga os joelhos ao peito e estique.',
  'Abdominal abraçar joelho alternado': 'Deitado, suba o tronco abraçando um joelho junto ao peito. Desça e troque a perna.',
  'Abdominal cris cross': 'Deitado, mãos atrás da cabeça. Leve o cotovelo ao joelho oposto, pedalando com as pernas.',
  'Polichinelo': 'Salte abrindo pernas e braços acima da cabeça e salte fechando. Ritmo contínuo.',
  'Corrida estacionária': 'Corra no lugar, passos leves e braços acompanhando.',
  'Corrida lateral em cones': 'Corpo baixo, passos rápidos de lado em volta dos cones, sem cruzar os pés.',
  'Step lateral': 'De lado para o step: suba, passe por cima e desça do outro lado. Volte do mesmo jeito.',
  'Step frontal': 'De frente para o step, suba um pé e depois o outro; desça na mesma ordem. Ritmo rápido, alternando a perna que começa.',
  'Farmer walk': 'Um peso em cada mão, ombros para trás e abdômen firme. Caminhe com passos curtos.',
  'Crawling': 'De quatro, joelhos um palmo acima do chão. Ande movendo mão e pé opostos, costas retas.',
  'Burpee': 'Agache, mãos no chão, pernas para trás em prancha; volte as pernas e suba com um salto.',
  'Burpee + step up': 'Faça o burpee e, ao levantar, suba no step e desça.',
  'Escalador': 'Em prancha com os braços esticados, traga os joelhos ao peito alternando, sem subir o quadril.',
  'Escalada no step': 'Mãos no step, corpo em prancha. Traga os joelhos ao peito alternando, rápido.',
};
// Feitos um lado de cada vez: no tempo, troca de lado na metade; na repetição, o número vale para cada lado.
const LADO = new Set(['Step up', 'Pallof press', 'Woodchopper']);
// Shorts do YouTube já escolhidos: vertical, até 15 s, só a pessoa fazendo o movimento com o material da sala, sem
// texto de dica, nome ou marcação de músculo. Tocam no player do próprio YouTube (que tem reiniciar e avançar).
// Escolhido uma vez, fica salvo aqui: não pesquisar de novo. [exercício, id, canal, título, segundos]
const SHORTS = [
  ['Agachamento', 'eUy9DpornNI', 'Top Tier Fitness', 'Air Squat', 8],
  ["Agachamento taça", 'PP4XRTIIyRI', "Coach Cass | IFBB Wellness Pro", "Kettlebell Goblet Squat", 15],
  ["Agachamento com salto", 'IfqrxS_-8oU', "Girls Gone Strong | Women's Health & Fitness", "Jump Squats", 8],
  ["Thruster", '9AU7ghQJaLs', "Faith Mosley", "Dumbbell Thruster", 15],
  ["Swing kettlebell", 'moK1eINw7NY', "Movement Physio", "Kettlebell Swing (Russian)", 9],
  ["Good morning", 'tNLDpesr1IE', "Home Park Fitness", "Bodyweight Good Mornings", 8],
  ["Elevação pélvica", 'mSuDY5J0Fwo', "Fit Family Physical Therapy", "Double leg glute bridge", 12],
  ["Sumô deadlift high pull", 'VThyBskNpXw', "Unit Fitness", "Kettlebell Sumo Deadlift High Pull (KB SDHPs)", 6],
  ["Afundo alternado", 'znEIXTGPCV0', "Amber Demo Video", "Alternating Lunges", 10],
  ["Afundo com halter", 'TwEH620Pn6A', "No Cheat Gains", "DUMBBELL LUNGES (PROPER FORM)", 11],
  ["Afundo lateral", '8ANwlFziwtk', "The Strong Collective", "Dumbbell Lateral Lunge", 11],
  ["Step up", 'S9uzCELLo_0', "Margaux Schmidt Fit", "Step Ups each Leg", 12],
  ["Apoio com elevação das mãos", 'J1Qf3vrXffk', "High Performance HQ", "HR Push-Ups", 6],
  ["Puxada com elástico", 'RMqMUiHW5eQ', "Be Healthy Be Well", "Band Lat Pull Down", 11],
  ["Agachamento com remada alta", 'Q0rlKtS8SjI', "SweatwithSarah", "KB squat to high pull", 7],
  ["Pallof press", '99evyH71IWs', "Queens University of Charlotte Sports Performance", "Band Pallof Press", 8],
  ["Abdominal borboleta", 'xxeNQiSDNLw', "John Hazdovac", "Butterfly Sit-ups", 12],
  ["Abdominal remador", 'x2umFUuBLRw', "Tiffany LeRoy - Envision Personalized Training", "Seated Knee Tucks", 7],
  ["Abdominal abraçar joelho alternado", 'b1a_k8lmPaQ', "YouFit4Seasons", "Ab Challenge (Day 8): Single-Leg Knee Hugs (Alternate Legs)", 9],
  ["Polichinelo", 'yg3KQQn3QWg', "Girls Gone Strong | Women's Health & Fitness", "Jumping Jacks", 6],
  ["Corrida estacionária", 'uOY1rxnFY9w', "Top Tier Fitness CLT", "How to Jog in place", 7],
  ["Corrida lateral em cones", 'dLhXInyyHzI', "Body Dynamics Inc", "Lateral Shuffle Around Cones", 10],
  ["Step lateral", 'kptNOiOTBgA', "SweatwithSarah", "Lateral bench step overs", 6],
  ["Farmer walk", '5LKllcK6PfQ', "Bryan Fuel Your Gainz", "Dumbbell Farmer Walk (Loaded Carry)", 5],
  ["Crawling", 'iuR17xUXLeA', "Spine Science Front Desk", "Bear Crawl Exercise", 7],
  ["Burpee + step up", 'rfW0zMwjBws', "Inline Fitness", "Step Burpees rs05", 10],
  ["Escalada no step", 't42ijDv6BrQ', "Inline Fitness", "Step Mountain Climbers rs06", 6],
  ["Wall ball", '3R6xSzG6C5g', "Coach Cass | IFBB Wellness Pro", "Wall-ball Shots", 13],
  ["Levantamento terra", 'qxMbEfDzmy4', "Ryan Clayton", "Dual Dumbbell Deadlift", 14],
  ["Desenvolvimento", '3TPT3sntk7U', "Chittaranjan Prusty", "Master Your Standing Overhead Dumbbell Press", 11],
  ["Russian twist", 'kXOS7GZ7W5I', "Alison Roessler Campbell Fitness", "Bodyweight Russian Twist Demo", 6],
  ["Woodchopper", '64RP6a4zK7Q', "Karlie Booker", "Resistance Band Standing Low to High Woodchop", 10],
  ["Abdominal cris cross", 'IKPsNKE73Yc', "HelpYourself", "High-Intensity Bicycle Crunches for Core Strength", 11],
  ["Afundo reverso", 'b_2qgdXT_QQ', "Face-Off Fitness", "Body Weight Reverse Lunge", 10],
  ["Escalador", 'unaph55D7w4', "Coach Marielle", "Slow Mountain Climbers", 13],
  ["Flexão", 'WjPI12edzww', "Scott Land (IronPioneerSC)", "Push-up Video Demo", 10],
  ["Prancha", 'O83fmDwTYpg', "Amber Demo Video", "Plank Hold", 8],
  ["Step frontal", 'QsfMv-ciQxg', "Beach Fitness LLC", "Alternating Fast Step Ups", 6],
  ["Burpee", 'EgNCujQrgmw', "Atmosfera Academia", "Burpee", 9],
  ["Remada", 'EWS3w2RKuEc', "Lucas Castro - A Base Training", "Dumbbell Bench Over Row - Remada curvada com halteres", 13],
];
const SHORT = Object.fromEntries(SHORTS.map(s => [s[0], s]));
const VIDEOS = new Set(SHORTS.map(s => s[0]));
// O player do YouTube só abre numa página de site (http/https): no arquivo do celular (file://) dá "Error 153", e o
// visualizador do Claude bloqueia player de outro site. Aí fica o link do Short. O site é https://kaikekruzz.github.io/AD3/.
let ytOk = /^https?:$/.test(location.protocol);
document.addEventListener('securitypolicyviolation', e => { if (ytOk && /youtube/.test(e.blockedURI)) { ytOk = false; render(); } });
// Material ao lado do nome, quando o nome não diz (colchonete fica só na lista da aula).
const sem = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function etiqueta(n) {
  const e = POR_NOME[n]; if (!e || !e.m || e.m === 'colchonete') return '';
  return e.m.split(' ou ').some(x => sem(n).includes(sem(x).slice(0, 5))) ? '' : e.m;
}
const ORDEM_MAT = ['halteres', 'kettlebell', 'bola', 'elástico', 'step', 'cones', 'colchonete'];
const materialAula = () => {
  const tem = new Set([...aula.aq, ...aula.pr, ...aula.de].flatMap(x => (POR_NOME[x.n]?.m || '').split(' ou ')));
  const lista = ORDEM_MAT.filter(m => tem.has(m));
  return lista.length ? lista.join(', ') : 'só o peso do corpo';
};

// Temas = exemplos da apostila, com os exercícios na ordem dela. org: onde a apostila mostra o tema.
// Corpo inteiro tem um exemplo de circuito e outro de estações; os outros temas, um só.
const TEMAS = {
  'Corpo inteiro': {org: 'os dois', ex: {
    'Circuito': ['Agachamento', 'Flexão', 'Thruster', 'Prancha', 'Afundo alternado', 'Polichinelo'],
    'Estações': ['Corda naval', 'Remada no TRX', 'Agachamento taça', 'Step up', 'Wall ball', 'Afundo com halter', 'Prancha', 'Desenvolvimento']}},
  'Força funcional': {org: 'Circuito', carga: true, ex: {
    'Circuito': ['Agachamento taça', 'Flexão', 'Swing kettlebell', 'Step lateral', 'Burpee', 'Escalador']}},
  'Resistência muscular e cardio': {org: 'Circuito', intenso: true, ex: {
    'Circuito': ['Polichinelo', 'Agachamento com salto', 'Escalada no step', 'Step frontal', 'Burpee', 'Step up']}},
  'HIIT funcional / alta intensidade': {org: 'Circuito', intenso: true, ex: {
    'Circuito': ['Burpee', 'Swing kettlebell', 'Agachamento com salto', 'Flexão', 'Wall ball', 'Abdominal remador']}},
  'Treino corporal total com peso corporal': {org: 'Circuito', semCarga: true, ex: {
    'Circuito': ['Agachamento', 'Afundo alternado', 'Flexão', 'Escalador', 'Abdominal borboleta', 'Corrida estacionária']}},
  'Metabólico / HIIT': {org: 'Estações', intenso: true, ex: {
    'Estações': ['Bike ou air bike', 'Burpee + step up', 'Agachamento com salto', 'Corrida lateral em cones', 'Corda naval', 'Thruster']}},
  'Força e estabilidade': {org: 'Estações', carga: true, ex: {
    'Estações': ['Flexão no TRX', 'Swing kettlebell', 'Agachamento com remada alta', 'Step lateral', 'Elevação pélvica', 'Polichinelo']}},
};
const TEMA_ANTIGO = {'Peso corporal': 'Treino corporal total com peso corporal'};
// Exercício de um exemplo que pede material que a sala não tem: o que entra no lugar.
// null = um cardio intenso da apostila, sorteado (corda naval e bike têm esse papel nos exemplos).
const FORA_DA_SALA = {'Remada no TRX': 'Remada', 'Flexão no TRX': 'Flexão', 'Tríceps na caixa': 'Flexão', 'Corda naval': null, 'Bike ou air bike': null};
const N_PRINCIPAL = 8;   // regra do circuito: 8 a 10 exercícios; os exemplos têm 6 (ou 8), o app completa até 8
// O exemplo do tema para a organização: "Em dupla" é circuito; se o tema só tem exemplo na outra, usa esse.
const exemplo = (t, org) => { const ex = TEMAS[t].ex; return ex[org === 'Estações' ? 'Estações' : 'Circuito'] || Object.values(ex)[0]; };
// Aquecimento: um exercício leve de cada padrão, na ordem da apostila, 30s cada, 2 voltas.
const AQUEC = PADROES;
// Desafios = os exemplos da apostila: exercícios, repetições e ordem iguais aos dela.
// Fora: RFT 30 polichinelos + 30 elevações pélvicas e RFT 10 burpees + 20 agachamentos com salto (a apostila não diz quantas rodadas).
const EMOM = 'Um exercício por minuto: no minuto 1 o 1º, no 2 o 2º, no 3 o 3º. Terminou as repetições, descansa até virar o minuto. São 3 rodadas (9 min). Repetições da apostila, para uns 45s de esforço; dos 4 exercícios do exemplo, ficam 3 para caber no tempo do desafio.';
const CHIPPER = 'Uma linha por vez, na ordem: só passa para a próxima quando terminar as repetições. Faça tudo o mais rápido possível.';
const DESAFIOS = [
  {id: 'emom1', nome: 'EMOM 9 min', tempo: '9 min', txt: EMOM,
    linhas: [[30, 'Agachamento com salto'], [12, 'Apoio com elevação das mãos'], [15, 'Desenvolvimento']]},
  {id: 'emom2', nome: 'EMOM 9 min', tempo: '9 min', txt: EMOM,
    linhas: [[30, 'Agachamento com salto'], [8, 'Apoio com elevação das mãos'], [15, 'Abdominal remador']]},
  {id: 'amrap8', nome: 'AMRAP 8 min', tempo: '8 min', txt: 'Repita a sequência o máximo de vezes em 8 min.',
    linhas: [[15, 'Agachamento com salto'], [12, 'Abdominal abraçar joelho alternado'], [25, 'Polichinelo']]},
  {id: 'amrap10', nome: 'AMRAP 10 min', tempo: '10 min', txt: 'Repita a sequência o máximo de vezes em 10 min.',
    linhas: [[15, 'Agachamento com salto'], [12, 'Desenvolvimento'], [15, 'Swing kettlebell']]},
  {id: 'rft3', nome: 'RFT 3 rodadas', tempo: '5 a 10 min', txt: 'Faça a sequência 3 vezes, o mais rápido possível.',
    linhas: [[15, 'Swing kettlebell'], [10, 'Abdominal borboleta'], [8, 'Burpee']]},
  {id: 'rft21', nome: 'RFT 21-15-9', tempo: '5 a 10 min', txt: '3 rodadas dos 2 exercícios: 21 e 75, depois 15 e 60, depois 9 e 45. O mais rápido possível.',
    linhas: [['21-15-9', 'Burpee'], ['75-60-45', 'Polichinelo']]},
  {id: 'rftpir', nome: 'RFT pirâmide', tempo: '5 a 10 min', txt: 'Os 2 exercícios a cada rodada; as repetições sobem e depois descem. O mais rápido possível.',
    linhas: [['5-10-15-20-15-10-5', 'Thruster'], ['10-20-30-40-30-20-10', 'Polichinelo']]},
  {id: 'rft15', nome: 'RFT 15-12-9-6-3', tempo: '5 a 10 min', txt: 'Os 2 exercícios a cada rodada, com menos repetições a cada vez. O mais rápido possível.',
    linhas: [['15-12-9-6-3', 'Sumô deadlift high pull'], ['15-12-9-6-3', 'Abdominal cris cross']]},
  {id: 'chipper1', nome: 'CHIPPER', tempo: '5 a 10 min', txt: CHIPPER,
    linhas: [[150, 'Agachamento com salto'], [75, 'Polichinelo'], [100, 'Agachamento com salto'], [60, 'Polichinelo'], [50, 'Agachamento com salto'], [45, 'Polichinelo']]},
  {id: 'chipper2', nome: 'CHIPPER', tempo: '5 a 10 min', txt: CHIPPER,
    linhas: [[120, 'Agachamento com salto'], [60, 'Swing kettlebell'], [90, 'Agachamento com salto'], [40, 'Swing kettlebell'], [60, 'Agachamento com salto'], [20, 'Swing kettlebell']]},
  {id: 'chipper3', nome: 'CHIPPER', tempo: '5 a 10 min', txt: CHIPPER,
    linhas: [[50, 'Polichinelo'], [50, 'Agachamento com salto'], [50, 'Tríceps na caixa'], [50, 'Abdominal remador'], [50, 'Afundo alternado'], [50, 'Burpee']]},
  {id: 'death', nome: 'DEATH BY', tempo: 'até 10 min', txt: 'Minuto 1: 1 repetição de cada exercício; minuto 2: 2 de cada; minuto 3: 3, e assim por diante. Sobrou tempo, descansa. Acaba quando não der para terminar dentro do minuto.',
    linhas: [['', 'Agachamento'], ['', 'Swing kettlebell'], ['', 'Flexão']]},
];
const DES = Object.fromEntries(DESAFIOS.map(d => [d.id, d]));
// Tipos de desafio da apostila (o topo deixa escolher um; no Automático, varia entre todos).
const TIPOS_DES = {AMRAP: 'amrap', EMOM: 'emom', RFT: 'rft', CHIPPER: 'chipper', 'DEATH BY': 'death'};
const tipoDes = d => Object.keys(TIPOS_DES).find(t => d.id.startsWith(TIPOS_DES[t]));
const DESC_DES = {
  AMRAP: 'Maior número de rounds possível no tempo do desafio.',
  EMOM: 'A cada minuto, um exercício; o que sobrar do minuto descansa.',
  RFT: 'Rodadas no menor tempo possível.',
  CHIPPER: CHIPPER,
  'DEATH BY': 'Parecido com o EMOM: a cada minuto, os exercícios, e as repetições vão aumentando (1, 2, 3...). Segue até não completar dentro do minuto.',
};

// Estilo da aula = tipos de organização da apostila. Circuito: individual, em dupla ou trio; "Em linha" é o circuito
// individual com a turma em fileiras, todos no mesmo exercício (pedido da AD3; a apostila não fala de fileira).
const ESTILOS = {
  'Automático': 'O app escolhe o estilo pelo número de alunos e varia de uma aula para outra. Sem o número, segue o tema, como a apostila.',
  'Circuito': 'Cada aluno sozinho. 8 a 10 exercícios espalhados pela sala: cada um começa num e segue a ordem. 30s a 60s ou 10 a 15 repetições cada, 2 a 4 voltas.',
  'Em linha': 'Turma em fileiras, de frente para o professor: todos fazem o mesmo exercício e trocam juntos. Fácil de puxar e corrigir; precisa de material para cada um.',
  'Em dupla': 'Circuito em duplas (a apostila permite): cada dupla começa num exercício e os dois fazem lado a lado. Pouco material e sem fila.',
  'Em trio': 'Circuito em trios (a apostila permite): cada trio começa num exercício e os três fazem juntos. Bom para turma média e pouco material.',
  'Estações': 'Cada grupo numa estação: 30s fazendo e 10s para trocar (30s ON / 10s OFF). Todos trocam juntos, no sentido horário ou anti-horário, em ordem regressiva ou alternada. Ideal para turma grande.',
};
const ORGS = ['Circuito', 'Em linha', 'Em dupla', 'Em trio', 'Estações'];
const DESC_TEMAS = Object.fromEntries(Object.entries(TEMAS).map(([t, T]) => [t, Object.entries(T.ex).map(([o, l]) => {
  const trocados = l.filter(n => n in FORA_DA_SALA);
  return `Exemplo da apostila (${o === 'Estações' ? 'estações' : 'circuito'}): ${juntar(l.map(minus))}.` +
    (trocados.length ? ` ${juntar(trocados)} ${trocados.length > 1 ? 'trocam' : 'troca'} por outro: a sala não tem o material.` : '') +
    (l.length < N_PRINCIPAL ? ` O app completa até ${N_PRINCIPAL}, como pede a regra.` : '');
}).join(' ')]));
// Grupos especiais. A apostila pede adaptar, progredir ou regredir conforme o aluno, com a segurança em primeiro lugar;
// estes cuidados são orientações gerais de segurança. A aula da turma continua a mesma, e cada exercício arriscado
// para o grupo ganha uma opção adaptada (mesmo padrão de movimento).
const IMPACTO = ['Agachamento com salto', 'Polichinelo', 'Burpee', 'Burpee + step up', 'Corrida lateral em cones'];
const BALISTICO = ['Swing kettlebell', 'Sumô deadlift high pull'];
// Regressão preferida de cada exercício arriscado (mesmo padrão, menos impacto); sem ela, o app procura no mesmo padrão.
const ALTERNATIVA = {
  'Agachamento com salto': 'Agachamento', 'Polichinelo': 'Corrida estacionária', 'Burpee': 'Step frontal',
  'Burpee + step up': 'Step up', 'Escalador': 'Step frontal', 'Escalada no step': 'Step frontal',
  'Corrida lateral em cones': 'Step lateral', 'Swing kettlebell': 'Levantamento terra', 'Sumô deadlift high pull': 'Levantamento terra',
  'Apoio com elevação das mãos': 'Flexão',
  'Elevação pélvica': 'Good morning', 'Prancha': 'Pallof press', 'Russian twist': 'Pallof press',
};
const GRUPOS = {
  'Gestantes': {fora: [...IMPACTO, ...BALISTICO, 'Elevação pélvica', 'Prancha', 'Russian twist', 'Abdominal borboleta',
    'Abdominal remador', 'Abdominal abraçar joelho alternado', 'Abdominal cris cross', 'Apoio com elevação das mãos', 'Escalador',
    'Escalada no step'],
    cuidados: 'Só com liberação médica. Intensidade moderada: ela precisa conseguir conversar. Sem saltos, sem deitar de barriga para cima e sem abdominal. Água por perto; parar se tiver tontura, dor ou falta de ar.'},
  'Obesos': {fora: [...IMPACTO, 'Apoio com elevação das mãos'],
    cuidados: 'Baixo impacto, sem saltos. Pausa quando precisar. Reduzir amplitude e carga e evitar descer e subir do chão muitas vezes.'},
  'Idosos': {fora: [...IMPACTO, ...BALISTICO, 'Apoio com elevação das mãos'],
    cuidados: 'Ritmo controlado, sem saltos. Mais tempo para trocar de exercício. Professor perto nos exercícios de equilíbrio (step, afundo). Carga leve e técnica em primeiro lugar.'},
  'Com limitação': {fora: [...IMPACTO, ...BALISTICO],
    cuidados: 'Sem saltos e sem movimentos balísticos. Ajustar amplitude, carga e apoio à limitação do aluno (lesão, dor, mobilidade).'},
};

// O cuidado de "mais tempo para trocar" conforme o estilo: nas estações a troca é a da apostila (10s).
const cuidadosDe = (g, org) => GRUPOS[g].cuidados.replace('Mais tempo para trocar de exercício.', org === 'Estações'
  ? 'Nas estações a troca é de 10s, como na apostila: estações vizinhas perto umas das outras, e quem precisar começa o exercício com calma.'
  : org === 'Em linha' ? 'Na troca, o professor espera todos terminarem.' : 'Mais tempo para trocar: o circuito pode ter pausa entre os exercícios (a apostila permite com ou sem pausa).');

/* ==== Utilidades e memória ==== */
const $ = q => document.querySelector(q);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const sorteia = arr => arr[Math.floor(Math.random() * arr.length)];
let tema = load('ad3_tema', 'Automático');
if (TEMA_ANTIGO[tema]) tema = TEMA_ANTIGO[tema];
if (tema !== 'Automático' && !TEMAS[tema]) tema = 'Automático';
let estilo = load('ad3_estilo', 'Automático');
let grupos = load('ad3_grupos', []);
let alunos = load('ad3_alunos', 0);   // tamanho da turma; 0 = não informado
let desafio = load('ad3_desafio', 'Automático');   // tipo de desafio escolhido no topo
if (desafio !== 'Automático' && !TIPOS_DES[desafio]) desafio = 'Automático';
// Organização indicada pelo tamanho da turma. A apostila: circuito "fácil de organizar em grupo" e pode ser
// individual, em dupla ou trio; estações "ideal para grupos grandes". Os cortes (até 9, 10 a 15, 16 ou mais) são nossos.
// Mais de uma serve: o Automático alterna entre elas de uma aula para a outra.
function indicado(a) {
  if (!a) return null;
  if (a <= 9) return {orgs: ['Circuito', 'Em linha'], motivo: 'Turma pequena: circuito ou em linha, e o professor vê todo mundo. O app alterna entre os dois.'};
  if (a <= 15) return {orgs: ['Em dupla', 'Em trio'], motivo: 'Turma média: circuito em dupla ou em trio. Cada grupo começa num exercício: pouco material e sem fila. O app alterna entre os dois.'};
  return {orgs: ['Estações'], motivo: 'Turma grande: estações, como a apostila indica. Cada grupo numa estação, com o material dela.'};
}
// Temas que a apostila mostra em cada organização ("Em dupla" é circuito).
const combina = (t, org) => TEMAS[t].org === 'os dois' || TEMAS[t].org === (org === 'Estações' ? 'Estações' : 'Circuito');
const tipoOrg = org => org === 'Estações' ? 'estações' : 'circuito';
// Estilo que não fecha com o número de alunos (vira outra coisa): o motivo; '' = serve.
function naoServe(org, a = alunos) {
  if (!a) return '';
  if (org === 'Em dupla' && (a === 1 || a === 3)) return a === 1 ? 'precisa de 2 alunos' : 'com 3 fica um trio';
  if (org === 'Em trio' && (a < 3 || a === 4)) return a === 4 ? 'com 4 ficam 2 duplas' : 'precisa de 3 alunos';
  if (org === 'Estações' && a < 2) return 'precisa de mais de 1 aluno';
  return '';
}
// Automático com número de alunos: os estilos indicados pela turma. Com tema escolhido que a apostila só mostra na
// outra organização, vale a da apostila quando a turma cabe nela (estações: 1 aluno ou mais por estação; circuito:
// em dupla ou trio, até 3 por exercício).
function orgsDaTurma(t, manual = tema !== 'Automático') {
  const ind = indicado(alunos); if (!ind) return null;
  if (!manual || !t || ind.orgs.some(o => combina(t, o))) return ind;
  const T = TEMAS[t];
  if (T.org === 'Estações' && alunos >= N_PRINCIPAL)
    return {orgs: ['Estações'], motivo: `A apostila mostra ${t} em estações, e a turma de ${alunos} cabe nas ${N_PRINCIPAL} estações.`};
  if (T.org === 'Circuito' && alunos <= 3 * N_PRINCIPAL)
    return {orgs: ['Em dupla', 'Em trio'], motivo: `A apostila mostra ${t} em circuito; com ${alunos} alunos, em dupla ou trio todos cabem nos ${N_PRINCIPAL} exercícios. O app alterna entre os dois.`};
  return {orgs: ind.orgs, motivo: `${ind.motivo} A apostila mostra ${t} em ${tipoOrg(T.org)}: a aula usa esse exemplo da apostila.`};
}
// Organização da aula: o estilo escolhido; no Automático, a indicada pelo tamanho da turma; sem tamanho, a do tema.
// "atual": a organização da aula aberta, que fica como está quando nada pede outra (tema que a apostila mostra nas duas).
function orgDa(t, atual) {
  if (estilo !== 'Automático' && !naoServe(estilo)) return estilo;
  const ind = orgsDaTurma(t);
  if (ind) return ind.orgs.includes(atual) ? atual : ind.orgs.find(o => o !== (hist[0] && hist[0].org)) || ind.orgs[0];
  if (TEMAS[t].org !== 'os dois') return atual && combina(t, atual) ? atual : TEMAS[t].org;
  return atual || (hist[0] && hist[0].org === 'Circuito' ? 'Estações' : 'Circuito');   // nova aula: alterna com a anterior
}
let aula = load('ad3_aula_v3', null);
try { localStorage.removeItem('ad3_aula_v2'); } catch {}   // formato antigo da aula aberta (a memória continua)
if (aula && (!TEMAS[aula.tema] || !DES[aula.des] ||
  ![...(aula.aq || []), ...(aula.pr || []), ...(aula.de || [])].every(x => POR_NOME[x.n]))) aula = null;   // tinha exercício que saiu do app
// Memória interna (não aparece na tela): as aulas montadas nos últimos 15 dias, e no mínimo as 15 últimas.
// Nenhuma aula nova sai igual a uma delas, nem com a mesma parte principal. As 3 mais novas também servem para variar
// tema, desafio e exercícios de uma aula para a outra.
const MEMORIA_AULAS = 15, MEMORIA_DIAS = 15;
let hist = load('ad3_hist_v2', []).map(h => TEMA_ANTIGO[h.tema] ? {...h, tema: TEMA_ANTIGO[h.tema]} : h);
const ultimas = () => hist.slice(0, 3);
const recentes = () => new Set(ultimas().flatMap(h => h.nomes || []));
const assinatura = a => [a.tema, a.org, ...['aq', 'pr', 'de'].map(k => k + ':' + a[k].map(x => x.n).join(',')), 'des:' + a.des].join('|');
const assinaturaPr = a => a.pr.map(x => x.n).join(',');
const idDa = a => a.id || a.data;
// 0 = aula nova; quanto maior, pior: repetir a aula inteira pesa mais que repetir só a parte principal, e repetir
// uma aula recente pesa mais que uma antiga (posição 0 da memória = a mais nova).
function repeticao(a) {
  const s = assinatura(a), p = assinaturaPr(a), outras = hist.filter(h => h.id !== idDa(a));
  let i = outras.findIndex(h => h.sig === s); if (i >= 0) return 2000 - i;
  i = outras.findIndex(h => h.pr === p); return i >= 0 ? 1000 - i : 0;
}
function lembrar() {   // grava a aula aberta na memória (atualiza se for a mesma aula, depois de trocas)
  const agora = Date.now(), e = {id: idDa(aula), quando: aula.data, tema: aula.tema, org: aula.org, des: aula.des, sig: assinatura(aula), pr: assinaturaPr(aula),
    modo: aula.modo, sala: Object.fromEntries(['aq', 'pr', 'de'].map(b => [b, formaDe(b)])),
    nomes: aula.pr.map(x => x.n).concat(aula.de.map(x => x.n))};
  hist = [e, ...hist.filter(h => h.id !== e.id)]
    .filter((h, i) => i < MEMORIA_AULAS || agora - Date.parse(h.quando || h.id) < MEMORIA_DIAS * 864e5).slice(0, 300);
  store('ad3_hist_v2', hist);
}

/* ==== Montagem ==== */
// Grupos marcados limitam os exercícios: o app só usa o que é seguro para todos da turma. Ordem de busca:
// 1) o movimento pedido, seguro; 2) um parecido, seguro; 3) os dois de novo aceitando material no tema com peso corporal
// (segurança antes do tema); 4) só se não houver nenhum seguro, o pedido com a opção adaptada.
const foraTurma = () => new Set((aula && aula.grupos || []).flatMap(g => GRUPOS[g] ? GRUPOS[g].fora : []));
function candidatos(filtro, relaxado, cfg, excluir) {
  const fora = foraTurma(), sc = !!cfg.semCarga;
  for (const [f, seguro, semCarga] of [[filtro, true, sc], [relaxado, true, sc], [filtro, true, false], [relaxado, true, false], [filtro, false, sc]]) {
    if (!f) continue;
    const pool = EX.filter(e => f(e) && !(semCarga && e.c) && !excluir.has(e.n) && !(seguro && fora.has(e.n)));
    if (pool.length) return pool;
  }
  return [];
}
function escolher(filtro, relaxado, cfg, usados, noBloco = new Set()) {
  let pool = candidatos(filtro, relaxado, cfg, noBloco);
  const livres = pool.filter(e => !usados.has(e.n));
  if (livres.length) pool = livres;
  const novos = pool.filter(e => !recentes().has(e.n));
  if (novos.length) pool = novos;
  const comVideo = pool.filter(e => VIDEOS.has(e.n));   // prefere quem tem vídeo, sem repetir o das últimas aulas
  if (comVideo.length) pool = comVideo;
  if (!pool.length) return null;
  const pesos = pool.map(e => (cfg.carga && e.c ? 3 : 1) * (cfg.intenso && e.i ? 3 : 1));
  let r = Math.random() * pesos.reduce((a, b) => a + b, 0);
  for (let k = 0; k < pool.length; k++) { r -= pesos[k]; if (r <= 0) return pool[k]; }
  return pool[pool.length - 1];
}
const filtroAquec = p => e => e.aq && e.p === p;
const filtroPrincipal = p => e => e.p === p;
const cardioDaSala = e => ['cardio', 'locomocao'].includes(e.p);
// Parecidos, usados quando o grupo marcado tira todas as opções do movimento.
const relaxAquec = p => e => e.p === p;
const relaxPrincipal = p => p === 'cardio' ? e => e.p === 'locomocao' : p === 'locomocao' ? e => e.p === 'cardio' : null;
const BLOCOS = {aq: [filtroAquec, relaxAquec, () => ({})], pr: [filtroPrincipal, relaxPrincipal, () => cfgTema()]};
function preencher(bloco, slots, usados) {
  const [filtro, relax, cfg] = BLOCOS[bloco], noBloco = new Set();   // nunca repete dentro do mesmo bloco
  return slots.map(s => { const e = escolher(filtro(s), relax(s), cfg(), usados, noBloco); if (e) { usados.add(e.n); noBloco.add(e.n); } return e ? {n: e.n, s} : null; }).filter(Boolean);
}
// Troca segura para quem não pode fazer o exercício: a regressão da lista, senão outro do mesmo padrão, senão do
// padrão parecido (cardio e locomoção); com repetições contáveis, no desafio; sem material, no tema com peso corporal
// (se houver). Sempre exercício da apostila. null = não há.
const PARECIDO = {cardio: 'locomocao', locomocao: 'cardio'};
function trocaSegura(n, fora, evitar = new Set(), comReps = false, semCarga = false) {
  const e = POR_NOME[n], ok = x => x && !fora.has(x.n) && !evitar.has(x.n) && !(comReps && x.t);
  const alt = POR_NOME[ALTERNATIVA[n]]; if (ok(alt) && !(semCarga && alt.c)) return alt.n;
  for (const p of [e.p, PARECIDO[e.p]]) {
    const c = EX.filter(x => x.p === p && ok(x)).sort((a, b) => (semCarga && a.c) - (semCarga && b.c) ||
      (a.c !== e.c) - (b.c !== e.c) || !VIDEOS.has(a.n) - !VIDEOS.has(b.n) || a.n.localeCompare(b.n));
    if (c[0]) return c[0].n;
  }
  return ok(alt) ? alt.n : null;
}
// Um exercício do exemplo da apostila na parte principal. no = o nome do exemplo, quando entrou outro no lugar
// (pq: 'sala' = a sala não tem o material; 'turma' = arriscado para quem está na turma).
function doExemplo(nome, cfg, usados, noBloco) {
  let n = nome, pq = '';
  if (nome in FORA_DA_SALA) {
    pq = 'sala'; const alvo = FORA_DA_SALA[nome];
    n = alvo && !noBloco.has(alvo) ? alvo : (alvo ? escolher(filtroPrincipal(POR_NOME[alvo].p), null, cfg, usados, noBloco)
      : escolher(e => cardioDaSala(e) && e.i, cardioDaSala, cfg, usados, noBloco) || {}).n;
  }
  if (n && foraTurma().has(n)) { const t = trocaSegura(n, foraTurma(), noBloco, false, !!cfg.semCarga); if (t) { n = t; pq = pq || 'turma'; } }
  if (!n || noBloco.has(n)) return null;
  usados.add(n); noBloco.add(n);
  return pq ? {n, s: POR_NOME[n].p, no: nome, pq} : {n, s: POR_NOME[n].p};
}
// Parte principal: o exemplo do tema, na ordem da apostila; depois, até 8, um exercício de cada padrão que o exemplo
// não trabalha (na ordem da apostila), e só então outros da apostila. Tema com peso corporal: sem material.
function montarPrincipal(usados) {
  const cfg = cfgTema(), fora = foraTurma(), semC = e => !(cfg.semCarga && e.c), ex = exemplo(aula.tema, aula.org);
  // os da apostila que entram como estão ficam reservados antes: uma troca nunca repete um deles
  const ficam = ex.filter(n => POR_NOME[n] && !fora.has(n)), noBloco = new Set(ficam);
  ficam.forEach(n => usados.add(n));
  // trocas pela turma primeiro (são fixas); a do material que a sala não tem, sorteada, por último, com o que sobrou
  const feito = {};
  for (const nome of ex) if (!ficam.includes(nome) && !(nome in FORA_DA_SALA)) feito[nome] = doExemplo(nome, cfg, usados, noBloco);
  for (const nome of ex) if (nome in FORA_DA_SALA) feito[nome] = doExemplo(nome, cfg, usados, noBloco);
  const base = ex.map(nome => ficam.includes(nome) ? {n: nome, s: POR_NOME[nome].p} : feito[nome]).filter(Boolean);
  const tem = new Set(base.map(x => x.s)), extras = [];
  const add = e => { if (!e || fora.has(e.n)) return false; extras.push({n: e.n, s: e.p}); usados.add(e.n); noBloco.add(e.n); return true; };
  for (const p of PADROES.filter(p => !tem.has(p)).sort(() => Math.random() - 0.5)) {
    if (base.length + extras.length >= N_PRINCIPAL) break;
    add(escolher(e => e.p === p && semC(e), null, cfg, usados, noBloco));
  }
  while (base.length + extras.length < N_PRINCIPAL && add(escolher(semC, null, cfg, usados, noBloco)));
  const ordem = p => { const i = PADROES.indexOf(p); return i < 0 ? PADROES.length : i; };
  aula.pr = base.concat(extras.sort((a, b) => ordem(a.s) - ordem(b.s)));
}
// Desafio: o exemplo da apostila como está; só troca o que a sala não tem ou o que é arriscado para a turma.
function itensDesafio(d) {
  // evitar: os exercícios do exemplo e as trocas já feitas, para dois exercícios não virarem o mesmo
  const fora = foraTurma(), troca = {}, evitar = new Set(d.linhas.flatMap(([, n]) => [n, FORA_DA_SALA[n]]).filter(Boolean));
  return d.linhas.map(([q, nome]) => {
    let n = nome, pq = '';
    if (nome in FORA_DA_SALA) { n = FORA_DA_SALA[nome]; pq = 'sala'; }
    if (fora.has(n)) {
      if (!(n in troca)) { troca[n] = trocaSegura(n, fora, evitar, true); if (troca[n]) evitar.add(troca[n]); }
      if (troca[n]) { n = troca[n]; pq = pq || 'turma'; }
    }
    return n !== nome ? {q: String(q), n, no: nome, pq} : {q: String(q), n};
  });
}
// Escolhe o exemplo: não repete os desafios das últimas aulas e, com grupo marcado, o que precisa de menos trocas
// ("livre": qualquer um, quando a aula sairia igual a uma da memória).
function montarDesafio(evitar, livre = false) {
  const doTipo = DESAFIOS.filter(d => desafio === 'Automático' || tipoDes(d) === desafio);   // tipo escolhido no topo
  let ops = doTipo.filter(d => d.id !== evitar && !ultimas().some(h => h.des === d.id));
  if (!ops.length) ops = doTipo.filter(d => d.id !== evitar);
  if (!ops.length) ops = doTipo;   // o tipo só tem esse exemplo
  const trocas = d => itensDesafio(d).filter(x => x.pq === 'turma').length, menos = Math.min(...ops.map(trocas));
  const d = sorteia(livre ? ops : ops.filter(d => trocas(d) === menos));
  aula.des = d.id; aula.de = itensDesafio(d);
}
// Troca um exercício por outro do mesmo movimento que ainda não está na aula (seguro para a turma, se houver).
function trocarItem(bloco, j, soSeguro) {
  const [filtro, relax, cfg] = BLOCOS[bloco], x = aula[bloco][j], fora = foraTurma();
  // primeiro um que não está na aula; se não houver seguro, aceita repetir um de outro bloco (nunca do mesmo)
  const filtrar = excluir => { const p = candidatos(filtro(x.s), relax(x.s), cfg(), excluir); return soSeguro ? p.filter(e => !fora.has(e.n)) : p; };
  let pool = filtrar(nomes());
  if (!pool.length && soSeguro) pool = filtrar(new Set(aula[bloco].map(y => y.n)));
  if (!pool.length) return false;
  if (pool.some(e => VIDEOS.has(e.n))) pool = pool.filter(e => VIDEOS.has(e.n));
  const n = sorteia(pool).n;
  // troca pela turma num exercício do exemplo: continua dizendo de qual exercício da apostila veio
  aula[bloco][j] = soSeguro && bloco === 'pr' ? (x.no ? {n, s: x.s, no: x.no, pq: x.pq} : {n, s: x.s, no: x.n, pq: 'turma'}) : {n, s: x.s};
  return true;
}
// Ao marcar ou desmarcar um grupo com a aula aberta: troca só o que ficou arriscado, e volta ao exercício da apostila
// o que tinha saído pela turma e agora é seguro. O resto da aula continua igual.
function aplicarLimites() {
  const fora = foraTurma();
  aula.pr.forEach((x, j) => {
    const outros = new Set(aula.pr.filter((_, k) => k !== j).map(y => y.n));
    if (x.pq === 'turma' && !fora.has(x.no) && !outros.has(x.no)) aula.pr[j] = {n: x.no, s: POR_NOME[x.no].p};
    else if (fora.has(x.n)) { const t = trocaSegura(x.n, fora, outros, false, !!cfgTema().semCarga); if (t) aula.pr[j] = {n: t, s: POR_NOME[t].p, no: x.no || x.n, pq: x.pq || 'turma'}; else trocarItem('pr', j, true); }
  });
  aula.aq.forEach((x, j) => { if (fora.has(x.n)) trocarItem('aq', j, true); });
  aula.de = itensDesafio(DES[aula.des]);
}
const nomes = () => new Set([...aula.aq, ...aula.pr, ...aula.de].map(x => x.n));
const cfgTema = () => TEMAS[aula.tema];
function montarAquec(usados) { aula.aq = preencher('aq', AQUEC, usados); }
function montar(atual) {   // atual: a organização da aula aberta, que fica quando o tema escolhido também serve nela
  const t = tema !== 'Automático' ? tema : proximoTema();
  aula = {tema: t, org: orgDa(t, atual), grupos: [...grupos], alunos, data: new Date().toISOString(), id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    modo: hist[0] && hist[0].modo === 'tempo' ? 'rep' : 'tempo', sala: {}};   // circuito: por tempo ou por repetição, alternando
  let melhor = null;
  for (let k = 0; k < 60; k++) {   // sorteia de novo se sair igual a uma aula da memória
    const usados = new Set();
    montarPrincipal(usados); montarDesafio(null, k >= 20); aula.de.forEach(x => usados.add(x.n)); montarAquec(usados);
    const r = repeticao(aula);
    if (!melhor || r < melhor.r) melhor = {r, aq: aula.aq, pr: aula.pr, de: aula.de, des: aula.des};
    if (!r) break;
  }
  Object.assign(aula, {aq: melhor.aq, pr: melhor.pr, de: melhor.de, des: melhor.des});   // com opções muito restritas, a menos repetida
  salvar();
}
const salvar = () => { store('ad3_aula_v3', aula); lembrar(); };
// Tema automático: o próximo da apostila depois do último usado, entre os que combinam com a organização já definida.
function proximoTema() {
  const ks = Object.keys(TEMAS), ult = hist[0], ini = ult ? ks.indexOf(ult.tema) + 1 : 0;
  const ordem = ks.map((_, k) => ks[(ini + k) % ks.length]);
  const org = estilo !== 'Automático' ? estilo : indicado(alunos)?.orgs[0];
  return (org && ordem.find(t => combina(t, org))) || ordem[0];
}
// Muda a organização da aula aberta. Se o tema tem outro exemplo na apostila para ela (Corpo inteiro), refaz a parte principal.
function mudarOrg(org) {
  const antes = exemplo(aula.tema, aula.org); aula.org = org;
  if (exemplo(aula.tema, org) !== antes) montarPrincipal(new Set([...aula.aq, ...aula.de].map(x => x.n)));
}
// Escolheu algo no topo: a aula se ajusta sozinha. Muda só o necessário; refaz tudo quando muda o tema.
function ajustar(mudou) {
  if (!aula || mudou === 'tema') { montar(aula && aula.org); return render(); }
  if (mudou === 'desafio') { if (desafio !== 'Automático' && tipoDes(DES[aula.des]) === desafio) return render();
    montarDesafio(null); salvar(); return render(); }
  const org = orgDa(aula.tema, aula.org);
  if (tema === 'Automático' && !combina(aula.tema, org)) { montar(); return render(); }   // tema não combina mais com a organização
  if (org !== aula.org || aula.alunos !== alunos) aula.sala = {};   // a forma escolhida no "Mudar" era para outra turma ou estilo
  if ((aula.grupos || []).join() !== grupos.join()) { aula.grupos = [...grupos]; aplicarLimites(); }   // quem está na turma vale para a aula aberta
  mudarOrg(org); aula.alunos = alunos; salvar(); render();
}

/* ==== Tempos e repetições ==== */
const AULA_MIN = 40;   // aula da AD3: cerca de 40 min no total
// Circuito por repetição: a apostila dá 10 a 15. Mais intenso, 10; com carga, 12; os outros, 15 (escolha nossa).
// O que é só por tempo (prancha, corrida, farmer walk, crawling) continua por tempo: 40s.
const REPS = e => e.i ? 10 : e.c ? 12 : 15;
const porRep = () => aula.org !== 'Estações' && aula.modo === 'rep';
function principalInfo() {
  const n = aula.pr.length, est = aula.org === 'Estações', rep = porRep(), base = est ? 40 : 30;   // os exemplos da apostila são todos de 30s
  const alvo = Math.min(30, Math.max(20, AULA_MIN - aquecMin() - desMin(DES[aula.des])));
  // circuito: 30s a 60s (ou 10 a 15 repetições) e 2 a 4 voltas; estações: 30s ON + 10s OFF. Sempre 20 a 30 min.
  // Por repetição, a duração é estimativa nossa: 3s por repetição e 10s para trocar de exercício.
  const volta = aula.pr.reduce((t, x) => { const e = POR_NOME[x.n]; return t + (e.t ? 40 : REPS(e) * 3 + 10); }, 0);
  const ops = [];
  for (const seg of rep ? [40] : est ? [40] : [30, 40, 45, 60]) for (const v of [2, 3, 4]) {
    const min = rep ? v * volta / 60 : v * n * seg / 60;
    if (min >= 20 && min <= 30) ops.push({seg, v, min});
  }
  const perto = ops.filter(o => Math.abs(o.min - alvo) <= 3);   // fecha a aula perto dos 40 min
  const lista = perto.length ? perto : ops;
  lista.sort((a, b) => Math.abs(a.seg - base) - Math.abs(b.seg - base) || Math.abs(a.min - alvo) - Math.abs(b.min - alvo) || b.v - a.v);
  const o = lista[0] || (rep ? {seg: 40, v: 4, min: 4 * volta / 60} : {seg: base, v: 2, min: 2 * n * base / 60});
  const sinal = rep ? 'terminou as repetições, passa para o próximo' : 'no sinal, todos passam para o próximo';
  const como = {
    'Circuito': `cada aluno começa num exercício e segue a ordem: ${sinal}`,
    'Em linha': rep ? 'todos fazem o mesmo exercício juntos, de frente para o professor, contando em voz alta; trocam juntos'
      : 'todos fazem o mesmo exercício juntos, de frente para o professor; no sinal, trocam juntos',
    'Em dupla': `cada dupla começa num exercício e os dois fazem lado a lado; ${rep ? 'a dupla passa para o próximo quando os dois terminam' : 'no sinal, todas as duplas passam para o próximo'}`,
    'Em trio': `cada trio começa num exercício e os três fazem juntos; ${rep ? 'o trio passa para o próximo quando todos terminam' : 'no sinal, todos os trios passam para o próximo'}`,
  }[aula.org] || '';
  const txt = est
    ? `${n} estações · 30s ON / 10s OFF (30s fazendo, 10s para trocar) · ${o.v} voltas · cada grupo começa numa estação e todos trocam juntos, no sentido ${sentido()}`
    : `${n} exercícios nesta ordem · ${rep ? 'repetições em cada exercício' : `${o.seg}s cada`} · ${o.v} voltas · ${como}`;
  return {min: Math.round(o.min), txt, seg: o.seg, rep};
}
// O que fazer em cada exercício: tempo ou repetições (o desafio já traz as repetições da apostila).
function dose(x, bloco, p) {
  const e = POR_NOME[x.n], lado = LADO.has(x.n); if (!e || bloco === 'de') return '';
  if (bloco === 'aq') return '30s' + (lado ? ', metade de cada lado' : '');
  if (aula.org === 'Estações') return '30s ON' + (lado ? ', metade de cada lado' : '');
  if (p.rep && !e.t) return `${REPS(e)} rep${lado ? ' cada lado' : ''}`;
  return `${p.seg}s` + (lado ? ', metade de cada lado' : '');
}
// Grupos da turma: individual, duplas (sobra vira trio), trios (sobra vira dupla) ou um grupo por estação.
function gruposDe(a, org, n) {
  if (!a) return [];
  if (org === 'Estações') { const k = Math.min(a, n), b = Math.floor(a / k), r = a % k; return Array.from({length: k}, (_, i) => b + (i < r ? 1 : 0)); }
  if (org === 'Em dupla') { if (a < 4) return [a]; const d = Math.floor(a / 2); return a % 2 ? [...Array(d - 1).fill(2), 3] : Array(d).fill(2); }
  if (org === 'Em trio') { if (a < 4) return [a]; const t = Math.floor(a / 3), r = a % 3;
    return r === 0 ? Array(t).fill(3) : r === 2 ? [...Array(t).fill(3), 2] : [...Array(t - 1).fill(3), 2, 2]; }
  return Array(a).fill(1);
}
// Onde cada grupo começa: espalhados pelos postos; com mais grupos que postos, mais de um no mesmo posto.
function postos(a, org, n) {
  const gs = gruposDe(a, org, n), P = Array.from({length: n}, () => []);
  gs.forEach((g, i) => P[gs.length <= n ? Math.floor(i * n / gs.length) : i % n].push(g));
  return P;
}
const plural = (k, um, varios) => `${k} ${k > 1 ? varios : um}`;
// Como a turma se divide, e para quantos o material de cada posto (estação ou exercício) precisa servir.
function divisao() {
  const a = aula.alunos || 0, n = aula.pr.length, org = aula.org;
  if (!a) return {txt: '', porPosto: 0};
  const gs = gruposDe(a, org, n), P = postos(a, org, n), porPosto = Math.max(...P.map(g => g.reduce((t, k) => t + k, 0)));
  if (org === 'Estações') {
    if (a <= n) return {txt: `${plural(a, 'aluno', 'alunos')}: 1 por estação${a < n ? `, ${plural(n - a, 'estação livre', 'estações livres')} na rodada` : ''}`, porPosto: 1};
    const base = Math.floor(a / n), resto = a % n;
    return {txt: `${a} alunos: ${resto ? `${plural(resto, 'estação', 'estações')} com ${base + 1} e ${n - resto} com ${base}` : `${base} por estação`}`, porPosto};
  }
  if (org === 'Em linha') { const f = fileiras(a, pede('pr')).rows; return {txt: `${plural(a, 'aluno', 'alunos')} em ${plural(f, 'fileira', 'fileiras')}`, porPosto: 0}; }
  const mais = porPosto > (org === 'Circuito' ? 1 : 3) ? ` · até ${porPosto} no mesmo exercício` : '';
  if (org === 'Em dupla' || org === 'Em trio') {
    if (gs.length < 2) return {txt: `${plural(a, 'aluno', 'alunos')}: um grupo só`, porPosto};
    const c = {2: 0, 3: 0}; gs.forEach(g => c[g]++);
    const partes = org === 'Em dupla' ? [c[2] && plural(c[2], 'dupla', 'duplas'), c[3] && plural(c[3], 'trio', 'trios')]
      : [c[3] && plural(c[3], 'trio', 'trios'), c[2] && plural(c[2], 'dupla', 'duplas')];
    return {txt: `${a} alunos: ${partes.filter(Boolean).join(' e ')}${mais}`, porPosto};
  }
  return {txt: `${plural(a, 'aluno', 'alunos')}${a <= n ? ': cada um começa num exercício' : mais}`, porPosto};
}
const desMin = d => { const m = /^(\d+) min$/.exec(d.tempo); return m ? +m[1] : 10; };
const aquecMin = () => Math.round(aula.aq.length * 30 * 2 / 60);
const total = () => aquecMin() + principalInfo().min + desMin(DES[aula.des]);
const dataBR = iso => { const d = new Date(iso); return d.toLocaleDateString('pt-BR', {weekday: 'short', day: '2-digit', month: '2-digit'}); };

/* ==== Quadro da sala ==== */
// Como numa prancheta: a sala vista de cima, o professor (P), os alunos (bolinhas; a mesma cor = o mesmo grupo), os
// postos de exercício (amarelo, com o número da lista) e as setas para onde andam. Uma sugestão para cada parte da
// aula, pelo contexto (tamanho da turma, estilo, material, quem está na turma); "Mudar" mostra outra. Orientação nossa:
// a apostila não fala da disposição na sala. Sem o número da turma, o quadro mostra um exemplo com 12.
const FORMAS = {roda: 'Em roda', linha: 'Em fileiras', meialua: 'Em meia-lua', volta: 'Em volta da sala', 'volta-anti': 'Em volta da sala',
  ida: 'Ida e volta', 'ida-anti': 'Ida e volta', duplas: 'Em duplas', trios: 'Em trios', blocos: 'Por grupo', grupos: 'Nas estações',
  'duplas-roda': 'Duplas em roda', 'trios-roda': 'Trios em roda'};
// A forma do próprio estilo, usada no aquecimento e no desafio: a turma já fica organizada como na parte principal.
const DO_ESTILO = {'Em linha': 'linha', 'Em dupla': 'duplas', 'Em trio': 'trios', 'Estações': 'blocos'};
// No aquecimento e no desafio, o "Mudar" só mostra formas do mesmo estilo: em dupla continua em duplas, e assim por diante.
const DO_ESTILO_TODAS = {'Em linha': ['linha', 'meialua'], 'Em dupla': ['duplas', 'duplas-roda'], 'Em trio': ['trios', 'trios-roda'], 'Estações': ['blocos', 'grupos']};
// O que os exercícios da parte pedem de espaço: deitado no colchonete, salto, deslocamento, parede.
const ANDA = ['Corrida lateral em cones', 'Farmer walk', 'Crawling'];
const ABREV = {'Agachamento taça': 'Agach. taça', 'Agachamento com salto': 'Agach. salto', 'Swing kettlebell': 'Swing',
  'Levantamento terra': 'Terra', 'Elevação pélvica': 'Elev. pélvica', 'Sumô deadlift high pull': 'Sumô high pull',
  'Afundo alternado': 'Afundo alt.', 'Afundo com halter': 'Afundo halter', 'Afundo lateral': 'Afundo lat.', 'Afundo reverso': 'Afundo rev.',
  'Apoio com elevação das mãos': 'Apoio mãos', 'Desenvolvimento': 'Desenvolv.', 'Puxada com elástico': 'Puxada elást.',
  'Agachamento com remada alta': 'Agach. remada', 'Abdominal borboleta': 'Abd. borboleta', 'Abdominal remador': 'Abd. remador',
  'Abdominal abraçar joelho alternado': 'Abd. joelho', 'Abdominal cris cross': 'Cris cross', 'Corrida estacionária': 'Corrida',
  'Corrida lateral em cones': 'Corrida cones', 'Burpee + step up': 'Burpee step', 'Escalada no step': 'Escalada step'};
function pede(bloco) {
  const ns = aula[bloco].map(x => x.n), so = f => [...new Set(ns.filter(f))];
  return {chao: so(n => POR_NOME[n]?.m === 'colchonete'), salto: so(n => IMPACTO.includes(n) && !ANDA.includes(n)), anda: so(n => ANDA.includes(n)), parede: so(n => n === 'Wall ball')};
}
const turmaQ = () => aula.alunos || 12;
const matPessoal = bloco => aula[bloco].some(x => { const m = POR_NOME[x.n]?.m; return m && !['cones', 'colchonete'].includes(m) && !m.startsWith('peso do corpo'); });
const sentido = () => { const n = aula.pr.length; return formaDe('pr').endsWith('-anti') ? `anti-horário (1 → ${n} → ${n - 1}...)` : 'horário (1 → 2 → 3...)'; };
function formasDe(bloco) {
  const N = turmaQ();
  if (bloco === 'pr' && aula.org === 'Em linha') return N <= 24 ? ['linha', 'meialua'] : ['linha'];
  if (bloco === 'pr' && aula.org === 'Estações') return ['volta', 'volta-anti', 'ida', 'ida-anti'];
  if (bloco === 'pr') return lotado() ? ['ida'] : ['volta', 'ida'];
  const cabe = f => (f !== 'roda' || N <= 20) && (f !== 'meialua' || N <= 24) && (!f.endsWith('-roda') || gruposDe(N, aula.org, aula.pr.length).length <= 8);
  return (DO_ESTILO_TODAS[aula.org] || ['roda', 'linha', 'meialua']).filter(cabe);
}
// Sugestão pelo contexto; não repete a da aula anterior quando há outra boa (nas estações, alterna o sentido).
// Mais de um grupo no mesmo posto e mais de 4 pessoas nele: só "ida e volta", onde os grupos ficam encostados na
// parede, um atrás do outro, sem invadir o posto vizinho nem o meio da sala.
const lotado = () => { const P = postos(turmaQ(), aula.org, aula.pr.length);
  return P.some(g => g.length > 1 && g.reduce((t, k) => t + k, 0) > 4); };
function sugerirForma(bloco) {
  const ops = formasDe(bloco), N = turmaQ(), ant = (hist.find(h => h.id !== idDa(aula)) || {}).sala?.[bloco];
  if (bloco !== 'pr' && DO_ESTILO[aula.org]) return DO_ESTILO[aula.org];   // segue o estilo da aula
  if (bloco === 'pr' && aula.org === 'Em linha') return 'linha';
  const nec = pede(bloco);
  if (bloco !== 'pr' && (nec.chao.length || nec.anda.length) && ops.includes('linha')) return 'linha';   // deitado ou andando: fileiras, com espaço
  const pref = bloco === 'aq' ? (N <= 14 ? ['roda', 'meialua', 'linha'] : ['linha', 'meialua', 'roda'])
    : bloco === 'de' ? (matPessoal('de') || N > 14 ? ['linha', 'meialua', 'roda'] : ['roda', 'meialua', 'linha'])
    : aula.org === 'Em linha' ? (N <= 12 ? ['meialua', 'linha'] : ['linha', 'meialua'])
    : ['volta', 'volta-anti', 'ida', 'ida-anti'];
  const boas = pref.filter(f => ops.includes(f));
  const outra = aula.org === 'Estações' && bloco === 'pr' && ant ? boas.find(f => f.endsWith('-anti') !== ant.endsWith('-anti')) : boas.find(f => f !== ant);
  return outra || boas[0] || ops[0];
}
const formaDe = bloco => { const f = aula.sala && aula.sala[bloco]; return f && formasDe(bloco).includes(f) ? f : sugerirForma(bloco); };
function mudarForma(bloco) {
  const ops = formasDe(bloco), f = ops[(ops.indexOf(formaDe(bloco)) + 1) % ops.length];
  aula.sala = {...(aula.sala || {}), [bloco]: f};
}
// Turma grande: as bolinhas diminuem para caber sem encostar.
const zoom = N => N <= 30 ? 1 : Math.max(0.55, Math.sqrt(30 / N));
// Fileiras de frente para o professor, em xadrez (cada um no vão da fileira da frente).
// Deitado ou com salto: menos gente por fileira e mais espaço; deitado também afasta as fileiras (o colchonete).
function fileiras(N, nec = {}) {
  const chao = !!(nec.chao && nec.chao.length), largo = chao || !!(nec.salto && nec.salto.length) || !!(nec.anda && nec.anda.length), m = largo ? 5 : 6;
  const cols = N <= m ? N : N <= 24 ? m : N <= 42 ? 7 : 9, rows = Math.ceil(N / cols), pts = [];
  const dx = Math.min(largo ? 54 : 44, 250 / Math.max(1, cols - 0.5)), dy = rows > 1 ? Math.min(chao ? 40 : 34, (chao ? 112 : 126) / (rows - 1)) : 0;
  for (let r = 0, k = 0; r < rows; r++) {
    const c = Math.min(cols, N - k), off = rows > 1 ? (r % 2 ? dx / 4 : -dx / 4) : 0;
    for (let i = 0; i < c; i++, k++) pts.push([160 + (i - (c - 1) / 2) * dx + off, 72 + r * dy]);
  }
  return {pts, rows};
}
// Um grupo bem junto e separado dos outros: dupla lado a lado, trio em triângulo, maior em grade (s = entre centros).
function cacho(tam, s) {
  if (tam === 1) return [[0, 0]];
  if (tam === 2) return [[-s / 2, 0], [s / 2, 0]];
  if (tam === 3) return [[-s / 2, s * 0.43], [s / 2, s * 0.43], [0, -s * 0.43]];
  const c = Math.ceil(Math.sqrt(tam)), r = Math.ceil(tam / c);
  return Array.from({length: tam}, (_, i) => { const l = Math.floor(i / c), na = Math.min(c, tam - l * c); return [(i % c - (na - 1) / 2) * s, (l - (r - 1) / 2) * s]; });
}
const vao = pts => ['0', '1'].map(k => Math.max(...pts.map(p => p[k])) - Math.min(...pts.map(p => p[k])));
// Um ponto do caminho em volta de um retângulo (sentido horário a partir do canto de cima à esquerda): posição e
// normal para dentro.
function noCaminho(r, d) {
  const [x0, y0, x1, y1] = r, w = x1 - x0, h = y1 - y0, L = 2 * (w + h); d = ((d % L) + L) % L;
  if (d < w) return [x0 + d, y0, 0, 1];
  if (d < w + h) return [x1, y0 + d - w, -1, 0];
  if (d < 2 * w + h) return [x1 - (d - w - h), y1, 0, -1];
  return [x0, y1 - (d - 2 * w - h), 1, 0];
}
// Postos em volta da sala: repartidos pelos 4 lados, no meio de cada trecho (nunca no canto). d = onde fica no
// caminho; trecho = o espaço daquele posto ao longo da parede.
function nosLados(n, w, h) {
  const L = 2 * (w + h), tb = Math.max(1, Math.min(Math.floor(n / 2), Math.ceil(n * w / L))), lados = Math.max(0, n - 2 * tb);
  const dir = Math.ceil(lados / 2), esq = lados - dir, out = [];
  const lado = (k, ini, comp) => { for (let i = 0; i < k; i++) out.push({d: ini + (i + 0.5) * comp / k, trecho: comp / k}); };
  lado(tb, 0, w); lado(dir, w, h); lado(n - tb - lados, w + h, w); lado(esq, 2 * w + h, h);
  return out;
}
const CORES = ['#e4572e', '#2563eb', '#f59e0b', '#7c3aed', '#0891b2', '#db2777', '#65a30d', '#334155', '#b45309', '#0f766e'];
function quadro(bloco) {
  const f = formaDe(bloco), N = turmaQ(), id = 'seta-' + bloco, s = [], fx = v => v.toFixed(1);
  const mat = matPessoal(bloco) && !(bloco === 'pr' && aula.org !== 'Em linha');
  const nec = pede(bloco), nosPostos = bloco === 'pr' && aula.org !== 'Em linha', chao = nec.chao.length > 0 && !nosPostos;
  // z: tamanho; R: raio da bolinha; S: entre centros no mesmo grupo (bem juntos); extra: o quadradinho do material;
  // chao: cada um com o seu colchonete (retângulo claro atrás da bolinha)
  let z, R, S, extra; const escala = zz => { z = zz; R = 6.5 * z; S = (mat || chao ? 22 : 14.5) * z; extra = mat ? 8 * z : 0; };
  escala(zoom(N));
  const aluno = (x, y, cor, ang = 0) => s.push((chao ? `<rect x="${fx(x - 6 * z)}" y="${fx(y - 6 * z)}" width="${fx(12 * z)}" height="${fx(24 * z)}" rx="${fx(3 * z)}" class="qcol"${ang ? ` transform="rotate(${fx(ang)} ${fx(x)} ${fx(y)})"` : ''}/>` : '') + `<circle cx="${fx(x)}" cy="${fx(y)}" r="${fx(R)}" fill="${cor || '#fff'}" stroke="${cor ? '#fff' : '#14532d'}" stroke-width="${fx(1 + z)}"/>` +
    (mat ? `<rect x="${fx(x + R + 1.5)}" y="${fx(y - 3 * z)}" width="${fx(6 * z)}" height="${fx(6 * z)}" rx="1" class="qm"/>` : ''));
  // um grupo: fundo claro em volta (para ver quem está junto) e as bolinhas por cima
  const grupo = (pts, cor) => {
    if (pts.length > 1) { const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]), m = R + 2;
      s.push(`<rect x="${fx(Math.min(...xs) - m)}" y="${fx(Math.min(...ys) - m)}" width="${fx(Math.max(...xs) - Math.min(...xs) + 2 * m + extra)}"
        height="${fx(Math.max(...ys) - Math.min(...ys) + 2 * m + (chao ? 18 * z : 0))}" rx="${fx(m + 1)}" class="qg"/>`); }
    pts.forEach(([x, y]) => aluno(x, y, cor));
  };
  const prof = (x, y) => s.push(`<circle cx="${x}" cy="${y}" r="9" class="qp"/><text x="${x}" y="${y + 3.5}" class="qt">P</text>`);
  const frente = () => s.push('<text x="160" y="21" class="qf">FRENTE</text>');
  const etiqueta = (x, y, t) => s.push(`<rect x="${fx(x - 6.5)}" y="${fx(y - 5.5)}" width="13" height="11" rx="2.5" class="qe"/><text x="${fx(x)}" y="${fx(y + 3)}" class="qn qn2">${t}</text>`);
  const nome = (x, y, t) => s.push(`<text x="${fx(x)}" y="${fx(y)}" class="qlab">${esc(t)}</text>`);
  const grau = (x, y, cx, cy) => Math.atan2(y - cy, x - cx) * 180 / Math.PI - 90;   // colchonete apontando para fora
  if (f === 'roda') {
    const Rr = Math.max(42, Math.min(84, N * 3.6)), rx = Math.min(128, Rr * 1.4);
    for (let k = 0; k < N; k++) { const a = -Math.PI / 2 + (k + 0.5) * 2 * Math.PI / N, x = 160 + rx * Math.cos(a), y = 116 + Rr * Math.sin(a); aluno(x, y, '', grau(x, y, 160, 116)); }
    prof(160, 116);
  } else if (f === 'linha') {
    frente(); prof(160, 38); fileiras(N, nec).pts.forEach(([x, y]) => aluno(x, y));
  } else if (f === 'meialua') {
    frente(); prof(160, 36);
    const arco = (m, rx, ry) => { for (let k = 0; k < m; k++) { const a = Math.PI * (0.1 + 0.8 * (m > 1 ? k / (m - 1) : 0.5)), x = 160 - rx * Math.cos(a), y = 36 + ry * Math.sin(a); aluno(x, y, '', grau(x, y, 160, 36)); } };
    if (N <= 11) arco(N, 128, 112); else { const dentro = Math.floor(N * 0.4); arco(dentro, 100, 84); arco(N - dentro, 140, 150); }
  } else if (f === 'duplas' || f === 'trios' || f === 'blocos') {   // grupos em grade, de frente para o professor
    // cada grupo com a cor e o número do posto (ou estação) onde começa a parte principal, igual ao quadro dela
    frente(); prof(160, 36);
    const n = aula.pr.length, P = postos(N, f === 'duplas' ? 'Em dupla' : f === 'trios' ? 'Em trio' : 'Estações', n), gs = [];
    P.forEach((lista, k) => lista.forEach(tam => gs.push({tam, k})));
    // cada grupo ocupa: o número amarelo em cima e o fundo claro (com o colchonete, se tiver); se não couber, diminui
    const G = gs.length, ALT = 158; let ps, cols, rows, cw, ch, gap, m;
    for (let t = 0; t < 14; t++) {
      ps = gs.map(g => cacho(g.tam, S)); m = R + 2; gap = 8 * z;
      cw = Math.max(...ps.map(p => vao(p)[0])) + 2 * m + extra; ch = 11.5 + Math.max(...ps.map(p => vao(p)[1])) + 2 * m + (chao ? 18 * z : 0);
      cols = Math.max(1, Math.min(G, Math.floor((284 + gap) / (cw + gap)))); rows = Math.ceil(G / cols); cols = Math.ceil(G / rows);
      if (rows * ch + (rows - 1) * gap <= ALT || z < 0.4) break;
      escala(z * 0.9);
    }
    const vx = Math.min(cw + 26 * z, (284 + gap) / cols), vy = Math.min(ch + 20 * z, (ALT + gap) / rows), y0 = 50 + Math.max(0, (ALT - (rows * vy - gap)) / 3);
    ps.forEach((p, i) => { const l = Math.floor(i / cols), c = i % cols, na = Math.min(cols, G - l * cols);
      const cx = 160 + (c - (na - 1) / 2) * vx - extra / 2, cy = y0 + l * vy + 11.5 + m + vao(p)[1] / 2;
      const pts = p.map(([a, b]) => [cx + a, cy + b]);
      grupo(pts, CORES[(f === 'blocos' ? gs[i].k : i) % CORES.length]);
      etiqueta(cx + extra / 2, Math.min(...pts.map(q => q[1])) - R - 8, gs[i].k + 1); });
  } else if (f === 'duplas-roda' || f === 'trios-roda') {   // grupos em roda (espaço igual entre eles), professor no meio
    const n = aula.pr.length, P = postos(N, aula.org, n), gs = [];
    P.forEach((lista, k) => lista.forEach(tam => gs.push({tam, k})));
    const G = gs.length, baixo = chao ? 18 * z : 0, cy0 = 118 - baixo / 2;
    const rx = Math.min(116, 44 + G * 8), ry = Math.min(64 - baixo / 2, 30 + G * 5), am = [], ac = [0];
    for (let i = 0; i <= 720; i++) am.push([rx * Math.cos(-Math.PI / 2 + i * Math.PI / 360), ry * Math.sin(-Math.PI / 2 + i * Math.PI / 360)]);
    for (let i = 1; i <= 720; i++) ac.push(ac[i - 1] + Math.hypot(am[i][0] - am[i - 1][0], am[i][1] - am[i - 1][1]));
    gs.forEach((g, i) => { const alvo = (i + 0.5) * ac[720] / G; let j = 0; while (ac[j] < alvo) j++;
      const cx = 160 + am[j][0] - extra / 2, cy = cy0 + am[j][1], pts = cacho(g.tam, S).map(([u, v]) => [cx + u, cy + v]);
      grupo(pts, CORES[i % CORES.length]);
      etiqueta(cx + extra / 2, Math.min(...pts.map(q => q[1])) - R - 8, g.k + 1); });
    prof(160, cy0);
  } else {   // postos: em volta da sala ou ida e volta; "grupos" = cada grupo no lugar da sua estação, sem postos
    const so = f === 'grupos', n = aula.pr.length, anti = f.endsWith('-anti'), ida = f.startsWith('ida');
    const r = ida ? [30, 80, 290, 140] : [44, 40, 276, 184], w = r[2] - r[0], h = r[3] - r[1], c1 = Math.ceil(n / 2);
    const pos = ida ? Array.from({length: n}, (_, k) => k < c1 ? {d: (k + 0.5) * w / c1, trecho: w / c1} : {d: w + h + (k - c1 + 0.5) * w / (n - c1), trecho: w / (n - c1)})
      : nosLados(n, w, h);
    // em volta da sala: gira a numeração para quem anda (cones, farmer walk, crawling) cair no lado comprido
    const comprido = j => noCaminho(r, pos[j].d)[2] === 0;
    let o = 0, melhor = 0;
    if (!ida) for (let t = 1; t < n; t++) { const sc = aula.pr.reduce((a, x, k) => a + (ANDA.includes(x.n) && comprido((k + t) % n) ? 1 : 0), 0) -
      aula.pr.reduce((a, x, k) => a + (ANDA.includes(x.n) && comprido(k) ? 1 : 0), 0); if (sc > melhor) { melhor = sc; o = t; } }
    const vaga = k => pos[(k + o) % n];
    if (!so) {
      s.push(`<rect x="${r[0]}" y="${r[1]}" width="${w}" height="${h}" rx="10" class="qc"/>`);
      pos.forEach(({d}) => {   // seta logo depois de cada posto, no sentido da troca (nunca no canto)
        const [x1, y1] = noCaminho(r, d + (anti ? -13 : 13)), [x2, y2] = noCaminho(r, d + (anti ? -24 : 24));
        s.push(`<line x1="${fx(x1)}" y1="${fx(y1)}" x2="${fx(x2)}" y2="${fx(y2)}" class="qs" marker-end="url(#${id})"/>`);
      });
    }
    const P = postos(N, aula.org, n), individual = aula.org === 'Circuito' || aula.org === 'Em linha', est = aula.org === 'Estações';
    const limite = ida ? 68 : 56;   // até onde os grupos podem ir: a parede (ida e volta) ou perto do professor (em volta)
    // monta os grupos de cada posto; se não couber, diminui as bolinhas e tenta de novo
    const planejar = () => { const itens = []; let alcance = 0, g = 0; const gap = 5 * z;
      P.forEach((_, k) => { const {d, trecho} = vaga(k);
        const [x, y, nx, ny] = noCaminho(r, d), sn = ida ? -1 : 1, tx = -ny, ty = nx, deitado = nx === 0;   // deitado: posto em cima ou embaixo
        const cl = P[k].map(tam => { const p = cacho(tam, S), [a, b] = vao(p), cor = individual ? '' : CORES[(est ? k : g) % CORES.length]; g++;
          return {p, cor, w: a + 2 * R + 4 + (deitado ? extra : 0), h: b + 2 * R + 4 + (deitado ? 0 : extra)}; });
        const linhas = [[]]; let ocup = 0;   // grupos lado a lado ao longo da parede; sem espaço, mais uma fileira
        cl.forEach(c => { const lin = linhas[linhas.length - 1];
          if (lin.length && ocup + gap + c.w > trecho - 4) { linhas.push([c]); ocup = c.w; } else { ocup += (lin.length ? gap : 0) + c.w; lin.push(c); } });
        let v = so ? 0 : 12;
        linhas.forEach(lin => { if (!lin.length) return;
          const tot = lin.reduce((t, c) => t + c.w, 0) + gap * (lin.length - 1), dep = Math.max(...lin.map(c => c.h)); let u = -tot / 2;
          lin.forEach(c => { const cu = u + c.w / 2, cv = v + dep / 2;
            itens.push([c.p.map(([a, b]) => [x + tx * (cu + a) + sn * nx * (cv + b), y + ty * (cu + a) + sn * ny * (cv + b)]), c.cor]); u += c.w + gap; });
          alcance = Math.max(alcance, v + dep); v += dep + 9 * z; });
      });
      return {itens, alcance};
    };
    let plano = planejar();
    for (let t = 0; t < 10 && plano.alcance > limite && z > 0.4; t++) { escala(z * 0.9); plano = planejar(); }
    plano.itens.forEach(([pts, cor]) => grupo(pts, cor));
    aula.pr.forEach((ex, k) => { if (so) return; const {d} = vaga(k), [x, y, nx, ny] = noCaminho(r, d);
      s.push(`<rect x="${fx(x - 9)}" y="${fx(y - 9)}" width="18" height="18" rx="4" class="qe"/><text x="${fx(x)}" y="${fx(y + 3.5)}" class="qn">${k + 1}</text>`);
      // nome do exercício: do lado da parede (em volta) ou do meio (ida e volta); no posto da lateral, do lado contrário à seta
      const t = ABREV[ex.n] || ex.n;
      const embaixo = nx === 0 ? (ida ? ny > 0 : ny < 0) : noCaminho(r, d + (anti ? -1 : 1))[1] < y;   // na lateral: longe da seta
      nome(x, y + (embaixo ? 18 : -12), t);
    });
    prof(160, ida ? 110 : 112);
  }
  return `<svg class="quadro" viewBox="0 0 320 220" role="img" aria-label="${esc(FORMAS[f])}"><defs><marker id="${id}" viewBox="0 0 10 10" refX="7" refY="5"
    markerWidth="4" markerHeight="4" orient="auto"><path d="M0,0L10,5L0,10z" fill="#fff"/></marker></defs>
    <rect width="320" height="220" rx="12" class="qmold"/><rect x="8" y="8" width="304" height="204" rx="6" class="qchao"/>
    <rect x="15" y="15" width="290" height="190" rx="3" class="ql"/>${s.join('')}</svg>`;
}
// O que a apostila diz para esta parte da aula (o resto do texto do quadro é sugestão do app).
function apostilaSala(bloco) {
  const t = [];
  if (bloco === 'aq') t.push('Aquecimento de 5 a 10 min, dinâmico e com mobilidade: prepara o corpo e ativa os movimentos da aula.');
  if (bloco === 'pr') t.push(aula.org === 'Estações'
    ? 'Estações fixas, ideal para turma grande: 30s ON / 10s OFF, todos trocam no sentido horário ou anti-horário, em ordem regressiva ou alternada.'
    : 'Circuito: 8 a 10 exercícios numa ordem fixa, 30s a 60s ou 10 a 15 repetições cada, 2 a 4 voltas, com ou sem pausa. Dinâmico e fácil de organizar: individual, em dupla ou trio.');
  if (bloco === 'pr' && aula.org !== 'Estações' && aula.alunos >= 16) t.push(`Para grupos grandes, ela indica estações (a turma tem ${aula.alunos}).`);
  if (bloco === 'de') t.push(`Desafio de 5 a 10 min no fim da aula: ${DES[aula.des].nome}, exemplo dela, com os exercícios e as repetições dela.`);
  if ((aula.grupos || []).length) t.push('Adaptar, progredir ou regredir conforme o aluno, com a segurança em primeiro lugar.');
  return t.join(' ');
}
// O texto do quadro: como posicionar, pelo contexto da parte da aula.
function legendaSala(bloco) {
  const f = formaDe(bloco), N = turmaQ(), nomesB = aula[bloco].map(x => x.n), org = aula.org, t = [];
  const quem = {'Em dupla': 'Cada dupla (mesma cor)', 'Em trio': 'Cada trio (mesma cor)', 'Estações': 'Cada grupo (uma cor)'}[org] || 'Cada aluno';
  if (f === 'roda') t.push('Em roda, com o professor no meio: todos se veem e seguem o exemplo. Um braço aberto de distância.');
  if (f === 'linha') { const r = fileiras(N, pede(bloco)).rows; t.push(`${r > 1 ? `${r} fileiras` : 'Uma fileira'} de frente para o professor${r > 1 ? ', em xadrez (cada um no vão da fileira da frente)' : ''}: todos enxergam o exemplo.`); }
  if (f === 'meialua') t.push('Em meia-lua de frente para o professor: todos veem o exemplo e o professor vê todo mundo.');
  const calmo = (aula.grupos || []).length > 0;   // turma com restrição: cada um no seu ritmo, sem puxar o do outro
  if (f === 'duplas') t.push(bloco === 'aq' ? 'Já em duplas (mesma cor), de frente para o professor: aquecem juntas e ficam prontas para a parte principal.'
    : `Em duplas (mesma cor), lado a lado: cada um faz o seu desafio e ${calmo ? 'o parceiro ajuda a contar, cada um no seu ritmo' : 'um puxa o ritmo do outro'}.`);
  if (f === 'trios') t.push(bloco === 'aq' ? 'Já em trios (mesma cor), de frente para o professor: aquecem juntos e ficam prontos para a parte principal.'
    : `Em trios (mesma cor), lado a lado: cada um faz o seu desafio e ${calmo ? 'o trio ajuda a contar, cada um no seu ritmo' : 'um puxa o ritmo dos outros'}.`);
  if (f === 'duplas-roda' || f === 'trios-roda') { const q = f === 'duplas-roda' ? ['duplas', 'juntas', 'formadas', 'a dupla'] : ['trios', 'juntos', 'formados', 'o trio'];
    t.push(bloco === 'aq' ? `${q[0][0].toUpperCase() + q[0].slice(1)} (mesma cor) em roda, com o professor no meio: todos veem o exemplo, aquecem ${q[1]} e ficam ${q[2]} para a parte principal.`
      : `${q[0][0].toUpperCase() + q[0].slice(1)} (mesma cor) em roda, com o professor no meio: cada um faz o seu desafio e ${calmo ? `${q[3]} ajuda a contar, cada um no seu ritmo` : `${q[3]} puxa o ritmo junto`}.`); }
  if (f === 'blocos') t.push(bloco === 'aq' ? 'Aquecem juntos, de frente para o professor, já com o seu grupo (mesma cor).'
    : 'Cada grupo junto (mesma cor), de frente para o professor: cada um faz o seu desafio e o grupo se ajuda a contar.');
  if (bloco === 'aq' && ['duplas', 'trios', 'blocos', 'duplas-roda', 'trios-roda'].includes(f)) t.push(`Número amarelo: ${f === 'blocos' ? 'a estação' : 'o posto'} onde o grupo começa a parte principal; no fim do aquecimento, vai direto para lá.`);
  const nec = pede(bloco);
  if (bloco !== 'pr' || org === 'Em linha') {   // cada um no seu lugar: o espaço que os exercícios pedem
    if (nec.chao.length) t.push(`${juntar(nec.chao)}: colchonete para cada um (retângulo claro), sem encostar no do lado.`);
    if (nec.salto.length) t.push(`${juntar(nec.salto)}: tem salto, deixe um braço e meio de espaço de cada lado.`);
    if (nec.anda.length) t.push(`${juntar(nec.anda)}: ${f === 'linha' ? 'cada fileira anda até a frente e volta, uma de cada vez' : f === 'roda' ? 'a roda anda junto, todos no mesmo sentido' : 'em ondas: metade anda até a frente e volta, depois a outra metade'}.`);
  }
  if (f === 'grupos') t.push(bloco === 'aq' ? 'Cada grupo (uma cor) já no lugar da sua estação: aquece ali e começa a parte principal sem perder tempo. Professor no meio.'
    : 'Cada grupo (uma cor) no seu canto da sala, com o professor no meio vendo todos.');
  if (bloco === 'pr' && org === 'Em linha') t.push('Todos fazem o mesmo exercício ao mesmo tempo e trocam juntos.');
  else if (bloco === 'pr') {
    t.push(`${f.startsWith('ida') ? 'Postos (amarelo) em duas fileiras: ida por cima, volta por baixo' : 'Postos (amarelo) em volta da sala, na ordem da lista'}, com o material já no lugar. ${quem} começa num posto e segue a seta${org === 'Estações' ? `: sentido ${sentido()}` : ''}. Professor no meio, de olho em todos.`);
    if (nec.chao.length) t.push(`Colchonetes no posto de ${juntar(nec.chao.map(minus))}.`);
    if (nomesB.includes('Wall ball')) t.push('Wall ball: posto encostado numa parede.');
    const anda = nomesB.filter(n => ['Corrida lateral em cones', 'Farmer walk', 'Crawling'].includes(n));
    if (anda.length) t.push(`${juntar(anda)}: no lado comprido da sala, com corredor livre para andar.`);
  }
  if (f !== 'volta' && f !== 'volta-anti' && !f.startsWith('ida') && nomesB.includes('Wall ball')) t.push('No wall ball, cada um vai para a parede mais perto.');
  if (matPessoal(bloco) && (bloco !== 'pr' || org === 'Em linha')) t.push('Quadradinho amarelo: o material de cada um, já no chão ao lado.');
  if ((aula.grupos || []).length) t.push(`${juntar(aula.grupos.map((g, i) => i ? g.toLowerCase() : g))}: perto do professor e de uma parede, para apoio.`);
  if (bloco === 'pr' && org !== 'Em linha') t.push('Tudo montado antes de começar: na troca é só andar, sem parar a aula.');   // em linha ninguém anda
  if (!aula.alunos) t.push('Exemplo com 12 alunos: coloque o número da turma no topo.');
  return t.join(' ');
}

/* ==== Tela ==== */
// Topo compacto: um botão por opção, com o valor atual; tocar abre as escolhas logo abaixo (uma de cada vez).
let aberto = null;
const RAPIDOS = [6, 8, 10, 12, 15, 20, 25, 30];
// Desafio: exemplos da apostila daquele tipo e, com grupo marcado, quantos exercícios trocam no que precisa de menos.
const desDoTipo = t => DESAFIOS.filter(d => tipoDes(d) === t);
function marcaDesafio(t) {
  if (t === 'Automático' || !grupos.length) return {};
  const k = Math.min(...desDoTipo(t).map(d => itensDesafio(d).filter(x => x.pq === 'turma').length));
  return {tag: k ? `troca ${k}` : ''};
}
function descDesafio() {
  const t = [];
  if (desafio === 'Automático') t.push('Um desafio diferente a cada aula, entre todos os exemplos da apostila (AMRAP, EMOM, RFT, CHIPPER e DEATH BY), sem repetir os das últimas aulas.');
  else { const ex = desDoTipo(desafio), nomes = [...new Set(ex.map(d => d.nome))];
    t.push(`${desafio}: ${DESC_DES[desafio]} ${ex.length > 1 ? `${ex.length} exemplos da apostila (${juntar(nomes)}): o ↻ do desafio mostra outro.` : 'A apostila tem 1 exemplo desse tipo.'}`); }
  if (grupos.length) t.push('"troca N" = N exercícios do exemplo trocados por um seguro para a turma.');
  return t.join(' ');
}
// Marca de cada escolha, pelo que já está escolhido nas outras: indicado, não serve (desligado), quantos mudam.
function marcaEstilo(o) {
  const r = naoServe(o); if (r) return {nao: r};
  const ind = orgsDaTurma(aula && aula.tema);
  return {tag: ind && ind.orgs.includes(o) ? 'indicado' : ''};
}
// A organização que a aula teria com esse tema escolhido (para mostrar onde a apostila põe o tema).
function orgComTema(t) {
  if (estilo !== 'Automático' && !naoServe(estilo)) return estilo;
  const r = orgsDaTurma(t, true), atual = aula && aula.org;
  if (r) return r.orgs.includes(atual) ? atual : r.orgs[0];
  return atual && combina(t, atual) ? atual : TEMAS[t].org === 'os dois' ? atual || 'Circuito' : TEMAS[t].org;
}
// Exercícios do exemplo da apostila para o tema que a turma não faz (trocam por um seguro).
const trocasTema = (t, org) => { const fora = foraTurma();
  return exemplo(t, org).map(n => n in FORA_DA_SALA ? FORA_DA_SALA[n] : n).filter(n => n && fora.has(n)).length; };
function marcaTema(t) {
  if (t === 'Automático') return {};
  const o = orgComTema(t), k = trocasTema(t, o), tags = [];
  if (!combina(t, o)) tags.push(`apostila: ${tipoOrg(TEMAS[t].org)}`);
  if (k) tags.push(`troca ${k}`);
  return {tag: tags.join(' · ')};
}
function marcaGrupo(g) {
  if (grupos.includes(g) || !aula) return {};
  const fora = new Set(GRUPOS[g].fora), k = [...nomes()].filter(n => fora.has(n)).length;
  return {tag: k ? `muda ${k}` : ''};
}
function renderOpcoes() {
  const marcas = {estilo: marcaEstilo, tema: marcaTema, grupo: marcaGrupo, desafio: marcaDesafio};
  const chips = (g, lista, on) => lista.map(v => { const m = (marcas[g] || (() => ({})))(v) || {};
    return `<button class="chip${on(v) ? ' on' : ''}${m.nao ? ' nao' : ''}" data-g="${g}" data-v="${esc(v)}"${m.nao ? ` disabled title="${esc(m.nao)}"` : ''}>${esc(v)}${m.tag || m.nao ? ` <i${m.tag === 'indicado' ? ' class="ok"' : ''}>${esc(m.nao ? 'não serve' : m.tag)}</i>` : ''}</button>`; }).join('');
  const valor = {
    alunos: alunos ? `${alunos} ${alunos > 1 ? 'alunos' : 'aluno'}` : 'Quantos?',
    estilo: estilo === 'Automático' && aula ? `Auto · ${aula.org}` : estilo,
    tema: tema === 'Automático' && aula ? `Auto · ${aula.tema}` : tema,
    grupo: grupos.length ? grupos.join(', ') : 'Sem restrição',
    desafio: !aula ? desafio : desafio === 'Automático' ? `Auto · ${DES[aula.des].nome}` : DES[aula.des].nome,   // o nome do exemplo já diz o tipo
  };
  const rot = {alunos: 'Turma', estilo: 'Estilo', tema: 'Tema', grupo: 'Na turma tem', desafio: 'Desafio'};
  const painel = {
    alunos: () => `<div class="qtd"><button class="chip" data-g="alunos" data-v="-1" aria-label="Menos um aluno">−</button>
      <input id="alunos" type="number" inputmode="numeric" min="0" max="99" placeholder="quantos?" value="${alunos || ''}" aria-label="Número de alunos">
      <button class="chip" data-g="alunos" data-v="1" aria-label="Mais um aluno">+</button><span>alunos</span></div>
      <div class="chips rapidos">${RAPIDOS.map(n => `<button class="chip${n === alunos ? ' on' : ''}" data-g="alunos-ja" data-v="${n}">${n}</button>`).join('')}</div>
      <p class="desc" id="desc-alunos">${esc(descAlunos())}</p>`,
    estilo: () => `<div class="chips">${chips('estilo', Object.keys(ESTILOS), v => v === estilo)}</div><p class="desc">${esc(descEstilo())}</p>`,
    tema: () => `<div class="chips">${chips('tema', ['Automático', ...Object.keys(TEMAS)], v => v === tema)}</div>
      <p class="desc">${esc(descTema())}</p>`,
    grupo: () => `<div class="chips">${chips('grupo', Object.keys(GRUPOS), v => grupos.includes(v))}</div>
      <p class="desc">${esc(descGrupo())}</p>`,
    desafio: () => `<div class="chips">${chips('desafio', ['Automático', ...Object.keys(TIPOS_DES)], v => v === desafio)}</div>
      <p class="desc">${esc(descDesafio())}</p>`,
  };
  $('#opcoes').innerHTML = `<div class="sel">${Object.keys(rot).map(k =>
    `<button class="opt${aberto === k ? ' on' : ''}" data-abrir="${k}" aria-expanded="${aberto === k}"><small>${rot[k]}</small><b>${esc(valor[k])}</b></button>`).join('')}</div>
    ${aberto ? `<div class="painel">${painel[aberto]()}</div>` : ''}`;
}
// Como a turma fica dividida nesta aula (só quando a aula já é dessa turma).
const nestaAula = () => aula && aula.alunos === alunos && divisao().txt ? ` Nesta aula: ${divisao().txt}.` : '';
const descAlunos = () => { const ind = indicado(alunos);
  return ind ? ind.motivo + nestaAula() : 'Coloque quantos alunos vêm: o app já indica o estilo de aula mais prático para a turma.'; };
function descEstilo() {
  const ind = orgsDaTurma(aula && aula.tema), nao = ORGS.filter(o => naoServe(o)), t = [];
  if (estilo === 'Automático') t.push(ind ? ind.motivo : ESTILOS['Automático']);
  else {
    t.push(ESTILOS[estilo]);
    if (ind && !ind.orgs.includes(estilo)) t.push(`Para ${alunos} alunos o indicado seria ${juntar(ind.orgs)}.`);
    if (aula && !combina(aula.tema, estilo)) t.push(`O tema ${aula.tema} a apostila mostra em ${tipoOrg(TEMAS[aula.tema].org)}: a aula usa esse exemplo.`);
  }
  if (alunos && nestaAula()) t.push(nestaAula().trim());
  if (nao.length) t.push(`Com ${plural(alunos, 'aluno', 'alunos')} não serve: ${nao.map(o => `${o} (${naoServe(o)})`).join(', ')}.`);
  return t.join(' ');
}
function descTema() {
  const org = aula ? aula.org : 'Circuito', t = [];
  if (tema === 'Automático') {
    const n = Object.keys(TEMAS).filter(k => combina(k, org)).length;
    t.push(`Um tema diferente a cada aula, na ordem da apostila, entre os ${n} que ela mostra em ${tipoOrg(org)} (${org}).`);
  } else {
    t.push(DESC_TEMAS[tema]);
    if (aula && aula.tema === tema && !combina(tema, org)) t.push(`Nesta aula (${org}) o app usa esse exemplo da apostila.`);
  }
  if (Object.keys(TEMAS).some(k => marcaTema(k).tag)) t.push(`Marcas: "apostila: estações/circuito" = a apostila mostra esse tema no outro estilo; "troca N" = N exercícios do exemplo trocados por um seguro para a turma.`);
  return t.join(' ');
}
function descGrupo() {
  const t = [grupos.length ? 'A aula deixa de fora os exercícios arriscados para esse aluno. Se um movimento não tiver opção segura, aparece a versão adaptada.'
    : 'Marque quantos precisar. Nenhum marcado: turma sem restrição.'];
  if (aula) for (const g of grupos) t.push(`${g}: ${cuidadosDe(g, aula.org)}`);
  if (Object.keys(GRUPOS).some(g => marcaGrupo(g).tag)) t.push('"muda N" = N exercícios desta aula trocam se marcar.');
  return t.join(' ');
}
let tAlunos;
function mudarAlunos(n, ja) {
  alunos = Math.max(0, Math.min(99, Math.round(+n || 0))); store('ad3_alunos', alunos);
  if (estilo !== 'Automático') { estilo = 'Automático'; store('ad3_estilo', estilo); }   // novo tamanho: volta ao estilo indicado
  const atualizar = () => { ajustar('alunos'); renderOpcoes(); };
  clearTimeout(tAlunos);
  if (ja) return atualizar();
  $('#desc-alunos').textContent = descAlunos();                    // digitando: espera parar para não refazer a cada número
  tAlunos = setTimeout(() => { const foco = document.activeElement && document.activeElement.id === 'alunos';
    atualizar(); if (foco) { const i = $('#alunos'); i.focus(); i.setSelectionRange && i.type === 'text' && i.setSelectionRange(9, 9); } }, 600);
}
function adaptacoes(n, bloco) {
  const por = {}, noBloco = new Set((aula[bloco] || []).map(x => x.n));
  for (const g of aula.grupos || []) {   // só aparece quando não houve troca segura na montagem
    const fora = new Set(GRUPOS[g].fora); if (!fora.has(n)) continue;
    // nunca sugere um exercício que já está nesta parte da aula
    const sub = trocaSegura(n, fora, noBloco, bloco === 'de') || (EX.find(x => !fora.has(x.n) && !noBloco.has(x.n) &&
      !(bloco === 'de' && x.t)) || {n: 'Agachamento'}).n;
    (por[sub] = por[sub] || []).push(g);
  }
  return Object.entries(por).map(([sub, gs]) => ({gs: juntar(gs.map((g, i) => i ? g.toLowerCase() : g)), sub}));
}
// Só vídeo em pé (Short), no player do próprio YouTube (reiniciar e avançar são dele): toca do começo quando
// aparece na tela, repete, e para e volta ao zero quando sai. Onde o player não abre, fica o link do Short.
const video = n => {
  const s = SHORT[n]; if (!s) return '';
  return ytOk ? `<div class="yt" data-id="${esc(s[1])}" aria-label="${esc(n)}"></div>`
    : `<a class="ytl" href="https://www.youtube.com/shorts/${esc(s[1])}" target="_blank" rel="noopener">Ver o vídeo no YouTube</a>`;
};
const yt = (f, func, args = []) => { try { f.contentWindow.postMessage(JSON.stringify({event: 'command', func, args}), '*'); } catch (e) {} };
function mostrar(el, ver) {
  {
    const f = el.querySelector('iframe');
    if (ver && !f) {
      const id = el.dataset.id;
      el.innerHTML = `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&playsinline=1&rel=0&enablejsapi=1"
        title="${esc(el.getAttribute('aria-label'))}" allow="autoplay; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
      // pede ao player que avise quando estiver pronto (de novo algumas vezes: no celular ele pode demorar). Num site,
      // o vídeo fica sempre no player, mesmo que o YouTube demore: o link só aparece onde o player é bloqueado.
      const nf = el.querySelector('iframe'), ouvir = () => { try { nf.contentWindow.postMessage(JSON.stringify({event: 'listening', id: id, channel: 'widget'}), '*'); } catch (e) {} };
      nf.onload = () => [0, 1000, 3000, 6000].forEach(t => setTimeout(ouvir, t));
    } else if (ver) { yt(f, 'seekTo', [0, true]); yt(f, 'playVideo'); }
    else if (f) { yt(f, 'pauseVideo'); yt(f, 'seekTo', [0, true]); }
  }
}
let olho;
function ligarVideos() {
  const vs = [...document.querySelectorAll('.yt')];
  if (!vs.length) return;
  if (!olho) olho = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(({target, isIntersecting}) =>
    mostrar(target, isIntersecting)), {threshold: 0.5}) : null;
  if (olho) olho.disconnect();   // a aula foi redesenhada: observa só os vídeos novos
  for (const v of vs) { if (olho) olho.observe(v); else mostrar(v, true); }
}
// "no lugar de": o exercício do exemplo da apostila que saiu, e por quê.
const nota = x => x.no ? `no lugar de ${minus(x.no)}${x.pq === 'sala' ? ': a sala não tem o material' : ', pela turma'}` : '';
// Cada exercício fechado mostra só o nome, o que fazer e o ⇄; tocar no nome abre o resto (material, como fazer,
// "no lugar de", versão para a turma e o vídeo). "abertos" guarda quais estão abertos enquanto a tela estiver aberta.
const abertos = new Set();
const item = (q, x, bloco, j, comVideo = true, ds = '', extra = '') => { const n = x.n, f = comVideo ? video(n) : '', t = etiqueta(n), o = nota(x);
  const det = (t ? `<small class="m">${esc(t)}</small>` : '') + (extra ? `<small class="lugar">${esc(extra)}</small>` : '') + (o ? `<small class="lugar">${esc(o)}</small>` : '') +
    (comVideo && COMO[n] ? `<small class="como">${esc(COMO[n])}</small>` : '') + adaptacoes(n, bloco).map(a => `<div class="adapt">${esc(a.gs)}: ${esc(a.sub)}</div>`).join('') + f;
  const k = `${bloco}:${j}`, on = !!det && abertos.has(k);
  return `<li class="ex${on ? ' aberto' : ''}"${det ? ` data-k="${k}"` : ''}><span class="q">${esc(q)}</span>${det
    ? `<button class="n abre" data-abre="${k}" aria-expanded="${on}">${esc(n)} <span class="seta" aria-hidden="true">▾</span></button>` : `<span class="n">${esc(n)}</span>`}
  ${ds ? `<span class="dose">${esc(ds)}</span>` : ''}${bloco === 'de' ? '' : `<button class="ic" data-trocar="${bloco}" data-j="${j}" title="Trocar exercício" aria-label="Trocar ${esc(n)}">⇄</button>`}
  ${det ? `<div class="det">${det}</div>` : ''}</li>`; };
// Botão "Expandir todos" / "Recolher todos": o que ele faz depende de como a lista está agora.
const todosAbertos = () => { const ls = [...document.querySelectorAll('#aula li[data-k]')]; return ls.length > 0 && ls.every(li => li.classList.contains('aberto')); };
function botaoTodos() { const b = document.querySelector('#aula [data-todos]'); if (!b) return;
  const t = todosAbertos(); b.dataset.todos = t ? '0' : '1'; b.textContent = t ? 'Recolher todos ▴' : 'Expandir todos ▾'; b.setAttribute('aria-expanded', t); }
const nomeForma = bloco => { const f = formaDe(bloco); return FORMAS[f] + (bloco === 'pr' && aula.org === 'Estações' ? (f.endsWith('-anti') ? ', anti-horário' : ', horário') : ''); };
// O quadro fica no topo, junto das opções: uma aba para cada parte da aula. Em cada bloco, uma linha leva até ele.
const PARTES = {aq: 'Aquecimento', pr: 'Principal', de: 'Desafio'};
let parte = 'aq';   // a parte da aula que o quadro mostra
function renderSala() {
  const el = $('#sala'); if (!el) return;
  if (!aula) { el.innerHTML = ''; return; }
  el.innerHTML = `<div class="partes">${Object.entries(PARTES).map(([b, nome], i) =>
    `<button class="parte${b === parte ? ' on' : ''}" data-parte="${b}" aria-pressed="${b === parte}"><small>${i + 1}. ${nome}</small><b>${esc(nomeForma(b))}</b></button>`).join('')}</div>
    ${quadro(parte)}<div class="sh"><div class="legs"><p class="leg"><b>Apostila:</b> ${esc(apostilaSala(parte))}</p>
    <p class="leg"><b>Na sala, sugestão do app:</b> ${esc(legendaSala(parte))}</p></div>${formasDe(parte).length > 1 ? `<button class="mudar" data-sala="${parte}" title="Outra forma de organizar a turma">Mudar ⇄</button>`
      : '<span class="mudar so" title="Com esta turma e este estilo, só esta forma cabe na sala">Única que cabe</span>'}</div>`;
}
const sala = bloco => `<button class="vsala" data-ver="${bloco}">Na sala: ${esc(nomeForma(bloco))} · ver no quadro ↑</button>`;
// Material: para quantos cada posto precisa servir (ou um para cada aluno, em linha).
function matTxt() {
  if (materialAula() === 'só o peso do corpo') return '';
  if (aula.org === 'Em linha') return 'um para cada aluno, nos exercícios com material';
  const k = divisao().porPosto;
  return k ? `em cada ${aula.org === 'Estações' ? 'estação' : 'exercício'}, para ${plural(k, 'aluno', 'alunos')}` : '';
}
const naEstacao = j => { if (aula.org !== 'Estações' || !aula.alunos) return '';
  const k = postos(aula.alunos, 'Estações', aula.pr.length)[j].reduce((t, g) => t + g, 0); return k ? `${plural(k, 'aluno começa', 'alunos começam')} aqui` : 'livre na 1ª rodada'; };
function render() {
  if (!aula) { $('#aula').innerHTML = '<p class="dica">Escolha estilo, tema e quem tem na turma, e toque em Montar aula.</p>'; return; }
  const gs = aula.grupos || [];
  const p = principalInfo(), d = DES[aula.des], dv = divisao();
  renderSala();
  $('#aula').innerHTML = `<div class="card">
    <div class="topo">${esc(aula.tema)} · cerca de ${total()} min<span>${esc(dataBR(aula.data))} · ${esc(aula.org)}${aula.alunos ? ` · ${aula.alunos} ${aula.alunos > 1 ? 'alunos' : 'aluno'}` : ''} · Aquecimento, parte principal e desafio</span></div>
    <div class="vista"><span>Toque no exercício para ver como fazer e o vídeo</span><button class="todos" data-todos="1" aria-expanded="false">Expandir todos ▾</button></div>
    <div class="mat"><b>Material:</b> ${esc(materialAula())}${matTxt() ? ` <span>(${esc(matTxt())})</span>` : ''}</div>
    ${gs.length ? `<div class="cuidados"><b>Turma com ${esc(juntar(gs.map((g, i) => i ? g.toLowerCase() : g)))}</b><ul>
      ${gs.map(g => `<li><b>${esc(g)}:</b> ${esc(cuidadosDe(g, aula.org))}</li>`).join('')}
      <li>Desafio no ritmo de cada um, sem competir por tempo. Segurança e qualidade do movimento em primeiro lugar.</li></ul></div>` : ''}
    <div class="bloco"><div class="bh"><span class="bn">1</span><h3>Aquecimento <small>· ${aquecMin()} min</small></h3>
      <button class="ic" data-refazer="aq" title="Outro aquecimento" aria-label="Outro aquecimento">↻</button></div>
      <div class="presc">Aquece o corpo todo: 1 exercício de cada movimento · 30s cada · 2 voltas · todos juntos, no ritmo do professor</div>
      ${sala('aq')}<ol>${aula.aq.map((x, j) => item(j + 1, x, 'aq', j, true, dose(x, 'aq', p))).join('')}</ol></div>
    <div class="bloco"><div class="bh"><span class="bn">2</span><h3>Parte principal <small>· ${p.min} min</small></h3>
      <button class="org" data-org title="Trocar organização">${esc(aula.org)} ⇄</button>
      <button class="ic" data-refazer="pr" title="Outra parte principal" aria-label="Outra parte principal">↻</button></div>
      <div class="presc">${esc(p.txt)}${dv.txt ? `<br><b>${esc(dv.txt)}</b>` : ''}${aula.org !== 'Estações'
        ? `<br><button class="org modo" data-modo title="Por tempo ou por repetição">${p.rep ? 'Por repetição' : 'Por tempo'} ⇄</button>` : ''}</div>
      ${sala('pr')}<ol>${aula.pr.map((x, j) => item(j + 1, x, 'pr', j, true, dose(x, 'pr', p), naEstacao(j))).join('')}</ol></div>
    <div class="bloco"><div class="bh"><span class="bn">3</span><h3>Desafio <small>· ${esc(d.nome)} · ${esc(d.tempo)}</small></h3>
      <button class="ic" data-refazer="de" title="Outro desafio" aria-label="Outro desafio">↻</button></div>
      <div class="presc">${esc(d.txt)}</div>
      ${sala('de')}<ol>${(() => { const vistos = new Set();
        return aula.de.map((x, j) => { const nova = !vistos.has(x.n); vistos.add(x.n); return item(x.q, x, 'de', j, nova); }).join(''); })()}</ol></div>
    <div class="acoes"><a class="btn wa" href="https://wa.me/?text=${encodeURIComponent(texto())}" target="_blank" rel="noopener">Enviar no WhatsApp</a><button class="btn" id="copiar">Copiar</button></div>
    <p class="dica">⇄ troca um exercício · ↻ refaz o bloco · o desafio é um exemplo da apostila: ↻ mostra outro</p>
  </div>`;
  ligarVideos(); botaoTodos();
}
function texto() {
  const p = principalInfo(), d = DES[aula.des], gs = aula.grupos || [], dv = divisao();
  const linha = (pre, x, bloco) => { const n = x.n, o = nota(x), ds = dose(x, bloco, p);
    return [pre + n + (etiqueta(n) ? ` (${etiqueta(n)})` : '') + (ds ? ` · ${ds}` : '') + (o ? `, ${o}` : ''), ...adaptacoes(n, bloco).map(a => `   ↳ ${a.gs}: ${a.sub}`)]; };
  const naSala = bloco => `Na sala: ${nomeForma(bloco)}`;
  return [
    `*AD3 Funcional* · ${dataBR(aula.data)}`, `Tema: ${aula.tema} · ${aula.org} · cerca de ${total()} min${aula.alunos ? ` · ${aula.alunos} ${aula.alunos > 1 ? 'alunos' : 'aluno'}` : ''}`,
    `Material: ${materialAula()}${matTxt() ? ` (${matTxt()})` : ''}`,
    ...(gs.length ? ['', `*Turma com ${juntar(gs.map((g, i) => i ? g.toLowerCase() : g))}*`, ...gs.map(g => `${g}: ${cuidadosDe(g, aula.org)}`),
      'Desafio no ritmo de cada um, sem competir por tempo.'] : []), '',
    `*1. Aquecimento* (${aquecMin()} min)`, 'Aquece o corpo todo: 1 exercício de cada movimento · 30s cada · 2 voltas', naSala('aq'),
    ...aula.aq.flatMap((x, j) => linha(`${j + 1}. `, x, 'aq')), '',
    `*2. Parte principal: ${aula.org}* (${p.min} min)`, p.txt, ...(dv.txt ? [dv.txt] : []), naSala('pr'),
    ...aula.pr.flatMap((x, j) => linha(`${j + 1}. `, x, 'pr')), '',
    `*3. Desafio: ${d.nome}* (${d.tempo})`, d.txt, naSala('de'),
    ...aula.de.flatMap(x => linha(x.q ? x.q + ' ' : '- ', x, 'de')),
  ].join('\n');
}
let tt;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2000); }
function copiar(txt) {
  const plano = () => {
    const ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); toast('Aula copiada'); } catch { toast('Não consegui copiar'); }
    ta.remove();
  };
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(() => toast('Aula copiada'), plano); else plano();
}

$('#opcoes').addEventListener('click', ev => {
  const ab = ev.target.closest('[data-abrir]');
  if (ab) { aberto = aberto === ab.dataset.abrir ? null : ab.dataset.abrir; return renderOpcoes(); }
  const c = ev.target.closest('[data-g]'); if (!c) return;
  const g = c.dataset.g, v = c.dataset.v;
  if (g === 'alunos') return mudarAlunos(alunos + +v, true);
  if (g === 'alunos-ja') { aberto = null; return mudarAlunos(+v, true); }
  if (g === 'estilo') { estilo = v; store('ad3_estilo', estilo); aberto = null; ajustar('estilo'); return renderOpcoes(); }
  if (g === 'tema') { tema = v; store('ad3_tema', tema); aberto = null; ajustar('tema'); return renderOpcoes(); }
  if (g === 'desafio') { desafio = v; store('ad3_desafio', desafio); aberto = null; ajustar('desafio'); return renderOpcoes(); }
  if (g === 'grupo') {
    grupos = grupos.includes(v) ? grupos.filter(x => x !== v) : [...grupos, v]; store('ad3_grupos', grupos);
    if (!aula) montar(); else { aula.grupos = [...grupos]; aplicarLimites(); salvar(); }   // tira da aula o que ficou arriscado
    render(); renderOpcoes();
    // pode marcar mais de um: o painel fecha sozinho logo depois do último toque (ou tocando fora dele)
    clearTimeout(tFechar); tFechar = setTimeout(() => { if (aberto === 'grupo') { aberto = null; renderOpcoes(); } }, 1800);
  }
});
let tFechar;
// tocar fora das opções fecha o painel aberto (composedPath: o toque pode ter redesenhado o painel)
document.addEventListener('click', ev => { if (aberto && !ev.composedPath().includes($('#opcoes'))) { clearTimeout(tFechar); aberto = null; renderOpcoes(); } });
$('#opcoes').addEventListener('input', ev => { if (ev.target.id === 'alunos') mudarAlunos(ev.target.value); });
$('#montar').addEventListener('click', () => { montar(); render(); renderOpcoes(); toast('Outra aula com as mesmas opções'); });
$('#aula').addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b || !aula) return;
  if (b.id === 'copiar') return copiar(texto());
  if (b.dataset.abre) {   // abre ou fecha só esse exercício, sem redesenhar a aula (o vídeo dos outros continua como está)
    const k = b.dataset.abre, on = !abertos.has(k); on ? abertos.add(k) : abertos.delete(k);
    b.closest('li').classList.toggle('aberto', on); b.setAttribute('aria-expanded', on); return botaoTodos();
  }
  if (b.dataset.todos) {
    const on = b.dataset.todos === '1';
    document.querySelectorAll('#aula li[data-k]').forEach(li => { const k = li.dataset.k; on ? abertos.add(k) : abertos.delete(k);
      li.classList.toggle('aberto', on); li.querySelector('[data-abre]').setAttribute('aria-expanded', on); });
    return botaoTodos();
  }
  if (b.hasAttribute('data-org')) {   // o mesmo que escolher o estilo no topo, só entre os que servem para a turma
    const ok = ORGS.filter(o => !naoServe(o)); estilo = ok[(ok.indexOf(aula.org) + 1) % ok.length]; store('ad3_estilo', estilo);
    ajustar('estilo'); return renderOpcoes();
  }
  if (b.hasAttribute('data-modo')) aula.modo = porRep() ? 'tempo' : 'rep';
  if (b.dataset.ver) { parte = b.dataset.ver; renderSala(); return $('#sala').scrollIntoView({behavior: 'smooth', block: 'start'}); }
  if (b.dataset.refazer) {
    const bloco = b.dataset.refazer, usados = nomes();
    if (bloco === 'aq') montarAquec(usados);
    if (bloco === 'pr') montarPrincipal(usados);
    if (bloco === 'de') montarDesafio(aula.des);
  }
  if (b.dataset.trocar && !trocarItem(b.dataset.trocar, +b.dataset.j, false)) return toast('Sem outra opção para esse movimento');
  salvar(); render(); if (b.hasAttribute('data-org') || b.dataset.refazer) renderOpcoes();
});
$('#sala').addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b || !aula) return;
  if (b.dataset.parte) { parte = b.dataset.parte; return renderSala(); }
  if (b.dataset.sala) { mudarForma(b.dataset.sala); salvar(); render(); }
});
if (!aula) montar();   // abre já com uma aula pronta; cada escolha no topo ajusta essa aula
// Créditos dos vídeos, no fim da página (a licença pede o nome do autor e o link do original).
function renderCreditos() {
  const el = $('#creditos'); if (!el || !SHORTS.length) return;
  el.innerHTML = `<summary>Vídeos</summary><p>Shorts do YouTube, no player do próprio YouTube.</p>
    <ul>${SHORTS.map(([ex, id, canal, tit]) => `<li><b>${esc(ex)}:</b> <a href="https://www.youtube.com/shorts/${esc(id)}"
    target="_blank" rel="noopener">${esc(tit)}</a>, de ${esc(canal)}</li>`).join('')}</ul>`;
}
renderOpcoes(); render(); renderCreditos();
