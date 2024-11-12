<script lang="ts">
    import { createTable, Render, Subscribe } from "svelte-headless-table";
    import { addColumnFilters } from "svelte-headless-table/plugins";
    import { readable } from "svelte/store";
    import * as Table from "$lib/components/ui/table/index.js";

    import dummyChecklist from "./example_results_combined.json";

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

    let data: Array<ChecklistItem> = dummyChecklist as Array<ChecklistItem>;
    const table = createTable(readable(data), {
        colFilter: addColumnFilters({}),
    });
    const columns = table.createColumns([
        table.column({
            accessor: getComplianceStatus,
            header: "Compliance Status",
            // TODO: render with multi-select column header and use for filtering
            plugins: {
                colFilter: {
                    fn: ({ filterValue, value }) => {
                        return filterValue.includes(value);
                    },
                },
            },
        }),
        table.column({
            accessor: "code_section",
            header: "Planning Code Section",
        }),
        table.column({
            accessor: (item) => {
                if (
                    item.result.type === "error" ||
                    item.result.type === "applicability"
                ) {
                    return "";
                }
                return item.result.result
                    .filter(
                        (requirement) =>
                            requirement.applies === true &&
                            requirement.complies !== true,
                    )
                    .map((requirement) => requirement.reason)
                    .join("\n");
            },
            header: "Comments",
        }),
    ]);

    const { headerRows, pageRows, tableAttrs, tableBodyAttrs } =
        table.createViewModel(columns);
</script>

<div class="rounded-md border">
    <Table.Root {...$tableAttrs}>
        <Table.Header>
            {#each $headerRows as headerRow}
                <Subscribe rowAttrs={headerRow.attrs()}>
                    <Table.Row>
                        {#each headerRow.cells as cell (cell.id)}
                            <Subscribe
                                attrs={cell.attrs()}
                                let:attrs
                                props={cell.props()}
                            >
                                <Table.Head {...attrs}>
                                    <Render of={cell.render()} />
                                </Table.Head>
                            </Subscribe>
                        {/each}
                    </Table.Row>
                </Subscribe>
            {/each}
        </Table.Header>
        <Table.Body {...$tableBodyAttrs}>
            {#each $pageRows as row (row.id)}
                <Subscribe rowAttrs={row.attrs()} let:rowAttrs>
                    <Table.Row {...rowAttrs}>
                        {#each row.cells as cell (cell.id)}
                            <Subscribe attrs={cell.attrs()} let:attrs>
                                <Table.Cell {...attrs}>
                                    <Render of={cell.render()} />
                                </Table.Cell>
                            </Subscribe>
                        {/each}
                    </Table.Row>
                </Subscribe>
            {/each}
        </Table.Body>
    </Table.Root>
</div>
