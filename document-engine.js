'use strict';
(function(root){
function parse(text){const out=[];for(const [i,line] of text.split(/\r?\n/).entries()){const m=line.match(/^\s*(Work ID|Site|Amount|Authorized|Completed|Invoice line ID|Billed amount)\s*:\s*(.+?)\s*$/i);if(m)out.push({field:m[1].toLowerCase(),value:m[2],line:i+1});}return out;}
function compare(d){const id=d.id.trim(),invoiceId=d.invoiceId.trim();if(!id||!invoiceId||id!==invoiceId)throw Error('Confirm matching work IDs before comparison.');if(!d.site.trim()||!d.lineId.trim())throw Error('Location and invoice line ID are required.');if(!d.verified)throw Error('Confirm the source records and all relevant invoice lines and credits were reviewed.');return root.ScopeAudit.reconcile([{id,site:d.site,description:'Document review',authorized:d.authorized,completed:d.completed,amount:d.approved}],[{line_id:d.lineId,work_id:invoiceId,amount:d.billed}]);}
root.ScopeDocuments={parse,compare};
})(globalThis);
