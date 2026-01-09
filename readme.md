Comparação rápida entre Bun e Node.js utilizando três scripts simples que medem desempenho em tarefas comuns: CPU, I/O e JSON.

Scripts incluídos:

cpu.ts ->	Loop de hashes SHA-256	Processamento puro (CPU-bound)
io.ts ->	Escrita e leitura de arquivo grande	Desempenho de I/O no filesystem
json.ts	-> JSON.stringify + JSON.parse	Serialização e uso de memória

Como executar:

node cpu.ts
bun cpu.ts

Mesma lógica para os outros arquivos:

node io.ts
bun io.ts

node json.ts
bun json.ts

Como medir tempo e memória
/usr/bin/time -l node cpu.ts
/usr/bin/time -l bun cpu.ts

Salvando os logs (Ex:.)

/usr/bin/time -l -o cpu-node.log node cpu.ts >> cpu-node.log 2>&1
/usr/bin/time -l -o cpu-bun.log bun cpu.ts >> cpu-bun.log 2>&1
