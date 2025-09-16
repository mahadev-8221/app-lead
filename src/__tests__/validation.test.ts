import { describe, it, expect } from 'vitest';
import { BuyerCreateSchema } from '../validation/buyer';

describe('Buyer validation', () => {
	it('should validate budget constraints', () => {
		// Valid: budgetMax >= budgetMin when both present
		const valid = BuyerCreateSchema.safeParse({
			fullName: 'John Doe',
			phone: '9876543210',
			city: 'Chandigarh',
			propertyType: 'Apartment',
			bhk: '2',
			purpose: 'Buy',
			budgetMin: 5000000,
			budgetMax: 8000000,
			timeline: '3-6m',
			source: 'Website'
		});
		expect(valid.success).toBe(true);

		// Invalid: budgetMax < budgetMin
		const invalid = BuyerCreateSchema.safeParse({
			fullName: 'John Doe',
			phone: '9876543210',
			city: 'Chandigarh',
			propertyType: 'Apartment',
			bhk: '2',
			purpose: 'Buy',
			budgetMin: 8000000,
			budgetMax: 5000000,
			timeline: '3-6m',
			source: 'Website'
		});
		expect(invalid.success).toBe(false);
		if (!invalid.success) {
			expect(invalid.error.issues[0].path).toEqual(['budgetMax']);
		}

		// Valid: only budgetMin present
		const onlyMin = BuyerCreate.safeParse({
			fullName: 'John Doe',
			phone: '9876543210',
			city: 'Chandigarh',
			propertyType: 'Apartment',
			bhk: '2',
			purpose: 'Buy',
			budgetMin: 5000000,
			timeline: '3-6m',
			source: 'Website'
		});
		expect(onlyMin.success).toBe(true);
	});

	it('should require bhk for Apartment/Villa', () => {
		// Valid: Apartment with bhk
		const valid = BuyerCreateSchema.safeParse({
			fullName: 'John Doe',
			phone: '9876543210',
			city: 'Chandigarh',
			propertyType: 'Apartment',
			bhk: '2',
			purpose: 'Buy',
			timeline: '3-6m',
			source: 'Website'
		});
		expect(valid.success).toBe(true);

		// Invalid: Apartment without bhk
		const invalid = BuyerCreateSchema.safeParse({
			fullName: 'John Doe',
			phone: '9876543210',
			city: 'Chandigarh',
			propertyType: 'Apartment',
			purpose: 'Buy',
			timeline: '3-6m',
			source: 'Website'
		});
		expect(invalid.success).toBe(false);
		if (!invalid.success) {
			expect(invalid.error.issues[0].path).toEqual(['bhk']);
		}

		// Valid: Plot without bhk
		const validPlot = BuyerCreate.safeParse({
			fullName: 'John Doe',
			phone: '9876543210',
			city: 'Chandigarh',
			propertyType: 'Plot',
			purpose: 'Buy',
			timeline: '3-6m',
			source: 'Website'
		});
		expect(validPlot.success).toBe(true);
	});
});

