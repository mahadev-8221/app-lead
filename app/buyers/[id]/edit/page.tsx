import { db } from "@/src/db/client";
import { buyers } from "@/src/db/schema";
import { eq } from "drizzle-orm";
import { getCurrentUser } from "@/src/auth/session";
import { notFound } from "next/navigation";
import { updateBuyer } from "./actions";

export default async function EditBuyerPage({ params }: { params: { id: string } }) {
	const user = await getCurrentUser();
	if (!user) {
		return <div>Please log in.</div>;
	}

	const buyer = await db.select().from(buyers).where(eq(buyers.id, params.id)).then(r => r[0]);
	if (!buyer || buyer.ownerId !== user.id) {
		notFound();
	}

	const tags = buyer.tags ? JSON.parse(buyer.tags) : [];

	return (
		<div>
			<h2>Edit Buyer</h2>
			<form action={updateBuyer} style={{ display: 'grid', gap: 8, maxWidth: 640 }}>
				<input type="hidden" name="id" value={params.id} />
				<input type="hidden" name="updatedAt" value={buyer.updatedAt} />
				<label>Full Name<input name="fullName" required minLength={2} maxLength={80} defaultValue={buyer.fullName} /></label>
				<label>Email<input name="email" type="email" defaultValue={buyer.email || ''} /></label>
				<label>Phone<input name="phone" required pattern="\d{10,15}" defaultValue={buyer.phone} /></label>
				<label>City<select name="city" required defaultValue={buyer.city}>
					<option>Chandigarh</option>
					<option>Mohali</option>
					<option>Zirakpur</option>
					<option>Panchkula</option>
					<option>Other</option>
				</select></label>
				<label>Property Type<select name="propertyType" required defaultValue={buyer.propertyType}>
					<option>Apartment</option>
					<option>Villa</option>
					<option>Plot</option>
					<option>Office</option>
					<option>Retail</option>
				</select></label>
				<label>BHK<select name="bhk" defaultValue={buyer.bhk || ''}>
					<option value="">(only for Apartment/Villa)</option>
					<option>1</option>
					<option>2</option>
					<option>3</option>
					<option>4</option>
					<option>Studio</option>
				</select></label>
				<label>Purpose<select name="purpose" required defaultValue={buyer.purpose}>
					<option>Buy</option>
					<option>Rent</option>
				</select></label>
				<label>Budget Min<input name="budgetMin" type="number" min={0} defaultValue={buyer.budgetMin || ''} /></label>
				<label>Budget Max<input name="budgetMax" type="number" min={0} defaultValue={buyer.budgetMax || ''} /></label>
				<label>Timeline<select name="timeline" required defaultValue={buyer.timeline}>
					<option>0-3m</option>
					<option>3-6m</option>
					<option>6m</option>
					<option>Exploring</option>
				</select></label>
				<label>Source<select name="source" required defaultValue={buyer.source}>
					<option>Website</option>
					<option>Referral</option>
					<option>Walk-in</option>
					<option>Call</option>
					<option>Other</option>
				</select></label>
				<label>Status<select name="status" defaultValue={buyer.status}>
					<option>New</option>
					<option>Qualified</option>
					<option>Contacted</option>
					<option>Visited</option>
					<option>Negotiation</option>
					<option>Converted</option>
					<option>Dropped</option>
				</select></label>
				<label>Notes<textarea name="notes" maxLength={1000} rows={4} defaultValue={buyer.notes || ''} /></label>
				<label>Tags (comma separated)<input name="tags" defaultValue={tags.join(', ')} /></label>
				<button type="submit">Update</button>
			</form>
		</div>
	);
}











