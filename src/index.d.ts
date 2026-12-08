export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface GetAppReviewsInput {
	/** iOS 앱 ID입니다. 숫자 1~12자리이며 앞의 `id`는 붙여도 됩니다(대소문자 무관). 앞뒤 공백은 지웁니다. 예: `362057947`, `id362057947` */
	appId?: string;
	/** 국가 코드 영문 두 글자입니다(대소문자 무관). 생략하면 `kr`입니다. 예: `kr`, `us`, `jp` */
	country?: string;
	/** 리뷰 페이지입니다. 기본 1입니다. 숫자가 아니거나 1보다 작으면 1, 10보다 크면 10으로 처리합니다. 예: `2` */
	page?: number;
}
/** 앱 리뷰 조회 */
export function getAppReviews(input: GetAppReviewsInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	getAppReviews(input: GetAppReviewsInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof getAppReviews;
export default main;
