import { url } from '../lib/url';

export const SOURCE = 'function dobra(x) { return x * 2 + 1; }';
export const TRACE = [
  { name: 'Parser', href: url('/v8/parser/'), size: 'árvore', lang: 'tree', text: 'Primeiro o texto vira uma árvore. A multiplicação ficou dentro da soma, então a precedência já está resolvida.',
    code: `FunctionLiteral dobra
└─ ReturnStatement
   └─ BinaryOperation  +
      ├─ BinaryOperation  *
      │  ├─ VariableProxy  x
      │  └─ Literal  2
      └─ Literal  1` },
  { name: 'Ignition', href: url('/v8/ignition/'), size: '9 bytes', lang: 'ir', text: 'São 9 bytes de bytecode para um interpretador executar. No último par de colchetes de cada conta está o slot em que ele anota os tipos que viu.',
    code: `Ldar a0              // acumulador = x
MulSmi [2], [1]      // acumulador *= 2
AddSmi [1], [0]      // acumulador += 1
Return` },
  { name: 'Sparkplug', href: url('/v8/sparkplug/'), size: '76 bytes', lang: 'ir', text: 'Cada conta virou uma chamada a uma rotina pronta. Otimizar, ninguém otimizou, mas também ninguém perde mais tempo decodificando bytecode.',
    code: `mov  rax, [rbp+0x18]          // Ldar a0
mov  rdx, Smi(2)
mov  rbx, 1                   // slot de feedback
call MultiplySmi_Baseline     // MulSmi
mov  rdx, Smi(1)
xor  rbx, rbx
call AddSmi_Baseline          // AddSmi
jmp  BaselineLeaveFrame       // Return` },
  { name: 'Maglev', href: url('/v8/maglev/'), size: '284 bytes', lang: 'ir', text: 'Como até agora só passaram inteiros pequenos por aqui, o Maglev confere isso uma vez e faz a conta direto na CPU. Se algum teste falhar, a execução volta ao Ignition.',
    code: `test al, 1
jnz  deopt            // x não é Smi
shr  rax, 32          // tira a tag
mov  ecx, 2
mov  edx, eax
imul eax, ecx         // x * 2
jo   deopt            // passou de 32 bits
cmp  eax, 0           // deu zero? pode ser -0
jnz  soma
or   edx, ecx
cmp  edx, 0
jl   deopt
soma:
add  eax, 1           // + 1
jo   deopt
sub  [budget], 8      // conta para subir de tier` },
  { name: 'TurboFan', href: url('/v8/turbofan/'), size: '160 bytes', lang: 'ir', text: 'O TurboFan teve mais tempo para pensar. Trocou x * 2 por x + x e jogou fora o teste de -0, já que somando 1 dá 1 de qualquer jeito.',
    code: `test dl, 1
jnz  deopt            // x não é Smi
mov  rcx, rdx
sar  rcx, 32          // tira a tag
mov  edi, ecx
add  edi, ecx         // x + x
jo   deopt
add  edi, 1           // + 1
jo   deopt
shl  rdi, 32          // põe a tag de volta` },
];
