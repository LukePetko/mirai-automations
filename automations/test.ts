import { defineAutomation } from "mirai";

export default defineAutomation({
	require: ["homeassistant", "kv"],
	f: async function test(e, ctx) {
		const niki =
			e.entity_id === "event.niki_button_action" &&
			e.new_state?.attributes.event_type === "single";

		if (!niki) return;

		await ctx.homeassistant.callService("light", "toggle", {
			entity_id: ["light.living_room_tv_led"],
		});
	},
});
