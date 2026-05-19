frappe.ui.form.on("Library Member", {
    refresh(frm) {
        frappe.msgprint("Form Refreshed");
    },

    validate(frm) {
        frappe.msgprint("Client Side Validation Triggered");
    },

    first_name(frm) {
        if (frm.doc.first_name && frm.doc.last_name) {
            frm.set_value(
                "full_name",
                frm.doc.first_name + " " + frm.doc.last_name
            );
        }
    },

    last_name(frm) {
        if (frm.doc.first_name && frm.doc.last_name) {
            frm.set_value(
                "full_name",
                frm.doc.first_name + " " + frm.doc.last_name
            );
        }
    }
});