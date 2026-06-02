# solid principles - refactoring

## problema 1: sistema de envios (srp + ocp)

el codigo original tenia una clase order service que hacia todo: calculaba envios, procesaba pagos y enviaba notificaciones.

solucion:
- separe las responsabilidades en 4 clases
- use strategy pattern para los metodos de envio
- ahora se puede agregar "envio con drones" sin modificar el codigo existente

## problema 2: documentos (isp + lsp)

el problema: pdf se veia forzado a implementar metodos edit() y save() que no podia usar, lanzando errores.

solucion:
- dividi la interfaz grande en 3 pequenas: readable, editable, savable
- pdf solo implementa readable
- ya no hay metodos que lancen errores

## problema 3: interruptor (dip)

el problema: switch dependia directamente de traditionalbulb.

solucion:
- cree la interfaz switchable con turnon() y turnoff()
- switch ahora recibe cualquier dispositivo que implemente switchable
- se puede agregar smartlight o fan sin modificar switch

## como ejecutar

```bash
npm install
npm run start-problema1
npm run start-problema2
npm run start-problema3
npm test

estructura
src/problema1/solucion/ - srp y ocp
src/problema2/solucion/ - isp y lsp
src/problema3/solucion/ - dip
features/ - pruebas cucumber
