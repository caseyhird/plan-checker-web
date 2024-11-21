<svelte:options accessors={true}/>
<script lang="ts">
    import * as Table from "$lib/components/ui/table/index.js";
    import * as DropdownMenu from "$lib/components/ui/dropdown-menu/index.js";
    import { Checkbox } from "$lib/components/ui/checkbox/index.js";
    import { jsPDF } from "jspdf";
    import 'jspdf-autotable';

    export const accessors = true;

    import dummyChecklist from "./example_results_combined_1918.json";

    // TODO: sync types with backend
    type ApplicabilityResult = {
        type: "applicability";
        result: {
            applicable: boolean;
            is_waived: boolean;
            explanation: string;
        };
    };
    type RequirementsResult = {
        type: "requirements";
        result: Array<{
            requirement: string;
            source: string;
            applies: boolean;
            complies: boolean | null;
            reason: string;
        }>;
    };
    type ErrorResult = {
        type: "error";
        result: string;
    };
    type ChecklistItem = {
        code_section: string;
        result: ApplicabilityResult | RequirementsResult | ErrorResult;
    };

    enum ComplianceStatus {
        Compliant = "Compliant",
        NonCompliant = "Non-Compliant",
        NotApplicable = "Not Applicable",
        Unknown = "Unknown",
    }

    function getComplianceStatus(item: ChecklistItem): ComplianceStatus {
        if (item.result.type === "error") {
            return ComplianceStatus.Unknown;
        }
        if (item.result.type === "applicability") {
            return ComplianceStatus.NotApplicable;
        }
        // Check all requirements
        for (const requirement of item.result.result) {
            if (requirement.complies === false) {
                return ComplianceStatus.NonCompliant;
            }
            if (requirement.applies === true && requirement.complies === null) {
                return ComplianceStatus.Unknown;
            }
        }
        return ComplianceStatus.Compliant;
    }

    function getComments(item: ChecklistItem): string {
        if (item.result.type === "error") {
            return "(Model Error) " + item.result.result;
        }
        if (
            item.result.type === "applicability"
        ) {
            return item.result.result.explanation;
        }
        return item.result.result
            .filter(
                (requirement) =>
                    requirement.applies === true,
            )
            .map((requirement) => `${requirement.source}: ${requirement.reason}`)
            .join("\n");
    }

    // TODO: get data from backend
    let data: Array<ChecklistItem> = dummyChecklist as Array<ChecklistItem>;
        
    let selectedStatuses: ComplianceStatus[] = [
        ComplianceStatus.NonCompliant,
        ComplianceStatus.Unknown,
    ];
    function addStatus(status: ComplianceStatus) {
        selectedStatuses = [...selectedStatuses, status];
    }
    function removeStatus(status: ComplianceStatus) {
        selectedStatuses = selectedStatuses.filter((s) => s !== status);
    }

    $: filteredData = data.filter((item) =>
        selectedStatuses.includes(getComplianceStatus(item)),
    );

    // First define the functions
    function exportToCSV() {
        const headers = ['Compliance Status', 'Planning Code Section', 'Comments'];
        const csvContent = [
            headers.join(','),
            ...filteredData.map(item => [
                getComplianceStatus(item),
                item.code_section,
                `"${getComments(item).replace(/"/g, '""')}"`
            ].join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', 'checklist_export.csv');
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    function exportToPDF() {
        const doc = new jsPDF();
        
        const tableData = filteredData.map(item => [
            getComplianceStatus(item),
            item.code_section,
            getComments(item)
        ]);

        doc.setFontSize(18);
        doc.text('San Francisco Planning Code Checklist', 14, 22);

        (doc as any).autoTable({
            startY: 30,
            head: [['Compliance Status', 'Planning Code Section', 'Comments']],
            body: tableData,
            theme: 'striped'
        });

        doc.save('checklist_export.pdf');
    }

    // Then export them
    export { exportToCSV, exportToPDF };

</script>

<Table.Root>
    <Table.Header>
        <Table.Row>
            <Table.Head class="w-[100px]">
                <DropdownMenu.Root>
                    <DropdownMenu.Trigger>Compliance Status</DropdownMenu.Trigger>
                    <DropdownMenu.Content>
                        {#each Object.values(ComplianceStatus) as status}
                            {@const checked = selectedStatuses.includes(status)}
                            <div class="flex items-center gap-2">
                            <Checkbox
                                id={status}
                                {checked}
                                onCheckedChange={() =>
                                    checked
                                        ? removeStatus(status)
                                        : addStatus(status)
                                }
                            />
                                <DropdownMenu.Item>{status}</DropdownMenu.Item>
                            </div>
                        {/each}
                    </DropdownMenu.Content>
                </DropdownMenu.Root>
            </Table.Head>
            <Table.Head>Planning Code Section</Table.Head>
            <Table.Head class="text-right">Comments</Table.Head>
        </Table.Row>
    </Table.Header>
    <Table.Body>
        {#each filteredData as item}
            <Table.Row>
                <Table.Cell>
                    {getComplianceStatus(item)}
                </Table.Cell>
                <Table.Cell>{item.code_section}</Table.Cell>
                <Table.Cell>{getComments(item)}</Table.Cell>
            </Table.Row>
        {/each}
    </Table.Body>
</Table.Root>
