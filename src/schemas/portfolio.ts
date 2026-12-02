import { z } from 'zod';

/**
 * Esquema Zod para validar cada proyecto o experiencia en el portafolio.
 * Define la estructura esperada en `src/data/portfolio.json`.
 */
export const PortfolioItemSchema = z.object({
	/** Título del proyecto o nombre del puesto / trabajo */
	titulo: z.string().min(1, 'El título es obligatorio'),
	/** Rutas de las imágenes del proyecto (mínimo 1 imagen) */
	imagenes: z
		.array(z.string().min(1, 'La ruta de la imagen no puede estar vacía'))
		.min(1, 'Debe incluir al menos una imagen'),
	/** Lista de tecnologías utilizadas */
	stack: z.array(z.string().min(1)).min(1, 'Debe incluir al menos una tecnología'),
	/** Descripción general del proyecto o rol ("Acerca de") */
	acercaDe: z.string().min(1, 'La descripción "Acerca de" es obligatoria'),
	/** Lista de responsabilidades o logros clave */
	responsabilidades: z
		.array(z.string().min(1))
		.min(1, 'Debe incluir al menos una responsabilidad'),
	fechaInicio: z.string().min(1, 'La fecha de inicio es obligatoria'),
	fechaFin: z.string().min(1, 'La fecha de fin es obligatoria'),
});

/** Esquema del listado completo de proyectos del portafolio */
export const PortfolioSchema = z.array(PortfolioItemSchema);

export type PortfolioItem = z.infer<typeof PortfolioItemSchema>;
