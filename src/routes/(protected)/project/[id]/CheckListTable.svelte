<svelte:options accessors={true}/>
<script lang="ts">
    import * as Table from "$lib/components/ui/table/index.js";
    import * as DropdownMenu from "$lib/components/ui/dropdown-menu/index.js";
    import { Checkbox } from "$lib/components/ui/checkbox/index.js";
    import { jsPDF } from "jspdf";
    import 'jspdf-autotable';

    export const accessors = true;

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
            applies: boolean;
            complies: boolean | null;
            reason: string;
            code_source: string;
            project_source: string;
            page_number: number | null;
        }>;
    };
    type ErrorResult = {
        type: "error";
        result: string;
    };
    type Result = ApplicabilityResult | RequirementsResult | ErrorResult;
    type Checklist = Record<string, Result>;

    enum ComplianceStatus {
        Compliant = "Compliant",
        NonCompliant = "Non-Compliant",
        NotApplicable = "Not Applicable",
        Unknown = "Unknown",
    }

    export let projectAnalysis: any;

    function getComplianceStatus(result: Result): ComplianceStatus {
        if (result.type === "error") {
            return ComplianceStatus.Unknown;
        }
        if (result.type === "applicability") {
            return ComplianceStatus.NotApplicable;
        }
        // Check all requirements
        for (const requirement of result.result) {
            if (requirement.complies === false) {
                return ComplianceStatus.NonCompliant;
            }
            if (requirement.applies === true && requirement.complies === null) {
                return ComplianceStatus.Unknown;
            }
        }
        return ComplianceStatus.Compliant;
    }

    function getComments(result: Result): string {
        if (result.type === "error") {
            return "(Model Error) " + result.result;
        }
        if (
            result.type === "applicability"
        ) {
            return result.result.explanation;
        }
        return result.result
            .filter(
                (requirement) =>
                    requirement.applies === true,
            )
            .map((requirement) => `Requirement: ${requirement.requirement}<br>Applies: ${requirement.applies}<br>Compliance: ${requirement.complies}<br>Reason: ${requirement.reason}<br>Code Source: ${requirement.code_source}<br>Project Source: ${requirement.project_source}<br>Page Number: ${requirement.page_number}<br>`)
            .join("<br>");
    }

    // TODO: add some test data matching this format
    // const useTestData = import.meta.env.VITE_SHOW_TEST_DATA === 'true';
    let data: Checklist = projectAnalysis as Checklist;
        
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

    // filter but keep as dict
    $: filteredData = Object.fromEntries(
        Object.entries(data).filter(([_, result]) =>
            selectedStatuses.includes(getComplianceStatus(result)),
        ),
    );

    // First define the functions
    function exportToCSV() {
        const headers = ['Compliance Status', 'Planning Code Section', 'Comments'];
        const csvContent = [
            headers.join(','),
            ...Object.entries(filteredData).map(([section_id, result]) => [
                getComplianceStatus(result),
                section_id,
                `"${getComments(result).replace(/"/g, '""')}"`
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

    function formatCommentsForPDF(result: Result): any {
        if (result.type === "error") {
            return "(Model Error) " + result.result;
        }
        if (result.type === "applicability") {
            return result.result.explanation;
        }
        
        return result.result
            .filter((requirement) => requirement.applies === true)
            .map((requirement) => (
                `Requirement: ${requirement.requirement}\n` +
                `Applies: ${requirement.applies}\n` +
                `Compliance: ${requirement.complies ?? 'null'}\n` +
                `Reason: ${requirement.reason}\n` +
                `Code Source: ${requirement.code_source}\n` +
                `Project Source: ${requirement.project_source}\n` +
                `Page Number: ${requirement.page_number ?? 'null'}\n\n`
            )).join('');
    }

    function exportToPDF() {
        const doc = new jsPDF();
        
        const tableData = Object.entries(filteredData).map(([section_id, result]) => [
            getComplianceStatus(result),
            section_id,
            formatCommentsForPDF(result)
        ]);

        doc.setFontSize(18);
        doc.text('San Francisco Planning Code Checklist', 14, 22);

        (doc as any).autoTable({
            startY: 30,
            head: [['Compliance Status', 'Planning Code Section', 'Comments']],
            body: tableData,
            theme: 'striped',
            styles: {
                cellPadding: 3,
                fontSize: 10,
                overflow: 'linebreak',
                cellWidth: 'wrap'
            },
            columnStyles: {
                0: { cellWidth: 40 },
                1: { cellWidth: 40 },
                2: { cellWidth: 'auto' }
            },
            didParseCell: function(data: any) {
                if (data.column.index === 2 && data.row.index > 0) {
                    // Split the text into lines
                    const lines = data.cell.text.split('\n');
                    // Process each line
                    data.cell.text = lines.map(line => {
                        const colonIndex = line.indexOf(':');
                        if (colonIndex !== -1) {
                            return [
                                { text: line.substring(0, colonIndex + 1), bold: true },
                                { text: line.substring(colonIndex + 1) }
                            ];
                        }
                        return line;
                    }).flat();
                }
            }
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
        {#if Object.keys(data).length === 0}
            Pending...
        {/if}
        {#each Object.entries(filteredData) as [section_id, result]}
            <Table.Row>
                <Table.Cell>
                    {getComplianceStatus(result)}
                </Table.Cell>
                <Table.Cell>{section_id}</Table.Cell>
                <Table.Cell>{@html getComments(result)}</Table.Cell>
            </Table.Row>
        {/each}
    </Table.Body>
</Table.Root>
