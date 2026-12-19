import { url } from '~/site/url';

export const SOURCE = 'function dobra(x) { return x * 2 + 1; }';
export const TRACE = [
  { name: 'Parser', href: url('/v8/parser/'), size: 'árvore', lang: 'tree', text: 'Primeiro o V8 lê o texto e monta uma árvore. Repare que a multiplicação está dentro da soma: ele já sabe que precisa fazer x * 2 antes.',
    code: `FunctionLiteral dobra
└─ ReturnStatement
   └─ BinaryOperation  +
      ├─ BinaryOperation  *
      │  ├─ VariableProxy  x
      │  └─ Literal  2
      └─ Literal  1` },
  { name: 'Ignition', href: url('/v8/ignition/'), size: '9 bytes', lang: 'ir', text: 'A árvore vira 9 bytes de bytecode, que o interpretador executa um por um. Enquanto roda, ele anota que tipos apareceram em cada conta. O número do último par de colchetes diz onde fica essa anotação.',
    code: `Ldar a0              // acumulador = x
MulSmi [2], [1]      // acumulador *= 2
AddSmi [1], [0]      // acumulador += 1
Return` },
  { name: 'Sparkplug', href: url('/v8/sparkplug/'), size: '76 bytes', lang: 'ir', text: 'Agora é código de máquina, mas sem nenhuma esperteza: cada conta chama uma rotina pronta. Já roda mais rápido porque ninguém precisa ficar interpretando o bytecode.',
    code: `mov  rax, [rbp+0x18]          // Ldar a0
mov  rdx, Smi(2)
mov  rbx, 1                   // slot de feedback
call MultiplySmi_Baseline     // MulSmi
mov  rdx, Smi(1)
xor  rbx, rbx
call AddSmi_Baseline          // AddSmi
jmp  BaselineLeaveFrame       // Return` },
  { name: 'Maglev', href: url('/v8/maglev/'), size: '284 bytes', lang: 'ir', text: 'Até aqui só apareceram inteiros pequenos, então o Maglev aposta que vai continuar assim. Ele confere o tipo uma vez e faz a conta direto na CPU. Se a aposta falhar, a função volta para o Ignition.',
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
  { name: 'TurboFan', href: url('/v8/turbofan/'), size: '160 bytes', lang: 'ir', text: 'O TurboFan demora mais e encontra o que o Maglev deixou passar. Trocou x * 2 por x + x e tirou o teste de -0, que aqui não faz diferença: somando 1, dá 1 de qualquer jeito.',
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
