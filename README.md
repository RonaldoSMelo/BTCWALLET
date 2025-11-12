# Criando e utilizando sua carteira Bitcoin (testnet)

Este desafio guia a geração de uma carteira HD utilizando Node.js e bibliotecas **bip39**, **bip32** e **bitcoinjs-lib**. A carteira é criada na rede de testes (testnet) por padrão e os dados ficam salvos localmente para importação no Electrum.

## Pré-requisitos
- Node.js 18+ instalado
- npm (vem com o Node)
- Electrum Wallet (modo testnet)

## Instalação do projeto
```bash
npm install
```

> O comando instala `bip39`, `bip32`, `tiny-secp256k1` e `bitcoinjs-lib`.

## Gerando uma carteira
```bash
node src/createWallet.js
```

Saída típica:
```
=== Carteira HD gerada ===
Rede: testnet
Path derivação: m/49'/1'/0'/0
Endereço: 2N7CErMzF8eKabPx1LqbXR5GEHsd1QKFAqK
Chave pública: 0326...
Chave privada (WIF): cNYU...
Seed (mnemonic): electric autumn bounce ...
Arquivo salvo em: wallets\testnet\2025-11-12T00-51-12-606Z.json
```

O script também aceita `mainnet` como argumento explícito:
```bash
node src/createWallet.js mainnet
```

Os dados completos da carteira são guardados em arquivos JSON dentro de `wallets/<rede>/`.

## Utilizando a carteira no Electrum (testnet)
1. Inicie o Electrum em modo testnet  
   - Windows: execute `electrum-*-setup.exe` normalmente e depois inicie com `electrum --testnet`.  
   - Alternativa: adicione `--testnet` ao atalho do Electrum.
2. Crie uma nova carteira (`File > New/Restore`), escolha **Standard wallet**.
3. Na etapa **Keystore**, selecione **I already have a seed**.
4. Clique em **Options** e marque **BIP39 seed**. Continue.
5. Cole o `Seed (mnemonic)` exibido pelo script e avance.
6. Quando perguntado pelo tipo de carteira, escolha **legacy (p2pkh)** se quiser um endereço iniciando com `m`/`n` ou **p2sh-segwit** para usar o mesmo caminho `m/49'...` gerado pelo script (recomendado).
7. Defina uma senha de proteção (opcional) e finalize.

> Para conferir o endereço gerado, compare com o campo `Endereço` mostrado pelo script. Você pode solicitar moedas de teste em um faucet testnet para validar transações.

## Próximos passos
- Consumir a API de um block explorer testnet (por exemplo, [https://mempool.space/testnet](https://mempool.space/testnet)) para consultar saldo e histórico do endereço.
- Integrar com Electrum RPC para automatizar o envio de transações.

Divirta-se explorando a rede Bitcoin sem gastar satoshis reais! 🚀

