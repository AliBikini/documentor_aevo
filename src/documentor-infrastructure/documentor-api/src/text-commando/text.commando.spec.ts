import { Test, TestingModule } from '@nestjs/testing';
import { TextCommandoController } from './text.commando.controller';

describe('AppController', () => {
  let injectorController: TextCommandoController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [TextCommandoController],
      providers: [],
    }).compile();

    injectorController = app.get<TextCommandoController>(
      TextCommandoController,
    );
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      //expect(generatorController.getHello()).toBe('Hello World!');
    });
  });
});
