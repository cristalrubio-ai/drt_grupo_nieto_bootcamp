/**
 * @NApiVersion 2.1
 * @NScriptType UserEventScript
 */
define(['N/record', 'N/search'],
    /**
 * @param{record} record
 * @param{search} search
 */
    (record, search) => {
        /**
         * Defines the function definition that is executed before record is loaded.
         * @param {Object} scriptContext
         * @param {Record} scriptContext.newRecord - New record
         * @param {string} scriptContext.type - Trigger type; use values from the context.UserEventType enum
         * @param {Form} scriptContext.form - Current form
         * @param {ServletRequest} scriptContext.request - HTTP request information sent from the browser for a client action only.
         * @since 2015.2
         */
        const beforeLoad = (scriptContext) => {

        }

        /**
         * Defines the function definition that is executed before record is submitted.
         * @param {Object} scriptContext
         * @param {Record} scriptContext.newRecord - New record
         * @param {Record} scriptContext.oldRecord - Old record
         * @param {string} scriptContext.type - Trigger type; use values from the context.UserEventType enum
         * @since 2015.2
         */
        const beforeSubmit = (scriptContext) => {
            if (scriptContext.type !== scriptContext.UserEventType.CREATE && /* Porque es "&" y no "||"? si es "&" tendria que a fuerzas cumplir los 2 parametros */
                scriptContext.type !== scriptContext.UserEventType.EDIT) {
                return;
            }
            // IDs de campos personalizados
            //Período contable: postingperiod
            //Motivo de ajuste de inventario: custbody_atlas_inv_adj_reason
            //OT Origen CHEP:  custbody_nie_ot_origen_chep

            const newRecord = scriptContext.newRecord;

            const subsidiary = newRecord.getValue({fieldId: 'subsidiary'});
            const location = newRecord.getValue({fieldId: 'location'});
            const departament= newRecord.getValue({fieldId: 'department'});
            const class_id = newRecord.getValue({fieldId: 'class'});

            const motivos ="";
            const ot_origen ="";
            const account = "";
            const fecha = new Date();

            let lines = [{
                item: 123,
                quantity: -2,
                unit : 1,
                location: location,
                department: departament,
                class: class_id,
                ov_related: 452,

            }]

            let recInventoryAdjustment = record.create({
                type: record.Type.INVENTORY_ADJUSTMENT,
                isDynamic: true
            });

            recInventoryAdjustment.setValue({
                fieldId: 'subsidiary',
                value: subsidiary
            });

            recInventoryAdjustment.setValue({
                fieldId: 'location',
                value: location
            });

            recInventoryAdjustment.setValue({
                fieldId: 'department',
                value: departament
            });

            recInventoryAdjustment.setValue({
                fieldId: 'class',
                value: class_id
            });
            
        }

        /**
         * Defines the function definition that is executed after record is submitted.
         * @param {Object} scriptContext
         * @param {Record} scriptContext.newRecord - New record
         * @param {Record} scriptContext.oldRecord - Old record
         * @param {string} scriptContext.type - Trigger type; use values from the context.UserEventType enum
         * @since 2015.2
         */
        const afterSubmit = (scriptContext) => {

        }

        return {beforeLoad, beforeSubmit, afterSubmit}

    });