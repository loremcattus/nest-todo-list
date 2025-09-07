import 'reflect-metadata';
import { validate } from 'class-validator';
import { CreateTaskDto } from './create-task.dto';

describe('CreateTaskDto', () => {
  it('should not validate with default values', async () => {
    const dto = new CreateTaskDto();

    const errors = await validate(dto);

    expect(errors.length).toBe(1);

    errors.forEach((error) => {
      const constraints = error.constraints;
      expect(constraints).toBeDefined();

      const numberOfConstraints = Object.keys(constraints!).length;

      const property = error.property;
      switch (property) {
        case 'titulo':
          expect(numberOfConstraints).toBe(2);
          expect(constraints).toMatchObject({
            isString: `${property} must be a string`,
            maxLength: `${property} must be shorter than or equal to 100 characters`,
          });
          break;
        default:
          expect(true).toBeFalsy();
          break;
      }
    });
  });

  it('should validate just with valid "titulo"', async () => {
    const dto = new CreateTaskDto();

    dto.titulo = 'Test Task Title';

    const errors = await validate(dto);

    expect(errors.length).toBe(0);
  });

  it('should validate with all valid data', async () => {
    const dto = new CreateTaskDto();

    dto.titulo = 'Test Task Title';
    dto.descripcion = 'Test Task Description';

    const errors = await validate(dto);

    expect(errors.length).toBe(0);
  });

  it('should not validate with just valid "descripcion"', async () => {
    const dto = new CreateTaskDto();

    dto.titulo = 0 as unknown as string;
    dto.descripcion = 'Test Task Description';

    const errors = await validate(dto);

    expect(errors.length).toBeGreaterThanOrEqual(1);

    const descriptionError = errors.find(
      (error) => error.property === 'descripcion',
    );
    expect(descriptionError).toBeUndefined();
  });

  it('should not validate with invalid typeof "titulo"', async () => {
    const dto = new CreateTaskDto();

    dto.titulo = 1 as unknown as string;

    const errors = await validate(dto);

    expect(errors.length).toBeGreaterThanOrEqual(1);

    const titleError = errors.find((error) => error.property === 'titulo');

    expect(titleError?.constraints).toHaveProperty('isString');
  });

  it('should not validate with invalid typeof "descripcion"', async () => {
    const dto = new CreateTaskDto();

    dto.descripcion = 1 as unknown as string;

    const errors = await validate(dto);

    expect(errors.length).toBeGreaterThanOrEqual(1);

    const descriptionError = errors.find(
      (error) => error.property === 'descripcion',
    );

    expect(descriptionError?.constraints).toHaveProperty('isString');
  });

  it('should validate "titulo" with exactly 100 characters', async () => {
    const dto = new CreateTaskDto();

    const longTitle = 'x'.repeat(100);

    dto.titulo = longTitle;

    const errors = await validate(dto);

    expect(errors.length).toBe(0);
  });

  it('should not validate "titulo" with more than 100 characters', async () => {
    const dto = new CreateTaskDto();

    const longTitle = 'x'.repeat(101);

    dto.titulo = longTitle;

    const errors = await validate(dto);

    expect(errors.length).toBeGreaterThanOrEqual(1);

    const titleError = errors.find((error) => error.property === 'titulo');

    expect(titleError?.constraints?.maxLength).toBe(
      'titulo must be shorter than or equal to 100 characters',
    );
  });

  it('should validate "descripcion" with exactly 500 characters', async () => {
    const dto = new CreateTaskDto();

    const longDescription = 'x'.repeat(500);

    dto.titulo = '';
    dto.descripcion = longDescription;

    const errors = await validate(dto);

    expect(errors.length).toBe(0);
  });

  it('should not validate "descripcion" with more than 500 characters', async () => {
    const dto = new CreateTaskDto();

    const longDescription = 'x'.repeat(501);

    dto.titulo = '';
    dto.descripcion = longDescription;

    const errors = await validate(dto);

    expect(errors.length).toBeGreaterThanOrEqual(1);

    const descriptionError = errors.find(
      (error) => error.property === 'descripcion',
    );

    expect(descriptionError?.constraints?.maxLength).toBe(
      'descripcion must be shorter than or equal to 500 characters',
    );
  });
});
