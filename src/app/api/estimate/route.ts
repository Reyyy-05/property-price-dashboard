import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { landArea, buildingArea } = body;

        // Validate input (basic)
        if (typeof landArea !== 'number' || typeof buildingArea !== 'number') {
            return NextResponse.json(
                { error: 'Invalid input types. landArea and buildingArea must be numbers.' },
                { status: 400 }
            );
        }

        // Calculation logic: luasTanah * 3,000,000 + luasBangunan * 5,000,000
        const landPrice = landArea * 3000000;
        const buildingPrice = buildingArea * 5000000;
        const estimatedPrice = landPrice + buildingPrice;

        return NextResponse.json({
            estimatedPrice,
            status: 'success',
        });
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to process request' },
            { status: 500 }
        );
    }
}
