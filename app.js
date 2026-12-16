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
// Do mais leve (1) ao mais puxado (5). Aquecimento e parte principal vão do mais leve ao mais puxado (pedido da AD3; o
// desafio fica na ordem da apostila). Orientação nossa: contam impacto, carga e coordenação.
const NIVEL = {'Good morning': 1, 'Elevação pélvica': 1, 'Puxada com elástico': 1, 'Pallof press': 1,
  'Agachamento': 2, 'Afundo alternado': 2, 'Afundo lateral': 2, 'Afundo reverso': 2, 'Remada': 2, 'Prancha': 2, 'Russian twist': 2,
  'Woodchopper': 2, 'Abdominal borboleta': 2, 'Abdominal abraçar joelho alternado': 2, 'Abdominal cris cross': 2, 'Polichinelo': 2,
  'Corrida estacionária': 2, 'Step lateral': 2, 'Step frontal': 2, 'Farmer walk': 2,
  'Agachamento taça': 3, 'Levantamento terra': 3, 'Afundo com halter': 3, 'Step up': 3, 'Flexão': 3, 'Desenvolvimento': 3,
  'Agachamento com remada alta': 3, 'Abdominal remador': 3, 'Corrida lateral em cones': 3,
  'Agachamento com salto': 4, 'Swing kettlebell': 4, 'Sumô deadlift high pull': 4, 'Apoio com elevação das mãos': 4, 'Crawling': 4,
  'Escalador': 4, 'Escalada no step': 4, 'Thruster': 5, 'Wall ball': 5, 'Burpee': 5, 'Burpee + step up': 5};
const nivel = n => NIVEL[n] || 3;
const ordemPadrao = p => { const i = PADROES.indexOf(p); return i < 0 ? PADROES.length : i; };
// Do mais leve ao mais puxado; no empate, fica como estava (trocar um exercício não mexe nos outros).
const progressivo = l => l.map((x, i) => [x, i]).sort(([a, i], [b, k]) => nivel(a.n) - nivel(b.n) || i - k).map(([x]) => x);
// Turma espalhada (cada um começa num posto: circuito, dupla, trio, estações): leve e puxado se alternam em volta da
// sala, para ninguém pegar os puxados seguidos, e a intensidade sobe pelas voltas. Em linha (todos juntos): do mais
// leve ao mais puxado. Empate pelo movimento e pelo nome, para a ordem não mudar sozinha a cada ajuste.
const espalhada = () => aula.org !== 'Em linha';
const intercalar = l => { const s = l.slice().sort((a, b) => nivel(a.n) - nivel(b.n) || ordemPadrao(a.s) - ordemPadrao(b.s) || a.n.localeCompare(b.n));
  const h = Math.ceil(s.length / 2), fortes = s.slice(h); return s.slice(0, h).flatMap((x, i) => fortes[i] ? [x, fortes[i]] : [x]); };
const ordemPr = l => espalhada() ? intercalar(l) : progressivo(l);
const ordenar = (bloco, l) => bloco === 'pr' ? ordemPr(l) : progressivo(l);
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
// Quanto a sala tem de cada material: ajustado no topo, em "Material" (começa com uma estimativa nossa; halteres em
// pares). Com o número da turma, o app confere se dá para todos (planoMat) e monta a aula para dar.
const UNID = {halteres: ['par de halteres', 'pares de halteres'], kettlebell: ['kettlebell', 'kettlebells'], bola: ['bola', 'bolas'],
  'elástico': ['elástico', 'elásticos'], step: ['step', 'steps'], cones: ['cone', 'cones'], colchonete: ['colchonete', 'colchonetes']};
const QTD_PADRAO = {halteres: 10, kettlebell: 6, bola: 4, 'elástico': 10, step: 10, cones: 20, colchonete: 20};
const unid = (m, k) => `${k} ${UNID[m][k === 1 ? 0 : 1]}`;
// O material que o exercício usa (um deles, quando a apostila dá opção); [] = só o peso do corpo.
const usa = n => { const m = POR_NOME[n]?.m || ''; return !m || m.includes('peso do corpo') ? [] : m.split(' ou '); };
const soma = (n, livre) => usa(n).reduce((t, m) => t + Math.max(0, livre[m] || 0), 0);
// O que a falta impede: sem colchonete o exercício é feito no chão, então só os outros materiais obrigam a trocar.
const precisa = n => usa(n).filter(m => m !== 'colchonete');
// Peso de verdade (halteres, kettlebell, bola) fica fora do aquecimento, que é leve. Elástico, step, cones e colchonete servem.
const PESO = new Set(['halteres', 'kettlebell', 'bola']);
const semPeso = n => !usa(n).some(m => PESO.has(m));
const cabeEm = (n, livre, k) => !precisa(n).length || soma(n, livre) >= k;
const soTem = n => juntar(usa(n).map(m => unid(m, qtd[m])));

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
const EMOM = 'Um exercício por minuto: no minuto 1 o 1º, no 2 o 2º, no 3 o 3º. Terminou as repetições, descansa até virar o minuto. São 3 rodadas (9 min).';
const CHIPPER = 'Uma linha por vez, na ordem: só passa para a próxima quando terminar as repetições. Faça tudo o mais rápido possível.';
const CHIPPER2 = 'Alterne os 2, uma série por vez: a 1ª de cada, depois a 2ª, depois a 3ª. Só passa para a próxima quando terminar. O mais rápido possível.';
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
  // O mesmo exercício volta 3 vezes: uma linha por exercício, com as séries em sequência (150-100-50), como no RFT.
  {id: 'chipper1', nome: 'CHIPPER', tempo: '5 a 10 min', txt: CHIPPER2,
    linhas: [['150-100-50', 'Agachamento com salto'], ['75-60-45', 'Polichinelo']]},
  {id: 'chipper2', nome: 'CHIPPER', tempo: '5 a 10 min', txt: CHIPPER2,
    linhas: [['120-90-60', 'Agachamento com salto'], ['60-40-20', 'Swing kettlebell']]},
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
  AMRAP: 'O máximo de voltas no tempo.',
  EMOM: 'Um exercício por minuto; o que sobra do minuto é descanso.',
  RFT: 'As rodadas no menor tempo.',
  CHIPPER: 'Muitas repetições, uma série por vez, o mais rápido possível.',
  'DEATH BY': 'A cada minuto, uma repetição a mais. Acaba quando não fechar o minuto.',
};

// Estilo da aula = tipos de organização da apostila. Circuito: individual, em dupla ou trio; "Em linha" é o circuito
// individual com a turma em fileiras, todos no mesmo exercício (pedido da AD3; a apostila não fala de fileira).
const ESTILOS = {
  'Automático': 'O app escolhe pela turma e pelo material, e varia entre as aulas.',
  'Circuito': 'Cada aluno sozinho: começa num exercício e segue a ordem.',
  'Em linha': 'Todos no mesmo exercício, em fileiras, e trocam juntos. Precisa de material para cada um.',
  'Em dupla': 'Cada dupla começa num exercício; os dois fazem lado a lado.',
  'Em trio': 'Cada trio começa num exercício; os três fazem juntos.',
  'Estações': 'Um grupo por estação: 30s fazendo, 10s para trocar. Para turma grande.',
};
const ORGS = ['Circuito', 'Em linha', 'Em dupla', 'Em trio', 'Estações'];
// A base do tema (já com o que a sala tem), em uma linha por estilo.
const DESC_TEMAS = Object.fromEntries(Object.entries(TEMAS).map(([t, T]) => [t, Object.entries(T.ex).map(([o, l]) =>
  `${Object.keys(T.ex).length > 1 ? (o === 'Estações' ? 'Estações' : 'Circuito') : 'Base'}: ${juntar([...new Set(l.map(n => n in FORA_DA_SALA ? FORA_DA_SALA[n] : n).filter(Boolean))].map(minus))}.`).join(' ')]));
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
  ? 'Na troca de 10s, estações perto umas das outras; quem precisar começa com calma.'
  : org === 'Em linha' ? 'Na troca, o professor espera todos terminarem.' : 'Mais tempo para trocar: pode ter pausa entre os exercícios.');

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
const salvoMat = load('ad3_material', {}) || {};   // quanto tem de cada material na sala
let qtd = Object.fromEntries(ORDEM_MAT.map(m => [m, Number.isFinite(salvoMat[m]) ? Math.max(0, Math.min(99, Math.round(salvoMat[m]))) : QTD_PADRAO[m]]));
// Organização indicada pelo tamanho da turma. A apostila: circuito "fácil de organizar em grupo" e pode ser
// individual, em dupla ou trio; estações "ideal para grupos grandes". Os cortes (até 9, 10 a 15, 16 ou mais) são nossos.
// Mais de uma serve: o Automático alterna entre elas de uma aula para a outra.
function indicado(a) {
  if (!a) return null;
  if (a <= 9) return {orgs: ['Circuito', 'Em linha'], motivo: 'Turma pequena: circuito ou em linha.'};
  if (a <= 15) return {orgs: ['Em dupla', 'Em trio'], motivo: 'Turma média: em dupla ou em trio.'};
  return {orgs: ['Estações'], motivo: 'Turma grande: estações.'};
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
function orgsPeloTema(t, manual) {
  const ind = indicado(alunos); if (!ind) return null;
  if (!manual || !t || ind.orgs.some(o => combina(t, o))) return ind;
  const T = TEMAS[t];
  if (T.org === 'Estações' && alunos >= N_PRINCIPAL)
    return {orgs: ['Estações'], motivo: `${t} é tema de estações, e a turma cabe nelas.`};
  if (T.org === 'Circuito' && alunos <= 3 * N_PRINCIPAL)
    return {orgs: ['Em dupla', 'Em trio'], motivo: `${t} é tema de circuito; em dupla ou trio, todos cabem.`};
  return {orgs: ind.orgs, motivo: ind.motivo};
}
// Estilos que funcionam com a turma, além dos indicados pelo tamanho (o material pode pedir outro): circuito
// individual até 10 (cada um no seu posto), em linha até 15, dupla ou trio enquanto cada grupo tem o seu posto.
function cabeTurma(org, a = alunos) {
  if (!a || naoServe(org, a)) return false;
  if (org === 'Circuito') return a <= 10;
  if (org === 'Em linha') return a <= 15;
  if (org === 'Em dupla' || org === 'Em trio') return gruposDe(a, org, 10).length <= 10;
  return true;
}
// O material da sala também decide o estilo. Entre os indicados pela turma, o que o material comporta melhor (menos
// exercícios trocados, menos gente sem); se nenhum indicado dá para todos, outro estilo que funcione com a turma e
// peça menos (com tema automático, um em que o tema também funcione).
function orgsDaTurma(t, manual = tema !== 'Automático') {
  const r = orgsPeloTema(t, manual); if (!r || !t) return r;
  const c = o => { const k = custoMat(t, o); return k.troca * 1000 + k.sem; }, min = Math.min(...r.orgs.map(c));
  const falta = o => juntar(custoMat(t, o).mats.map(m => UNID[m][1]));
  if (min > 0) {
    const outra = ORGS.filter(o => !r.orgs.includes(o) && cabeTurma(o) && (manual || combina(t, o)) && c(o) < min)
      .sort((p, q) => c(p) - c(q) || ORGS.indexOf(p) - ORGS.indexOf(q))[0];
    if (outra) return {orgs: [outra], material: true, motivo: c(outra)
      ? `Pelo material da sala: ${minus(outra)} é o que menos falta (${minus(r.orgs[0])} faltaria ${falta(r.orgs[0])}).`
      : `Pelo material da sala: ${minus(outra)} dá para todos (${minus(r.orgs[0])} faltaria ${falta(r.orgs[0])}).`};
  }
  if (r.orgs.length < 2) return r;
  const boas = r.orgs.filter(o => c(o) === min); if (boas.length === r.orgs.length) return r;
  const ruim = r.orgs.find(o => !boas.includes(o));
  return {orgs: boas, material: true, motivo: `${r.motivo} Pelo material, ${minus(boas[0])} (${minus(ruim)} faltaria ${falta(ruim)}).`};
}
// Exercícios da parte principal: a regra do circuito na apostila é 8 a 10. Com mais de 8 grupos, 10 postos: cada grupo
// com o seu (menos gente e menos material em cada um). Nunca 9: a aula passaria dos 40 min.
// Estações (a apostila não fixa quantas): 10, com 30s ON / 10s OFF são 3 voltas em cerca de 21 min (8 não dão 20 min
// com 3 voltas e passam dos 40 da aula com 4). De 22 alunos em diante, 11: mais duplas e menos trios (22 = 11 duplas,
// em vez de 8 duplas e 2 trios; 21 fica com 10, 9 duplas e 1 trio, sem ninguém sozinho); 3 voltas em cerca de 23 min.
const nEstacoes = a => a >= 22 ? 11 : 10;
function nPrincipal(org, a) {
  if (org === 'Em linha') return N_PRINCIPAL;
  if (org === 'Estações') return nEstacoes(a || 0);
  return gruposDe(a, org, 10).length > N_PRINCIPAL ? 10 : N_PRINCIPAL;
}
// O quanto o material da sala aperta o exemplo da apostila para o tema nesse estilo: quantos exercícios trocariam (nem
// metade teria material), quantos alunos ficariam sem e de quê. Sem o número da turma, nada.
function custoMat(t, org, a = alunos) {
  const r = {troca: 0, sem: 0, mats: []}; if (!a || !t || !TEMAS[t]) return r;
  const fora = new Set(grupos.flatMap(g => GRUPOS[g] ? GRUPOS[g].fora : [])), J = org === 'Em linha';
  const pp = J ? a : Math.max(...postos(a, org, nPrincipal(org, a)).map(g => g.reduce((s, k) => s + k, 0)));
  const resto = {...qtd}, mats = new Set();
  const ns = exemplo(t, org).map(n => n in FORA_DA_SALA ? FORA_DA_SALA[n] : n).filter(Boolean).map(n => fora.has(n) ? trocaSegura(n, fora) || n : n);
  for (const n of ns.sort((p, q) => (usa(p).length > 1) - (usa(q).length > 1))) {
    let f = precisa(n).length ? pp : 0;
    for (const m of usa(n).sort((p, q) => J ? qtd[q] - qtd[p] : resto[q] - resto[p])) { const k = Math.min(f, Math.max(0, J ? qtd[m] : resto[m])); f -= k; if (!J) resto[m] -= k; }
    if (f) { r.sem += f; usa(n).forEach(m => mats.add(m)); if (f * 2 > pp) r.troca++; }
  }
  r.mats = ORDEM_MAT.filter(m => mats.has(m));
  return r;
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
if (aula && aula.desObj && aula.desObj.id && Array.isArray(aula.desObj.linhas)) DES[aula.desObj.id] = aula.desObj;   // desafio novo da aula aberta
if (aula && (!TEMAS[aula.tema] || !DES[aula.des] ||
  ![...(aula.aq || []), ...(aula.pr || []), ...(aula.de || [])].every(x => POR_NOME[x.n]))) aula = null;   // tinha exercício que saiu do app
// Memória interna (não aparece na tela): as aulas montadas nos últimos 15 dias, e no mínimo as 15 últimas.
// Nenhuma aula nova sai igual a uma delas, nem com a mesma parte principal. As 3 mais novas também servem para variar
// tema, desafio e exercícios de uma aula para a outra.
const MEMORIA_AULAS = 15, MEMORIA_DIAS = 15;
let hist = load('ad3_hist_v2', []).map(h => TEMA_ANTIGO[h.tema] ? {...h, tema: TEMA_ANTIGO[h.tema]} : h);
const ultimas = () => hist.slice(0, 3);
const recentes = () => new Set(ultimas().flatMap(h => h.nomes || []));
const assinatura = a => [a.tema, a.org, ...['aq', 'pr', 'de'].map(k => k + ':' + a[k].map(x => x.n).join(',')), 'des:' + (a.desObj ? a.desObj.nome : a.des)].join('|');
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
  const agora = Date.now(), e = {id: idDa(aula), quando: aula.data, tema: aula.tema, org: aula.org, des: aula.des, livre: !!aula.livre, sig: assinatura(aula), pr: assinaturaPr(aula),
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
// Em cada passo, primeiro o que o material da sala comporta para a turma (cabe), depois o resto.
const foraTurma = () => new Set((aula && aula.grupos || []).flatMap(g => GRUPOS[g] ? GRUPOS[g].fora : []));
function candidatos(filtro, relaxado, cfg, excluir, cabe = null) {
  const fora = foraTurma(), sc = !!cfg.semCarga, rs = [].concat(relaxado).filter(Boolean);   // um ou mais parecidos, em ordem
  for (const [f, seguro, semCarga] of [[filtro, true, sc], ...rs.map(r => [r, true, sc]), [filtro, true, false], ...rs.map(r => [r, true, false]), [filtro, false, sc]]) {
    if (!f) continue;
    const pool = EX.filter(e => f(e) && !(semCarga && e.c) && !excluir.has(e.n) && !(seguro && fora.has(e.n)));
    const bom = cabe ? pool.filter(cabe) : pool;
    if (bom.length) return bom;
    if (pool.length) return pool;
  }
  return [];
}
function escolher(filtro, relaxado, cfg, usados, noBloco = new Set(), cabe = null, peso = null) {
  let pool = candidatos(filtro, relaxado, cfg, noBloco, cabe);
  const livres = pool.filter(e => !usados.has(e.n));
  if (livres.length) pool = livres;
  const novos = pool.filter(e => !recentes().has(e.n));
  if (novos.length) pool = novos;
  const comVideo = pool.filter(e => VIDEOS.has(e.n));   // prefere quem tem vídeo, sem repetir o das últimas aulas
  if (comVideo.length) pool = comVideo;
  if (!pool.length) return null;
  const pesos = pool.map(e => (cfg.carga && e.c ? 3 : 1) * (cfg.intenso && e.i ? 3 : 1) * (peso ? peso(e) : 1));
  let r = Math.random() * pesos.reduce((a, b) => a + b, 0);
  for (let k = 0; k < pool.length; k++) { r -= pesos[k]; if (r <= 0) return pool[k]; }
  return pool[pool.length - 1];
}
const filtroAquec = p => e => e.aq && e.p === p && semPeso(e.n);
const filtroPrincipal = p => e => e.p === p;
const cardioDaSala = e => ['cardio', 'locomocao'].includes(e.p);
// Parecidos, usados quando o grupo marcado (ou o limite de 2 vezes na aula) tira todas as opções do movimento. No
// aquecimento, só o que ainda é leve: do mesmo movimento até o nível 3, senão um leve de outro movimento (sem prancha).
const leveAq = e => e.n !== 'Prancha' && semPeso(e.n);
const relaxAquec = p => [e => e.p === p && nivel(e.n) <= 2 && leveAq(e), e => e.p === p && nivel(e.n) <= 3 && leveAq(e), e => e.aq && leveAq(e)];
const relaxPrincipal = p => p === 'cardio' ? e => e.p === 'locomocao' : p === 'locomocao' ? e => e.p === 'cardio' : null;
const BLOCOS = {aq: [filtroAquec, relaxAquec, () => ({})], pr: [filtroPrincipal, relaxPrincipal, () => cfgTema()]};
// Nenhum exercício mais de 2 vezes na aula: o que já está nas outras duas partes fica de fora desta.
const cheios = bloco => new Set(EX.map(e => e.n).filter(n => ['aq', 'pr', 'de'].filter(b => b !== bloco && (aula[b] || []).some(x => x.n === n)).length >= 2));
function preencher(bloco, slots, usados) {
  const [filtro, relax, cfg] = BLOCOS[bloco], noBloco = cheios(bloco);   // nunca repete no bloco, nem passa de 2 vezes na aula
  const a = aula.alunos || 0, cabe = e => !a || cabeEm(e.n, qtd, a);   // todos juntos: um para cada
  return slots.map(s => { const e = escolher(filtro(s), relax(s), cfg(), usados, noBloco, cabe); if (e) { usados.add(e.n); noBloco.add(e.n); } return e ? {n: e.n, s} : null; }).filter(Boolean);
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
// (pq: 'sala' = a sala não tem o material; 'turma' = arriscado para quem está na turma; 'qtd' = não tem para todos).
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

/* ==== Material da sala para a turma ==== */
// Quantos fazem o exercício ao mesmo tempo. Aquecimento, desafio e em linha: a turma toda, cada um com o seu material
// (o mesmo serve para os exercícios da parte). Nos postos: só quem está nele, e o material fica no posto.
const juntos = bloco => bloco !== 'pr' || aula.org === 'Em linha';
// Nos postos, os grupos giram: cada posto recebe, numa das rodadas, o maior grupo (o trio que sobrou, ou duas duplas
// juntas), então o material de cada posto conta com ele.
function naVez(bloco, j, n) {
  const a = aula.alunos || 0; if (!a) return 0;
  if (juntos(bloco)) return a;
  return Math.max(...postos(a, aula.org, n).map(g => g.reduce((t, k) => t + k, 0)));
}
// Quem tem material em cada exercício (tem: quantos de cada), quantos ficam sem (falta) e o que fazem (alt: outro do
// mesmo movimento, com o material que sobrou); sem outro, revezam (rev). Nos postos, o material é repartido: primeiro
// os exercícios da apostila; "halteres ou kettlebell" fica com o que sobrar.
function planoMat(bloco, itens = aula[bloco]) {
  const J = juntos(bloco), resto = {...qtd}, fora = foraTurma(), noBloco = new Set(itens.map(x => x.n)), altDe = {};
  const out = itens.map((x, j) => ({j, P: naVez(bloco, j, itens.length), tem: {}, serve: 0, falta: 0}));
  const prio = x => x.ap || x.no || bloco === 'de' ? 0 : 1, ou = x => usa(x.n).length > 1;
  for (const o of out.slice().sort((A, B) => ou(itens[A.j]) - ou(itens[B.j]) || prio(itens[A.j]) - prio(itens[B.j]) || A.j - B.j)) {
    const ms = usa(itens[o.j].n); let f = ms.length ? o.P : 0;
    for (const m of ms.sort((p, q) => J ? qtd[q] - qtd[p] : resto[q] - resto[p])) {
      const k = Math.min(f, Math.max(0, J ? qtd[m] : resto[m])); if (k > 0) { o.tem[m] = k; f -= k; if (!J) resto[m] -= k; }
    }
    o.serve = o.P - f; o.falta = f;
  }
  for (const o of out) if (o.falta) {
    const n = itens[o.j].n;
    if (!precisa(n).length) { o.chao = true; continue; }
    if (!(n in altDe)) {
      const livre = J ? Object.fromEntries(ORDEM_MAT.map(m => [m, qtd[m] - (o.tem[m] || 0)])) : resto;
      altDe[n] = altPara(n, o.falta, livre, noBloco, fora, bloco);
      if (altDe[n]) { noBloco.add(altDe[n].n); if (!J) for (const [m, k] of Object.entries(altDe[n].tem)) resto[m] -= k; }
    }
    if (altDe[n]) o.alt = altDe[n];
    else if (bloco === 'aq' && precisa(n).every(m => SEM_ELE.has(m))) o.sem = true;   // aquecimento: faz o movimento sem
    else o.rev = o.serve ? Math.ceil(o.P / o.serve) : 0;
  }
  return out;
}
// No aquecimento (leve, sem parar), quem fica sem elástico ou sem cone faz o mesmo movimento sem ele: ninguém espera.
const SEM_ELE = new Set(['elástico', 'cones']);
// Outro exercício do mesmo movimento para k pessoas, com o material livre: a regressão da lista, senão o mais parecido.
// Nunca um que já está na parte; no desafio, com repetições contáveis; no aquecimento, sem prancha. "qualquer": sem
// nenhum desses, um de outro movimento (o mais perto do nível).
function altPara(n, k, livre, evitar, fora, bloco, qualquer = false) {
  const e = POR_NOME[n], ok = x => x && x.n !== n && !evitar.has(x.n) && !fora.has(x.n) && !(bloco === 'de' && x.t) &&
    !(bloco === 'aq' && (x.n === 'Prancha' || !semPeso(x.n))) && cabeEm(x.n, livre, k);
  let c = ok(POR_NOME[ALTERNATIVA[n]]) ? POR_NOME[ALTERNATIVA[n]] : null;
  for (const p of [e.p, PARECIDO[e.p], qualquer && '*']) { if (c || !p) continue;
    c = EX.filter(x => (p === '*' || x.p === p) && ok(x)).sort((a, b) => (a.c !== e.c) - (b.c !== e.c) || Math.abs(nivel(a.n) - nivel(n)) - Math.abs(nivel(b.n) - nivel(n)) ||
      !VIDEOS.has(a.n) - !VIDEOS.has(b.n) || a.n.localeCompare(b.n))[0] || null; }
  if (!c) return null;
  const tem = {}; let f = k;
  for (const m of usa(c.n).sort((p, q) => livre[q] - livre[p])) { const q = Math.min(f, Math.max(0, livre[m])); if (q) { tem[m] = q; f -= q; } }
  return {n: c.n, k, tem};
}
// Que parte de quem está no exercício j teria material com outro exercício no lugar.
const serveEm = (bloco, j, n) => { const l = aula[bloco].slice(); l[j] = {n, s: aula[bloco][j].s}; const o = planoMat(bloco, l)[j]; return o.P ? o.serve / o.P : 1; };
// Para quando o material não dá nem para metade de quem está no exercício: outro do mesmo movimento que dê (primeiro
// para todos, depois para a metade), seguro para a turma, sem repetir na parte nem passar de 2 vezes na aula. Sem
// nenhum, outro leve de outro movimento (aquecimento) ou qualquer um que dê para todos, ou para a metade (parte principal).
function trocaMat(bloco, j) {
  const l = aula[bloco], x = l[j], e = POR_NOME[x.n], fora = foraTurma(), cheio = cheios(bloco);
  const outros = new Set(l.filter((_, k) => k !== j).map(y => y.n)), semC = bloco === 'pr' && !!cfgTema().semCarga;
  const ok = c => c.n !== x.n && !outros.has(c.n) && !fora.has(c.n) && !cheio.has(c.n) && !(semC && c.c) && !(bloco === 'aq' && c.n === 'Prancha');
  const perto = (a, b) => Math.abs(nivel(a.n) - nivel(x.n)) - Math.abs(nivel(b.n) - nivel(x.n)) || !VIDEOS.has(a.n) - !VIDEOS.has(b.n) || a.n.localeCompare(b.n);
  const leve = c => c.p === x.s && nivel(c.n) <= 3 && semPeso(c.n);
  const camadas = bloco === 'aq' ? [[c => c.p === x.s && c.aq && semPeso(c.n), 1], [leve, 1], [leve, 0.5], [c => c.aq && semPeso(c.n), 1]]
    : [[c => c.p === e.p, 1], [c => c.p === PARECIDO[e.p], 1], [c => c.p === e.p, 0.5], [() => true, 1], [() => true, 0.5]];
  for (const [f, min] of camadas) { const c = EX.filter(c => ok(c) && f(c)).sort(perto).find(c => serveEm(bloco, j, c.n) >= min); if (c) return c.n; }
  return null;
}
// Volta as trocas feitas pelo material (o app refaz as que ainda precisar).
function desfazMat(bloco) {
  aula[bloco] = aula[bloco].map((x, i, l) => { while (x.antes && !l.some((y, k) => k !== i && y.n === x.antes.n)) x = x.antes; return x; });
}
// Material que não dá nem para metade de quem está no exercício: troca. O da apostila mostra "no lugar de" e volta
// sozinho quando o material der (antes); o que o app escolheu só troca. Sem colchonete, faz no chão. No aquecimento
// (todos juntos), se nada der nem para a metade, o exercício sai. A lista fica do mais leve ao mais puxado.
function repararMat(bloco) {
  desfazMat(bloco); aula[bloco] = ordenar(bloco, aula[bloco]);
  if (!aula.alunos) return;
  const fica = new Set();   // sem troca possível: metade com material e os outros com outro exercício, ou revezam
  for (let k = 0; k < 24; k++) {
    const o = planoMat(bloco).filter(o => o.P && o.serve * 2 < o.P && !o.chao && !fica.has(aula[bloco][o.j].n)).pop();
    if (!o) break;
    const x = aula[bloco][o.j], t = trocaMat(bloco, o.j);
    if (!t && bloco === 'aq') { aula.aq.splice(o.j, 1); continue; }   // aquecimento: esse movimento fica para a parte principal
    if (!t && !x.ap && aula.pr.length > N_PRINCIPAL) { aula.pr.splice(o.j, 1); continue; }   // um posto a menos (8 a 10)
    if (!t) { fica.add(x.n); continue; }
    aula[bloco][o.j] = x.ap ? {n: t, s: x.s, ap: 1, no: x.no || x.n, pq: 'qtd', falta: x.n, antes: x} : {n: t, s: x.s};
    aula[bloco] = ordenar(bloco, aula[bloco]);
  }
}

// Parte principal: o exemplo do tema, depois o que falta para a regra (8 a 10). Tema com peso corporal: sem material.
// Duas formas de montar, ambas pela metodologia: a partir do exemplo do tema (exemplo + o que falta) ou livre (um de cada
// padrão, mais cardio, com o foco do tema). O exemplo é uma base, não um limite: alterna entre as aulas do mesmo tema, e
// fica de lado quando a turma ou o material trocariam boa parte dele.
function livreDa(t, org) {
  const ex = exemplo(t, org), fora = foraTurma();
  if (ex.filter(n => fora.has(n)).length >= 3 || custoMat(t, org).troca >= 2) return true;
  const ult = hist.find(h => h.tema === t); return !!ult && !ult.livre;
}
function montarPrincipal(usados, livre = aula.livre) {
  aula.livre = !!livre;
  if (livre) { aula.pr = []; completar(usados); garantirPicos(); repararMat('pr'); return; }
  const cfg = cfgTema(), fora = foraTurma(), ex = exemplo(aula.tema, aula.org);
  // os da apostila que entram como estão ficam reservados antes: uma troca nunca repete um deles
  const ficam = ex.filter(n => POR_NOME[n] && !fora.has(n)), noBloco = new Set(ficam);
  ficam.forEach(n => usados.add(n));
  // trocas pela turma primeiro (são fixas); a do material que a sala não tem, sorteada, por último, com o que sobrou
  const feito = {};
  for (const nome of ex) if (!ficam.includes(nome) && !(nome in FORA_DA_SALA)) feito[nome] = doExemplo(nome, cfg, usados, noBloco);
  for (const nome of ex) if (nome in FORA_DA_SALA) feito[nome] = doExemplo(nome, cfg, usados, noBloco);
  aula.pr = ex.map(nome => ficam.includes(nome) ? {n: nome, s: POR_NOME[nome].p} : feito[nome]).filter(Boolean).map(x => ({...x, ap: 1}));
  completar(usados); garantirPicos(); repararMat('pr');
}
// Completa até o número da regra: um de cada padrão que o exemplo não trabalha (na ordem da apostila), depois outros;
// prefere o que o material da sala comporta nos postos. A lista fica do mais leve ao mais puxado.
function completar(usados = nomes()) {
  const cfg = cfgTema(), fora = foraTurma(), semC = e => !(cfg.semCarga && e.c), N = nPrincipal(aula.org, aula.alunos || 0);
  const a = aula.alunos || 0, J = aula.org === 'Em linha', noBloco = new Set([...aula.pr.map(x => x.n), ...cheios('pr')]), extras = [];
  const pp = a && !J ? Math.max(...postos(a, aula.org, N).map(g => g.reduce((s, k) => s + k, 0))) : a, gasto = {};
  const gastar = n => { const m = usa(n).sort((p, q) => (qtd[q] - (gasto[q] || 0)) - (qtd[p] - (gasto[p] || 0)))[0]; if (m && !J) gasto[m] = (gasto[m] || 0) + pp; };
  const cabe = e => !a || !precisa(e.n).length || usa(e.n).some(m => qtd[m] - (gasto[m] || 0) >= pp);
  aula.pr.forEach(x => gastar(x.n));
  const add = e => { if (!e || fora.has(e.n)) return false; extras.push({n: e.n, s: e.p}); usados.add(e.n); noBloco.add(e.n); gastar(e.n); return true; };
  const tem = new Set(aula.pr.map(x => x.s));
  // um de cada padrão que falta, depois um cardio; o nível 1 (ativação) fica para o aquecimento quando há outro
  const pn = e => [0, 0.25, 1, 1.3, 1.4, 1.2][nivel(e.n)] * (cfg.intenso && nivel(e.n) >= 4 ? 1.5 : 1);
  for (const p of [...PADROES.filter(p => !tem.has(p)).sort(() => Math.random() - 0.5), ...(tem.has('cardio') ? [] : ['cardio'])]) {
    if (aula.pr.length + extras.length >= N) break;
    add(escolher(e => e.p === p && semC(e) && cabe(e), null, cfg, usados, noBloco, cabe, pn));   // sem material para o padrão: outro fecha a regra
  }
  while (aula.pr.length + extras.length < N && add(escolher(e => semC(e) && cabe(e), null, cfg, usados, noBloco, cabe, pn)));
  // tema com peso corporal e turma com muita restrição: aceita material para fechar a regra (segurança antes do tema)
  while (aula.pr.length + extras.length < N && add(escolher(cabe, null, cfg, usados, noBloco)));   // só o que o material dá
  // material para metade do posto: os outros fazem outro do mesmo movimento ou revezam
  const meia = e => !a || !precisa(e.n).length || usa(e.n).some(m => (qtd[m] - (gasto[m] || 0)) * 2 >= pp);
  while (aula.pr.length + extras.length < N && add(escolher(e => semC(e) && meia(e), null, cfg, usados, noBloco, cabe, pn)));
  while (aula.pr.length + extras.length < Math.min(N, N_PRINCIPAL) && add(escolher(semC, null, cfg, usados, noBloco, cabe, pn)));   // o mínimo de 8
  aula.pr = ordemPr(aula.pr.concat(extras.sort((x, y) => ordemPadrao(x.s) - ordemPadrao(y.s))));
}
// A parte principal sobe até um pico: pelo menos 2 exercícios puxados (nível 4 ou 5; 3 nos temas intensos e com 10
// postos). Faltando, troca o mais leve que o app pôs (nunca um do exemplo) por um puxado do mesmo movimento, seguro e
// com material; a turma com restrição fica com o que for seguro.
function garantirPicos() {
  const cfg = cfgTema(), fora = foraTurma(), a = aula.alunos || 0, cheio = cheios('pr');
  const alvo = 2 + (cfg.intenso ? 1 : 0) + (aula.pr.length > N_PRINCIPAL ? 1 : 0);
  for (let k = 0; k < 4 && aula.pr.filter(x => nivel(x.n) >= 4).length < alvo; k++) {
    const usados = new Set(aula.pr.map(x => x.n));
    const ops = aula.pr.map((x, j) => [x, j]).filter(([x]) => !x.ap && !x.no && nivel(x.n) < 4).sort(([x], [y]) => nivel(x.n) - nivel(y.n));
    let feito = false;
    for (const [x, j] of ops) {
      const c = EX.filter(e => nivel(e.n) >= 4 && (e.p === x.s || e.p === PARECIDO[x.s]) && !usados.has(e.n) && !fora.has(e.n) && !cheio.has(e.n) &&
        !(cfg.semCarga && e.c) && (!a || serveEm('pr', j, e.n) >= 1)).sort((p, q) => !VIDEOS.has(p.n) - !VIDEOS.has(q.n) || Math.random() - 0.5)[0];
      if (c) { aula.pr[j] = {n: c.n, s: x.s}; feito = true; break; }
    }
    if (!feito) break;
  }
  aula.pr = ordemPr(aula.pr);
}
// A turma ou o estilo mudou o número de postos (8, 10 ou 11 estações): tira um que o app pôs (nunca da apostila) ou completa.
function ajustarN() {
  const N = nPrincipal(aula.org, aula.alunos || 0);
  while (aula.pr.length > N) {
    const livres = aula.pr.filter(x => !x.ap); if (!livres.length) break;
    const sai = livres.filter(x => aula.pr.filter(y => y.s === x.s).length > 1).pop() || livres.pop();   // de preferência um de padrão repetido
    aula.pr.splice(aula.pr.indexOf(sai), 1);
  }
  if (aula.pr.length < N) completar();
}
// Desafio: o exemplo da apostila como está; só troca o que a sala não tem, o que é arriscado para a turma ou o que o
// material não dá nem para metade da turma (todos fazem juntos).
function itensDesafio(d) {
  // evitar: os exercícios do exemplo e as trocas já feitas, para dois exercícios não virarem o mesmo
  const fora = foraTurma(), troca = {}, evitar = new Set(d.linhas.flatMap(([, n]) => [n, FORA_DA_SALA[n]]).filter(Boolean));
  const a = aula && aula.alunos || 0, pouco = n => a && precisa(n).length && soma(n, qtd) * 2 < a;
  return d.linhas.map(([q, nome]) => {
    let n = nome, pq = '', fl = '';
    if (nome in FORA_DA_SALA) { n = FORA_DA_SALA[nome]; pq = 'sala'; }
    if (fora.has(n)) {
      if (!(n in troca)) { troca[n] = trocaSegura(n, fora, evitar, true); if (troca[n]) evitar.add(troca[n]); }
      if (troca[n]) { n = troca[n]; pq = pq || 'turma'; }
    }
    if (pouco(n)) {
      const k = 'qtd:' + n;
      if (!(k in troca)) { const t = altPara(n, a, qtd, evitar, fora, 'de') || altPara(n, Math.ceil(a / 2), qtd, evitar, fora, 'de') ||
        altPara(n, a, qtd, evitar, fora, 'de', true); troca[k] = t && t.n; if (t) evitar.add(t.n); }
      if (troca[k]) { fl = n; n = troca[k]; pq = 'qtd'; }
    }
    return n !== nome ? {q: String(q), n, no: nome, pq, ...(fl ? {falta: fl} : {})} : {q: String(q), n};
  });
}
// Quanto um desafio aperta: exercícios trocados (pela turma ou pelo material) e quantos alunos ficariam sem material.
const custoDes = d => { const it = itensDesafio(d), a = aula.alunos || 0;
  return it.filter(x => x.pq === 'turma' || x.pq === 'qtd').length * 1000 + (a ? [...new Set(it.map(x => x.n))].reduce((t, n) => t + (precisa(n).length ? Math.max(0, a - soma(n, qtd)) : 0), 0) : 0); };
// Desafios novos nos formatos da metodologia, com outros exercícios da sala: os exemplos da apostila são a base, não o
// limite. Repetições de base de cada exercício num desafio (orientação nossa, na faixa dos exemplos da apostila).
const REP_DES = {'Agachamento': 20, 'Agachamento taça': 15, 'Agachamento com salto': 15, 'Thruster': 12, 'Wall ball': 15,
  'Swing kettlebell': 15, 'Levantamento terra': 12, 'Good morning': 15, 'Elevação pélvica': 15, 'Sumô deadlift high pull': 12,
  'Afundo alternado': 20, 'Afundo com halter': 12, 'Afundo lateral': 16, 'Afundo reverso': 16, 'Step up': 16,
  'Flexão': 10, 'Apoio com elevação das mãos': 10, 'Desenvolvimento': 12, 'Remada': 12, 'Puxada com elástico': 15,
  'Agachamento com remada alta': 12, 'Russian twist': 20, 'Woodchopper': 12, 'Pallof press': 12, 'Abdominal borboleta': 15,
  'Abdominal remador': 15, 'Abdominal abraçar joelho alternado': 12, 'Abdominal cris cross': 15, 'Polichinelo': 25,
  'Step lateral': 20, 'Step frontal': 20, 'Burpee': 8, 'Burpee + step up': 8, 'Escalador': 20, 'Escalada no step': 20};
// Formatos iguais aos dos exemplos: quantos exercícios (k), repetições pela base (q) e a base mínima para caber no tempo.
const FORMATOS = [
  {id: 'amrap', nome: 'AMRAP 8 min', tempo: '8 min', txt: () => DES.amrap8.txt, k: 3, q: r => r},
  {id: 'amrap', nome: 'AMRAP 10 min', tempo: '10 min', txt: () => DES.amrap10.txt, k: 3, q: r => r},
  {id: 'emom', nome: 'EMOM 9 min', tempo: '9 min', txt: () => EMOM, k: 3, q: r => r},
  {id: 'rft', nome: 'RFT 3 rodadas', tempo: '5 a 10 min', txt: () => DES.rft3.txt, k: 3, q: r => r},
  {id: 'rft', nome: 'RFT 21-15-9', tempo: '5 a 10 min', k: 2, q: (r, j) => j && r >= 25 ? '75-60-45' : '21-15-9',
    txt: l => l[1][0] === '75-60-45' ? DES.rft21.txt : '3 rodadas dos 2 exercícios: 21 de cada, depois 15, depois 9. O mais rápido possível.'},
  {id: 'rft', nome: 'RFT 15-12-9-6-3', tempo: '5 a 10 min', txt: () => DES.rft15.txt, k: 2, min: 10, q: () => '15-12-9-6-3'},
  {id: 'rft', nome: 'RFT pirâmide', tempo: '5 a 10 min', txt: () => DES.rftpir.txt, k: 2, min: 12, q: r => r >= 20 ? '10-20-30-40-30-20-10' : '5-10-15-20-15-10-5'},
  {id: 'chipper', nome: 'CHIPPER', tempo: '5 a 10 min', txt: () => CHIPPER, k: 5, q: r => r >= 15 ? 50 : r >= 10 ? 30 : 20},
  {id: 'death', nome: 'DEATH BY', tempo: 'até 10 min', txt: () => DES.death.txt, k: 3, min: 12, max: 4, q: () => ''},
];
// Monta um desafio no formato: exercícios seguros para a turma, com material para todos (fazem juntos), de movimentos
// diferentes e com pelo menos um puxado (o pico da aula). Prefere o que não está na parte principal nem nas últimas aulas.
function gerarDesafio(f) {
  const fora = foraTurma(), a = aula.alunos || 0, cheio = cheios('de'), naPr = new Set(aula.pr.map(x => x.n)), rec = recentes(), sc = cfgTema().semCarga;
  const pool = Object.keys(REP_DES).filter(n => POR_NOME[n] && !fora.has(n) && !cheio.has(n) && !(sc && POR_NOME[n].c) &&
    (!a || cabeEm(n, qtd, a)) && REP_DES[n] >= (f.min || 0) && nivel(n) <= (f.max || 5));
  const nota = new Map(pool.map(n => [n, nivel(n) + (VIDEOS.has(n) ? 1 : 0) - (naPr.has(n) ? 2 : 0) - (rec.has(n) ? 1 : 0) + Math.random() * 2.5]));
  pool.sort((x, y) => nota.get(y) - nota.get(x));
  const pico = pool.find(n => POR_NOME[n].i), esc = pico ? [pico] : [];
  for (const n of pool) if (esc.length < f.k && !esc.includes(n) && !esc.some(m => POR_NOME[m].p === POR_NOME[n].p)) esc.push(n);
  if (esc.length < f.k) return null;
  esc.sort((x, y) => ordemPadrao(POR_NOME[x].p) - ordemPadrao(POR_NOME[y].p));
  const linhas = esc.map((n, j) => [f.q(REP_DES[n], j), n]);
  return {id: `${f.id}-g${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, nome: f.nome, tempo: f.tempo, txt: f.txt(linhas), linhas, gerado: 1};
}
const gerarDesafios = t => FORMATOS.filter(f => t === 'Automático' || TIPOS_DES[t] === f.id).map(gerarDesafio).filter(Boolean);
function usarDes(d) {
  aula.des = d.id; aula.de = itensDesafio(d);
  for (const k in DES) if (DES[k].gerado) delete DES[k];   // só o da aula aberta fica registrado
  if (d.gerado) { DES[d.id] = d; aula.desObj = d; } else delete aula.desObj;
}
// Escolhe o desafio entre os exemplos da apostila e os novos nos mesmos formatos: não repete os desafios das últimas
// aulas e, com grupo marcado ou material curto, o que precisa de menos trocas ("livre": qualquer um, quando a aula
// sairia igual a uma da memória).
function montarDesafio(evitar, livre = false) {
  const doTipo = DESAFIOS.filter(d => desafio === 'Automático' || tipoDes(d) === desafio);   // tipo escolhido no topo
  let ops = doTipo.filter(d => d.id !== evitar && !ultimas().some(h => h.des === d.id));
  if (!ops.length) ops = doTipo.filter(d => d.id !== evitar);
  if (!ops.length) ops = doTipo;   // o tipo só tem esse exemplo
  const agora = aula.de.map(x => x.n).join();
  ops = [...ops, ...gerarDesafios(desafio).filter(d => d.linhas.map(l => l[1]).join() !== agora)];
  // parte principal longa (poucas estações, por turma ou material): um desafio mais curto para fechar perto dos 40 min
  const longo = d => aquecMin(d, aula.aq.length || 7) + principalInfo(d).min + desMin(d) + ALONG > AULA_MIN + 2;
  const curtos = ops.filter(d => !longo(d)); if (curtos.length) ops = curtos;
  const menos = Math.min(...ops.map(custoDes));
  usarDes(sorteia(livre ? ops : ops.filter(d => custoDes(d) === menos)));
}
// Troca um exercício por outro do mesmo movimento que ainda não está na aula (seguro para a turma, se houver), com
// material para quem está nele e, de preferência, do nível entre o anterior e o próximo (a lista continua do mais leve
// ao mais puxado sem ele mudar de lugar). Devolve onde ele ficou (-1 = não há outro).
function trocarItem(bloco, j, soSeguro) {
  const [filtro, relax, cfg] = BLOCOS[bloco], x = aula[bloco][j], fora = foraTurma(), cheio = cheios(bloco);
  const filtrar = excluir => { const p = candidatos(filtro(x.s), relax(x.s), cfg(), new Set([...excluir, ...cheio])); return soSeguro ? p.filter(e => !fora.has(e.n)) : p; };
  let pool = filtrar(nomes());
  if (!pool.length) pool = filtrar(new Set(aula[bloco].map(y => y.n)));   // aceita um de outra parte (no máximo 2 vezes na aula)
  if (!pool.length) return -1;
  if (aula.alunos) for (const min of [1, 0.5]) { const b = pool.filter(c => serveEm(bloco, j, c.n) >= min); if (b.length) { pool = b; break; } }
  const l = aula[bloco], mesmo = bloco === 'pr' && espalhada(), lo = mesmo ? nivel(x.n) : j ? nivel(l[j - 1].n) : 0,
    hi = mesmo ? nivel(x.n) : j < l.length - 1 ? nivel(l[j + 1].n) : 9;
  const noLugar = pool.filter(c => nivel(c.n) >= lo && nivel(c.n) <= hi); if (noLugar.length) pool = noLugar;
  if (pool.some(e => VIDEOS.has(e.n))) pool = pool.filter(e => VIDEOS.has(e.n));
  const n = sorteia(pool).n;
  // troca pela turma num exercício do exemplo: continua dizendo de qual exercício da apostila veio
  const novo = soSeguro && bloco === 'pr' ? (x.no ? {n, s: x.s, ap: x.ap, no: x.no, pq: x.pq === 'qtd' ? 'turma' : x.pq} : {n, s: x.s, ap: x.ap, no: x.n, pq: 'turma'}) : {n, s: x.s};
  aula[bloco][j] = novo; repararMat(bloco);
  const k = aula[bloco].indexOf(novo); return k >= 0 ? k : j;
}
// Ao marcar ou desmarcar um grupo com a aula aberta: troca só o que ficou arriscado, e volta ao exercício da apostila
// o que tinha saído pela turma e agora é seguro. O resto da aula continua igual.
function aplicarLimites() {
  const fora = foraTurma(), refazer = [];
  desfazMat('pr'); desfazMat('aq');
  aula.pr.forEach((x, j) => {
    const outros = new Set(aula.pr.filter((_, k) => k !== j).map(y => y.n));
    if (x.pq === 'turma' && !fora.has(x.no) && !outros.has(x.no)) aula.pr[j] = {n: x.no, s: POR_NOME[x.no].p, ap: 1};
    else if (fora.has(x.n)) { const t = trocaSegura(x.n, fora, outros, false, !!cfgTema().semCarga);
      if (!t) refazer.push(x.n); else aula.pr[j] = x.ap ? {n: t, s: POR_NOME[t].p, ap: 1, no: x.no || x.n, pq: x.pq || 'turma'} : {n: t, s: POR_NOME[t].p}; }
  });
  for (const n of refazer) { const j = aula.pr.findIndex(x => x.n === n); if (j >= 0) trocarItem('pr', j, true); }
  // o movimento não tem outro seguro livre (os seguros já estão na parte): entra um seguro de outro movimento
  aula.pr.forEach((x, j) => { if (!fora.has(x.n)) return; const cfg = cfgTema();
    const e = escolher(e => !fora.has(e.n) && !(cfg.semCarga && e.c), null, cfg, nomes(), new Set([...aula.pr.map(y => y.n), ...cheios('pr')]));
    if (e && !fora.has(e.n)) aula.pr[j] = x.ap ? {n: e.n, s: e.p, ap: 1, no: x.no || x.n, pq: x.pq || 'turma'} : {n: e.n, s: e.p}; });
  aula.pr = ordemPr(aula.pr);
  for (const n of aula.aq.filter(x => fora.has(x.n)).map(x => x.n)) { const j = aula.aq.findIndex(x => x.n === n); if (j >= 0) trocarItem('aq', j, true); }
  aula.aq = aula.aq.filter(x => !fora.has(x.n));   // aquecimento sem outro leve e seguro para o movimento: ele sai
  aula.de = itensDesafio(DES[aula.des]);
  repararMat('pr'); repararMat('aq'); semTriplo();
}
const nomes = () => new Set([...aula.aq, ...aula.pr, ...aula.de].map(x => x.n));
const cfgTema = () => TEMAS[aula.tema];
function montarAquec(usados) { aula.aq = preencher('aq', AQUEC, usados); repararMat('aq'); }
// Nenhum exercício mais de 2 vezes na aula: o que estiver nas 3 partes sai do aquecimento (escolha livre do app).
function semTriplo() {
  for (const x of aula.aq.slice()) if (aula.pr.some(y => y.n === x.n) && aula.de.some(y => y.n === x.n)) {
    const j = aula.aq.indexOf(x); if (j >= 0 && trocarItem('aq', j, foraTurma().size > 0) < 0) aula.aq.splice(aula.aq.indexOf(x), 1);
  }
}
// Depois de mudar turma, estilo, material ou quem está na turma: postos (8, 10 ou 11), material de cada parte, desafio
// (outro exemplo do mesmo tipo, se o material não der para o atual) e repetição.
function conferir() {
  ajustarN(); repararMat('pr'); repararMat('aq');
  const d = DES[aula.des]; aula.de = itensDesafio(d);
  if (aula.de.some(x => x.pq === 'qtd')) { const c = custoDes(d); montarDesafio(null); if (custoDes(DES[aula.des]) >= c) usarDes(d); }
  else if (total() > AULA_MIN + 2) montarDesafio(null);   // a parte principal cresceu (mais estações): um desafio mais curto
  semTriplo();
}
function montar(atual) {   // atual: a organização da aula aberta, que fica quando o tema escolhido também serve nela
  const t = tema !== 'Automático' ? tema : proximoTema();
  aula = {tema: t, org: orgDa(t, atual), grupos: [...grupos], alunos, data: new Date().toISOString(), id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    modo: hist[0] && hist[0].modo === 'tempo' ? 'rep' : 'tempo', sala: {}};   // circuito: por tempo ou por repetição, alternando
  let melhor = null; const livre = livreDa(t, aula.org);
  for (let k = 0; k < 60; k++) {   // sorteia de novo se sair igual a uma aula da memória
    aula.aq = []; aula.pr = []; aula.de = []; delete aula.desObj;
    const usados = new Set();
    montarPrincipal(usados, k ? livre || k % 2 === 1 : livre); montarDesafio(null, k >= 20); aula.de.forEach(x => usados.add(x.n)); montarAquec(usados); semTriplo();
    const r = repeticao(aula);
    if (!melhor || r < melhor.r) melhor = {r, aq: aula.aq, pr: aula.pr, de: aula.de, des: aula.des, livre: aula.livre, desObj: aula.desObj};
    if (!r) break;
  }
  Object.assign(aula, {aq: melhor.aq, pr: melhor.pr, de: melhor.de, des: melhor.des, livre: melhor.livre, desObj: melhor.desObj});   // com opções muito restritas, a menos repetida
  if (aula.desObj) DES[aula.desObj.id] = aula.desObj; else delete aula.desObj;
  salvar();
}
const salvar = () => { store('ad3_aula_v3', aula); lembrar(); };
// Tema automático: o próximo da apostila depois do último usado, entre os que combinam com a organização; com o número
// da turma, o primeiro cujo exemplo o material da sala comporta sem trocar exercício.
function proximoTema() {
  const ks = Object.keys(TEMAS), ult = hist[0], ini = ult ? ks.indexOf(ult.tema) + 1 : 0;
  const ordem = ks.map((_, k) => ks[(ini + k) % ks.length]);
  const orgs = estilo !== 'Automático' ? [estilo] : indicado(alunos)?.orgs;
  if (!orgs) return ordem[0];
  const servem = ordem.filter(t => orgs.some(o => combina(t, o)));
  const ok = (t, os) => os.some(o => combina(t, o) && !custoMat(t, o).troca);
  // nenhum tema fecha com o material nos estilos indicados: um que feche em outro estilo que funcione com a turma
  const outros = estilo !== 'Automático' ? [] : ORGS.filter(o => cabeTurma(o));
  return servem.find(t => ok(t, orgs)) || ordem.find(t => ok(t, outros)) || servem[0] || ordem[0];
}
// Muda a organização da aula aberta. Se o tema tem outro exemplo na apostila para ela (Corpo inteiro), refaz a parte principal.
function mudarOrg(org) {
  const antes = exemplo(aula.tema, aula.org); aula.org = org;
  if (!aula.livre && exemplo(aula.tema, org) !== antes) montarPrincipal(new Set([...aula.aq, ...aula.de].map(x => x.n)));
  aula.pr = ordemPr(aula.pr);
}
// Escolheu algo no topo: a aula se ajusta sozinha. Muda só o necessário; refaz tudo quando muda o tema.
function ajustar(mudou) {
  if (!aula || mudou === 'tema') { montar(aula && aula.org); return render(); }
  if (mudou === 'desafio') { if (desafio === 'Automático' || tipoDes(DES[aula.des]) !== desafio) { montarDesafio(null); semTriplo(); salvar(); } return render(); }
  const org = orgDa(aula.tema, aula.org);
  if (tema === 'Automático' && !combina(aula.tema, org)) { montar(); return render(); }   // tema não combina mais com a organização
  if (org !== aula.org || aula.alunos !== alunos) aula.sala = {};   // a forma escolhida no "Mudar" era para outra turma ou estilo
  aula.alunos = alunos;
  if ((aula.grupos || []).join() !== grupos.join()) { aula.grupos = [...grupos]; aplicarLimites(); }   // quem está na turma vale para a aula aberta
  mudarOrg(org); conferir(); salvar(); render();
}

/* ==== Tempos e repetições ==== */
// Aula da AD3: cerca de 40 min, com 5 min de alongamento no fim (o professor escolhe os alongamentos). O descanso entra
// na conta: 10s para trocar de exercício (nas estações, o 10s OFF da apostila) e, entre as voltas da parte principal,
// só uma pausa para água, que cresce um pouco com o cansaço (30s, 40s, 45s): a aula não esfria.
const AULA_MIN = 40, ALONG = 5, TROCA = 10, PAUSAS = [30, 40, 45];
const pausas = v => PAUSAS.slice(0, v - 1);
// Tempos do circuito por tempo (30s a 60s) e as escadas que sobem a cada volta, de no máximo 15s por degrau.
const SEGS = [30, 40, 45, 60];
const escadas = v => { const out = [], rec = (i, l) => l.length === v ? out.push(l)
  : SEGS.slice(i).forEach((s, k) => (!l.length || s - l[l.length - 1] <= 15) && rec(i + k + 1, [...l, s])); rec(0, []); return out; };
const somaSeg = l => l.reduce((a, b) => a + b, 0);
// Circuito por repetição: a apostila dá 10 a 15. Mais intenso, 10; com carga, 12; os outros, 15 (escolha nossa).
// Para a parte fechar no tempo, as repetições sobem ou descem (12 ou 15; 12 ou 10), sempre dentro dos 10 a 15 da apostila.
// O que é só por tempo (prancha, corrida, farmer walk, crawling) continua por tempo: 40s.
const REPS = (e, r = 0) => { const k = e.i ? 10 : e.c ? 12 : 15; return [k, Math.max(k, 12), 15, Math.min(k, 12), 10][r]; };
const porRep = () => aula.org !== 'Estações' && aula.modo === 'rep';
// Aquecimento: 2 voltas sem parar, 20s a 60s por exercício: o que fecha a aula em cerca de 40 min (sempre 5 a 10 min;
// com menos exercícios, mais tempo em cada).
const aqSeg = (des = DES[aula.des]) => { const n = aula.aq.length || 7, alvo = Math.max(5, AULA_MIN - ALONG - prMinimo() - desMin(des));
  return [60, 45, 40, 35, 30, 25, 20].find(s => n * s * 2 / 60 <= alvo + 0.4 && n * s * 2 >= 270) || 60; };
// Formas possíveis da parte principal. Circuito: 30s a 60s (ou 10 a 15 repetições) e 2 a 4 voltas; estações: 30s ON +
// 10s OFF. Sempre 20 a 30 min, com as trocas e os descansos entre as voltas. Por repetição, a duração é estimativa
// nossa: 3s por repetição. Por tempo, o circuito pode subir o tempo a cada volta (30s → 40s → 45s): a intensidade
// cresce também nas voltas.
// Por repetição com a turma espalhada, ninguém espera o posto da frente: todos trocam no sinal, e as repetições são a
// meta dentro do tempo do posto (quem termina antes continua até o sinal). O tempo cabe a meta mais demorada (3s por
// repetição) e também pode subir a cada volta. Em linha, por repetição, todos contam juntos e trocam juntos.
const porSinal = () => porRep() && espalhada();
function opcoesPr() {
  const n = aula.pr.length, est = aula.org === 'Estações', rep = porRep(), sinal = porSinal();
  const trabalho = r => aula.pr.reduce((t, x) => { const e = POR_NOME[x.n]; return t + (e.t ? 40 : REPS(e, r) * 3); }, 0);
  const meta = r => Math.max(30, ...aula.pr.map(x => { const e = POR_NOME[x.n]; return e.t ? 0 : REPS(e, r) * 3; }));
  const formas = (v, r) => sinal ? [...SEGS.map(s => Array(v).fill(s)), ...escadas(v)].filter(l => l[0] >= meta(r))
    : rep ? [Array(v).fill(40)] : est ? [Array(v).fill(30)] : [...SEGS.map(s => Array(v).fill(s)), ...escadas(v)];
  const ops = [];
  for (const r of rep ? [0, 1, 2, 3, 4] : [0]) for (const v of [2, 3, 4]) for (const segs of formas(v, r)) {
    const min = (segs.reduce((t, seg) => t + (rep && !sinal ? trabalho(r) : n * seg) + n * TROCA, 0) + somaSeg(pausas(v))) / 60;
    if (Math.round(min) >= 19 && Math.round(min) <= 30) ops.push({seg: segs[0], segs, sobe: segs[0] !== segs[v - 1], v, min, r});   // 20 a 30 min
  }
  return ops;
}
// O mínimo que a parte principal pode durar (20 min, ou mais com poucas estações): o aquecimento se ajusta a ele.
const prMinimo = () => { const m = opcoesPr().map(o => Math.round(o.min)).filter(m => m >= 20); return Math.max(20, m.length ? Math.min(...m) : 20); };
function principalInfo(des = DES[aula.des]) {   // des: o desafio da aula (ou um que se está pensando em usar)
  const n = aula.pr.length, est = aula.org === 'Estações', rep = porRep(), base = 30;   // os exemplos da apostila são todos de 30s
  const alvo = Math.min(30, Math.max(20, AULA_MIN - ALONG - aquecMin(des, aula.aq.length || 7) - desMin(des)));   // aquecimento ainda por montar: 7
  const ops = opcoesPr(), trabalho = r => aula.pr.reduce((t, x) => { const e = POR_NOME[x.n]; return t + (e.t ? 40 : REPS(e, r) * 3); }, 0);
  // fecha a aula perto dos 40 min; 19 min só quando nada de 20 a 30 fecha (parte com 9 exercícios, turma muito restrita)
  let perto = ops.filter(o => Math.abs(o.min - alvo) <= 3 && Math.round(o.min) >= 20);
  if (!perto.length) perto = ops.filter(o => Math.abs(o.min - alvo) <= 3);
  if (!perto.length) ops.splice(0, ops.length, ...ops.filter(o => Math.round(o.min) >= 20));
  const lista = perto.length ? perto : ops;
  lista.sort((a, b) => (perto.length ? a.r - b.r || !a.sobe - !b.sobe || Math.abs(a.seg - base) - Math.abs(b.seg - base) : 0) ||
    Math.abs(a.min - alvo) - Math.abs(b.min - alvo) || a.r - b.r || b.v - a.v);
  const o = lista[0] || {seg: rep ? 40 : base, segs: Array(3).fill(rep ? 40 : base), v: 3, r: 0, min: (3 * ((rep ? trabalho(0) : n * base) + n * TROCA) + somaSeg(pausas(3))) / 60};
  const como = {
    'Circuito': 'cada aluno começa num exercício e segue a ordem: no sinal, todos passam para o próximo',
    'Em linha': rep ? 'todos fazem o mesmo exercício juntos, de frente para o professor, contando em voz alta; trocam juntos'
      : 'todos fazem o mesmo exercício juntos, de frente para o professor; no sinal, trocam juntos',
    'Em dupla': 'cada dupla começa num exercício e os dois fazem lado a lado; no sinal, todas as duplas passam para o próximo',
    'Em trio': 'cada trio começa num exercício e os três fazem juntos; no sinal, todos os trios passam para o próximo',
  }[aula.org] || '';
  const voltas = `${o.v} voltas, entre elas só água: ${juntar(pausas(o.v).map(s => s + 's'))}`;
  const ordem = espalhada() ? 'leve e puxado intercalados' : 'do mais leve ao mais puxado', sinal = porSinal();
  const tempo = o.sobe ? `tempo sobe a cada volta: ${o.segs.map(s => s + 's').join(' → ')}` : `${o.seg}s cada`;
  const txt = est
    ? `${n} estações, ${ordem} · 30s ON / 10s OFF · ${voltas} · todos trocam juntos, no sentido ${sentido()}`
    : `${n} exercícios, ${ordem} · ${sinal ? `${tempo}${o.sobe ? ' ·' : ':'} faça a meta de repetições e continue até o sinal`
      : rep ? 'repetições em cada um' : tempo} · 10s para trocar · ${voltas} · ${como}`;
  return {min: Math.round(o.min), txt, seg: o.seg, segs: o.segs, sobe: !!o.sobe && !est && (!rep || sinal), rep, sinal, r: o.r, v: o.v};
}
// O que fazer em cada exercício: tempo ou repetições (o desafio já traz as repetições da apostila).
function dose(x, bloco, p) {
  const e = POR_NOME[x.n], lado = LADO.has(x.n); if (!e || bloco === 'de') return '';
  if (bloco === 'aq') return aqSeg() + 's' + (lado ? ', metade de cada lado' : '');
  if (aula.org === 'Estações') return '30s ON' + (lado ? ', metade de cada lado' : '');
  if (p.rep && !e.t) return `${REPS(e, p.r)} rep${lado ? ' cada lado' : ''}`;
  if (p.rep && !p.sinal) return '40s' + (lado ? ', metade de cada lado' : '');   // em linha, por repetição: os de tempo ficam 40s
  return (p.sobe ? `${p.segs[0]}s → ${p.segs[p.v - 1]}s` : `${p.seg}s`) + (lado ? ', metade de cada lado' : '');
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
// Onde cada grupo começa: espalhados pelos postos; com mais grupos que postos, mais de um no mesmo posto: o maior grupo
// (o trio que sobrou) fica sozinho e os que sobram entram onde tem menos gente (2 duplas juntas, nunca dupla com trio).
function postos(a, org, n) {
  const gs = gruposDe(a, org, n), P = Array.from({length: n}, () => []), soma = p => p.reduce((t, k) => t + k, 0);
  if (gs.length <= n) gs.forEach((g, i) => P[Math.floor(i * n / gs.length)].push(g));
  else [...gs].sort((x, y) => y - x).forEach(g => P.reduce((m, p) => soma(p) < soma(m) ? p : m).push(g));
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
    const base = Math.floor(a / n), resto = a % n, c = {}; gs.forEach(g => c[g] = (c[g] || 0) + 1);
    // grupos de 2 e 3: duplas e trios, um em cada estação
    if (base >= 2 && base + (resto ? 1 : 0) <= 3) return {txt: `${a} alunos: ${[c[2] && plural(c[2], 'dupla', 'duplas'), c[3] && plural(c[3], 'trio', 'trios')]
      .filter(Boolean).join(' e ')}, ${gs.length > 1 ? 'um grupo em cada estação' : 'na estação'}`, porPosto};
    return {txt: `${a} alunos: ${resto ? `${plural(resto, 'estação', 'estações')} com ${base + 1} e ${n - resto} com ${base}` : `${base} por estação`}`, porPosto};
  }
  if (org === 'Em linha') { const f = fileiras(a, pede('pr')).rows; return {txt: `${plural(a, 'aluno', 'alunos')} em ${plural(f, 'fileira', 'fileiras')}`, porPosto: 0}; }
  let mais = porPosto > (org === 'Circuito' ? 1 : 3) ? ` · até ${porPosto} no mesmo exercício` : '';
  if (org === 'Em dupla' || org === 'Em trio') {   // mais grupos que postos: 2 grupos juntos num posto, e giram juntos
    const dobra = P.filter(g => g.length > 1), so2 = dobra.every(g => g.every(k => k === 2)), so3 = dobra.every(g => g.every(k => k === 3));
    if (dobra.length) mais = ` · ${dobra.length > 1 ? `${dobra.length} postos` : '1 posto'} com 2 ${so2 ? 'duplas juntas' : so3 ? 'trios juntos' : 'grupos juntos'}`;
    if (gs.length < 2) return {txt: `${plural(a, 'aluno', 'alunos')}: um grupo só`, porPosto};
    const c = {2: 0, 3: 0}; gs.forEach(g => c[g]++);
    const partes = org === 'Em dupla' ? [c[2] && plural(c[2], 'dupla', 'duplas'), c[3] && plural(c[3], 'trio', 'trios')]
      : [c[3] && plural(c[3], 'trio', 'trios'), c[2] && plural(c[2], 'dupla', 'duplas')];
    return {txt: `${a} alunos: ${partes.filter(Boolean).join(' e ')}${mais}`, porPosto};
  }
  return {txt: `${plural(a, 'aluno', 'alunos')}${a <= n ? ': cada um começa num exercício' : mais}`, porPosto};
}
const desMin = d => { const m = /^(\d+) min$/.exec(d.tempo); return m ? +m[1] : 10; };
const aquecMin = (des = DES[aula.des], n = aula.aq.length) => n ? Math.round(n * aqSeg(des) * 2 / 60) : 0;
const total = () => aquecMin() + principalInfo().min + desMin(DES[aula.des]) + ALONG;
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
    // grupos de postos vizinhos (nos cantos da sala) também não podem encostar uns nos outros
    const encosta = pl => { const ps = pl.itens.flatMap(([pts], g) => pts.map(q => [q[0], q[1], g]));
      return ps.some((p, i) => ps.some((q, k) => k > i && p[2] !== q[2] && Math.hypot(p[0] - q[0], p[1] - q[1]) < 2 * R + 3)); };
    let plano = planejar();
    for (let t = 0; t < 14 && (plano.alcance > limite || encosta(plano)) && z > 0.4; t++) { escala(z * 0.9); plano = planejar(); }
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
// A regra de cada parte da aula, em uma frase (balão da aba do quadro).
function regraSala(bloco) {
  if (bloco === 'aq') return 'Aquecimento de 5 a 10 min, dinâmico: prepara o corpo para a aula.';
  if (bloco === 'de') return 'Desafio de 5 a 10 min para fechar a aula.';
  return aula.org === 'Estações' ? 'Estações: 30s ON / 10s OFF, todos trocam juntos, no sentido horário ou anti-horário.'
    : 'Circuito: 8 a 10 exercícios em ordem fixa, 2 a 4 voltas.';
}
// O que cada símbolo do desenho quer dizer (balão do quadro).
function dicaQuadro(bloco) {
  const f = formaDe(bloco), org = aula.org, grupo = ['duplas', 'trios', 'blocos', 'grupos', 'duplas-roda', 'trios-roda'].includes(f);
  const cada = bloco !== 'pr' || org === 'Em linha', t = ['P: professor', `bolinha: aluno${grupo ? ' (mesma cor, mesmo grupo)' : ''}`];
  if (bloco === 'pr' && org !== 'Em linha') t.push('quadrado amarelo: posto, na ordem da lista', 'seta: para onde trocam');
  else if (bloco === 'aq' && grupo) t.push(`número amarelo: ${f === 'blocos' || f === 'grupos' ? 'a estação' : 'o posto'} onde começa a parte principal`);
  if (cada && pede(bloco).chao.length) t.push('retângulo claro: colchonete');
  if (cada && matPessoal(bloco)) t.push('quadradinho amarelo: material');
  return t.join(' · ');
}
// O texto do quadro: como posicionar, pelo contexto da parte da aula.
function legendaSala(bloco) {
  const f = formaDe(bloco), N = turmaQ(), nomesB = aula[bloco].map(x => x.n), org = aula.org, t = [];
  const quem = {'Em dupla': 'Cada dupla', 'Em trio': 'Cada trio', 'Estações': 'Cada grupo'}[org] || 'Cada aluno';
  const Mai = w => w[0].toUpperCase() + w.slice(1);
  if (f === 'roda') t.push('Em roda, professor no meio, um braço de distância.');
  if (f === 'linha') { const r = fileiras(N, pede(bloco)).rows; t.push(r > 1 ? `${r} fileiras em xadrez, de frente para o professor.` : 'Uma fileira de frente para o professor.'); }
  if (f === 'meialua') t.push('Em meia-lua, de frente para o professor.');
  const calmo = (aula.grupos || []).length > 0;   // turma com restrição: cada um no seu ritmo, sem puxar o do outro
  if (f === 'duplas') t.push(bloco === 'aq' ? 'Em duplas, de frente para o professor.' : `Duplas lado a lado: ${calmo ? 'cada um no seu ritmo, o parceiro conta' : 'um puxa o ritmo do outro'}.`);
  if (f === 'trios') t.push(bloco === 'aq' ? 'Em trios, de frente para o professor.' : `Trios lado a lado: ${calmo ? 'cada um no seu ritmo, o trio conta' : 'um puxa o ritmo dos outros'}.`);
  if (f === 'duplas-roda' || f === 'trios-roda') { const q = f === 'duplas-roda' ? ['duplas', 'a dupla'] : ['trios', 'o trio'];
    t.push(bloco === 'aq' ? `${Mai(q[0])} em roda, professor no meio.` : `${Mai(q[0])} em roda, professor no meio: ${calmo ? 'cada um no seu ritmo' : `${q[1]} puxa o ritmo junto`}.`); }
  if (f === 'blocos') t.push(bloco === 'aq' ? 'Cada grupo junto, de frente para o professor.' : 'Cada grupo junto, de frente para o professor; o grupo conta junto.');
  if (bloco === 'aq' && ['duplas', 'trios', 'blocos', 'duplas-roda', 'trios-roda'].includes(f)) t.push('Depois, cada grupo vai direto para o seu posto.');
  const nec = pede(bloco);
  if (bloco !== 'pr' || org === 'Em linha') {   // cada um no seu lugar: o espaço que os exercícios pedem
    if (nec.chao.length) t.push(`${juntar(nec.chao)}: um colchonete para cada um.`);
    if (nec.salto.length) t.push(`${juntar(nec.salto)}: um braço e meio de espaço de cada lado.`);
    if (nec.anda.length) t.push(`${juntar(nec.anda)}: ${f === 'roda' ? 'a roda anda junto, no mesmo sentido' : 'todos vão e voltam juntos, mantendo a distância'}.`);
  }
  if (f === 'grupos') t.push(bloco === 'aq' ? 'Cada grupo já na sua estação, professor no meio.' : 'Cada grupo no seu canto, professor no meio.');
  if (bloco === 'pr' && org === 'Em linha') t.push('Todos no mesmo exercício, trocam juntos.');
  else if (bloco === 'pr') {
    t.push(`${f.startsWith('ida') ? 'Postos em duas fileiras, ida e volta' : 'Postos em volta da sala, na ordem da lista'}, com o material no lugar. ${quem} começa num posto e segue a seta${org === 'Estações' ? `, sentido ${sentido()}` : ''}.`);
    if (org !== 'Circuito' && postos(N, org, aula.pr.length).some(g => g.length > 1)) t.push('Onde começam 2 grupos, eles seguem juntos.');
    if (nec.chao.length) t.push(`Colchonetes no posto de ${juntar(nec.chao.map(minus))}.`);
    if (nomesB.includes('Wall ball')) t.push('Wall ball: posto na parede.');
    const anda = nomesB.filter(n => ['Corrida lateral em cones', 'Farmer walk', 'Crawling'].includes(n));
    if (anda.length) t.push(`${juntar(anda)}: no lado comprido, com corredor livre.`);
  }
  if (f !== 'volta' && f !== 'volta-anti' && !f.startsWith('ida') && nomesB.includes('Wall ball')) t.push('Wall ball: cada um na parede mais perto.');
  if (matPessoal(bloco) && (bloco !== 'pr' || org === 'Em linha')) t.push('Material já no chão, ao lado de cada um.');
  if ((aula.grupos || []).length) t.push(`${juntar(aula.grupos.map((g, i) => i ? g.toLowerCase() : g))}: perto do professor e de uma parede.`);
  if (bloco === 'pr' && org !== 'Em linha') t.push('Monte tudo antes: na troca é só andar.');   // em linha ninguém anda
  if (!aula.alunos) t.push('Exemplo com 12 alunos: coloque a turma no topo.');
  return t.join(' ');
}

/* ==== Tela ==== */
// Topo compacto: um botão por opção, com o valor atual; tocar abre as escolhas logo abaixo (uma de cada vez).
let aberto = null;
const RAPIDOS = [6, 8, 10, 12, 15, 20, 25, 30];
// Desafio: exemplos da apostila daquele tipo e, com grupo marcado, quantos exercícios trocam no que precisa de menos.
const desDoTipo = t => DESAFIOS.filter(d => tipoDes(d) === t);
function marcaDesafio(t) {
  if (t === 'Automático' || !aula || (!grupos.length && !aula.alunos)) return {};
  const k = Math.min(...[...desDoTipo(t), ...gerarDesafios(t)].map(d => itensDesafio(d).filter(x => x.pq === 'turma' || x.pq === 'qtd').length));
  return {tag: k ? `troca ${k}` : ''};
}
// Balões de dica: o que cada escolha faz, em uma frase (passar o mouse ou segurar o dedo).
const comTroca = k => k ? ` ${plural(k, 'exercício troca', 'exercícios trocam')} pela turma ou pelo material.` : '';
function dicaDesafio(t) {
  if (t === 'Automático') return 'Um desafio diferente a cada aula.';
  const k = +((marcaDesafio(t).tag || '').match(/\d+/) || [0])[0];
  return DESC_DES[t] + comTroca(k);
}
// Marca de cada escolha, pelo que já está escolhido nas outras: indicado, não serve (desligado), quantos mudam.
function marcaEstilo(o) {
  const r = naoServe(o); if (r) return {nao: r};
  const ind = orgsDaTurma(aula && aula.tema), k = aula ? custoMat(aula.tema, o) : null, tags = [];
  if (ind && ind.orgs.includes(o)) tags.push('indicado');
  if (k && k.sem) tags.push(faltaTag(k.mats));   // nesse estilo o material não dá para todos
  return {tag: tags.join(' · ')};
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
  const o = orgComTema(t), k = trocasTema(t, o), c = custoMat(t, o), tags = [];
  if (!combina(t, o)) tags.push(`de ${tipoOrg(TEMAS[t].org)}`);
  if (k) tags.push(`troca ${k}`);
  if (c.sem) tags.push(faltaTag(c.mats));
  return {tag: tags.join(' · ')};
}
function marcaGrupo(g) {
  if (grupos.includes(g) || !aula) return {};
  const fora = new Set(GRUPOS[g].fora), k = [...nomes()].filter(n => fora.has(n)).length;
  return {tag: k ? `muda ${k}` : ''};
}
const faltaTag = ms => `falta ${ms[0]}${ms.length > 1 ? ` +${ms.length - 1}` : ''}`;
function dicaMaterial() {
  if (!alunos) return 'Quanto tem de cada material na sala. Coloque a turma para o app conferir.';
  if (!aula || aula.alunos !== alunos) return 'Quanto tem de cada material na sala.';
  const ap = apertado();
  return (separar() ? `Separe ${separar()}.` : 'Esta aula é só com o peso do corpo.') +
    (ap.length ? ` Pouco ${juntar(ap.map(m => UNID[m][1]))}: quem fica sem faz outro exercício.` : '');
}
function renderOpcoes() {
  const marcas = {estilo: marcaEstilo, tema: marcaTema, grupo: marcaGrupo, desafio: marcaDesafio};
  const dicas = {estilo: dicaEstilo, tema: dicaTema, grupo: dicaGrupo, desafio: dicaDesafio,
    'alunos-ja': n => { const i = indicado(+n); return i ? `${n} alunos. ${i.motivo}` : ''; }};
  const chips = (g, lista, on) => lista.map(v => { const m = (marcas[g] || (() => ({})))(v) || {}, d = dicas[g] ? dicas[g](v) : '';
    return `<button class="chip${on(v) ? ' on' : ''}${m.nao ? ' nao' : ''}" data-g="${g}" data-v="${esc(v)}"${m.nao ? ' aria-disabled="true"' : ''}${d ? ` data-dica="${esc(d)}"` : ''}>${esc(v)}${m.tag || m.nao ? ` <i${m.tag === 'indicado' ? ' class="ok"' : ''}>${esc(m.nao ? 'não serve' : m.tag)}</i>` : ''}</button>`; }).join('');
  const valor = {
    alunos: alunos ? `${alunos} ${alunos > 1 ? 'alunos' : 'aluno'}` : 'Quantos?',
    estilo: estilo === 'Automático' && aula ? `Auto · ${aula.org}` : estilo,
    tema: tema === 'Automático' && aula ? `Auto · ${aula.tema}` : tema,
    grupo: grupos.length ? grupos.join(', ') : 'Sem restrição',
    desafio: !aula ? desafio : desafio === 'Automático' ? `Auto · ${DES[aula.des].nome}` : DES[aula.des].nome,   // o nome do exemplo já diz o tipo
    material: !alunos || !aula ? 'Quanto tem?' : apertado().length ? `Pouco: ${apertado()[0]}${apertado().length > 1 ? ` +${apertado().length - 1}` : ''}` : 'Dá para todos',
  };
  const rot = {alunos: 'Turma', estilo: 'Estilo', tema: 'Tema', grupo: 'Na turma tem', desafio: 'Desafio', material: 'Material'};
  const painel = {
    alunos: () => `<div class="qtd"><button class="chip" data-g="alunos" data-v="-1" aria-label="Menos um aluno">−</button>
      <input id="alunos" type="number" inputmode="numeric" min="0" max="99" placeholder="quantos?" value="${alunos || ''}" aria-label="Número de alunos">
      <button class="chip" data-g="alunos" data-v="1" aria-label="Mais um aluno">+</button><span>alunos</span></div>
      <div class="chips rapidos">${chips('alunos-ja', RAPIDOS, n => n === alunos)}</div>`,
    estilo: () => `<div class="chips">${chips('estilo', Object.keys(ESTILOS), v => v === estilo)}</div>`,
    tema: () => `<div class="chips">${chips('tema', ['Automático', ...Object.keys(TEMAS)], v => v === tema)}</div>`,
    grupo: () => `<div class="chips">${chips('grupo', Object.keys(GRUPOS), v => grupos.includes(v))}</div>`,
    desafio: () => `<div class="chips">${chips('desafio', ['Automático', ...Object.keys(TIPOS_DES)], v => v === desafio)}</div>`,
    material: () => `<div class="mats">${ORDEM_MAT.map(m => `<div class="qtd mt"><span class="mn">${esc(UNID[m][1][0].toUpperCase() + UNID[m][1].slice(1))}</span>
      <button class="chip" data-g="mat" data-m="${m}" data-v="-1" aria-label="Menos ${esc(UNID[m][0])}">−</button>
      <input type="number" inputmode="numeric" min="0" max="99" value="${qtd[m]}" data-m="${m}" aria-label="${esc(UNID[m][1])} na sala">
      <button class="chip" data-g="mat" data-m="${m}" data-v="1" aria-label="Mais ${esc(UNID[m][0])}">+</button></div>`).join('')}</div>`,
  };
  $('#opcoes').innerHTML = `<div class="sel">${Object.keys(rot).map(k =>
    `<button class="opt${aberto === k ? ' on' : ''}" data-abrir="${k}" aria-expanded="${aberto === k}" data-dica="${esc(DICA_TOPO[k]())}"><small>${rot[k]}</small><b>${esc(valor[k])}</b></button>`).join('')}</div>
    ${aberto ? `<div class="painel">${painel[aberto]()}</div>` : ''}`;
}
function dicaEstilo(o) {
  if (naoServe(o)) return `Não serve: ${naoServe(o)}.`;
  if (o === 'Automático') return ESTILOS[o];
  const m = marcaEstilo(o).tag || '', k = aula ? custoMat(aula.tema, o) : null;
  return ESTILOS[o] + (/indicado/.test(m) ? ' Indicado para esta turma.' : '') + (k && k.sem ? ` Falta ${juntar(k.mats.map(x => UNID[x][1]))} para todos.` : '');
}
function dicaTema(t) {
  if (t === 'Automático') return 'Muda a cada aula, pelo estilo e pelo material.';
  const o = orgComTema(t), k = trocasTema(t, o), c = custoMat(t, o);
  return DESC_TEMAS[t] + (!combina(t, o) ? ` Tema de ${tipoOrg(TEMAS[t].org)}.` : '') +
    (k ? ` ${plural(k, 'exercício troca', 'exercícios trocam')} pela turma.` : '') + (c.sem ? ` Falta ${juntar(c.mats.map(x => UNID[x][1]))} para todos.` : '');
}
function dicaGrupo(g) {
  const k = +((marcaGrupo(g).tag || '').match(/\d+/) || [0])[0];
  return cuidadosDe(g, aula ? aula.org : 'Circuito') + (k ? ` Marcar muda ${plural(k, 'exercício', 'exercícios')} desta aula.` : '');
}
// O balão de cada botão do topo: a escolha atual e por quê.
const nestaAula = () => aula && aula.alunos === alunos && divisao().txt ? divisao().txt : '';
const DICA_TOPO = {
  alunos: () => alunos ? `${indicado(alunos).motivo}${nestaAula() ? ` Hoje: ${nestaAula()}.` : ''}` : 'Quantos alunos vêm. Decide o estilo, os grupos e o material.',
  estilo: () => { const ind = orgsDaTurma(aula && aula.tema);
    if (estilo !== 'Automático') return ESTILOS[estilo] + (ind && !ind.orgs.includes(estilo) ? ` Para ${alunos} alunos, o indicado é ${juntar(ind.orgs.map(minus))}.` : '');
    return ind ? ind.motivo : 'Coloque a turma para o app indicar o estilo.'; },
  tema: () => tema === 'Automático' ? `Muda a cada aula, pelo estilo e pelo material. ${aula ? DESC_TEMAS[aula.tema] : ''}`.trim() : DESC_TEMAS[tema],
  grupo: () => grupos.length ? `A aula tira o que é arriscado para ${juntar(grupos.map(minus))}.` : 'Marque quem precisa de cuidado: a aula tira o que é arriscado.',
  desafio: () => aula ? `${DES[aula.des].nome}: ${DES[aula.des].txt}` : dicaDesafio(desafio),
  material: () => dicaMaterial(),
};
let tAlunos;
function mudarAlunos(n, ja) {
  alunos = Math.max(0, Math.min(99, Math.round(+n || 0))); store('ad3_alunos', alunos);
  if (estilo !== 'Automático') { estilo = 'Automático'; store('ad3_estilo', estilo); }   // novo tamanho: volta ao estilo indicado
  const atualizar = () => { ajustar('alunos'); renderOpcoes(); };
  clearTimeout(tAlunos);
  if (ja) return atualizar();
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
const nota = (x, bloco) => !x.no || (x.pq === 'qtd' && bloco !== 'de' && !x.ap) ? '' : x.pq === 'qtd' ? `no lugar de ${minus(x.falta)}: só tem ${soTem(x.falta)}`
  : `no lugar de ${minus(x.no)}${x.pq === 'sala' ? ': a sala não tem o material' : ', pela turma'}`;
// O material do exercício para a turma: quantos ficam no posto, ou quem fica sem e o que faz, ou quantos revezam.
function matLinha(o, J, n) {
  if (!o || !o.P || (!o.falta && (J || !Object.keys(o.tem).length))) return '';
  const tem = juntar(Object.entries(o.tem).map(([m, k]) => unid(m, k)));
  const ini = !tem ? `Sem ${juntar(usa(n).map(m => UNID[m][0]))} sobrando` : J ? `Só ${tem}` : `No posto: ${tem}`;
  if (!o.falta) return ini;
  // no posto, quem fez o outro troca com quem tem o material na metade do tempo: todos fazem os dois
  if (o.alt) { const et = etiqueta(o.alt.n); return `${ini}; ${o.falta === 1 ? 'quem ficar sem faz' : `os outros ${o.falta} fazem`} ${minus(o.alt.n)}${et ? ` (${et})` : ''}${!J && o.serve >= o.falta ? '; trocam na metade' : ''}`; }
  if (o.chao) return `${ini}; ${o.falta === 1 ? 'quem ficar sem faz' : `os outros ${o.falta} fazem`} no chão`;
  if (o.sem) return `${ini}; ${o.falta === 1 ? 'quem ficar sem faz' : `os outros ${o.falta} fazem`} o movimento sem ${juntar(precisa(n).map(m => m === 'cones' ? 'o cone' : 'o ' + m))}`;
  if (o.rev) return `${ini} para ${o.P}: revezam`;
  return `${ini}: ${o.falta === 1 ? 'quem ficar sem faz' : `${o.falta} fazem`} sem o material`;
}
// O que separar antes da aula: de cada material, o máximo que uma parte usa ao mesmo tempo.
function separar() {
  if (!aula.alunos) return '';
  const tot = {};
  for (const b of ['aq', 'pr', 'de']) { const J = juntos(b), uso = {};
    for (const o of planoMat(b)) { const u = {...o.tem}; if (o.alt) for (const [m, k] of Object.entries(o.alt.tem)) u[m] = (u[m] || 0) + k;
      for (const [m, k] of Object.entries(u)) uso[m] = J ? Math.max(uso[m] || 0, k) : (uso[m] || 0) + k; }
    for (const [m, k] of Object.entries(uso)) tot[m] = Math.max(tot[m] || 0, k);
  }
  return ORDEM_MAT.filter(m => tot[m]).map(m => unid(m, tot[m])).join(', ');
}
// Materiais que não dão para todos nesta aula (alguém fica sem, reveza ou o exercício trocou).
function apertado() {
  if (!aula || !aula.alunos) return [];
  const s = new Set();
  for (const b of ['aq', 'pr', 'de']) { planoMat(b).forEach(o => { if (o.falta) usa(aula[b][o.j].n).forEach(m => s.add(m)); });
    aula[b].forEach(x => { if (x.pq === 'qtd') usa(x.falta).forEach(m => s.add(m)); }); }
  return ORDEM_MAT.filter(m => s.has(m));
}
const materialTxt = () => aula.alunos ? (separar() ? `separar ${separar()}` : 'só o peso do corpo') : materialAula() + (matTxt() ? ` (${matTxt()})` : '');
// Cada exercício fechado mostra só o nome, o que fazer e o ⇄; tocar no nome abre o resto (material, como fazer,
// "no lugar de", versão para a turma e o vídeo). "abertos" guarda quais estão abertos enquanto a tela estiver aberta.
const abertos = new Set();
// Balão do tempo ou da meta de cada exercício da parte principal.
const dicaDose = (ds, bloco) => { if (bloco !== 'pr') return ''; const p = principalInfo();
  if (p.sinal && / rep/.test(ds)) return 'É a meta: terminou antes, continua até o sinal.';
  return /→/.test(ds) ? p.segs.map((s, i) => `${i + 1}ª volta: ${s}s`).join(', ') + '.' : ''; };
const item = (q, x, bloco, j, comVideo = true, ds = '', extra = '') => { const n = x.n, f = comVideo ? video(n) : '', t = etiqueta(n), o = nota(x, bloco);
  const det = (t ? `<small class="m">${esc(t)}</small>` : '') + [].concat(extra).filter(Boolean).map(e => `<small class="lugar">${esc(e)}</small>`).join('') + (o ? `<small class="lugar">${esc(o)}</small>` : '') +
    (comVideo && COMO[n] ? `<small class="como">${esc(COMO[n])}</small>` : '') + adaptacoes(n, bloco).map(a => `<div class="adapt">${esc(a.gs)}: ${esc(a.sub)}</div>`).join('') + f;
  const k = `${bloco}:${j}`, on = !!det && abertos.has(k);
  return `<li class="ex${on ? ' aberto' : ''}"${det ? ` data-k="${k}"` : ''}><span class="q">${esc(q)}</span>${det
    ? `<button class="n abre" data-abre="${k}" aria-expanded="${on}" data-dica="Como fazer${f ? ' e o vídeo' : ''}.">${esc(n)} <span class="seta" aria-hidden="true">▾</span></button>` : `<span class="n">${esc(n)}</span>`}
  ${ds ? `<span class="dose"${(d => d ? ` data-dica="${esc(d)}"` : '')(dicaDose(ds, bloco))}>${esc(ds)}</span>` : ''}${bloco === 'de' ? '' : `<button class="ic" data-trocar="${bloco}" data-j="${j}" data-dica="Troca por outro do mesmo movimento." aria-label="Trocar ${esc(n)}">⇄</button>`}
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
    `<button class="parte${b === parte ? ' on' : ''}" data-parte="${b}" aria-pressed="${b === parte}" data-dica="${esc(regraSala(b))}"><small>${i + 1}. ${nome}</small><b>${esc(nomeForma(b))}</b></button>`).join('')}</div>
    <div class="qd" data-dica="${esc(dicaQuadro(parte))}">${quadro(parte)}</div><div class="sh"><div class="legs"><p class="leg"><b>Na sala:</b> ${esc(legendaSala(parte))}</p></div>${formasDe(parte).length > 1 ? `<button class="mudar" data-sala="${parte}" data-dica="Outra forma de organizar a turma na sala.">Mudar ⇄</button>`
      : '<span class="mudar so" data-dica="Com essa turma e esse estilo, só essa forma cabe na sala.">Única que cabe</span>'}</div>`;
}
const sala = bloco => `<button class="vsala" data-ver="${bloco}" data-dica="Mostra no quadro como a turma fica na sala.">Na sala: ${esc(nomeForma(bloco))} · ver no quadro <span class="vq" aria-hidden="true"></span></button>`;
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
  const pl = {aq: planoMat('aq'), pr: planoMat('pr'), de: planoMat('de')}, ml = (b, j) => matLinha(pl[b][j], juntos(b), aula[b][j].n);
  renderSala();
  $('#aula').innerHTML = `<div class="card">
    <div class="cab"><div class="topo">${esc(aula.tema)} · cerca de ${total()} min<span>${esc(dataBR(aula.data))} · ${esc(aula.org)}${aula.alunos ? ` · ${aula.alunos} ${aula.alunos > 1 ? 'alunos' : 'aluno'}` : ''} · Aquecimento, parte principal, desafio e alongamento</span></div>
    <div class="vista"><button class="todos" data-todos="1" aria-expanded="false" data-dica="Abre ou fecha como fazer e o vídeo de todos os exercícios.">Expandir todos ▾</button></div></div>
    <div class="mat" data-dica="O que separar antes da aula, pela turma e pelo material da sala."><b>Material:</b> ${esc(materialTxt())}</div>
    ${gs.length ? `<div class="cuidados"><b>Turma com ${esc(juntar(gs.map((g, i) => i ? g.toLowerCase() : g)))}</b><ul>
      ${gs.map(g => `<li><b>${esc(g)}:</b> ${esc(cuidadosDe(g, aula.org))}</li>`).join('')}
      <li>Desafio no ritmo de cada um, sem competir por tempo. Segurança e qualidade do movimento em primeiro lugar.</li></ul></div>` : ''}
    <div class="blocos"><div class="bloco b-aq"><div class="bh"><span class="bn">1</span><h3 data-dica="Leve e sem peso: prepara o corpo para a aula.">Aquecimento <small>· ${aquecMin()} min</small></h3>
      <button class="ic" data-refazer="aq" data-dica="Monta outro aquecimento." aria-label="Outro aquecimento">↻</button></div>
      <div class="presc">${esc(aquecTxt())} · todos juntos</div>
      ${sala('aq')}<ol>${aula.aq.map((x, j) => item(j + 1, x, 'aq', j, true, dose(x, 'aq', p), ml('aq', j))).join('')}</ol></div>
    <div class="bloco b-pr"><div class="bh"><span class="bn">2</span><h3 data-dica="${espalhada() ? `Leve e puxado se alternam${p.sobe ? ', e o tempo sobe a cada volta' : ': ninguém pega os puxados seguidos'}`
      : `A intensidade sobe a cada exercício${p.sobe ? ' e a cada volta' : ''}`}.">Parte principal <small>· ${p.min} min</small></h3>
      <button class="org" data-org data-dica="Troca o estilo da aula: circuito, em linha, dupla, trio ou estações.">${esc(aula.org)} ⇄</button>
      <button class="ic" data-refazer="pr" data-dica="Monta outra parte principal." aria-label="Outra parte principal">↻</button></div>
      <div class="presc">${esc(p.txt)}${dv.txt ? `<br><b>${esc(dv.txt)}</b>` : ''}${aula.org !== 'Estações'
        ? `<br><button class="org modo" data-modo data-dica="Alterna entre por tempo e por repetição.">${p.rep ? 'Por repetição' : 'Por tempo'} ⇄</button>` : ''}</div>
      ${sala('pr')}<ol>${aula.pr.map((x, j) => item(j + 1, x, 'pr', j, true, dose(x, 'pr', p), [naEstacao(j), ml('pr', j)])).join('')}</ol></div>
    <div class="bloco b-de"><div class="bh"><span class="bn">3</span><h3 data-dica="O pico da aula.">Desafio <small>· ${esc(d.nome)} · ${esc(d.tempo)}</small></h3>
      <button class="ic" data-refazer="de" data-dica="${desafio === 'Automático' ? 'Outro desafio.' : `Outro ${esc(desafio)}.`}" aria-label="Outro desafio">↻</button></div>
      <div class="presc">${esc(d.txt)}</div>
      ${sala('de')}<ol>${(() => { const vistos = new Set();
        return aula.de.map((x, j) => { const nova = !vistos.has(x.n); vistos.add(x.n); return item(x.q, x, 'de', j, nova, '', ml('de', j)); }).join(''); })()}</ol></div>
    <div class="bloco b-al"><div class="bh"><span class="bn">4</span><h3 data-dica="Volta à calma, no fim da aula.">Alongamento <small>· ${ALONG} min</small></h3></div>
      <div class="presc">${esc(ALONG_TXT)}</div></div></div>
    <div class="acoes"><a class="btn wa" href="https://wa.me/?text=${encodeURIComponent(texto())}" target="_blank" rel="noopener" data-dica="Manda a aula em texto pelo WhatsApp.">Enviar no WhatsApp</a><button class="btn" id="copiar" data-dica="Copia a aula em texto.">Copiar</button></div>
  </div>`;
  ligarVideos(); botaoTodos();
}
const aquecTxt = () => `1 de cada movimento, do mais leve ao mais puxado · ${aqSeg()}s cada · 2 voltas sem parar, a 2ª mais forte`;
const ALONG_TXT = 'Volta à calma. O professor escolhe os alongamentos.';
function texto() {
  const p = principalInfo(), d = DES[aula.des], gs = aula.grupos || [], dv = divisao();
  const pl = {aq: planoMat('aq'), pr: planoMat('pr'), de: planoMat('de')};
  const linha = (pre, x, bloco, j) => { const n = x.n, o = nota(x, bloco), ds = dose(x, bloco, p), ml = matLinha(pl[bloco][j], juntos(bloco), n);
    return [pre + n + (etiqueta(n) ? ` (${etiqueta(n)})` : '') + (ds ? ` · ${ds}` : '') + (o ? `, ${o}` : ''), ...(ml ? [`   ↳ ${ml}`] : []),
      ...adaptacoes(n, bloco).map(a => `   ↳ ${a.gs}: ${a.sub}`)]; };
  const naSala = bloco => `Na sala: ${nomeForma(bloco)}`;
  return [
    `*AD3 Funcional* · ${dataBR(aula.data)}`, `Tema: ${aula.tema} · ${aula.org} · cerca de ${total()} min${aula.alunos ? ` · ${aula.alunos} ${aula.alunos > 1 ? 'alunos' : 'aluno'}` : ''}`,
    `Material: ${materialTxt()}`,
    ...(gs.length ? ['', `*Turma com ${juntar(gs.map((g, i) => i ? g.toLowerCase() : g))}*`, ...gs.map(g => `${g}: ${cuidadosDe(g, aula.org)}`),
      'Desafio no ritmo de cada um, sem competir por tempo.'] : []), '',
    `*1. Aquecimento* (${aquecMin()} min)`, aquecTxt(), naSala('aq'),
    ...aula.aq.flatMap((x, j) => linha(`${j + 1}. `, x, 'aq', j)), '',
    `*2. Parte principal: ${aula.org}* (${p.min} min)`, p.txt, ...(dv.txt ? [dv.txt] : []), naSala('pr'),
    ...aula.pr.flatMap((x, j) => linha(`${j + 1}. `, x, 'pr', j)), '',
    `*3. Desafio: ${d.nome}* (${d.tempo})`, d.txt, naSala('de'),
    ...aula.de.flatMap((x, j) => linha(x.q ? x.q + ' ' : '- ', x, 'de', j)), '',
    `*4. Alongamento* (${ALONG} min)`, ALONG_TXT,
  ].join('\n');
}
let tt;
function toast(m, ms = 2000) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), ms); }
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
  const c = ev.target.closest('[data-g]'); if (!c || c.getAttribute('aria-disabled') === 'true') return;
  const g = c.dataset.g, v = c.dataset.v;
  if (g === 'alunos') return mudarAlunos(alunos + +v, true);
  if (g === 'alunos-ja') { aberto = null; return mudarAlunos(+v, true); }
  if (g === 'estilo') { estilo = v; store('ad3_estilo', estilo); aberto = null; ajustar('estilo'); return renderOpcoes(); }
  if (g === 'tema') { tema = v; store('ad3_tema', tema); aberto = null; ajustar('tema'); return renderOpcoes(); }
  if (g === 'desafio') { desafio = v; store('ad3_desafio', desafio); aberto = null; ajustar('desafio'); return renderOpcoes(); }
  if (g === 'mat') return mudarMat(c.dataset.m, qtd[c.dataset.m] + +v, true);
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
$('#opcoes').addEventListener('input', ev => { if (ev.target.id === 'alunos') mudarAlunos(ev.target.value); else if (ev.target.dataset.m) mudarMat(ev.target.dataset.m, ev.target.value); });
// Mudou quanto tem de um material: a aula se ajusta (digitando, espera parar).
let tMat;
function mudarMat(m, n, ja) {
  qtd[m] = Math.max(0, Math.min(99, Math.round(+n || 0))); store('ad3_material', qtd);
  clearTimeout(tMat);
  const atualizar = () => { const foco = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.m;
    ajustar('material'); renderOpcoes(); if (foco) { const i = document.querySelector(`#opcoes input[data-m="${foco}"]`); if (i) i.focus(); } };
  if (ja) return atualizar();
  tMat = setTimeout(atualizar, 600);
}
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
  if (b.dataset.ver) {   // tela larga: o quadro já está à vista, na coluna da esquerda; ele pisca para mostrar onde
    parte = b.dataset.ver; renderSala(); const q = $('#sala');
    if (!LARGA.matches) return q.scrollIntoView({behavior: 'smooth', block: 'start'});
    q.classList.remove('pisca'); void q.offsetWidth; q.classList.add('pisca'); return;
  }
  if (b.dataset.refazer) {
    const bloco = b.dataset.refazer, usados = nomes();
    if (bloco === 'aq') montarAquec(usados);
    if (bloco === 'pr') montarPrincipal(usados, true);   // outra parte principal: montagem livre, pela metodologia
    if (bloco === 'de') montarDesafio(aula.des);
    semTriplo();
  }
  if (b.dataset.trocar) {   // o exercício aberto continua aberto, mesmo que a troca mude o lugar dele na lista
    const bl = b.dataset.trocar, j = +b.dataset.j, velho = aula[bl][j].n;
    const ab = new Set([...abertos].filter(k => k.startsWith(bl + ':')).map(k => (aula[bl][+k.split(':')[1]] || {}).n));
    const k = trocarItem(bl, j, false); if (k < 0) return toast('Sem outra opção para esse movimento');
    if (ab.delete(velho)) ab.add(aula[bl][k].n);
    [...abertos].filter(x => x.startsWith(bl + ':')).forEach(x => abertos.delete(x));
    aula[bl].forEach((x, i) => { if (ab.has(x.n)) abertos.add(`${bl}:${i}`); });
  }
  salvar(); render(); if (b.hasAttribute('data-org') || b.dataset.refazer) renderOpcoes();
});
$('#sala').addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b || !aula) return;
  if (b.dataset.parte) { parte = b.dataset.parte; return renderSala(); }
  if (b.dataset.sala) { mudarForma(b.dataset.sala); salvar(); render(); }
});
if (aula && !aula.livre && !aula.pr.some(x => x.ap)) { const ex = new Set(exemplo(aula.tema, aula.org)); aula.pr.forEach(x => { if (x.no || ex.has(x.n)) x.ap = 1; }); }
if (aula && aula.de.length !== DES[aula.des].linhas.length) aula.de = itensDesafio(DES[aula.des]);
if (aula) aula.pr = ordemPr(aula.pr);   // aula salva antes da ordem intercalada
if (!aula) montar();   // abre já com uma aula pronta; cada escolha no topo ajusta essa aula
// Créditos dos vídeos, no fim da página (a licença pede o nome do autor e o link do original).
function renderCreditos() {
  const el = $('#creditos'); if (!el || !SHORTS.length) return;
  el.innerHTML = `<summary data-dica="Todos os vídeos, com o autor e o link do original.">Vídeos</summary>
    <ul>${SHORTS.map(([ex, id, canal, tit]) => `<li><b>${esc(ex)}:</b> <a href="https://www.youtube.com/shorts/${esc(id)}"
    target="_blank" rel="noopener">${esc(tit)}</a>, de ${esc(canal)}</li>`).join('')}</ul>`;
}
// Tela larga (computador): opções e quadro numa coluna fixa à esquerda, a aula ao lado (index.html, @media).
const LARGA = matchMedia('(min-width: 900px)');
/* ==== Balão de dica ==== */
// Mouse: passar por cima abre o balão. Toque: segurar o dedo (meio segundo) abre, sem acionar o botão.
const balao = $('#balao');
let tDica, alvoDica = null, segurou = false, ini = null;
function mostrarDica(el) {
  const t = el.dataset.dica; if (!t || !balao || !el.isConnected) return;
  alvoDica = el; balao.textContent = t; balao.hidden = false;
  const r = el.getBoundingClientRect(), b = balao.getBoundingClientRect(), m = 8;
  const x = Math.max(m, Math.min(r.left + r.width / 2 - b.width / 2, innerWidth - b.width - m));
  const cima = r.top - b.height - 10 >= m;
  balao.style.left = x + 'px'; balao.style.top = (cima ? r.top - b.height - 10 : r.bottom + 10) + 'px';
  balao.style.setProperty('--sx', Math.max(12, Math.min(b.width - 12, r.left + r.width / 2 - x)) + 'px');
  balao.classList.toggle('baixo', !cima);
}
function esconderDica() { clearTimeout(tDica); alvoDica = null; if (balao) balao.hidden = true; }
document.addEventListener('pointerover', ev => {
  if (ev.pointerType !== 'mouse') return;
  const el = ev.target.closest && ev.target.closest('[data-dica]');
  if (el && el === alvoDica) return;
  esconderDica(); if (el) tDica = setTimeout(() => mostrarDica(el), 300);
});
document.addEventListener('pointerdown', ev => {
  esconderDica(); segurou = false; if (ev.pointerType === 'mouse') return;
  const el = ev.target.closest && ev.target.closest('[data-dica]'); if (!el) return;
  ini = [ev.clientX, ev.clientY];
  tDica = setTimeout(() => { segurou = true; mostrarDica(el); }, 500);
});
document.addEventListener('pointermove', ev => { if (ev.pointerType !== 'mouse' && ini && Math.hypot(ev.clientX - ini[0], ev.clientY - ini[1]) > 10 && !segurou) clearTimeout(tDica); });
document.addEventListener('pointerup', ev => { if (ev.pointerType !== 'mouse' && !segurou) clearTimeout(tDica); ini = null; });
document.addEventListener('pointercancel', () => { if (!segurou) clearTimeout(tDica); ini = null; });
// segurou o dedo para ler o balão: o toque não aciona o botão
document.addEventListener('click', ev => { if (segurou) { segurou = false; ev.preventDefault(); ev.stopImmediatePropagation(); } }, true);
document.addEventListener('contextmenu', ev => { if (ev.target.closest && ev.target.closest('[data-dica]')) ev.preventDefault(); });
document.addEventListener('focusin', ev => { const el = ev.target.closest && ev.target.closest('[data-dica]'); if (el && el.matches(':focus-visible')) mostrarDica(el); });
document.addEventListener('focusout', esconderDica);
document.addEventListener('scroll', esconderDica, {capture: true, passive: true});   // a página ou a coluna da esquerda
document.addEventListener('keydown', ev => { if (ev.key === 'Escape') esconderDica(); });

renderOpcoes(); render(); renderCreditos();
// No celular, a primeira vez: avisa que segurar o dedo mostra o que cada botão faz.
if (matchMedia('(hover: none)').matches && !load('ad3_dica_vista', false)) { store('ad3_dica_vista', true); setTimeout(() => toast('Segure o dedo num botão para ver o que ele faz', 4000), 800); }
